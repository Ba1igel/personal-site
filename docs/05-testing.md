# 5. Testing and quality

## 5.1 Test approach

| Level | Tool | What | Where |
|---|---|---|---|
| Static | TypeScript strict (`tsc --noEmit`) | Types, missing translations (every language typed by `Dict`), unused code | `npm run typecheck` |
| Unit | Vitest | Translations complete and translated, language detection, router, form rules, client/server limits match | `tests/unit/` — 22 tests |
| End-to-end | Playwright in Chrome, Edge and mobile Chrome (Pixel 7 emulation) against the production build | Navigation, language switching, responsive layout, links, form, 404, keyboard, console errors, CSP | `tests/e2e/site.spec.ts` — T-01…T-17, T-23, T-24 |
| Accessibility | axe-core 4 (WCAG 2.0/2.1 A and AA rules) inside Playwright | All 6 page types × 3 languages | T-12 |
| Deployed site | Same Playwright suite with `BASE_URL` + hosting checks | HTTPS redirect, deep links after reload, private folder 403, PHP validation, headers | `tests/e2e/deployed.spec.ts` — T-18…T-22 |
| Manual | People | Real use on the author's phone and by another person | 5.5 |

## 5.2 Executed tests

Local results from 5 December 2026 after the basketball redesign and the photo gallery (`npm test`: 22/22; `npm run e2e`: 68 passed, 19 skipped). Each test runs in three browser projects. Skipped by design: T-06 is mobile-only, T-14 and T-23 are desktop-only, and T-18…T-22 run only against the deployed site. Deployed results (5 December 2026, `BASE_URL=https://baigel-projecto.free.nf`, Chrome desktop + mobile Chrome): 54 passed, 1 flaky (T-24 passed on retry after one failed `favicon.svg` request on the free host), 3 skipped by design.

| ID | Test | Category | Chrome | Edge | Mobile Chrome |
|---|---|---|---|---|---|
| U-01…U-05 | Every language has the same keys as English, no empty strings, no untranslated English, Kazakh-specific letters present, every page has title + description | i18n | Pass (Node) | | |
| U-06…U-07 | Language detection: supported codes only; first supported browser language | i18n | Pass | | |
| U-08…U-11 | Router: all 15 paths build/parse; `/`; trailing slash, `index.html`, case; unknown → notFound | navigation | Pass | | |
| U-12…U-16 | Form rules: valid input; required; max lengths; Kazakh letters counted as 1; limits equal to `contact.php` | forms | Pass | | |
| U-17 | The "projects" fact on Home equals the number of listed projects in all languages (review R-9) | content | Pass | | |
| T-01 | Every main page reachable from the menu, in kk, ru, en (title, `lang`, one `h1`, `aria-current`) | navigation | Pass | Pass | Pass |
| T-02 | `/` opens the browser language (ru-RU → /ru/, kk-KZ → /kk/, de-DE → /en/) | language | Pass | Pass | Pass |
| T-03 | Switching language keeps the page and is remembered for `/` | language | Pass | Pass | Pass |
| T-04 | UTF-8 and Kazakh letters render on every Kazakh page | language | Pass | Pass | Pass |
| T-05 | No horizontal scrolling on any page in any language | responsive | Pass | Pass | Pass |
| T-06 | Mobile menu opens (aria-expanded), navigates and closes | responsive | — | — | Pass |
| T-07 | Every internal link on every page opens a real page (≥ 15 unique links) | links | Pass | Pass | Pass |
| T-08 | External links open in a new tab with `rel="noopener"` and point to github.com / t.me | links, security | Pass | Pass | Pass |
| T-09 | Empty form shows errors in the page language, focuses the first field, `aria-invalid`, error disappears when fixed (kk, ru, en) | forms | Pass | Pass | Pass |
| T-10 | Valid message is sent (mocked server), success shown, form cleared, payload correct | forms | Pass | Pass | Pass |
| T-11 | Server error 500, rate limit 429 and network failure each show a message with a Telegram link | error handling | Pass | Pass | Pass |
| T-12 | axe-core: 0 WCAG 2.1 A/AA violations on 6 page types × 3 languages | accessibility | Pass | Pass | Pass |
| T-13 | Unknown address shows the translated 404 page; its link goes home | error handling | Pass | Pass | Pass |
| T-14 | Keyboard: first Tab focuses the skip link → main; after navigation focus is on `h1` | accessibility | Pass | Pass | — |
| T-15 | 15 pages load without console errors, failed requests or HTTP ≥ 400 | assets | Pass | Pass | Pass |
| T-16 | Production build has a CSP meta tag and no inline scripts | security | Pass | Pass | Pass |
| T-17 | Meta description and hreflang links follow the language | language | Pass | Pass | Pass |
| T-23 | Opening the bare address `/`: after the redirect the first Tab reaches the skip link (review R-2; failed before the fix) | accessibility | Pass | Pass | — |
| T-24 | Malformed `#%zz` / `#%` fragment: page still renders, no errors (review R-6; failed before the fix) | error handling | Pass | Pass | Pass |
| T-25 | Photo gallery (FR-09): open a photo, arrow keys and buttons change it, Escape closes, tabs switch Basketball/Life | gallery | Pass | Pass | Pass |
| T-18 | Site served over HTTPS; `http://` redirects to `https://` | deployed | Pass | not run | Pass |
| T-19 | Deep link works after reload on Apache (SPA rewrite) | deployed | Pass | not run | Pass |
| T-20 | `/private/…` is blocked: Apache answers 403, which InfinityFree shows as a redirect to its own 403 page | deployed, security | Pass | not run | Pass |
| T-21 | `contact.php`: GET → 405, invalid POST → 400 with error keys | deployed, security | Pass | not run | Pass |
| T-22 | Security headers sent (`nosniff`, `X-Frame-Options`) | deployed, security | Pass | not run | Pass |

