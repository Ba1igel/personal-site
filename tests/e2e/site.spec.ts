// End-to-end tests. IDs (T-xx) match the traceability table in docs/testing.md.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PHOTOS } from "../../src/content/photos";
import { DICTS, expectPage, expectedTitle, LANGS, navLink, PAGES, pathFor, watchErrors } from "./helpers";

test.describe("T-01 navigation", () => {
  for (const lang of LANGS) {
    test(`every main page is reachable from the menu (${lang})`, async ({ page }) => {
      await page.goto(pathFor(lang, "home"));
      for (const target of PAGES) {
        await (await navLink(page, lang, target)).click();
        await expect(page).toHaveURL(new RegExp(`${pathFor(lang, target)}$`));
        await expectPage(page, lang, target);
        await expect(page.locator('[aria-current="page"]').first()).toHaveText(DICTS[lang].nav[target]);
      }
    });
  }
});

test("T-02 the root address opens the browser's language", async ({ browser }) => {
  for (const [locale, lang] of [
    ["ru-RU", "ru"],
    ["kk-KZ", "kk"],
    ["de-DE", "en"],
  ] as const) {
    const context = await browser.newContext({ locale });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(new RegExp(`/${lang}/$`));
    await expectPage(page, lang, "home");
    await context.close();
  }
});

test("T-03 switching language keeps the page and is remembered", async ({ page }) => {
  await page.goto(pathFor("en", "projects"));
  for (const lang of ["kk", "ru", "en"] as const) {
    await page.getByRole("navigation", { name: DICTS[lang === "kk" ? "en" : lang === "ru" ? "kk" : "ru"].ui.languageNav })
      .getByRole("link", { name: DICTS[lang].langName })
      .click();
    await expect(page).toHaveURL(new RegExp(`${pathFor(lang, "projects")}$`));
    await expectPage(page, lang, "projects");
  }
  // The choice survives a visit to "/"
  await page.getByRole("link", { name: DICTS.ru.langName }).click();
  await page.goto("/");
  await expect(page).toHaveURL(/\/ru\/$/);
});

test("T-04 UTF-8 and Kazakh letters render on every Kazakh page", async ({ page }) => {
  for (const target of PAGES) {
    await page.goto(pathFor("kk", target));
    expect(await page.evaluate(() => document.characterSet)).toBe("UTF-8");
    await expect(page.locator("h1")).toHaveText(target === "home" ? DICTS.kk.home.name : DICTS.kk[target].title);
  }
  await page.goto(pathFor("kk", "education"));
  await expect(page.getByText("Тұрар Рысқұлов атындағы №48 мектеп", { exact: false }).first()).toBeVisible();
});

test("T-05 no horizontal scrolling on any page", async ({ page }) => {
  for (const lang of LANGS) {
    for (const target of PAGES) {
      await page.goto(pathFor(lang, target));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${lang} ${target}`).toBeLessThanOrEqual(0);
    }
  }
});

test("T-06 mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "menu button exists only on narrow screens");
  await page.goto(pathFor("ru", "home"));
  const button = page.getByRole("button", { name: DICTS.ru.ui.openMenu });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await expect(page.getByRole("button", { name: DICTS.ru.ui.closeMenu })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: DICTS.ru.nav.life, exact: true }).locator("visible=true").click();
  await expectPage(page, "ru", "life");
  await expect(page.getByRole("button", { name: DICTS.ru.ui.openMenu })).toBeVisible();
});

test("T-07 every internal link opens a real page", async ({ page }) => {
  const seen = new Set<string>();
  for (const lang of LANGS) {
    for (const target of PAGES) {
      await page.goto(pathFor(lang, target));
      const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
      hrefs.forEach((h) => seen.add(h.split("#")[0]!));
    }
  }
  for (const href of seen) {
    await page.goto(href);
    const lang = href.split("/")[1] as (typeof LANGS)[number];
    await expect(page, href).not.toHaveTitle(expectedTitle(lang, "notFound"));
  }
  expect(seen.size).toBeGreaterThanOrEqual(15);
});

test("T-08 external links open safely in a new tab", async ({ page }) => {
  for (const target of ["projects", "education", "contact"] as const) {
    await page.goto(pathFor("en", target));
    const external = page.locator('a[href^="http"]');
    expect(await external.count()).toBeGreaterThan(0);
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAttribute("href", /^https:\/\/(github\.com|t\.me)\//);
    }
  }
});

test.describe("T-09 form validation messages in every language", () => {
  for (const lang of LANGS) {
    test(lang, async ({ page }) => {
      const c = DICTS[lang].contact;
      await page.goto(pathFor(lang, "contact"));
      await page.getByRole("button", { name: c.submit }).click();
      await expect(page.getByText(c.errors.nameRequired)).toBeVisible();
      await expect(page.getByText(c.errors.messageTooShort)).toBeVisible();
      await expect(page.getByRole("textbox", { name: c.fields.name })).toBeFocused();
      await expect(page.getByRole("textbox", { name: c.fields.name })).toHaveAttribute("aria-invalid", "true");
      // Fixing the field removes its message
      await page.getByRole("textbox", { name: c.fields.name }).fill("Test");
      await expect(page.getByText(c.errors.nameRequired)).toBeHidden();
    });
  }
});

test("T-10 a valid message is sent and the form is cleared", async ({ page }) => {
  let body: Record<string, string> | null = null;
  await page.route("**/contact.php", async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  const c = DICTS.ru.contact;
  await page.goto(pathFor("ru", "contact"));
  await page.getByRole("textbox", { name: c.fields.name }).fill("Айгерим");
  await page.getByRole("textbox", { name: c.fields.message }).fill("Сәлем! Классный сайт, удачи на защите.");
  await page.getByRole("button", { name: c.submit }).click();
  await expect(page.getByText(c.success)).toBeVisible();
  await expect(page.getByRole("textbox", { name: c.fields.name })).toHaveValue("");
  expect(body).toMatchObject({ name: "Айгерим", lang: "ru", website: "" });
});

test("T-11 server errors are shown with a Telegram fallback", async ({ page }) => {
  const c = DICTS.en.contact;
  await page.goto(pathFor("en", "contact"));
  const fill = async () => {
    await page.getByRole("textbox", { name: c.fields.name }).fill("Test");
    await page.getByRole("textbox", { name: c.fields.message }).fill("This is a test message.");
    await page.getByRole("button", { name: c.submit }).click();
  };

  await page.route("**/contact.php", (r) => r.fulfill({ status: 500, body: "<html>error</html>" }));
  await fill();
  await expect(page.getByText(c.failure)).toBeVisible();
  await expect(page.getByRole("alert").or(page.locator("#form-status")).getByRole("link", { name: /Telegram/ })).toBeVisible();

  await page.unroute("**/contact.php");
  await page.route("**/contact.php", (r) => r.fulfill({ status: 429, contentType: "application/json", body: '{"ok":false}' }));
  await fill();
  await expect(page.getByText(c.rateLimited)).toBeVisible();

  await page.unroute("**/contact.php");
  await page.route("**/contact.php", (r) => r.abort("internetdisconnected"));
  await fill();
  await expect(page.getByText(c.failure)).toBeVisible();
});

test("T-12 no WCAG 2.1 AA violations found by axe on any page", async ({ page }) => {
  for (const lang of LANGS) {
    for (const target of [...PAGES, "notFound"] as const) {
      await page.goto(target === "notFound" ? `/${lang}/missing-page` : pathFor(lang, target));
      await page.emulateMedia({ reducedMotion: "reduce" }); // all content visible, no fade-in mid-scan
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`), `${lang} ${target}`).toEqual([]);
    }
  }
});

