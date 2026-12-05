import type { ReactNode } from "react";
import { useI18n } from "./I18nContext";

/** Link to another site: new tab, no opener, and a screen-reader note in the current language. */
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const { t } = useI18n();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> ({t.ui.opensInNewTab})</span>
    </a>
  );
}
