import { test, expect } from "@playwright/test";

const sections = [
  { link: "Portfolio", id: "portfolio" },
  { link: "Sites", id: "sites" },
  { link: "For agencies", id: "services" },
  { link: "Testing", id: "testing" },
  { link: "Contact", id: "contact" },
];

test.describe("Navigation", () => {
  test("header links scroll to their section", async ({ page, isMobile }) => {
    test.skip(isMobile, "The header links are hidden on small screens by design.");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const { link, id } of sections) {
      await nav.getByRole("link", { name: link }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });

  test("header links are hidden on phones", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Phone-only check.");
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  });

  test("'See the work' jumps to the featured projects", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "See the work" }).click();
    await expect(page.getByRole("heading", { name: "Portfolio: products and bigger builds" })).toBeInViewport();
  });
});

test("navigation bar stays on top and is opaque while scrolling", async ({ page }) => {
  await page.goto("/");
  await page.mouse.wheel(0, 2500);
  const bar = page.locator(".top-bar");
  await expect(bar).toBeInViewport();
  const bg = await bar.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).not.toMatch(/rgba\(.*,\s*0(\.\d+)?\)$/);
  expect(await bar.boundingBox()).toMatchObject({ y: 0 });
});
