import type { ReactNode } from "react";

/**
 * The page's single <h1>. tabIndex=-1 lets App move focus here after a
 * client-side navigation, so screen readers announce the new page.
 */
export function PageTitle({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <h1 id="page-title" tabIndex={-1} className="text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="text-gradient">{title}</span>
      </h1>
      {intro && <p className="max-w-2xl text-lg text-[var(--muted)]">{intro}</p>}
      {children}
    </div>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-5 mt-16 scroll-mt-24 text-2xl font-semibold tracking-tight">
      {children}
    </h2>
  );
}
