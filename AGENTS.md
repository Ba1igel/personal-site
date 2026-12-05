# AGENTS.md — instructions for AI coding agents

You are working on the personal website of Baigel Chinaliyev (KBTU, Information Systems).
Read `docs/01-requirements.md` before changing behaviour; requirement IDs (FR-xx, NFR-xx, AC-xx) are stable.

## Scope

- Static React SPA + one PHP endpoint, hosted on InfinityFree free hosting (Apache, PHP 8, no Node.js, `mail()` not used, no SSH).
- Pages: Home, Education, Projects, Beyond code (`life`), Contact, 404. Languages: `kk`, `ru`, `en`, always in the URL.
- Out of scope unless the author asks: login, private areas, photos, analytics, extra languages, a light theme.

## Commands

```
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest unit tests
npm run build      # tsc + vite build → dist/
npm run e2e        # Playwright + axe against the build (Chrome, Edge, mobile Chrome)
npm run check      # everything; must pass before a commit
```

## Conventions

- **Every user-visible string lives in `src/i18n/{kk,ru,en}.ts`.** Never hard-code text in components. Add the key to `types.ts` first; TypeScript will then demand it in all three languages.
- Kazakh is a separate language, not Russian: use Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і). Ask the author to review new Kazakh text.
- Use HeroUI v3 components (`@heroui/react`) for controls and cards. When you use a new HeroUI component, add its CSS import to `src/styles.css` (only used components are imported, DD-03).
- Colours come from CSS variables (`var(--accent)`, `var(--muted)`, …); the theme is dark only.
- Links: same-site links are plain `<a href={pathFor(lang, page)}>`; external links use `ExternalLink` (new tab, `rel="noopener noreferrer"`, translated screen-reader note).
- Accessibility: one `<h1 id="page-title" tabIndex={-1}>` per page, landmarks, visible focus, decorative SVG `aria-hidden`. `npm run e2e` runs axe; zero violations is required.
- Form limits are defined twice, in `src/lib/validation.ts` and `public/contact.php`; a unit test checks they match. Change both.
- TypeScript strict mode; no `any`; no new dependencies without a reason written in the commit message.

## Never

- Invent facts about the author: projects, awards, grades, dates, employers. Every claim must come from the author or a public repository. If unsure, leave the text general and ask.
- Publish a phone number, home address, grades, documents, student ID, e-mail address or the blog link.
- Commit secrets, `.env` files, `public/private/*.jsonl|json|txt`, or hosting passwords.
- Load scripts, fonts or styles from third-party CDNs (CSP is `'self'` only).
- Weaken `.htaccess` (HTTPS redirect, `private/` block, security headers).

## Acceptance criteria

A change is done when:
1. `npm run check` passes (unit tests, type check, build, all e2e tests including axe).
2. The change works in all three languages and at 360 px width.
3. Any new requirement or test is added to `docs/01-requirements.md` and the traceability table in `docs/05-testing.md`.
