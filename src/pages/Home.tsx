import { Card, Chip, buttonVariants } from "@heroui/react";
import { useI18n } from "../components/I18nContext";
import { BouncingBall } from "../components/Basketball";
import { CourtLines } from "../components/Court";
import { ArrowIcon, BallIcon } from "../components/icons";
import { PORTRAIT, photoSrc } from "../content/photos";
import { Reveal } from "../components/Reveal";
import { SectionTitle } from "../components/PageTitle";
import { pathFor, type PageId } from "../router";

const EXPLORE: Exclude<PageId, "home">[] = ["education", "projects", "life", "contact"];

/** Portrait with sport badges, or the spinning ball when there is no photos/portrait.* yet. */
function HeroVisual() {
  const { t } = useI18n();
  const [cms, champion] = t.life.achievements;
  const badges = (
    <>
      {cms && (
        <Chip variant="soft" color="accent" className="hero-badge absolute -left-3 bottom-10 sm:-left-6">
          {cms.title}
        </Chip>
      )}
      {champion && (
        <Chip variant="soft" color="accent" className="hero-badge absolute -right-2 top-8 sm:-right-5">
          {champion.value} {champion.title}
        </Chip>
      )}
    </>
  );

  if (!PORTRAIT) {
    return (
      <div className="relative mx-auto flex aspect-square w-60 items-center justify-center sm:w-72">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--accent-soft),transparent_70%)]" aria-hidden="true" />
        <div className="absolute inset-6 rounded-full border border-[var(--border)]" aria-hidden="true" />
        <BallIcon size={180} className="ball relative text-[var(--accent)]" />
        {badges}
      </div>
    );
  }
  return (
    <figure className="relative mx-auto w-64 sm:w-80">
      <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle,var(--accent-soft),transparent_70%)] blur-xl" aria-hidden="true" />
      <img
        src={photoSrc("portrait", 640)}
        srcSet={`${photoSrc("portrait", 640)} 640w, ${photoSrc("portrait", 1600)} 1600w`}
        sizes="(min-width: 640px) 320px, 256px"
        width={PORTRAIT.width}
        height={PORTRAIT.height}
        alt={t.home.portraitAlt}
        className="aspect-[4/5] w-full rounded-[2rem] border border-[var(--border)] object-cover object-top shadow-2xl"
      />
      {badges}
      <BouncingBall className="absolute -bottom-5 -right-4 sm:-right-9" />
    </figure>
  );
}

export function Home() {
  const { lang, t } = useI18n();
  const h = t.home;

  return (
    <>
      <section aria-labelledby="page-title" className="relative isolate pt-6 md:pt-12">
        <CourtLines className="court-bg absolute -top-10 left-1/2 -z-10 w-[min(1100px,160vw)] -translate-x-1/2 text-[var(--accent)]" />
        <div className="grid items-center gap-10 md:grid-cols-[1.35fr_1fr]">
          <div className="flex flex-col gap-5">
            <p className="text-lg text-[var(--muted)]">{h.greeting}</p>
            <h1 id="page-title" tabIndex={-1} className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              <span className="text-gradient">{h.name}</span>
            </h1>
            <ul className="flex flex-wrap gap-2" aria-label={h.role}>
              {h.role.split(" · ").map((part) => (
                <li key={part}>
                  <Chip variant="soft" color="accent">
                    {part}
                  </Chip>
                </li>
              ))}
            </ul>
            <p className="max-w-2xl text-lg leading-relaxed">{h.intro}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={pathFor(lang, "projects")} className={buttonVariants({ variant: "primary", size: "lg" })}>
                {h.ctaProjects}
                <ArrowIcon />
              </a>
              <a href={pathFor(lang, "contact")} className={buttonVariants({ variant: "secondary", size: "lg" })}>
                {h.ctaContact}
              </a>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section aria-labelledby="facts-title">
        <SectionTitle id="facts-title">{h.factsTitle}</SectionTitle>
        <Reveal>
          <Card className="overflow-hidden p-0">
            {/* Scoreboard: 1 px gaps on a border-coloured background draw the dividers */}
            <ul className="grid grid-cols-2 gap-px bg-[var(--border)] lg:grid-cols-4">
              {h.facts.map((fact) => (
                <li key={fact.label} className="flex flex-col items-center gap-2 bg-[var(--surface)] px-4 py-7 text-center">
                  <span className="scoreboard-digits font-mono text-4xl font-bold sm:text-5xl">{fact.value}</span>
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">{fact.label}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </section>

      <section aria-labelledby="explore-title">
        <SectionTitle id="explore-title">{h.exploreTitle}</SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2">
          {EXPLORE.map((page, i) => (
            <li key={page}>
              <Reveal delay={i * 80} className="h-full">
                <a
                  href={pathFor(lang, page)}
                  className="group block h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]"
                >
                  <span className="flex items-center justify-between text-lg font-semibold">
                    {t.nav[page]}
                    <ArrowIcon className="text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
                  </span>
                  <span className="mt-2 block text-[var(--muted)]">{h.explore[page]}</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="plans-title">
        <SectionTitle id="plans-title">{h.plansTitle}</SectionTitle>
        <p className="mb-5 text-[var(--muted)]">{h.plansIntro}</p>
        <ol className="grid gap-4 md:grid-cols-3">
          {h.plans.map((plan, i) => (
            <li key={plan.title}>
              <Reveal delay={i * 80} className="h-full">
                <Card className="h-full">
                  <Card.Header>
                    <span className="font-mono text-sm text-[var(--accent)]" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <Card.Title render={(props) => <h3 {...props} />}>{plan.title}</Card.Title>
                  </Card.Header>
                  <Card.Content>
                    <p className="text-[var(--muted)]">{plan.text}</p>
                  </Card.Content>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
