import { expect, test } from "@playwright/test";
import { projectRedirects } from "../app/data/projects.mjs";

test("retired project URLs redirect directly to repositories and products", async ({ request }) => {
  expect(projectRedirects).toContainEqual({
    source: "/projects/fourier-lab",
    destination: "https://github.com/Ashwin-Iyer1/FourierSeries",
    permanent: true,
  });
  for (const { source, destination } of projectRedirects) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    expect(response.headers().location, source).toBe(destination);
  }
});

test("unknown project URLs return a real 404", async ({ request }) => {
  const response = await request.get("/projects/not-a-real-project");
  expect(response.status()).toBe(404);
});
