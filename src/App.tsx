import { useEffect, useRef } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { I18nProvider } from "./components/I18nContext";
import { DICTS, preferredLang, rememberLang } from "./i18n";
import { applyPageMeta } from "./lib/meta";
import { Contact } from "./pages/Contact";
import { Education } from "./pages/Education";
import { Home } from "./pages/Home";
import { Life } from "./pages/Life";
import { NotFound } from "./pages/NotFound";
import { Projects } from "./pages/Projects";
import { navigate, pathFor, useRoute, type Route } from "./router";

const PAGE_COMPONENTS: Record<Route["page"], () => React.JSX.Element> = {
  home: Home,
  education: Education,
  projects: Projects,
  life: Life,
  contact: Contact,
  notFound: NotFound,
};

/** Element for a URL #fragment; a malformed fragment such as "#%" must not crash the app (review R-6). */
function hashTarget(hash: string): HTMLElement | null {
  if (!hash) return null;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // keep the raw fragment
  }
  return document.getElementById(id);
}

export function App() {
  const { route, pathname, hash } = useRoute();
  const lang = route.lang ?? preferredLang();
  // True while the page is the one the visitor opened (including the "/" → "/en/"
  // redirect): then focus stays at the top of the document, so the first Tab still
  // reaches the skip link (review R-2).
  const initialPage = useRef(true);

  // "/" has no language yet: send the visitor to their language's home page
  useEffect(() => {
    if (route.lang === null && route.page === "home") navigate(pathFor(lang, "home"), { replace: true });
  }, [route.lang, route.page, lang]);

  useEffect(() => {
    if (route.lang) rememberLang(route.lang);
    applyPageMeta(lang, route);
  }, [lang, route]);

  // After a client-side navigation: go to the top (or the #anchor) and move focus
  // to the new page's <h1> so keyboard and screen-reader users know where they are.
  useEffect(() => {
    if (initialPage.current) {
      initialPage.current = route.lang === null && route.page === "home"; // wait for the redirect
      hashTarget(hash)?.scrollIntoView();
      return;
    }
    const target = hashTarget(hash);
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0 });
    document.getElementById("page-title")?.focus({ preventScroll: true });
  }, [pathname, hash]);

  const Page = PAGE_COMPONENTS[route.page];
  const t = DICTS[lang];

  return (
    <I18nProvider lang={lang}>
      <a className="skip-link" href="#main">
        {t.ui.skipToContent}
      </a>
      <Header route={route} />
      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl overflow-x-clip px-4 pt-8 outline-none sm:px-6">
        <div key={pathname} className="page-enter">
          <Page />
        </div>
      </main>
      <Footer />
    </I18nProvider>
  );
}
