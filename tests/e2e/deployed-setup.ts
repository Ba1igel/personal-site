// Deployed runs only. InfinityFree answers the first request of a new visitor
// with a JavaScript check that sets a "__test" cookie and reloads the page with
// "?i=1". The cookie is tied to the browser, so this setup passes the check once
// per project (same user agent and device as the tests) and saves the cookie;
// every test then starts as a returning visitor.
import { chromium, type FullConfig } from "@playwright/test";

export const stateFile = (project: string) => `test-results/deployed-state-${project}.json`;

export default async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch({ channel: "chrome" });
  for (const project of config.projects) {
    const { baseURL, userAgent, viewport, deviceScaleFactor, isMobile, hasTouch } = project.use;
    if (!baseURL) continue;
    const context = await browser.newContext({ userAgent, viewport, deviceScaleFactor, isMobile, hasTouch });
    const page = await context.newPage();
    await page.goto(`${baseURL}/en/`);
    await page.waitForURL(/[?&]i=1/, { timeout: 30_000 }).catch(() => {});
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => localStorage.clear()); // keep only the cookie, not the chosen language
    await context.storageState({ path: stateFile(project.name) });
    await context.close();
  }
  await browser.close();
}
