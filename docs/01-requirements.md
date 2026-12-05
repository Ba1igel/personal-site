# 1. Requirements baseline and Agile plan

Project: trilingual personal website of Baigel Chinaliyev (KBTU, Information Systems, 3rd year).
Course: Software Engineering, TSIS #01. IDs below are stable and are used in the design, tests and report.

## 1.1 Target audience and user goals

| Audience | What they want from the site |
|---|---|
| Teachers and university staff | Check education, completed subjects and the engineering process behind the site |
| Recruiters and internship mentors | Understand in under a minute who Baigel is, what he builds and how to contact him |
| Developers and teammates | Open the code of his projects on GitHub |
| Sports community, friends | See streetball achievements and the person behind the code |
| Kazakh-, Russian- and English-speaking visitors | Read everything in their own language, on a phone or a laptop |

## 1.2 Scope

**In scope:** five main pages (Home, Education, Projects, Beyond code, Contact) and a 404 page, each in Kazakh, Russian and English; responsive layout; contact form with a PHP endpoint; privacy statement; deployment on an InfinityFree free subdomain over HTTPS.

**Exclusions (deliberately not built):**
- Authentication and private areas. Optional in the brief; there is no private content to protect, and a login without real access control earns no credit. Not building it removes a whole class of risks (password storage, session theft).
- Photos of other people as the subject. (Changed in iteration 3: the author asked for his own photos; group photos from his own teams are included, see 02.)
- Link to the personal lifestyle blog (kept separate from the professional page).
- Grades, student documents, phone number, home address, student ID on the pages.
- A light theme and extra languages (backlog items B-11, B-12, "Could").

## 1.3 Constraints

- Free InfinityFree hosting and a free subdomain only; nothing may be bought.
- Static files plus PHP; no Node.js on the server, `mail()` is not used, no SSH.
- Deadline 6 December 2026; individual work.
- Must be produced through a documented AI-assisted ("vibe-coding") workflow.
- Must render Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) correctly: UTF-8 end to end.

## 1.4 Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Machine-made Kazakh translation sounds wrong | Medium | High | Author reviews every Kazakh string; unit test fails on untranslated text |
| R-02 | AI invents facts (projects, awards) | Medium | High | Every claim checked against GitHub or the author; "no fabricated claims" rule in AGENTS.md |
| R-03 | Oversharing personal data | Low | High | Classification table in 02-content-privacy-ethics.md; only public items published |
| R-04 | Form spam or abuse | Medium | Low | Server-side validation, honeypot, rate limit by a keyed one-way code of the IP (HMAC, per 10-minute window) |
| R-05 | InfinityFree outage or slow free server | Medium | Medium | Source and build in GitHub; site rebuilds in one command; downtime noted as limitation |
| R-06 | HTTPS redirect loop before SSL is active | Low | High | Deployment steps turn SSL on before uploading .htaccess |
| R-07 | Large bundle on mobile networks | Medium | Medium | Import only used HeroUI CSS (DD-03); size budget NFR-04 |

## 1.5 Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The Home page shows the author's name, role, a short introduction, quick facts and buttons to Projects and Contact. |
| FR-02 | The Education page shows KBTU, the Information Systems major and year of study, and the previous school (School No. 48 named after Turar Ryskulov, Taraz, 2024). |
| FR-03 | A navigation menu with links to all five main pages is present on every page and marks the current page. |
| FR-04 | A language selector (ҚАЗ / РУС / ENG) is on every page; choosing a language opens the same page in that language. The language is part of the URL (`/kk/…`, `/ru/…`, `/en/…`). |
| FR-05 | Each page has its own translated `<title>` and meta description, and `<html lang>` matches the language. |
| FR-06 | The Education page lists completed subjects with short, accurate descriptions and without grades. |
| FR-07 | The Projects page lists projects with a description, technologies and a link to the public repository. |
| FR-08 | The Contact page has a form (name, how to reply, message) that is validated in the browser and on the server and stores messages where the web cannot read them. |
| FR-09 | The "Beyond code" page shows hobbies, sport achievements and extracurricular activities, and a photo gallery (Basketball / Life tabs, full-size viewer with keyboard navigation). |
| FR-10 | The Home page shows future study and career plans. |
| FR-11 | The Contact page shows professional contact links (Telegram, GitHub) and a short privacy statement. |
| FR-12 | An unknown address shows a translated "page not found" page with a link home. |
| FR-13 | Opening the bare address `/` sends the visitor to their remembered language, else their browser language, else English. |