test("T-13 unknown address shows a translated 404 page with a way home", async ({ page }) => {
  await page.goto("/kk/no-such-page");
  await expectPage(page, "kk", "notFound");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(DICTS.kk.notFound.title);
  await page.getByRole("link", { name: DICTS.kk.notFound.back }).click();
  await expectPage(page, "kk", "home");
});

test("T-14 keyboard: skip link and focus after navigation", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test on desktop layout");
  await page.goto(pathFor("en", "home"));
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: DICTS.en.ui.skipToContent });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  await (await navLink(page, "en", "education")).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toBeFocused();
});

test("T-23 bare address: first Tab still reaches the skip link (review R-2)", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test on desktop layout");
  await page.goto("/");
  await expect(page).toHaveURL(/\/en\/$/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: DICTS.en.ui.skipToContent })).toBeFocused();
});

test("T-24 malformed #fragment does not break the page (review R-6)", async ({ page }) => {
  const problems = watchErrors(page);
  await page.goto("/en/#%zz");
  await expect(page.locator("h1")).toBeVisible();
  await page.goto("/en/contact#%");
  await expect(page.locator("h1")).toBeVisible();
  expect(problems).toEqual([]);
});

test("T-25 photo gallery: tabs, viewer, arrows and Escape (FR-09)", async ({ page }) => {
  test.skip(PHOTOS.length === 0, "no photos in src/content/photos.ts");
  const ui = DICTS.en.ui;
  await page.goto(pathFor("en", "life"));
  const gallery = page.locator("section[aria-labelledby=gallery-title]");
  await gallery.scrollIntoViewIfNeeded();
  const first = PHOTOS.filter((p) => p.category === PHOTOS[0].category);
  await gallery.locator("button.photo-tile").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(ui.photoCount.replace("{n}", "1").replace("{total}", String(first.length)));
  if (first.length > 1) {
    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText(ui.photoCount.replace("{n}", "2").replace("{total}", String(first.length)));
    await dialog.getByRole("button", { name: ui.photoPrev }).click();
    await expect(dialog).toContainText(ui.photoCount.replace("{n}", "1").replace("{total}", String(first.length)));
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  const tabs = gallery.getByRole("tab");
  if ((await tabs.count()) > 1) {
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(gallery.getByRole("tabpanel").locator("button.photo-tile").first()).toBeVisible();
  }
});

test("T-15 pages load without console errors or failed requests", async ({ page }) => {
  const problems = watchErrors(page);
  for (const lang of LANGS) {
    for (const target of PAGES) {
      await page.goto(pathFor(lang, target));
      await page.waitForLoadState("networkidle");
    }
  }
  expect(problems).toEqual([]);
});

test("T-16 production build has a Content-Security-Policy and no inline scripts", async ({ page }) => {
  await page.goto(pathFor("en", "home"));
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute("content", /script-src 'self'/);
  expect(await page.locator("script:not([src])").count()).toBe(0);
});

test("T-17 page metadata and hreflang links follow the language", async ({ page }) => {
  await page.goto(pathFor("kk", "life"));
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", DICTS.kk.meta.life.description);
  for (const lang of LANGS) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute("href", new RegExp(`${pathFor(lang, "life")}$`));
  }
});
