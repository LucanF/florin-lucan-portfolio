import { test, expect } from "@playwright/test";

const sections = [
  { link: "Work", id: "work" },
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
    await expect(page.getByRole("heading", { name: "Products and bigger builds" })).toBeInViewport();
  });
});
