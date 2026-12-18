import { test, expect } from "@playwright/test";
import { features, sites } from "../app/data";

test.describe("Projects", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("every featured project is listed with a working link", async ({ page }) => {
    const work = page.locator("#work");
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

  test("all project screenshots load", async ({ page }) => {
    const images = page.locator("main img");
    const count = await images.count();
    expect(count).toBe(features.length + sites.length);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveJSProperty("complete", true);
      expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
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
