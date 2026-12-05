import { Button } from "@heroui/react";
import { useEffect, useId, useState } from "react";
import { PAGES, pathFor, type Route } from "../router";
import { ScrollBall } from "./Basketball";
import { useI18n } from "./I18nContext";
import { BallIcon, CloseIcon, MenuIcon } from "./icons";
import { LanguageSwitcher } from "./LanguageSwitcher";

function NavLinks({ route, onNavigate, vertical = false }: { route: Route; onNavigate?: () => void; vertical?: boolean }) {
  const { lang, t } = useI18n();
  return (
    <ul className={vertical ? "flex flex-col gap-1" : "flex items-center gap-1"}>
      {PAGES.map((page) => {
        const current = route.page === page;
        return (
          <li key={page}>
            <a
              href={pathFor(lang, page)}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
              className={`block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                vertical ? "text-base" : ""
              } ${
                current
                  ? "bg-[var(--accent-soft)] text-[var(--accent-soft-foreground)]"
                  : "text-[var(--muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"
              }`}
            >
              {t.nav[page]}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Header({ route }: { route: Route }) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Close the mobile menu after any navigation and on Escape
  useEffect(() => setOpen(false), [route.page, lang]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_80%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href={pathFor(lang, "home")} className="flex items-center gap-2 font-semibold tracking-tight">
          <BallIcon size={26} className="text-[var(--accent)]" />
          <span className="sr-only sm:not-sr-only">{t.siteName}</span>
        </a>

        <nav aria-label={t.ui.primaryNav} className="hidden lg:block">
          <NavLinks route={route} />
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher route={route} />
          <Button
            isIconOnly
            variant="ghost"
            className="lg:hidden"
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            aria-expanded={open}
            aria-controls={menuId}
            onPress={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </Button>
        </div>
      </div>

      <nav
        id={menuId}
        aria-label={t.ui.primaryNav}
        hidden={!open}
        className="border-t border-[var(--border)] px-4 pb-4 pt-2 lg:hidden"
      >
        <NavLinks route={route} vertical onNavigate={() => setOpen(false)} />
      </nav>
      <ScrollBall />
    </header>
  );
}
