// A small path router: /{lang}/{page}. The language is part of every URL, so a
// link always opens the same language and switching keeps the current page.
// Links are real <a href> elements; clicks on them are turned into pushState.

import { useEffect, useState } from "react";
import { isLang, type Lang } from "./i18n";

export const PAGES = ["home", "education", "projects", "life", "contact"] as const;
export type PageId = (typeof PAGES)[number];

const SLUGS: Record<PageId, string> = {
  home: "",
  education: "education",
  projects: "projects",
  life: "life",
  contact: "contact",
};

export interface Route {
  /** null when the path has no valid language, e.g. "/" or "/de/". */
  lang: Lang | null;
  page: PageId | "notFound";
}

export function pathFor(lang: Lang, page: PageId): string {
  const slug = SLUGS[page];
  return slug ? `/${lang}/${slug}` : `/${lang}/`;
}

export function parsePath(pathname: string): Route {
  const parts = pathname.split("/").filter(Boolean);
  const [first, second, ...rest] = parts;
  if (!isLang(first)) return { lang: null, page: parts.length === 0 ? "home" : "notFound" };
  if (rest.length > 0) return { lang: first, page: "notFound" };
  if (second === undefined || second === "index.html") return { lang: first, page: "home" };
  const page = PAGES.find((p) => SLUGS[p] === second.toLowerCase());
  return { lang: first, page: page ?? "notFound" };
}

const listeners = new Set<() => void>();

export function navigate(path: string, { replace = false } = {}): void {
  if (path === window.location.pathname + window.location.hash) return;
  if (replace) window.history.replaceState(null, "", path);
  else window.history.pushState(null, "", path);
  listeners.forEach((l) => l());
}

/** Current route; re-renders on pushState navigation and on Back/Forward. */
export function useRoute(): { route: Route; pathname: string; hash: string } {
  const read = () => ({ pathname: window.location.pathname, hash: window.location.hash });
  const [loc, setLoc] = useState(read);
  useEffect(() => {
    const update = () => setLoc(read());
    listeners.add(update);
    window.addEventListener("popstate", update);
    return () => {
      listeners.delete(update);
      window.removeEventListener("popstate", update);
    };
  }, []);
  return { route: parsePath(loc.pathname), ...loc };
}

/**
 * Turn clicks on same-site links into client-side navigation. Links that open
 * in a new tab, downloads and modified clicks (Ctrl, Shift…) keep browser behaviour.
 */
export function interceptLinkClicks(event: MouseEvent): void {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = (event.target as Element | null)?.closest?.("a");
  if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return;
  // Real files (contact.php, favicon.svg, a future cv.pdf) are left to the server (review R-11)
  if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith("/index.html")) return;
  if (url.pathname === window.location.pathname && url.hash) return; // in-page anchor
  event.preventDefault();
  navigate(url.pathname + url.search + url.hash);
}
