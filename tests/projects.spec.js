import { test, expect } from "@playwright/test";
import { projects } from "../app/data/projects";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/api/**", (route) =>
    route.fulfill({
      status: 503,
      json: { message: "Temporarily unavailable" },
    }),
  );
});

for (const width of [390, 1440]) {
  test(`case studies expose source, evidence, and usable navigation at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const project of projects) {
      const response = await page.goto(`/projects/${project.slug}`);
      expect(response.status()).toBe(200);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: project.title,
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Explore source", exact: false }),
      ).toHaveAttribute("href", project.source);
      await expect(
        page.getByRole("heading", { name: "Scope & limitations", exact: true }),
      ).toBeVisible();
      await expect(
        page
          .getByRole("navigation", { name: "Primary", exact: true })
          .getByRole("link", { name: "Projects", exact: true }),
      ).toHaveAttribute("aria-current", "page");
      await expect(page.locator("#page-content img, #page-content a[href*='/demos/']")).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      ).toBe(true);
      await expect(page).toHaveTitle(`${project.title} — Ashwin Iyer`);
    }
    expect(errors).toEqual([]);
  });
}

test("unknown case studies return a real 404", async ({ page }) => {
  const response = await page.goto("/projects/not-a-real-project");
  expect(response.status()).toBe(404);
});
