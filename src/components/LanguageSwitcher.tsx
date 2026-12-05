import { DICTS, HTML_LANG, LANGS, rememberLang } from "../i18n";
import { pathFor, type Route } from "../router";
import { useI18n } from "./I18nContext";

/**
 * Three links to the same page in Kazakh, Russian and English. Links (not buttons)
 * because switching language opens another URL; each carries hreflang and its
 * own lang so screen readers pronounce "Қазақша" in Kazakh.
 */
export function LanguageSwitcher({ route }: { route: Route }) {
  const { lang, t } = useI18n();
  const page = route.page === "notFound" ? "home" : route.page;

  return (
    <nav aria-label={t.ui.languageNav}>
      <ul className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
        {LANGS.map((code) => {
          const current = code === lang;
          return (
            <li key={code}>
              <a
                href={pathFor(code, page)}
                hrefLang={HTML_LANG[code]}
                lang={HTML_LANG[code]}
                aria-current={current ? "true" : undefined}
                onClick={() => rememberLang(code)}
                className={`block min-w-11 whitespace-nowrap rounded-full px-2.5 py-1.5 text-center text-xs font-semibold tracking-wide transition-colors ${
                  current
                    ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                {/* Accessible name "ҚАЗ Қазақша": starts with the visible label (WCAG 2.5.3, defect DEF-04) */}
                {DICTS[code].langShort}
                <span className="sr-only"> {DICTS[code].langName}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
