import { Card } from "@heroui/react";
import { lazy, Suspense } from "react";
import { useI18n } from "../components/I18nContext";
import { CourtLines } from "../components/Court";
import { PageTitle, SectionTitle } from "../components/PageTitle";
import { Reveal } from "../components/Reveal";

// The gallery (HeroUI Tabs + Modal and their CSS) is a separate chunk, loaded
// only on this page (NFR-04 size budget).
const Gallery = lazy(() => import("../components/Gallery").then((m) => ({ default: m.Gallery })));

export function Life() {
  const { t } = useI18n();
  const l = t.life;

  return (
    <>
      <PageTitle title={l.title} intro={l.intro} />

      <section aria-labelledby="sport-title">
        <SectionTitle id="sport-title">{l.sportTitle}</SectionTitle>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {l.achievements.map((a, i) => (
            <li key={a.title}>
              <Reveal delay={i * 100} className="h-full">
                <Card className="relative h-full overflow-hidden">
                  <CourtLines className="absolute -right-24 -top-6 w-72 text-[var(--accent)] opacity-[0.12]" />
                  <Card.Header>
                    <span className="scoreboard-digits font-mono text-5xl font-bold">{a.value}</span>
                    <Card.Title render={(props) => <h3 {...props} />} className="mt-2 text-lg">
                      {a.title}
                    </Card.Title>
                  </Card.Header>
                  <Card.Content>
                    <p className="text-[var(--muted)]">{a.text}</p>
                  </Card.Content>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Suspense fallback={null}>
        <Gallery />
      </Suspense>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        <Reveal>
          <section aria-labelledby="blog-title" className="h-full">
            <Card className="h-full">
              <Card.Header>
                <Card.Title render={(props) => <h2 {...props} id="blog-title" />} className="text-xl">
                  {l.blogTitle}
                </Card.Title>
              </Card.Header>
              <Card.Content>
                <p className="text-[var(--muted)]">{l.blogText}</p>
              </Card.Content>
            </Card>
          </section>
        </Reveal>
        <Reveal delay={100}>
          <section aria-labelledby="code-title" className="h-full">
            <Card className="h-full">
              <Card.Header>
                <Card.Title render={(props) => <h2 {...props} id="code-title" />} className="text-xl">
                  {l.codeTitle}
                </Card.Title>
              </Card.Header>
              <Card.Content>
                <p className="text-[var(--muted)]">{l.codeText}</p>
                <pre className="mt-4 overflow-x-auto rounded-2xl bg-[var(--background)] p-4 text-sm" aria-hidden="true">
                  <code>
                    <span className="text-[var(--accent)]">func</span> main() {"{"}
                    {"\n"}  fmt.Println(<span className="text-[var(--success)]">"Сәлем, әлем!"</span>)
                    {"\n"}
                    {"}"}
                  </code>
                </pre>
              </Card.Content>
            </Card>
          </section>
        </Reveal>
      </div>
    </>
  );
}
