// Screenshots for the report: node tools/screenshots.mjs <baseUrl> <folder>
//   node tools/screenshots.mjs http://localhost:4173 local
//   node tools/screenshots.mjs https://<subdomain>.freedev.app deployed
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, devices } from "@playwright/test";

const [base = "http://localhost:4173", label = "local"] = process.argv.slice(2);
const dir = join(resolve(dirname(fileURLToPath(import.meta.url)), ".."), "docs", "screenshots", label);
mkdirSync(dir, { recursive: true });

const shots = [
  { name: "desktop-en-home", path: "/en/", device: "Desktop Chrome", full: false },
  { name: "desktop-kk-education", path: "/kk/education", device: "Desktop Chrome", full: false },
  { name: "desktop-ru-projects", path: "/ru/projects", device: "Desktop Chrome", full: false },
  { name: "desktop-en-life", path: "/en/life", device: "Desktop Chrome", full: false },
  { name: "desktop-kk-contact-errors", path: "/kk/contact", device: "Desktop Chrome", full: false, submitEmpty: true },
  { name: "desktop-ru-404", path: "/ru/missing", device: "Desktop Chrome", full: false },
  { name: "mobile-ru-home", path: "/ru/", device: "Pixel 7", full: false },
  { name: "mobile-kk-menu-open", path: "/kk/projects", device: "Pixel 7", full: false, openMenu: true },
  { name: "mobile-en-contact", path: "/en/contact", device: "Pixel 7", full: true },
];

const browser = await chromium.launch({ channel: "chrome" });
for (const shot of shots) {
  const context = await browser.newContext({ ...devices[shot.device], reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(base + shot.path, { waitUntil: "networkidle" });
  if (shot.openMenu) await page.locator("header button[aria-expanded]").click();
  if (shot.submitEmpty) {
    await page.locator('form button[type="submit"]').click();
    await page.locator("form").scrollIntoViewIfNeeded();
  }
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(dir, `${shot.name}.png`), fullPage: shot.full });
  await context.close();
  console.log("saved", shot.name);
}
await browser.close();
