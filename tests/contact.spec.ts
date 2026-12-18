import { test, expect } from "@playwright/test";

const ENDPOINT = "https://api.web3forms.com/submit";

test.describe("Contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#contact");
  });

  test("required fields block an empty send", async ({ page }) => {
    let called = false;
    await page.route(ENDPOINT, (route) => {
      called = true;
      return route.abort();
    });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByLabel("Name")).toBeFocused();
    expect(called).toBe(false);
  });

  test("a valid message is posted and confirmed only after the service accepts it", async ({ page }) => {
    let payload: Record<string, string> = {};
    await page.route(ENDPOINT, async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ json: { success: true, message: "Email sent successfully!" } });
    });
    await page.getByLabel("Name").fill("Jane Tester");
    await page.getByLabel("Work email").fill("jane@example.com");
    await page.getByLabel("Agency or company").fill("Example Studio");
    await page.getByLabel("Project, deadline and budget").fill("Landing page in Next.js, two weeks.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText("your message is in my inbox");
    expect(payload).toMatchObject({ name: "Jane Tester", email: "jane@example.com", company: "Example Studio" });
    expect(payload.access_key).toBeTruthy();
  });

  test("a failed send says so and keeps what was typed", async ({ page }) => {
    await page.route(ENDPOINT, (route) => route.fulfill({ status: 500, json: { success: false, message: "Server error" } }));
    await page.getByLabel("Name").fill("Jane Tester");
    await page.getByLabel("Work email").fill("jane@example.com");
    await page.getByLabel("Project, deadline and budget").fill("Hello");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator(".contact-form").getByRole("alert")).toContainText("didn't go through");
    await expect(page.getByLabel("Name")).toHaveValue("Jane Tester");
  });
});
