import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.E2E_BASE_URL || "http://127.0.0.1:3000";
const useExternalServer = Boolean(process.env.E2E_BASE_URL) || process.env.E2E_USE_EXTERNAL_SERVER === "1";

export default defineConfig({
  testDir: "./tests/e2e",
  outputDir: "./test-results",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 60_000,
  expect: {
    timeout: 15_000,
  },
  reporter: process.env.CI ? [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      // Public/credential-free tests keep the default retry trace for diagnosis.
      name: "chromium",
      grepInvert: /alur belajar Joni, Tutor, dan Admin/,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      // The authenticated flow enters real E2E credentials; never persist its trace.
      name: "chromium-authenticated",
      grep: /alur belajar Joni, Tutor, dan Admin/,
      use: { ...devices["Desktop Chrome"], trace: "off" },
    },
  ],
  webServer: useExternalServer
    ? undefined
    : {
        command: "npm run start -- -H 127.0.0.1 -p 3000",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