## 1.6 Non-functional requirements

| ID | Quality | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scrolling from 360 px to 1920 px; below 1024 px the menu is behind a menu button. |
| NFR-02 | Usability | Every main page is reachable in one click from every page; language switch is one click and keeps the page. |
| NFR-03 | Accessibility | WCAG 2.1 AA: zero axe-core violations on all pages; full keyboard use; skip link; visible focus; decorative images hidden from screen readers. |
| NFR-04 | Performance | Production CSS ≤ 120 kB (≤ 20 kB gzip), JS ≤ 150 kB gzip; no third-party requests (fonts, CDNs, analytics). |
| NFR-05 | Privacy | No analytics or trackers; no phone, address, grades, documents or IDs; the form does not store IP addresses. |
| NFR-06 | Security | HTTPS only (http redirects); Content-Security-Policy; nosniff and frame-deny headers; server-side input validation; no secrets in the repository; private folder answers 403. |
| NFR-07 | Maintainability | All texts in one file per language, typed by one `Dict` interface so a missing translation fails the build; strict TypeScript; one command runs all tests; README and AGENTS.md describe conventions. |
| NFR-08 | Compatibility | Works in current Chrome and Edge on desktop and Chrome on Android. |
| NFR-09 | Encoding | UTF-8 for HTML, CSS, JS, PHP and stored messages; Kazakh letters display correctly on the deployed site. |

## 1.7 User stories and acceptance criteria

**US-01** As a recruiter, I want to understand who Baigel is from the first screen, so that I can decide whether to read further.
- **AC-01** Given I open the Home page in any language, when it loads, then I see the name, role, a short introduction and links to Projects and Contact without scrolling on a desktop screen.

**US-02** As a Kazakh-, Russian- or English-speaking visitor, I want to read the site in my language, so that I understand everything.
- **AC-02** Given my browser prefers Russian (or Kazakh), when I open `/`, then I am taken to `/ru/` (or `/kk/`); for any other language, to `/en/`.
- **AC-03** Given I am on any page, when I choose another language, then the same page opens in that language with the matching `<html lang>`, title and description.
- **AC-04** Given I have chosen a language, when I later open `/`, then the chosen language opens.

**US-03** As a teacher, I want to see my student's education and subjects, so that I can check the academic background.
- **AC-05** Given I open Education, then I see KBTU, Information Systems, 3rd year, School No. 48 in Taraz (2024) and the list of subjects with descriptions, in all three languages, without grades.

**US-04** As a developer, I want to open the projects' code, so that I can judge the author's skills.
- **AC-06** Given I open Projects, then each project shows a title, a description, technologies and a GitHub link that opens safely in a new tab.

**US-05** As a phone user, I want the site to fit my screen, so that I can read it without zooming.
- **AC-07** Given a screen 360–430 px wide, when I open any page, then there is no horizontal scrolling and the menu opens and closes with a button.

**US-06** As a visitor, I want to leave a message without an e-mail client, so that contacting is quick.
- **AC-08** Given I enter a name and a message of at least 10 characters, when I send, then I see a success message and the form is cleared.
- **AC-09** Given I leave required fields empty or too short, when I send, then error messages in the page's language appear next to the fields and focus moves to the first one.
- **AC-10** Given the server fails, rate-limits me or is unreachable, when I send, then I see a clear error with a Telegram link instead of silence.

