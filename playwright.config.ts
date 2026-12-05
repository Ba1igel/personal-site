import { defineConfig, devices } from "@playwright/test";
import { stateFile } from "./tests/e2e/deployed-setup";

// Local run: builds the site and serves dist/ with `vite preview`.
// Deployed run: BASE_URL=https://<subdomain>.freedev.app npx playwright test
const deployedUrl = process.env.BASE_URL;

export default defineConfig({
  testDir: "tests/e2e",
  // The free live host needs about 2 s per page; T-15 opens 15 pages.
  timeout: deployedUrl ? 90_000 : 30_000,
  retries: deployedUrl ? 1 : 0,
  reporter: [["list"], ["html", { open: "never", outputFolder: "test-results/html" }]],
  outputDir: "test-results/artifacts",
  // Deployed run: pass InfinityFree's anti-bot check once (see deployed-setup.ts).
  globalSetup: deployedUrl ? "./tests/e2e/deployed-setup.ts" : undefined,
  use: {
    baseURL: deployedUrl ?? "http://localhost:4173",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  // Uses the browsers already installed on Windows instead of downloading new ones.
  projects: [
    { name: "chrome-desktop", use: { ...devices["Desktop Chrome"], channel: "chrome", storageState: deployedUrl ? stateFile("chrome-desktop") : undefined } },
    { name: "edge-desktop", use: { ...devices["Desktop Edge"], channel: "msedge", storageState: deployedUrl ? stateFile("edge-desktop") : undefined } },
    { name: "chrome-mobile", use: { ...devices["Pixel 7"], channel: "chrome", storageState: deployedUrl ? stateFile("chrome-mobile") : undefined } },
  ],
  webServer: deployedUrl
    ? undefined
    : {
        command: "npm run build && npm run preview",
        url: "http://localhost:4173",
        reuseExistingServer: true,
        timeout: 180_000,
      },
});
