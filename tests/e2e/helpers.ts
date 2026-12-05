import { expect, type Page } from "@playwright/test";
import { DICTS, LANGS, type Lang } from "../../src/i18n";
import { PAGES, pathFor, type PageId } from "../../src/router";

export { DICTS, LANGS, PAGES, pathFor, type Lang, type PageId };

export function expectedTitle(lang: Lang, page: PageId | "notFound"): string {
  const d = DICTS[lang];
  return page === "home" ? d.meta.home.title : `${d.meta[page].title} · ${d.siteName}`;
}

/** Main navigation link; on narrow screens the menu is opened first. */
export async function navLink(page: Page, lang: Lang, target: PageId) {
  const menuButton = page.getByRole("button", { name: DICTS[lang].ui.openMenu });
  if (await menuButton.isVisible()) await menuButton.click();
  return page.getByRole("navigation", { name: DICTS[lang].ui.primaryNav }).getByRole("link", { name: DICTS[lang].nav[target], exact: true }).locator("visible=true");
}

/** Collects console errors and failed requests so a test can assert there were none. */
export function watchErrors(page: Page): string[] {
  const problems: string[] = [];
  page.on("console", (msg) => msg.type() === "error" && problems.push(`console: ${msg.text()}`));
  page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => {
    const reason = req.failure()?.errorText ?? "";
    // The browser cancels requests of a page the test is already leaving (for
    // example the favicon on the slow live host). Missing files still show up
    // as HTTP >= 400 below, other network errors are still reported.
    if (reason === "net::ERR_ABORTED") return;
    problems.push(`requestfailed: ${req.url()} ${reason}`);
  });
  page.on("response", (res) => res.status() >= 400 && problems.push(`HTTP ${res.status()}: ${res.url()}`));
  return problems;
}

export async function expectPage(page: Page, lang: Lang, target: PageId | "notFound") {
  await expect(page).toHaveTitle(expectedTitle(lang, target));
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
  await expect(page.locator("h1")).toHaveCount(1);
}
