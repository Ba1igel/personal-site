import { Card } from "@heroui/react";
import { SUBJECT_IDS, SUBJECT_REPOS, SUBJECTS_IN_PROGRESS } from "../content/subjects";
import { ExternalLink } from "../components/ExternalLink";
import { useI18n } from "../components/I18nContext";
import { ExternalIcon } from "../components/icons";
import { PageTitle, SectionTitle } from "../components/PageTitle";
import { Reveal } from "../components/Reveal";

export function Education() {
  const { t } = useI18n();
  const e = t.education;

  const steps = [
    { period: e.university.period, name: e.university.name, sub: e.university.program, text: e.university.text },
    { period: e.school.period, name: e.school.name, sub: null, text: e.school.text },
  ];

  const groups = [
    { id: "subjects-now", title: e.subjectsNowTitle, now: true, ids: SUBJECT_IDS.filter((id) => SUBJECTS_IN_PROGRESS.includes(id)) },
    { id: "subjects-done", title: e.subjectsDoneTitle, now: false, ids: SUBJECT_IDS.filter((id) => !SUBJECTS_IN_PROGRESS.includes(id)) },
  ];

  return (
    <>
      <PageTitle title={e.title} intro={e.intro} />

      <section aria-labelledby="path-title">
        <SectionTitle id="path-title">{e.timelineTitle}</SectionTitle>
        <ol className="relative flex flex-col gap-6 border-l border-[var(--border)] pl-6">
          {steps.map((step, i) => (
            <li key={step.name} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 size-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--background)]"
              />
              <Reveal delay={i * 100}>
                <Card>
                  <Card.Header>
                    <span className="font-mono text-sm text-[var(--accent)]">{step.period}</span>
                    <Card.Title render={(props) => <h3 {...props} />} className="text-xl">
                      {step.name}
                    </Card.Title>
                    {step.sub && <Card.Description>{step.sub}</Card.Description>}
                  </Card.Header>
                  <Card.Content>
                    <p className="text-[var(--muted)]">{step.text}</p>
                  </Card.Content>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="subjects-title">
        <SectionTitle id="subjects-title">{e.subjectsTitle}</SectionTitle>
        <p className="mb-6 text-[var(--muted)]">{e.subjectsIntro}</p>
        {groups.map((group) => (
          <div key={group.id} className="mb-8">
            <h3 id={group.id} className="mb-4 flex items-center gap-2 text-lg font-semibold">
              {group.now && <span aria-hidden="true" className="live-dot" />}
              {group.title}
              <span className="font-mono text-sm text-[var(--muted)]">{group.ids.length}</span>
            </h3>
            <ul aria-labelledby={group.id} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.ids.map((id, i) => {
                const subject = e.subjects[id];
                const repo = SUBJECT_REPOS[id];
                return (
                  <li key={id}>
                    <Reveal delay={(i % 3) * 80} className="h-full">
                      <Card className={`h-full ${group.now ? "ring-1 ring-[color-mix(in_oklab,var(--accent)_40%,transparent)]" : ""}`}>
                        <Card.Header>
                          <Card.Title render={(props) => <h4 {...props} />}>{subject.name}</Card.Title>
                        </Card.Header>
                        <Card.Content className="flex flex-col gap-3">
                          <p className="text-sm text-[var(--muted)]">{subject.text}</p>
                          {repo && (
                            <ExternalLink
                              href={repo}
                              className="mt-auto inline-flex w-fit items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
                            >
                              {t.ui.viewOnGitHub} <span className="sr-only">: {subject.name}</span>
                              <ExternalIcon />
                            </ExternalLink>
                          )}
                        </Card.Content>
                      </Card>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="text-sm text-[var(--muted)]">
          <strong className="text-[var(--foreground)]">{e.courseworkTitle}.</strong> {e.courseworkText}
        </p>
      </section>

      <section aria-labelledby="languages-title">
        <SectionTitle id="languages-title">{e.languagesTitle}</SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2">
          {e.languages.map((l, i) => (
            <li key={l.name}>
              <Reveal delay={i * 80} className="h-full">
                <Card className="h-full flex-row items-center gap-5">
                  <span className="scoreboard-digits w-16 shrink-0 text-center font-mono text-4xl font-bold">{l.level}</span>
                  <div>
                    <h3 className="font-semibold">{l.name}</h3>
                    <p className="text-sm text-[var(--muted)]">{l.note}</p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
