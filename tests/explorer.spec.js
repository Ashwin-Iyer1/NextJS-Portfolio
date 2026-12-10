import { expect, test } from "@playwright/test";
import { explorerProjects } from "../app/data/explorerProjects";

test("Projects renders the complete grid without fetching repository data", async ({ page }) => {
  const databaseRequests = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/data") {
      databaseRequests.push(request.url());
    }
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/projects");
  const cards = page.locator("#page-content article");
  await expect(cards).toHaveCount(explorerProjects.length);
  await expect(cards.getByRole("link", { name: /GitHub repository for/ })).toHaveCount(explorerProjects.length);
  await expect(cards.locator("a[href*='/demos/'], img, picture, svg")).toHaveCount(0);
  expect(await cards.nth(0).evaluate((card) => card.offsetTop)).toBe(await cards.nth(1).evaluate((card) => card.offsetTop));
  expect(databaseRequests).toEqual([]);

  await page.setViewportSize({ width: 390, height: 844 });
  const first = await cards.nth(0).boundingBox();
  const second = await cards.nth(1).boundingBox();
  expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await cards.first().getByText("Details", { exact: true }).click();
  await expect(cards.first().locator("details")).toHaveAttribute("open", "");
});

test("search and discipline filters share a URL and open the relevant case study", async ({ page }) => {
  await page.goto("/projects");
  await page.getByLabel("Discipline").selectOption("Mathematics & markets");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("Fourier");
  await expect(page.getByRole("status")).toHaveText("1 project");
  await expect(page).toHaveURL(/discipline=Mathematics.*&q=Fourier/);
  await page.reload();
  await expect(search).toHaveValue("Fourier");
  await page.getByRole("link", { name: "Fourier signal lab", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/fourier-lab$/);
});

test("old project directory links preserve search and repo anchors", async ({ page }) => {
  await page.goto("/projects/explore?q=fourier#fourierseries");
  await expect(page).toHaveURL(/\/projects\?q=fourier#fourierseries$/);
  await expect(page.locator("#fourierseries")).toBeVisible();
});

test("the project grid is readable before JavaScript loads", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/projects");
  await expect(page.locator("#page-content article")).toHaveCount(explorerProjects.length);
  await page.close();
});

test("deleted demo and preview URLs return 404", async ({ request }) => {
  for (const path of [
    "/demos/factor-risk/index.html",
    "/demos/anagrams/web/index.html",
    "/Images/project-previews/factor-risk.png",
    "/project-previews/anagrams.png",
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
