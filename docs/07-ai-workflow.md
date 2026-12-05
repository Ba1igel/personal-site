# 7. AI workflow and agentic review

## 7.1 How the AI was used

| Item | Value |
|---|---|
| Tool | Claude Code (desktop app, Code tab) — an agentic assistant that reads and writes files, runs commands and drives a built-in browser |
| Model | Claude Opus 5.5 |
| Reviewer | A second, separate agent (sub-agent started from the same tool, read-only), given only the repository, the requirements and a review brief |
| What the author did himself | Gave the facts and design wishes, checked the texts, decided what to publish, accepted/rejected suggestions, made the commits, created the hosting account, deployed, ran the user test |

The assistant worked in short loops: **plan → change code → type check + tests → screenshot in the browser → fix → write the result in the docs**. Nothing was accepted only because the AI said it works: every change had to pass `npm run check` (type check, 22 unit tests, Playwright e2e in Chrome, Edge and mobile Chrome with axe-core).

## 7.2 Exchange log

The exact prompts and answers are in `03_AI_Evidence.pdf`. Summary:

| # | Purpose | What the AI produced | Evaluation |
|---|---|---|---|
| 1 | Planning | Deliverables list, split "AI does / student must do", 11 questions about content | Useful; it correctly said that hosting sign-up, the user test and the e-mail must be done by the student |
| 2 | Requirements and first version | Requirements, design, all pages in 3 languages, PHP endpoint | First version worked, but had DEF-01 (invisible fields) and DEF-02 (header overflow on 375 px), found on screenshots |
| 3 | Testing / debugging | Playwright + axe suite; axe found DEF-04 (`label-content-name-mismatch`) | Real bug the author would not have noticed by eye; fixed and re-tested |
| 4 | Refactoring | Selective HeroUI CSS imports: 691 kB → 95 kB CSS (DEF-03) | Accepted after the full suite passed again and screenshots looked the same |
| 5 | Agentic code review | 12 findings R-1…R-12 (7.3) | 4 real bugs; some suggestions too heavy for this site |
| 6 | Deployment | Deployment steps, deployed-site tests T-18…T-22 | See 08-deployment.md |

## 7.3 Agentic review

**Set-up.** A separate agent was started with read-only instructions ("Do NOT edit any files"), the repository map, the hosting constraints, the requirement IDs and five review areas (requirements, security, accessibility, maintainability, correctness). It had to give severity, file:line, a failure scenario and a fix, and mark anything it was not sure about as "uncertain". The exact brief and the full report are in `03_AI_Evidence.pdf`, exchange 5.

**Verification rule.** Each finding was checked against the code before deciding. Where possible, a test was written first and seen failing on the old build (T-23 and T-24 both failed before the fix and passed after it).

