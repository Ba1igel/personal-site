import { buttonVariants } from "@heroui/react";
import { useI18n } from "../components/I18nContext";
import { PageTitle } from "../components/PageTitle";
import { pathFor } from "../router";

export function NotFound() {
  const { lang, t } = useI18n();
  return (
    <div className="flex flex-col items-start gap-6 py-10">
      <p className="font-mono text-7xl font-bold text-[var(--accent)]" aria-hidden="true">
        404
      </p>
      <PageTitle title={t.notFound.title} intro={t.notFound.text} />
      <a href={pathFor(lang, "home")} className={buttonVariants({ variant: "primary" })}>
        {t.notFound.back}
      </a>
    </div>
  );
}
