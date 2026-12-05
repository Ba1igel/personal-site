# 2. Content, privacy and ethical review

## 2.1 Content inventory (all three languages)

Every text item exists in Kazakh (`src/i18n/kk.ts`), Russian (`src/i18n/ru.ts`) and English (`src/i18n/en.ts`). The three files are typed by one interface (`src/i18n/types.ts`), so the build fails if any language misses an item, and the unit test `tests/unit/i18n.test.ts` fails if an item is empty or still in English.

| Page | Content items | KK | RU | EN | Source of the facts |
|---|---|---|---|---|---|
| All pages | Site name, navigation (5 items), language selector, skip link, menu button labels, footer, page titles and meta descriptions | ✔ | ✔ | ✔ | Author |
| Home | Greeting, name, role, introduction, 2 buttons, 4 quick facts, 4 page teasers, 3 plans | ✔ | ✔ | ✔ | Author; the "8 projects" fact is checked by a unit test against the project list (it replaced "13 public repositories", which would go out of date — review R-9) |
| Education | KBTU programme and year, school, 16 speciality subjects (5 in the current semester, incl. the DevOps elective) with descriptions, coursework note, languages (English B2, Chinese A1) | ✔ | ✔ | ✔ | Author; descriptions of ADS, Web, Cloud checked against the public course repositories |
| Projects | 8 projects (title, description, stack), tools list, note | ✔ | ✔ | ✔ | READMEs and file trees of the linked GitHub repositories |
| Beyond code | 4 sport achievements, photo gallery, blog, code | ✔ | ✔ | ✔ | Author (CMS in streetball, 2× champion of Kazakhstan, Taraz city basketball team and sports school, 6 years of basketball) |
| Contact | Channels, form labels, hints, 5 validation messages, 3 status messages, 4 privacy statements | ✔ | ✔ | ✔ | Author |
| 404 | Title, text, link home | ✔ | ✔ | ✔ | Author |

Technology names (Go, PostgreSQL, Docker…) and repository names (LMS System, URL Shortener…) are proper names and are intentionally not translated.

### Assets and external items

| Item | Where | Source / owner | Licence |
|---|---|---|---|
| Basketball mark, arrow, menu, close, send, external-link icons | `src/components/icons.tsx`, `public/favicon.svg` | Drawn for this site | MIT (this repository) |
| GitHub mark icon | `src/components/icons.tsx` | GitHub Octicons, "mark-github" | MIT; GitHub logo used only to label a link to GitHub |
| HeroUI v3 components and styles (built on React Aria by Adobe) | npm `@heroui/react`, `@heroui/styles` | HeroUI Inc.; Adobe | Apache-2.0 |
| React, React DOM | npm | Meta | MIT |
| Tailwind CSS | npm | Tailwind Labs | MIT |
| Fonts | — | none downloaded; system font stack | — |
| Photographs (portrait, 7 basketball, 9 life) | `public/photos/` | The author's own photos, taken from his own presentation | Author; processed by `tools/photos.py` (EXIF incl. GPS removed, resized to 640/1600 px WebP) |
| Links to github.com and t.me | Projects, Education, Contact | The author's own public accounts | — |

Full list: `LICENSES.md`.

## 2.2 Classification of personal details

| Detail | Decision | Reason |
|---|---|---|
| Full name | Public | Needed for a personal site |
| University (KBTU), major, year of study | Public | Required by the brief |
| School: No. 48 named after T. Ryskulov, Taraz; graduation year 2024 | Public | Required by the brief; the author agreed |
| Subjects taken | Public | Required; names only |
| Grades, GPA, transcripts | Omitted | Forbidden by the brief |
| Student ID | Omitted from pages and from this public repository | Private identifier; may appear only in the hosting subdomain if the author chooses the teacher's example format |
| Phone number, home address, date of birth | Omitted | Forbidden by the brief; not needed |
| E-mail address | Omitted | Telegram and the form are enough; less spam |
| Telegram username, GitHub username | Public | Professional contact channels chosen by the author |
| Sport title and championships | Public | Author's achievements, stated as told by the author |
| Lifestyle blog | Mentioned, link omitted | Personal content kept apart from the professional page |
| Photos of the author | Public | Requested by the author for the redesign; only processed copies are published, originals stay out of git (`photos/` is ignored); location and camera data removed |
| Information about other people | Minimised | Team project MedBase is named without teammates' names. Three basketball photos show teammates and opponents; no names in captions, screenshots cropped to remove other people's usernames. Residual risk: teammates are recognisable; any photo is removed at once if a person in it asks |
| Visitor messages from the form | Private | Stored in `private/` (403 for the web), read only by the author, deleted within 30 days |
| Visitor IP address | Not stored | Only a one-way code (HMAC-SHA-256 with a server secret and the 10-minute window number) for the rate limit; it cannot be linked to the visitor after its window and is deleted at the next request (fixed after review R-1) |

## 2.3 Privacy and ethical risk assessment

**Oversharing.** A personal site invites too much detail. Each item went through table 2.2; only details needed for the brief are public. Photos only of the author's sport and daily life, with metadata removed; no address, no phone, no grades. The blog link and student ID are left out. Residual risk: name + university + city of school make the author findable, which is the purpose of the site and was accepted by the author.

**Copyright.** All icons are drawn for the site except the GitHub mark (MIT). No fonts or texts are copied from other sites; all photos are the author's own. The design follows the brief's references (minimal, single accent colour) without copying their layouts or code. Third-party code (HeroUI, React, Tailwind) is used under its licence and listed in `LICENSES.md`.

**False claims.** AI assistants tend to "improve" a profile with invented achievements. Rule: every claim must come from the author or a public repository. All eight project descriptions were written from each repository's README and file tree. Sport achievements are written exactly as the author stated them (no invented years or tournament names). Where the author gave no detail, the text stays general (for example, Programming I/II descriptions do not name a language). AGENTS.md repeats the rule for future AI edits.

**Bias in generated text.** Generated text can be one-sided: inflated self-praise in English, unnatural or Russian-influenced Kazakh, gendered wording. Countermeasures: neutral factual tone; the author reviews the Kazakh and Russian texts; a unit test checks that Kazakh texts contain Kazakh-specific letters (to catch Russian text pasted by mistake); the site does not describe other people.

**Account security.** Accounts involved: GitHub, InfinityFree, Telegram. Risks: leaked hosting password, leaked secrets in git, hijacked GitHub. Countermeasures: no passwords or keys in the repository or in the submission (the form needs no secret; the rate-limit salt is generated on the server and ignored by git); unique passwords and two-factor authentication on GitHub and Telegram; FTP not used (upload through the browser File Manager); HTTPS only.

## 2.4 Contact method

Contact uses the author's public Telegram username and GitHub profile, plus a form that does not reveal the author's e-mail or phone. Visitors decide themselves whether to leave a reply address; the field is optional. The privacy statement on the Contact page (all three languages) explains what is stored, who reads it and for how long.
