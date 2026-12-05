# Baigel Chinaliyev — personal website

Trilingual (Kazakh · Russian · English) personal website of a KBTU Information Systems student.
Software Engineering, Teacher-Supervised Individual Study #01 ("Vibe-coded personal website").

- **Live site:** see `submission/04_Demo.txt` (InfinityFree free subdomain, HTTPS)
- **Stack:** React 19 + TypeScript, HeroUI v3, Tailwind CSS v4, Vite; PHP 8 for the contact form
- **Pages:** Home, Education, Projects, Beyond code, Contact, 404 — each in `/kk/`, `/ru/`, `/en/`

## Commands

Requirements: Node.js 20+ and Google Chrome or Microsoft Edge (used by the end-to-end tests).

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Development server at http://localhost:5173 |
| `npm test` | Unit tests (Vitest): translations complete, router, form rules |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the built site at http://localhost:4173 |
| `npm run e2e` | End-to-end tests (Playwright + axe) in Chrome, Edge and mobile Chrome against the build |
| `npm run check` | All of the above in order |
| `BASE_URL=https://… npx playwright test --project=chrome-desktop` | Run the same tests plus the hosting checks against the deployed site |

## Project layout

| Path | Contents |
|---|---|
| `src/i18n/` | All texts: `kk.ts`, `ru.ts`, `en.ts`, typed by `types.ts` |
| `src/content/` | Language-independent data: projects, subjects, links |
| `src/router.ts` | `/{lang}/{page}` routing |
| `src/pages/` | One component per page |
| `src/components/` | Header, language switcher, footer, shared pieces |
| `src/lib/` | Form validation, form submission, page metadata |
| `public/` | `.htaccess`, `contact.php`, `private/` (form storage, blocked from the web), favicon |
| `tests/unit/`, `tests/e2e/` | Vitest and Playwright tests (IDs T-xx match `docs/05-testing.md`) |
| `docs/` | Requirements, ethics, design and UML (Mermaid sources in `docs/diagrams/`), testing, AI workflow, deployment, reflection |
| `AGENTS.md` | Instructions for AI coding agents working on this repository |

## Deployment (InfinityFree)

1. Turn on the free SSL certificate for the subdomain in the InfinityFree dashboard and wait until it is active.
2. `npm run build`.
3. In the File Manager open `htdocs/`, delete the default `index2.html`, and upload **the contents** of `dist/` (including the hidden `.htaccess` and the `private/` folder).
4. Open `https://<subdomain>/` and run the deployed tests (table above).

Details and launch evidence: `docs/08-deployment.md`.

## Licence

Code: MIT (`LICENSE`). Personal texts © 2026 Baigel Chinaliyev. Third-party components: `LICENSES.md`.