## 5.3 Requirements traceability

| Acceptance criterion | Requirement | Design element | Code | Tests | Result |
|---|---|---|---|---|---|
| AC-01 first screen | FR-01, FR-10 | Home wireframe | `pages/Home.tsx` | T-01, M-01 | Pass |
| AC-02 `/` → browser language | FR-13 | 3.5 step 4 | `i18n/index.ts` `preferredLang`, `App.tsx` | U-06, U-07, T-02 | Pass |
| AC-03 switch keeps page, lang/title | FR-04, FR-05 | 3.5, sequence diagram | `LanguageSwitcher.tsx`, `lib/meta.ts` | T-03, T-17, U-05 | Pass |
| AC-04 language remembered | FR-13 | 3.5 | `rememberLang` | T-03 | Pass |
| AC-05 education and subjects ×3 languages, no grades | FR-02, FR-06 | sitemap | `pages/Education.tsx`, `content/subjects.ts` | T-04, U-01…U-03, M-02 | Pass |
| AC-06 projects with links in new tab | FR-07 | — | `pages/Projects.tsx`, `ExternalLink.tsx` | T-08 | Pass |
| AC-07 360 px, menu button | NFR-01 | mobile wireframe | `Header.tsx` | T-05, T-06, M-03 | Pass |
| AC-08 successful send | FR-08 | sequence diagram | `Contact.tsx`, `contactApi.ts`, `contact.php` | T-10, T-21 | Pass (local, mocked server); T-21 Pass on the deployed site |
| AC-09 validation messages | FR-08, NFR-03 | 3.5 step 5 | `lib/validation.ts` | U-12…U-15, T-09 | Pass |
| AC-10 failure with Telegram link | FR-08 | DD-04 | `contactApi.ts`, `Contact.tsx` | T-11 | Pass |
| AC-11 keyboard, focus, axe | NFR-03 | 3.4 | `App.tsx`, `PageTitle.tsx`, `styles.css` | T-12, T-14, T-23 | Pass |
| AC-12 404 page | FR-12 | sitemap | `pages/NotFound.tsx`, `router.ts` | U-11, T-13 | Pass |
| AC-13 private folder, no IP, privacy text | FR-11, NFR-05 | 3.6 | `contact.php`, `private/.htaccess`, `.htaccess` | U-16, T-20, T-21 | deployed: 08 |
| AC-14 HTTPS and headers | NFR-06 | 3.3 | `.htaccess`, `vite.config.ts` | T-16, T-18, T-22 | Pass (local and deployed) |

