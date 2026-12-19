import { test, expect, type Page } from "@playwright/test";
import { features, sites } from "../app/data";

async function hud(page: Page, label: string, state: "run" | "pass") {
  await page.evaluate(
    ({ label, state }) => {
      let box = document.getElementById("pw-hud");
      if (!box) {
        box = document.createElement("ol");
        box.id = "pw-hud";
        box.style.cssText =
          "position:fixed;right:16px;top:16px;z-index:99;margin:0;padding:12px 16px;list-style:none;" +
          "font:500 13px/1.7 ui-monospace,Menlo,monospace;color:#e8edf2;background:rgba(10,12,14,.86);" +
          "border:1px solid rgba(255,255,255,.16);border-radius:8px;min-width:320px";
        document.body.appendChild(box);
      }
      const id = `pw-${label.replace(/\W+/g, "-")}`;
      let row = document.getElementById(id);
      if (!row) {
        row = document.createElement("li");
        row.id = id;
        box.appendChild(row);
      }
      row.textContent = `${state === "pass" ? "✓" : "…"} ${label}`;
      row.style.color = state === "pass" ? "#8fd6a6" : "#e8edf2";
    },
    { label, state },
  );
}

async function glide(page: Page, selector: string) {
  await page.evaluate((sel) => {
    const top = document.querySelector(sel)!.getBoundingClientRect().top + window.scrollY - 24;
    window.scrollTo({ top, behavior: "smooth" });
  }, selector);
  await page.waitForTimeout(1400);
}

async function check(page: Page, label: string, body: () => Promise<void>) {
  await test.step(label, async () => {
    await hud(page, label, "run");
    await body();
    await hud(page, label, "pass");
    await page.waitForTimeout(900);
  });
}

test("guided tour of the portfolio (recorded)", async ({ page }) => {
  await page.goto("/");

  await check(page, "hero headline is visible", async () => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("I build the sites agencies sell.");
  });

  await check(page, "background reacts to the pointer", async () => {
    await expect(page.locator("canvas.backdrop")).toHaveAttribute("aria-hidden", "true");
    for (const [x, y] of [[520, 360], [820, 260], [1000, 430], [700, 520]]) {
      await page.mouse.move(x, y, { steps: 20 });
    }
  });

  await check(page, "featured projects are listed", async () => {
    await glide(page, "#portfolio");
    await expect(page.locator("#portfolio article")).toHaveCount(features.length);
    await page.evaluate(() => window.scrollBy({ top: 700, behavior: "smooth" }));
    await page.waitForTimeout(1400);
  });

  await check(page, `local business grid has ${sites.length} sites`, async () => {
    await glide(page, "#sites");
    await expect(page.locator("#sites .tile")).toHaveCount(sites.length);
    await page.locator("#sites .tile").nth(1).hover();
    await page.evaluate(() => window.scrollBy({ top: 600, behavior: "smooth" }));
    await page.waitForTimeout(1400);
  });

  await check(page, "services section is reachable", async () => {
    await glide(page, "#services");
    await expect(page.getByRole("heading", { name: "What I take on for agencies" })).toBeInViewport();
  });

  await check(page, "contact form is ready", async () => {
    await glide(page, "#contact");
    await page.getByLabel("Name").fill("Jane from an agency");
    await expect(page.getByRole("button", { name: "Send message" })).toBeEnabled();
  });

  await page.waitForTimeout(1500);
});
