// Keeps <html lang>, <title>, the meta description and hreflang links in step
// with the current language and page (FR-05, NFR-03).

import { DICTS, HTML_LANG, LANGS, type Lang } from "../i18n";
import { pathFor, type Route } from "../router";

function setMeta(selector: string, create: () => HTMLElement, attr: string, value: string): void {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function applyPageMeta(lang: Lang, route: Route): void {
  const dict = DICTS[lang];
  const meta = dict.meta[route.page];
  document.documentElement.lang = HTML_LANG[lang];
  document.title = route.page === "home" ? meta.title : `${meta.title} · ${dict.siteName}`;

  setMeta('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }), "content", meta.description);
  setMeta('meta[property="og:title"]', () => {
    const m = document.createElement("meta");
    m.setAttribute("property", "og:title");
    return m;
  }, "content", document.title);
  setMeta('meta[property="og:description"]', () => {
    const m = document.createElement("meta");
    m.setAttribute("property", "og:description");
    return m;
  }, "content", meta.description);

  // The 404 page is served with status 200 by the SPA fallback: keep it out of search results (review R-12)
  document.head.querySelector('meta[name="robots"]')?.remove();
  if (route.page === "notFound") {
    document.head.appendChild(Object.assign(document.createElement("meta"), { name: "robots", content: "noindex" }));
  }

  // hreflang alternates: the same page in the other languages
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.remove());
  if (route.page !== "notFound") {
    for (const other of LANGS) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = HTML_LANG[other];
      link.href = new URL(pathFor(other, route.page), window.location.origin).href;
      document.head.appendChild(link);
    }
  }
}
