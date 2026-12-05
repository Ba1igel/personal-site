import { Card, Chip } from "@heroui/react";
import { PROJECTS, SKILLS } from "../content/projects";
import { ExternalLink } from "../components/ExternalLink";
import { useI18n } from "../components/I18nContext";
import { ExternalIcon, GitHubIcon } from "../components/icons";
import { PageTitle, SectionTitle } from "../components/PageTitle";
import { Reveal } from "../components/Reveal";

export function Projects() {
  const { t } = useI18n();
  const p = t.projects;

  return (
    <>
      <PageTitle title={p.title} intro={p.intro} />

      <ul className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project, i) => {
          const text = p.items[project.id];
          return (
            <li key={project.id}>
              <Reveal delay={(i % 2) * 80} className="h-full">
                <Card className="h-full transition-colors hover:bg-[var(--surface-secondary)]">
                  <Card.Header className="flex flex-row items-start justify-between gap-3">
                    <Card.Title render={(props) => <h2 {...props} />} className="text-xl">
                      {text.title}
                    </Card.Title>
                    {project.team && (
                      <Chip size="sm" color="success" variant="soft" className="shrink-0">
                        {t.ui.teamProject}
                      </Chip>
                    )}
                  </Card.Header>
                  <Card.Content className="flex flex-col gap-4">
                    <p className="text-[var(--muted)]">{text.text}</p>
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li key={tech}>
                          <Chip size="sm" variant="secondary">
                            {tech}
                          </Chip>
                        </li>
                      ))}
                    </ul>
                    <ExternalLink
                      href={project.repo}
                      className="mt-auto inline-flex w-fit items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
                    >
                      <GitHubIcon size={16} />
                      {t.ui.viewOnGitHub}
                      <span className="sr-only">: {text.title}</span>
                      <ExternalIcon />
                    </ExternalLink>
                  </Card.Content>
                </Card>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm text-[var(--muted)]">{p.note}</p>

      <section aria-labelledby="skills-title">
        <SectionTitle id="skills-title">{p.skillsTitle}</SectionTitle>
        <ul className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li key={skill}>
              <Chip size="lg" variant="soft" color="accent">
                {skill}
              </Chip>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
