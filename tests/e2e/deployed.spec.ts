// Checks that only make sense on the real InfinityFree hosting (Apache + PHP).
// Run: BASE_URL=https://<subdomain>.freedev.app npx playwright test deployed --project=chrome-desktop
import { expect, test } from "@playwright/test";
import { DICTS, pathFor } from "./helpers";

const base = process.env.BASE_URL;
test.skip(!base, "set BASE_URL to the deployed site to run these checks");

test("T-18 the site is served over HTTPS and http:// redirects to it", async ({ page, request }) => {
  const url = new URL(base!);
  expect(url.protocol).toBe("https:");
  // `request` carries the anti-bot cookie from deployed-setup.ts (storageState).
  const res = await request.get(`http://${url.host}/en/`, { maxRedirects: 0, failOnStatusCode: false });
  expect([301, 302, 307, 308]).toContain(res.status());
  expect(res.headers()["location"]).toMatch(/^https:\/\//);
  await page.goto(pathFor("en", "home"));
  expect(page.url()).toMatch(/^https:\/\//);
});

test("T-19 deep links work after reload (SPA rewrite in .htaccess)", async ({ page }) => {
  await page.goto(pathFor("kk", "projects"));
  await expect(page).toHaveTitle(new RegExp(DICTS.kk.meta.projects.title.slice(0, 10)));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "kk");
});

test("T-20 the private folder is not readable from the web", async ({ page }) => {
  await page.goto(pathFor("en", "home")); // gets InfinityFree's anti-bot cookie first
  for (const path of ["/private/", "/private/messages.jsonl", "/private/salt.txt", "/private/rate.json"]) {
    const res = await page.request.get(path, { failOnStatusCode: false, maxRedirects: 0 });
    // Apache answers 403; InfinityFree replaces its own error pages with a
    // redirect to errors.infinityfree.net/errors/403/. Both mean "blocked".
    if (res.status() === 403) continue;
    expect([301, 302], path).toContain(res.status());
    expect(res.headers()["location"], path).toMatch(/errors\.infinityfree\.net\/errors\/403/);
  }
});

test("T-21 contact.php rejects wrong methods and invalid input", async ({ page }) => {
  await page.goto(pathFor("en", "contact"));
  const get = await page.request.get("/contact.php", { failOnStatusCode: false });
  expect(get.status()).toBe(405);
  const bad = await page.request.post("/contact.php", {
    data: { name: "", reply: "", message: "short", lang: "en", website: "" },
    failOnStatusCode: false,
  });
  expect(bad.status()).toBe(400);
  expect(await bad.json()).toMatchObject({ ok: false, errors: { name: "nameRequired", message: "messageTooShort" } });
});

test("T-22 security headers are sent", async ({ page }) => {
  const res = await page.goto(pathFor("en", "home"));
  const headers = res!.headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
});