Other requirements: NFR-02 (one click) → T-01, T-03; NFR-04 (size, no third-party) → build output on 5 December 2026: CSS 106 kB (14 kB gzip) on every page plus 48 kB (4 kB gzip) loaded only with the gallery; JS 158 kB gzip on every page plus 11 kB gzip for the gallery. **The JS budget (150 kB gzip) is missed by about 5 %** (DEF-11). T-15 (only same-origin requests), CSP `'self'`; NFR-07 → type check + U-01; NFR-08 → T-xx in Chrome and Edge, mobile Chrome; NFR-09 → T-04.

## 5.4 Defects found and corrected

| ID | Found by | Description | Correction | Re-test |
|---|---|---|---|---|
| DEF-01 | Screenshot review (iteration 1) | Form fields invisible on the dark card | `variant="secondary"` for fields | T-09, screenshots |
| DEF-02 | Mobile screenshot (iteration 1) | Header overflow on 375 px: "ENG" wrapped | Name visually hidden on small screens; `whitespace-nowrap` | T-05, T-06 |
| DEF-03 | Build output | 691 kB CSS (all HeroUI components) | Import only 10 used components (DD-03) → 95 kB | build size |
| DEF-04 | axe-core, T-12 (all browsers) | `label-content-name-mismatch`: language links named "Қазақша" while showing "ҚАЗ" (WCAG 2.5.3) | Name = visible text + hidden full name ("ҚАЗ Қазақша") | T-12 Pass |
| DEF-05 | Code inspection | Hard-coded English `aria-label="Stack"` in all languages | Removed | U-03 |
| DEF-06 | Agent review R-1 | Privacy text promised "IP hash kept ≤ 10 min", but old hashes stayed until the next valid message | Window-based HMAC code, pruning on every request, privacy text rewritten (7.3) | code review; T-21 deployed |
| DEF-07 | Agent review R-2 | Opening `/`: focus jumped to the `h1`, first Tab skipped the skip link | Focus kept on the document until the visitor navigates | T-23 |
| DEF-08 | Agent review R-3 | Salt file created check-then-write; an empty salt would store plain `sha256(IP)` | Exclusive create, salt must be 64 hex chars or 500 | code review |
| DEF-09 | Agent review R-6 | `decodeURIComponent` on a malformed `#` blanked the app | Safe decode helper | T-24 |
| DEF-10… | Agent review R-5, R-8…R-12 | See 7.3 | | |
| DEF-11 | Build output after the redesign (5 Dec) | JS 166 kB gzip and CSS 150 kB, both over NFR-04 | Gallery (Tabs, Modal and their CSS) moved to a lazily loaded chunk: CSS back to 106 kB (fixed), JS 158 kB gzip. Lazy-loading the Contact page was tried and made it worse (161 kB), because React Aria's shared code moved to chunks that still load on every page. **Open:** next step is loading only the visitor's language file. | build output |

## 5.5 Manual user testing

Manual testing with at least one other person is done on the deployed site. Script given to the tester (they use their own phone, the author only watches and writes down):

| ID | Task for the tester | Expected |
|---|---|---|
| M-01 | "Open the link. In 10 seconds, tell me who this person is and what he does." | Says: KBTU student, backend (Go) developer, streetball |
| M-02 | "Switch the site to Kazakh and find which school he finished." | Finds School No. 48, Taraz, without help |
| M-03 | "Open the projects and open the code of the URL shortener." | GitHub opens in a new tab |
| M-04 | "Send me a message through the form, first try to send it empty." | Sees errors in the chosen language, then success |
| M-05 | "Turn the phone sideways and back. Anything broken or hard to read?" | No layout problems |

Results (tester, device, date, what went wrong, what was changed) are recorded in `08-deployment.md`, section "User testing".
