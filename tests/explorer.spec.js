import { expect, test } from "@playwright/test";
import { projects } from "../app/data/projects.mjs";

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
  await expect(cards).toHaveCount(projects.length);
  await expect(cards.getByRole("link")).toHaveCount(projects.length);
  await expect(cards.locator("a[href^='/projects/'], a[href*='/demos/'], details, img, picture, svg")).toHaveCount(0);
  await expect(cards.first().getByRole("link", { name: "NUSA Data Store", exact: true })).toHaveAttribute(
    "href",
    "https://github.com/NU-Systematic-Alpha/NUSA-Data-Store",
  );
  expect(await cards.nth(0).evaluate((card) => card.offsetTop)).toBe(await cards.nth(1).evaluate((card) => card.offsetTop));
  expect(databaseRequests).toEqual([]);

  await page.setViewportSize({ width: 390, height: 844 });
  const first = await cards.nth(0).boundingBox();
  const second = await cards.nth(1).boundingBox();
  expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("search and discipline filters share a URL and show the direct repository link", async ({ page }) => {
  await page.goto("/projects");
  await page.getByLabel("Discipline").selectOption("Mathematics & markets");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("Fourier");
  await expect(page.getByRole("status")).toHaveText("1 project");
  await expect(page).toHaveURL(/discipline=Mathematics.*&q=Fourier/);
  await page.reload();
  await expect(search).toHaveValue("Fourier");
  await expect(page.getByRole("link", { name: "Fourier signal lab", exact: true })).toHaveAttribute(
    "href",
    "https://github.com/Ashwin-Iyer1/FourierSeries",
  );
});

test("old project directory links preserve search and repo anchors", async ({ page }) => {
  await page.goto("/projects/explore?q=fourier#fourierseries");
  await expect(page).toHaveURL(/\/projects\?q=fourier#fourierseries$/);
  await expect(page.locator("#fourierseries")).toBeVisible();
});

test("the project grid is readable before JavaScript loads", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/projects");
  await expect(page.locator("#page-content article")).toHaveCount(projects.length);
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
