import { test, expect } from "@playwright/test";
import { features, sites } from "../app/data";

test.describe("Projects", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("every featured project is listed with a working link", async ({ page }) => {
    const work = page.locator("#portfolio");
    await expect(work.locator("article")).toHaveCount(features.length);
    for (const f of features) {
      const link = work.getByRole("link", { name: f.name, exact: true });
      await expect(link).toHaveAttribute("href", f.url);
      await expect(link).toHaveAttribute("target", "_blank");
    }
  });

  test("every local business site has a tile, a caption and a secure link", async ({ page }) => {
    const tiles = page.locator("#sites .tile");
    await expect(tiles).toHaveCount(sites.length);
    for (const [i, s] of sites.entries()) {
      const tile = tiles.nth(i);
      await expect(tile).toHaveAttribute("href", /^https:\/\//);
      await expect(tile).toContainText(s.name);
      await expect(tile).toContainText(s.city);
    }
  });

  test("every project has a highlight video with a poster", async ({ page, request }) => {
    const videos = page.locator("main video[src^='/media/work/']");
    await expect(videos).toHaveCount(features.length + sites.length);
    for (const src of await videos.evaluateAll((els) => els.flatMap((v) => [v.getAttribute("src")!, v.getAttribute("poster")!]))) {
      const res = await request.get(src);
      expect(res.status(), src).toBe(200);
    }
  });

  test("industry filters narrow the grid and can be reset", async ({ page }) => {
    const filters = page.getByRole("group", { name: "Filter sites by industry" });
    const tiles = page.locator("#sites .tile");
    await filters.getByRole("button", { name: /^Barbers/ }).click();
    await expect(tiles).toHaveCount(sites.filter((s) => s.group === "Barbers").length);
    await expect(filters.getByRole("button", { name: /^Barbers/ })).toHaveAttribute("aria-pressed", "true");
    await filters.getByRole("button", { name: /^All/ }).click();
    await expect(tiles).toHaveCount(sites.length);
  });
});

test.describe("Live project links @external", () => {
  test.skip(({ isMobile }) => isMobile || !process.env.CHECK_EXTERNAL, "Set CHECK_EXTERNAL=1 to ping every live project (desktop run only).");
  for (const { name, url } of [...features, ...sites]) {
    test(`${name} responds`, async ({ request }) => {
      const res = await request.get(url, { maxRedirects: 5 });
      expect(res.status(), url).toBeLessThan(400);
    });
  }
});
