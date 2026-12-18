import { defineConfig, devices } from "@playwright/test";

const PORT = 4321;
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;
const useSystemChrome = process.env.PW_CHANNEL === "chrome";
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: "localhost,127.0.0.1" } : undefined;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    ...(useSystemChrome ? { channel: "chrome" } : {}),
    ...(proxy ? { proxy } : {}),
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] }, testIgnore: /tour\.spec/ },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] }, testIgnore: /tour\.spec/ },
    {
      name: "tour",
      testMatch: /tour\.spec/,
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 720 }, video: { mode: "on", size: { width: 1280, height: 720 } },
        launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] },
      },
    },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: `npx next build && npx serve out -l ${PORT}`, url: baseURL, reuseExistingServer: !process.env.CI, timeout: 180_000 },
});