| Finding | Severity | Summary | Decision | What was done / why |
|---|---|---|---|---|
| R-1 | medium | Privacy text says the IP hash is kept ≤ 10 min, but old hashes are removed only when the next valid message arrives | **Corrected** | The finding was right; its suggested fix was taken only in part. Counters are kept per 10-minute window and keyed by HMAC(IP, secret + window number), so a stored code can no longer be linked to anyone after its window. Old windows are dropped on *every* request, valid or not. The privacy text in all three languages was rewritten to say exactly this. The text was not just shortened to match the old code, because the promise itself was the better behaviour. |
| R-2 | medium | Opening `/` → after the redirect focus jumps to the `h1`; the first Tab skips the skip link (AC-11) | **Accepted** | Focus now stays on the document until the visitor navigates. New test T-23. |
| R-3 | medium | Salt file created with check-then-write; an empty or failed salt would store plain `sha256(IP)` | **Accepted** | `fopen(…, 'x')` exclusive create, result checked; the secret must be 64 hex characters or the request gets 500 and nothing is stored. |
| R-4 | medium, uncertain | If `REMOTE_ADDR` is the proxy's address, all visitors share one rate-limit bucket; suggests reading a forwarded header | **Rejected** | A forwarded header (`X-Forwarded-For`) can be set by any client, so trusting it without knowing the exact proxy would let a spammer bypass the limit by sending a fake header. That is worse than the risk it fixes. The real value of `REMOTE_ADDR` is checked on the deployed site. If the whole site does share one bucket, the effect is only that the form says "too many messages" sooner, and the Telegram link is still shown. Recorded as a residual risk in 6. |
| R-5 | low-medium | No `display_errors=0`; PHP warnings could leak server paths into the JSON | **Accepted** | `ini_set('display_errors', '0')` at the top of `contact.php`; `@` on file calls whose result is checked. |
| R-6 | low-medium | `decodeURIComponent` on a malformed `#%` throws and blanks the app | **Accepted** | Safe decode helper `hashTarget()`. New test T-24. |
| R-7 | low | The server's field errors (400) are not shown next to the fields; trim rules differ for zero-width characters | **Rejected** | The browser checks the same limits first, so a normal visitor never reaches the server's 400. The only case found was a name made only of invisible characters. For that case the visitor still gets a clear "could not be sent" message with the Telegram link. Mapping server errors back to fields would add code paths and tests for a case real visitors do not hit (KISS). |
| R-8 | low | CSP only as `<meta>` (no `frame-ancestors`), no HSTS, `'unsafe-inline'` styles | **Accepted in part** | Added the header `Content-Security-Policy: frame-ancestors 'none'`. Added HSTS, but with a 1-day `max-age` on purpose: a lapsed free certificate must not lock visitors out for a year. `'unsafe-inline'` for styles was kept after a test: without it every page logged "Applying inline style violates the following Content Security Policy directive" and T-15 failed, because the UI components set inline styles. Inline *scripts* stay forbidden. |
| R-9 | low | "Completed subjects" includes an in-progress subject; "13 public repositories" will go out of date; FR-09 "extracurricular" | **Accepted** | Section renamed "Subjects / Предметы / Пәндер". The fact now says "8 projects with open source code", and unit test U-17 checks it against the project list. FR-09 is covered by streetball and the lifestyle blog, both real, so no activities were invented. |
| R-10 | low | Raw `<a target=_blank>` in the error alert; duplicated length code; unused `onSwitch` prop; `REPO_URL` in a component | **Accepted** | `ExternalLink` used (translated "opens in a new tab"), `charLength()` reused, dead prop removed, `REPO_URL` moved to `content/projects.ts`. Kept `home.role` as one string: one translation key is simpler than an array for 3 short words. |
| R-11 | low | Link interception would catch future `/cv.pdf` links and drops `?query`; `rememberLang` on every visit | **Accepted in part** | Links to any path with a file extension and links with `?query` are now left to the browser. **Rejected:** "remember only when the switcher is used". A visitor who follows a Russian link and reads in Russian has in effect chosen Russian, and FR-13 is about where `/` sends a returning visitor. |
| R-12 | low | Soft 404 (missing `/assets/*` returns HTML with 200); endless spinning ball (WCAG 2.2.2) | **Accepted** | The `/assets/` path is excluded from the SPA rewrite, so a missing file gets a real 404. The 404 page gets `<meta name="robots" content="noindex">`. The ball makes 3 slow turns and stops (and does not move at all with reduced motion). |

**Totals (12 findings):** 9 accepted (R-2, R-3, R-5, R-6, R-9, R-10, R-12 in full; R-8 and R-11 in part), 1 corrected (R-1), 2 rejected (R-4, R-7) plus the rejected half of R-11.

**After the fixes:** `npm run typecheck` passes, 22/22 unit tests pass, and 65 e2e runs pass in Chrome, Edge and mobile Chrome (4 runs skipped by design for desktop-only or mobile-only tests). `contact.php` could not be run locally because there is no PHP on the laptop. It was read line by line, and it is tested on the real server by T-21 (see 08).

## 7.4 Context engineering

- **AGENTS.md** in the repository root tells any AI agent the scope, commands, folder rules, conventions (all texts in `src/i18n`, external links through `ExternalLink`, no third-party requests), the "never" rules (no invented facts, no grades or IDs, no secrets, no new runtime dependency without a reason) and the acceptance criteria. The reviewer used it: R-10 points out a place that broke the `ExternalLink` convention.
- **Requirement IDs everywhere.** Prompts, tests and review findings refer to FR/NFR/AC IDs, so the AI could check its work against them and the traceability table stays true.
- **Facts only from sources.** The project descriptions were made from each repository's README and file tree. Sport and education facts come from the author's own message. When a fact was missing (for example the language used in Programming I/II), the text was kept general instead of guessed.
- **Small, testable steps.** Each request ended with a command that proves the result (`npm run check`, a screenshot, an axe report).

## 7.5 Where the AI was wrong or needed control

- **First output (DEF-01, DEF-02):** the type check passed but the page was not right. Input fields were invisible on the dark card, and the header overflowed on a phone. Only the screenshots showed this.
- **The AI's first accessibility markup failed axe (DEF-04):** it gave the language links an `aria-label` that did not match the visible text.
- **The first CSS import pulled in the whole UI library (DEF-03):** 691 kB, about 7 times more than needed.
- **The privacy statement promised more than the code did (R-1):** the first agent wrote both, and only the second agent noticed the mismatch. This is the strongest argument for an independent review.
- **Suggestions that were technically "safer" but wrong for this context were rejected:** R-4, R-7 and part of R-11.
