## Exchange 5 — Agentic code review

A second agent was started from the same tool as a separate, read-only reviewer. It did not see the conversation, only the brief below and the repository.

**Prompt (review brief, verbatim):**

````text
You are a senior reviewer. Review the code of a small trilingual personal website against its requirements, security, accessibility and maintainability. Do NOT edit any files; only read and report.

## Repository
C:\Users\donci\tsis01-site (read-only for you)

Repository map:
- src/i18n/{types,en,ru,kk,index}.ts — all texts per language, typed by `Dict`; language detection/storage
- src/content/{projects,subjects}.ts — language-independent data
- src/router.ts — /{lang}/{page} routing with history API and global link-click interception
- src/App.tsx, src/main.tsx — shell, redirect of "/", focus management, page meta
- src/components/{Header,LanguageSwitcher,Footer,ExternalLink,Reveal,PageTitle,icons,I18nContext}.tsx
- src/pages/{Home,Education,Projects,Life,Contact,NotFound}.tsx — HeroUI v3 components
- src/lib/{validation,contactApi,meta}.ts — form rules, POST to /contact.php, <title>/lang/hreflang
- src/styles.css — Tailwind v4 + selective HeroUI CSS imports, dark theme
- public/.htaccess — HTTPS redirect, private/ block, SPA rewrite, security headers
- public/contact.php — server-side validation, honeypot, rate limit by salted IP hash, append to private/messages.jsonl
- public/private/.htaccess — deny all
- vite.config.ts — CSP meta tag injected only into production build
- tests/unit/*.test.ts (Vitest), tests/e2e/*.spec.ts (Playwright + axe)
- docs/01-requirements.md — FR-01..FR-13, NFR-01..NFR-09, AC-01..AC-14
- AGENTS.md — conventions and "never" rules

## Constraints
- Hosting: InfinityFree free plan (Apache, PHP 8.x, no mail(), no SSH, behind a proxy that sets X-Forwarded-Proto). Static files + one PHP file only.
- No authentication by design. No third-party requests (CSP 'self').
- Every user-visible string must exist in kk/ru/en; no fabricated facts about the author.
- Current state: `npm test` (21 unit tests) and `npm run e2e` (60 e2e tests incl. axe WCAG 2.1 AA) all pass.

## What to check
1. Requirements: does the code satisfy FR-01..FR-13 and AC-01..AC-14 in docs/01-requirements.md? Name any gap.
2. Security: contact.php (input handling, rate limit, race conditions, file permissions, error leaks, origin check), .htaccess, CSP, XSS, secrets in repo.
3. Accessibility: semantics, focus management, keyboard, aria usage, language attributes, reduced motion.
4. Maintainability: structure, duplication, typing, dead code, naming.
5. Correctness bugs in router.ts, App.tsx, Contact.tsx, contactApi.ts.

## Output format
Return a numbered list of findings, most important first, at most 12. For each: ID (R-1, R-2…), severity (high/medium/low), file:line, what is wrong, a concrete failure scenario, and a suggested fix. Only report findings you verified by reading the code; mark anything uncertain as "uncertain". End with a one-paragraph overall assessment.
````

**Answer (reviewer agent, verbatim report):**

<div class="verbatim">

#### Review of C:\Users\donci\tsis01-site (read-only, no files edited)

I read every file listed in the repository map plus the tests. There is no git history yet (every file is untracked), so this is a review of the whole working tree. I did not run the tests or the site; every finding comes from reading the code.

1. **R-1 (medium, privacy). `public/contact.php:104-136`, privacy text in `src/i18n/{en,ru,kk}.ts:245`**
   - **What's wrong:** the privacy statement says the IP hash is kept "for up to 10 minutes". In the code, old entries in `rate.json` are only removed (lines 120-125) when the next valid message arrives, after validation. Nothing else ever cleans the file. The salt in `salt.txt` is also never changed, so the same visitor always gets the same hash.
   - **Failure:** a visitor sends the last message of the month. Their hash stays in `private/rate.json` for weeks, until someone else sends a message. The published privacy text (AC-13, NFR-05) is then false.
   - **Fix:** either make the hash useless after the window (base the salt on the time window, e.g. `hash_hmac('sha256', $ip, $secret . intdiv($now, 600))`), or remove old entries on every request, including invalid ones. Or change the statement to say what really happens.

2. **R-2 (medium, accessibility / AC-11). `src/App.tsx:30-32` together with `:41-51`**
   - **What's wrong:** on a visit to `/`, the first round of effects sets `firstRender` to false. Then the redirect (`navigate(..., {replace:true})`) changes `pathname` to `/en/`. The focus effect runs again, scrolls to the top and focuses `#page-title`.
   - **Failure:** someone types the bare domain, the most common way in. Focus starts on the `<h1>`, which shows no outline (`styles.css:54`). The first Tab goes to "See my projects" and skips both the skip link and the header. This breaks AC-11. T-14 does not catch it because it starts at `/en/`.
   - **Fix:** skip the focus move when the path change is the root redirect. For example, have `navigate(..., {replace:true})` set a "no focus" flag, or only move focus when the previous route had a language.

3. **R-3 (medium, security/privacy, race). `public/contact.php:105-110`**
   - **What's wrong:** the salt file is created with a check-then-write pattern (`!is_file` → `file_put_contents`), and the result of the write is not checked. `file_get_contents` reads without a lock.
   - **Failure:**
     - If the write fails (disk quota) or another request reads the file while it is still empty, `$salt` becomes `''`. The stored value is then plain `sha256(IP)`, and every IPv4 address can be recovered from that by brute force.
     - Two first requests at the same time can each write a different salt.
   - **Fix:** create the file with `fopen($saltFile, 'x')` (exclusive create) and check the result. After reading, check that the salt is exactly 64 hex characters; if it is not, answer 500 and store nothing.

4. **R-4 (medium, uncertain: depends on InfinityFree's setup). `public/contact.php:110`**
   - **What's wrong:** the rate limit is keyed on `REMOTE_ADDR`, and the brief says the host sits behind a proxy.
   - **Failure:** if `REMOTE_ADDR` is the proxy's address, every visitor shares one bucket. One spammer then blocks the form for everyone at 3 messages per 10 minutes, site-wide. Separately, an IPv6 client can rotate addresses within its /64 and get around the limit.
   - **Fix:** check on the deployed site what `REMOTE_ADDR` really holds. If it is the proxy, use the header that proxy sets (only that one). Key IPv6 addresses on their /64 prefix.

5. **R-5 (low-medium, information leak). `public/contact.php:12-25`, `:100`, `:107`, `:113`**
   - **What's wrong:** there is no `ini_set('display_errors', '0')`. A failing `mkdir`, `file_put_contents` or `fopen` raises a PHP warning.
   - **Failure:** if `display_errors` is on (uncertain on InfinityFree), the response is HTML like `<b>Warning</b>: fopen(...) in /home/volX_Y/.../htdocs/contact.php`. That leaks the server path and breaks the JSON. The client still shows the generic error, so the leak goes unnoticed.
   - **Fix:** at the top of the file add `ini_set('display_errors','0'); error_reporting(E_ALL);` and log errors instead. Use `@`-free checks that are already in place.

6. **R-6 (low-medium, correctness). `src/App.tsx:44` and `:47`**
   - **What's wrong:** `decodeURIComponent(hash.slice(1))` throws `URIError` when the hash is malformed, e.g. `/en/#%` or `/en/#%zz`. There is no error boundary.
   - **Failure:** the error thrown inside the effect unmounts the React root. Anyone who opens a crafted or mistyped link sees a blank page.
   - **Fix:** wrap the decode in try/catch and fall back to the raw value, or use `CSS.escape` with `querySelector`. Add a top-level error boundary.

7. **R-7 (low, AC-09/FR-08 consistency). `src/lib/contactApi.ts:28-30`, `src/pages/Contact.tsx:39-41`, `public/contact.php:39-47`**
   - **What's wrong:** the server's 400 `{errors:{field:key}}` reply is thrown away and becomes a generic "error". The client and server rules also differ:
     - JS `trim()` removes Unicode whitespace; PHP `trim()` removes only ASCII whitespace.
     - The server removes all Unicode control/format characters (category C, e.g. zero-width characters); the client counts them.
   - **Failure:** a name made only of zero-width characters passes the browser check and fails on the server. The visitor gets "could not be sent" instead of a message next to the field.
   - **Fix:** have `sendContact` return the server's field errors and pass them to `setErrors`. Make the server's `clean()` match the client (or the reverse), and add a unit test with these edge cases.

8. **R-8 (low, security hardening). `vite.config.ts:11-30`, `public/.htaccess:27-38`**
   - **What's wrong:** CSP is only a `<meta>` tag, so `frame-ancestors` cannot be set. There is no `Strict-Transport-Security` header. `style-src 'unsafe-inline'` may not be needed: React's `style={{...}}` is applied through the CSSOM, which CSP does not block (uncertain whether HeroUI injects `<style>` tags).
   - **Failure:** on a first visit over http, someone in the middle can strip the redirect, since there is no HSTS. Inline style injection is allowed.
   - **Fix:** send CSP as a header from `.htaccess`, adding `frame-ancestors 'none'`. Add `Header always set Strict-Transport-Security "max-age=31536000"` once SSL is confirmed. Try removing `'unsafe-inline'` and run the e2e suite.

9. **R-9 (low, requirements/content). `src/pages/Life.tsx`, `src/i18n/en.ts:110`, `src/content/subjects.ts:17`, `src/i18n/en.ts:67`**
   - **FR-09:** it asks for "extracurricular activities". The Life page has sport, the blog note and "writing code", but no extracurricular activities beyond sport.
   - **AC-05 / wording:** the section titled "Completed subjects" includes Software Engineering, which is marked "In progress".
   - **Hard-coded fact:** "13 public repositories" will go out of date and become a wrong claim.
   - **Fix:** ask the author for real activities (do not invent any) or narrow FR-09. Rename the section to "Subjects" (or "Completed and current subjects"). Drop the repository count or make it vaguer.

10. **R-10 (low, accessibility/maintainability consistency).**
    - `src/pages/Contact.tsx:160`: the Telegram link in the error alert is a raw `<a target="_blank">`, not `ExternalLink`. It misses the translated "opens in a new tab" screen-reader note and breaks the AGENTS.md convention.
    - `src/pages/Contact.tsx:132`: repeats `Array.from(...).length` instead of `charLength`.
    - `src/components/LanguageSwitcher.tsx:10`: the `onSwitch` prop is never passed (dead code).
    - `src/components/Footer.tsx:7`: `REPO_URL` lives in a component, while `GITHUB_URL` and `TELEGRAM_*` live in `content/projects.ts`, which is the wrong home for contact data.
    - `src/pages/Home.tsx:23`: the role chips depend on `" · "` appearing in every translation.
    - **Fix:** use `ExternalLink` in the alert; use `charLength`; remove `onSwitch`; move all URLs and handles to a `content/links.ts`; make `home.roles` a `string[]` in `Dict`.

11. **R-11 (low, correctness). `src/router.ts:69-80`, `src/App.tsx:35`**
    - **What's wrong:**
      - `interceptLinkClicks` handles every same-origin link except `.php`.
      - It also drops `url.search`.
      - `rememberLang` runs on every page visit, not only when the visitor picks a language.
    - **Failure:**
      - A future link to `/cv.pdf` or `/favicon.svg` opens the SPA 404 instead of the file.
      - Following a friend's `/ru/...` link quietly replaces the language the visitor chose earlier (AC-04 says "chosen").
    - **Fix:** intercept only paths that `parsePath` recognises as SPA routes (i.e. not ones with a file extension), keep `url.search`, and call `rememberLang` only in the switcher (already done there) and on the root redirect.

12. **R-12 (low, mostly uncertain).**
    - **Soft 404 (`public/.htaccess:22-24`):** every unknown path, including missing `/assets/*`, returns `index.html` with status 200. FR-12 works in the browser, but search engines index the 404 page, and missing scripts come back as HTML. Fix: add `<meta name="robots" content="noindex">` on the 404 page, and keep `/assets/` out of the SPA rewrite so a missing file gets a real 404.
    - **Spinning ball (`src/styles.css:105-107`), uncertain:** it spins forever with no way to pause unless the OS asks for reduced motion. WCAG 2.2.2 (Pause, Stop, Hide) may apply to decorative motion. Fix: stop it after a few turns or add a pause control.

**Overall assessment:** this is a small, clean, well-documented codebase. Texts are strictly typed through `Dict`, the router is short and tested, there are no XSS sinks (no `dangerouslySetInnerHTML`; all text is rendered by React), no third-party requests, and nothing secret is in the tree. `.htaccess` and `private/.htaccess` do what NFR-06 and AC-13/14 require. `contact.php` covers the basics: body size cap, strict JSON, allow-list for `lang`, honeypot, Origin check, locked read-modify-write of the rate file, and append with `LOCK_EX`. The weak points are at the edges:
- the privacy statement promises a 10-minute limit on keeping IP hashes, and the code does not enforce it (R-1);
- the salt and PHP error handling are not robust (R-3, R-5);
- visitors who arrive at the bare domain get the wrong focus on load, which breaks AC-11 on the most common way in (R-2);
- one malformed URL can blank the whole app (R-6).

None of these is critical, and all are cheap to fix. Fixing R-1, R-2 and R-3 is enough to make the requirements traceability claims true. I would also add e2e tests for opening `/` and then pressing Tab, and for a malformed hash.

</div>

**Evaluation.** Each finding was checked against the code before deciding; the full decision table is in the report, section 7.3.

| Decision | Findings | Example |
|---|---|---|
| Accepted (9) | R-2, R-3, R-5, R-6, R-9, R-10, R-12; R-8 and R-11 in part | R-2: the reviewer predicted that opening `/` breaks keyboard focus. Test T-23 was written first and **failed on the old build**, then passed after the fix. The same happened with T-24 for R-6. |
| Corrected (1) | R-1 | Real problem (the privacy text promised more than the code did). Fixed with a window-based HMAC code plus pruning on every request, and the text was rewritten in 3 languages. |
| Rejected (2) | R-4, R-7 (and half of R-11) | R-4's "read the forwarded header" can be faked by any client, which would let spammers skip the limit. |

- *Strength:* it found a privacy problem I had missed and described failure scenarios precisely enough to turn them into tests.
- *Weakness:* it marked its least certain points as "uncertain" (good), but some fixes were too heavy for a one-page personal site (R-7: an error-mapping layer). One suggestion was checked by experiment and turned out wrong for this stack (exchange 6).
