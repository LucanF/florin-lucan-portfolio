import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has a clear title, description and a single h1", async ({ page }) => {
    await expect(page).toHaveTitle(/Florin Lucan/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /front-end developer/i);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("I build the sites agencies sell.");
  });

  test("primary call to action points to LinkedIn and opens in a new tab", async ({ page }) => {
    const cta = page.getByRole("link", { name: "Message me on LinkedIn" }).first();
    await expect(cta).toHaveAttribute("href", /linkedin\.com\/in\//);
    await expect(cta).toHaveAttribute("target", "_blank");
    await expect(cta).toHaveAttribute("rel", /noreferrer/);
  });

  test("animated background is decorative and stays behind the content", async ({ page }) => {
    const canvas = page.locator("canvas.backdrop");
    await expect(canvas).toHaveAttribute("aria-hidden", "true");
    await expect(canvas).toHaveCSS("pointer-events", "none");
    await expect(canvas).toHaveCSS("position", "fixed");
  });

  test("page never scrolls sideways", async ({ page }) => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test("home page loads without console errors or failed requests", async ({ page }) => {
  const problems: string[] = [];
  // Vercel Web Analytics is only served on Vercel, so stub its script on a local server.
  if (!process.env.BASE_URL) {
    await page.route("**/_vercel/**", (route) => route.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  }
  page.on("console", (msg) => msg.type() === "error" && problems.push(msg.text()));
  page.on("requestfailed", (req) => problems.push(`${req.failure()?.errorText} ${req.url()}`));
  await page.goto("/", { waitUntil: "networkidle" });
  expect(problems).toEqual([]);
});

test("test automation section shows the recorded run and links to the suite", async ({ page }) => {
  await page.goto("/#testing");
  const video = page.locator("#testing video").first();
  await expect(video).toHaveAttribute("src", "/media/playwright-tour.mp4");
  await expect(video).toHaveJSProperty("muted", true);
  await expect(page.getByRole("link", { name: "Read the test suite on GitHub" })).toHaveAttribute("href", /github\.com\/LucanF\//);
});

test("testing section shows the QA Practice API suite with links to the code and the live lab", async ({ page, request }) => {
  await page.goto("/#testing");
  const testing = page.locator("#testing");
  await expect(testing.getByRole("heading", { name: "API suite: happy path and negative tests" })).toBeVisible();
  const video = testing.locator("video").nth(1);
  await expect(video).toHaveAttribute("src", "/media/qa-practice-api-suite.mp4");
  await expect(video).toHaveJSProperty("muted", true);
  for (const src of ["/media/qa-practice-api-suite.mp4", "/media/qa-practice-api-suite.jpg"]) {
    expect((await request.get(src)).status(), src).toBe(200);
  }
  await expect(testing.getByRole("link", { name: "Read the API suite on GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/LucanF/qa-practice/blob/main/content/api-lab/suite.json",
  );
  await expect(testing.getByRole("link", { name: "Run it in the browser" })).toHaveAttribute("href", "https://qa-practice.vercel.app/#/api-lab");
});
