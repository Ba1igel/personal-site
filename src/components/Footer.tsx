import { GITHUB_URL, REPO_URL, TELEGRAM_URL } from "../content/projects";
import { pathFor } from "../router";
import { ExternalLink } from "./ExternalLink";
import { useI18n } from "./I18nContext";
import { GitHubIcon, SendIcon } from "./icons";

export function Footer() {
  const { lang, t } = useI18n();
  const year = 2026;
  return (
    <footer className="mt-24 border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <p>
            © {year} {t.siteName}. {t.ui.footerBuilt}
          </p>
          <p>{t.ui.lastUpdated}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-4">
          <li>
            <a className="hover:text-[var(--foreground)]" href={`${pathFor(lang, "contact")}#privacy`}>
              {t.ui.privacyLink}
            </a>
          </li>
          <li>
            <ExternalLink className="hover:text-[var(--foreground)]" href={REPO_URL}>
              {t.ui.sourceCode}
            </ExternalLink>
          </li>
          <li>
            <ExternalLink className="flex items-center gap-1 hover:text-[var(--foreground)]" href={GITHUB_URL}>
              <GitHubIcon size={18} />
              <span className="sr-only">GitHub</span>
            </ExternalLink>
          </li>
          <li>
            <ExternalLink className="flex items-center gap-1 hover:text-[var(--foreground)]" href={TELEGRAM_URL}>
              <SendIcon size={18} />
              <span className="sr-only">Telegram</span>
            </ExternalLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
