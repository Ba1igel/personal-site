# 4. Vibe-coded implementation

## 4.1 Tool and workflow

| Item | Value |
|---|---|
| AI coding assistant | Claude Code, desktop app (Code tab), running on the author's Windows 11 laptop |
| Model | Claude Opus 5.5 (`claude-opus-5-5`), shown in the app |
| Vibe-coding platform | Claude Code (agentic coding tool with file, terminal and browser access); free tier of no paid platform was used, nothing was bought |
| Repository | GitHub, `Ba1igel/personal-site` (commits made by the author) |
| Date of generation | 3 December 2026 |

The assistant was given the assignment PDF, the author's facts and preferences, and access to the author's public GitHub repositories. It worked in a loop: plan → write code → run type check and tests → look at the page in a built-in browser → fix → document. The full prompts and responses are in `03_AI_Evidence.pdf`.

## 4.2 Exact initial prompts

The work started from two messages written by the author (in Russian, verbatim, spelling kept; only the student ID is masked because this file is public).

**Prompt 1 (planning), with the assignment PDF attached:**

> софтуар что делать как сделать и какая инфа тебе нкжна что бы сделать эту работу
> мое имя Chinaliyev Baigel id [student ID — removed from the public copy]
> отправить надо кибоэмейлу я сам это сделаю короче это задание другого лектора азимханова а мой лектор это алдамуратов крч вот и ниче не путай еасли такое есть и еще

The assistant answered with a summary of the deliverables, a split of work (what the AI does, what the student must do himself) and a list of 11 questions (full answer in AI Evidence, exchange 1).

**Prompt 2 (requirements input → first version):**

> Чиналиев Байгел
> Informations Systems 3 year
> школу закончил в 24 году город тараз 48 школа имени турара рыскулова
> что за предметы если школьные то напиши базовые и тд если универ то адс датабейсес проогра один прога два сети веб прог клауд компьтинг и тд еще веду блог лайвстайл
> кмс по стритболу двухкратный чемпион кз по стритболу пишу код на голанге 6 лет занимался баскетом
> да пиши те кто на гитхабе
> собираюсь строить карьеру в айти попробовать мл точнее комп вижн
> telegram Bakajanaia мой гитхаб
> темный дизай и используй хиро юай на полный вторник с 4 до 7 вечера лекции
> используй сваггер юай или хирро юай на свое усмотрение и что будет красивее
> сделай все сам по братски

**Context engineering.** The prompt alone is vague; the assistant was given (and gathered) context instead of guessing:
- the assignment PDF (54 slides: tasks T1–T8, required content, submission package, definition of done);
- the author's facts above, plus the decision rules "truthful information only" and "no private identifiers";
- the list, READMEs and file trees of the author's 13 public GitHub repositories, so every project description is based on real code;
- the HeroUI v3 setup from the author's previous project (MedBase), so the same library and versions were used;
- a project memory note that the author's lecturer is Aldamuratov (the PDF came from another lecturer's group).

"Swagger UI" was considered and rejected: it is a viewer for REST API documentation, not a UI kit for a personal site. HeroUI v3 was chosen (DD-03).

## 4.3 First usable output

The first usable version was produced in iteration 1 the same day: all five pages and the 404 page in three languages, routing, language switching, the contact form and animations. Type check passed on the first run. Screenshot of the first rendered page:

![First usable output, English home page](screenshots/iteration-1/first-output-en-home.jpg)

Problems visible in the first output, found by reviewing screenshots:

| Defect | Evidence | Fix |
|---|---|---|
| DEF-01 Form fields invisible: field background equals the card background in the dark theme | ![](screenshots/iteration-1/DEF-01-invisible-inputs-kk-contact.jpg) | `variant="secondary"` on Input and TextArea (fields inside a surface) |
| DEF-02 On a 375 px phone the header was too crowded, "ENG" wrapped into "EN G" | ![](screenshots/iteration-1/DEF-02-eng-wraps-mobile.jpg) | Name hidden visually on small screens (kept for screen readers), `whitespace-nowrap` on language links |

## 4.4 Code structure

- **Semantic HTML:** `header`, `nav` (main and language navigation with translated labels), `main`, `section` with `aria-labelledby`, `footer`, lists for cards, `ol` for the timeline and plans, one `h1` per page, ordered headings.
- **Maintainable CSS:** Tailwind utility classes on elements, theme colours only through CSS variables, one small `styles.css` for global rules (background, focus ring, skip link, animations with a reduced-motion switch).
- **JavaScript (TypeScript, strict):** small modules with one job each (router, i18n, meta, validation, API call); pages contain only layout.
- **PHP:** one endpoint, `contact.php`, with no dependencies.
- **Content separate from presentation:** texts in `src/i18n/*.ts`, data in `src/content/*.ts`; pages do not contain user-facing strings.

## 4.5 Inspection and clean-up of generated code

| Check | Result |
|---|---|
| Unused code | TypeScript `noUnusedLocals` / `noUnusedParameters` pass; no unused files |
| Placeholder text | None in the site. `tools/submission.example.json` holds an example ID by design |
| Fabricated claims | Every project text compared with its README / file tree; sport and education facts as stated by the author; Programming I/II descriptions kept general because the language used in those courses was not confirmed |
| Untranslated text | A hard-coded English label `aria-label="Stack"` was found in Projects and removed; a unit test now fails on any untranslated string |
| Exposed secrets | None: the form needs no key; the salt is created on the server; `.gitignore` excludes `private/*.json(l)`, `salt.txt`, `.env`, `tools/submission.json` |
| Unnecessary packages | Runtime dependencies are only `react`, `react-dom`, `@heroui/react`, `@heroui/styles`. Dev-only: Vite, TypeScript, Tailwind, Vitest, Playwright, axe, and `marked` + `mermaid` (used only by `tools/build-pdf.mjs` to build the report) |
| Bundle size | Full HeroUI CSS import gave 691 kB of CSS (DEF-03); selective imports: 95 kB (12 kB gzip). JS 409 kB (131 kB gzip) |

## 4.6 Repository and commits

Repository: `https://github.com/Ba1igel/personal-site`. Commits are made by the author in small, meaningful steps (setup → content and i18n → pages → form and PHP → tests → fixes → docs → release tag `v1.0`). `README.md` explains commands and structure; `AGENTS.md` gives AI agents the scope, commands, conventions, "never" rules and acceptance criteria.