**US-07** As a keyboard or screen-reader user, I want to use the site without a mouse, so that it is accessible to me.
- **AC-11** Given I press Tab after the page loads, then the first focus is a "skip to content" link; after a page change, focus moves to the new page's heading; and automated checks find no WCAG 2.1 AA violations.

**US-08** As a visitor with a broken link, I want to find my way, so that I do not leave the site.
- **AC-12** Given I open an address that does not exist, then I see a translated "page not found" page with a link to the home page.

**US-09** As the site owner, I want visitors' data and my server to be protected, so that the site is safe to publish.
- **AC-13** Given someone requests the private folder, then the server answers 403; the stored message contains no IP address; the privacy statement is shown on the Contact page in all three languages.
- **AC-14** Given someone opens the site over `http://`, then they are redirected to `https://`, and the response carries the security headers.

## 1.8 Prioritised backlog

| ID | Item | Priority | Covers | Iteration | Status |
|---|---|---|---|---|---|
| B-01 | Project setup: Vite, React, TypeScript, HeroUI v3, Tailwind v4 | Must | NFR-07 | 1 | Done |
| B-02 | Language files KK/RU/EN typed by one interface; URL router | Must | FR-04, FR-05, FR-13 | 1 | Done |
| B-03 | Pages: Home, Education, Projects, Beyond code, Contact, 404 | Must | FR-01, 02, 06, 07, 09–12 | 1 | Done |
| B-04 | Responsive header, mobile menu, skip link | Must | FR-03, NFR-01, NFR-03 | 1 | Done |
| B-05 | Contact form and `contact.php` with validation and rate limit | Must | FR-08, NFR-06 | 1 | Done |
| B-06 | Unit tests (Vitest) and end-to-end tests (Playwright + axe) | Must | all AC | 2 | Done |
| B-07 | Deployment to InfinityFree with HTTPS, deployed-site tests | Must | AC-13, AC-14 | 2 | See 08-deployment.md |
| B-08 | Reveal-on-scroll and page-enter animations, respecting reduced motion | Should | brief "animations" | 1 | Done |
| B-09 | CSP, security headers, private folder protection | Should | NFR-06 | 2 | Done |
| B-10 | Agentic code review and fixes | Should | Task 7 | 2 | Done |
| B-11 | Light theme toggle | Could | — | — | Not planned |
| B-12 | More languages (e.g. Turkish) | Could | — | — | Not planned |
| B-13 | Login and private photo area | Won't | — | — | Excluded (1.2) |

## 1.9 Iterations and change log

| Iteration | Dates | Goal | What changed afterwards and why |
|---|---|---|---|
| 1 | 3 Dec 2026 | First working version from the requirements: all pages in three languages, form, animations | Self-review of screenshots: form fields were invisible on the dark card (DEF-01) and "ENG" wrapped on a 375 px phone (DEF-02); both fixed. Build showed 691 kB CSS, far over NFR-04 (DEF-03); fixed by importing only used HeroUI styles (DD-03). |
| 2 | 3–5 Dec 2026 | Verification and launch: tests, agent review, security, deployment, documents | axe found the language links' names did not contain their visible text (DEF-04), fixed. Agent review findings handled as recorded in 07-ai-workflow.md. Deployment and deployed-site checks recorded in 08-deployment.md. |

| 3 | 5 Dec 2026 | Author's change request: basketball design, his photos, current semester | Court drawing, scoreboard numbers, bouncing ball and scroll ball; portrait and gallery from the author's own photos (EXIF/GPS removed by `tools/photos.py`); "backend developer (Go)"; speciality subjects split into this semester / completed, languages English B2 and Chinese A1; Taraz city team card. Found and fixed: sideways scroll on phones from the court drawing (T-05 failed), CSS over budget (DEF-11). |

Teacher supervision checkpoints: if a checkpoint gives feedback, it is added to this table as a new row with the change it caused.
