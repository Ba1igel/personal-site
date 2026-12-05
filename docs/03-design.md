# 3. Software design and UML models

## 3.1 Sitemap

Source: [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd)

```mermaid
flowchart TD
  root["/ (redirect to preferred language)"] --> home
  subgraph lang["/{lang}/  — lang = kk | ru | en"]
    home["Home /{lang}/<br/>intro · facts · plans"]
    edu["Education /{lang}/education<br/>KBTU · school · subjects"]
    proj["Projects /{lang}/projects<br/>8 projects · tools"]
    life["Beyond code /{lang}/life<br/>streetball · blog · code"]
    contact["Contact /{lang}/contact<br/>channels · form · privacy"]
    nf["404 /{lang}/anything-else"]
  end
  home --- edu & proj & life & contact
  contact -. "POST JSON" .-> php["/contact.php"]
  php -. "append" .-> priv[("/private/messages.jsonl<br/>403 for the web")]
  proj -. "new tab" .-> gh["github.com/Ba1igel"]
  contact -. "new tab" .-> tg["t.me/Bakajanaia"]
```

Five main pages × three languages = 15 addresses, plus the 404 page. Every page has the same header (name, menu, language selector) and footer (privacy link, source code, GitHub, Telegram), so a visitor is never more than one click from any page or language (NFR-02).

## 3.2 Wireframes (low fidelity)

Desktop, Home and Contact ([`wireframes/desktop.svg`](wireframes/desktop.svg)):

![Desktop wireframe](wireframes/desktop.svg)

Mobile, Home with the menu closed and open ([`wireframes/mobile.svg`](wireframes/mobile.svg)):

![Mobile wireframe](wireframes/mobile.svg)

On desktop the menu is a row of links in the header; below 1024 px it moves behind a menu button, while the language selector stays visible in the header on every screen size, because switching language is the first thing a visitor may need. Card grids go from 4 or 3 columns to 2 and then 1.

## 3.3 Architecture

The site is a **single-page application built to static files**, plus **one PHP file** for the form.

```
Browser ──HTTPS──> InfinityFree (Apache)
                    ├─ index.html, assets/*.js, assets/*.css  (built by Vite from src/)
                    ├─ .htaccess   HTTPS redirect, SPA rewrite, security headers, cache
                    ├─ contact.php validates and stores form messages
                    └─ private/    messages.jsonl, rate.json, salt.txt  (403 for the web)
```

| Layer | Files | Responsibility |
|---|---|---|
| Content | `src/i18n/{kk,ru,en}.ts`, `src/content/*.ts` | All texts per language; language-independent data (project links, stack, subject list) |
| Routing | `src/router.ts` | `/{lang}/{page}` URLs, history API, link interception, Back/Forward |
| Page shell | `src/App.tsx`, `src/components/*` | Header, menu, language selector, footer, focus management, meta tags |
| Pages | `src/pages/*.tsx` | Home, Education, Projects, Life, Contact, NotFound — presentation only |
| Logic | `src/lib/validation.ts`, `contactApi.ts`, `meta.ts` | Form rules, form submission, `<title>`/`lang`/hreflang |
| UI kit | HeroUI v3 (`@heroui/react`) | Accessible Button, Card, Chip, Alert, TextField, Input, TextArea, Label, Description, FieldError |
| Server | `public/contact.php`, `public/.htaccess` | Server-side validation, rate limit, storage; Apache configuration |

**Content is separate from presentation:** pages never contain user-facing text; they read it from the language dictionary through `useI18n()`. Adding a fourth language means adding one file and one entry in `LANGS`.

### Component / class diagram

Source: [`diagrams/class-components.mmd`](diagrams/class-components.mmd)

```mermaid
classDiagram
  direction LR
  class App
  class Router {
    <<module router.ts>>
    +pathFor(lang, page) string
    +parsePath(pathname) Route
    +navigate(path)
    +useRoute()
  }
  class Route {
    +lang: Lang | null
    +page: PageId | notFound
  }
  class I18n {
    <<module i18n/index.ts>>
    +DICTS
    +preferredLang() Lang
  }
  class Dict {
    <<interface>>
  }
  class Meta {
    +applyPageMeta(lang, route)
  }
  class Validation {
    +validateContact(input)
  }
  class ContactApi {
    +sendContact(payload)
  }
  class Header
  class LanguageSwitcher
  class Pages
  class HeroUI {
    <<library>>
  }
  class ContactPhp {
    <<server>>
  }
  App --> Router
  App --> I18n
  App --> Meta
  App *-- Header
  App *-- Pages
  Router ..> Route
  I18n o-- "3" Dict
  Header *-- LanguageSwitcher
  Pages --> HeroUI
  Pages --> Validation
  Pages --> ContactApi
  ContactApi ..> ContactPhp : HTTPS POST
  Validation .. ContactPhp : same limits
```

### Sequence diagram: switching language and sending the form

Source: [`diagrams/sequence-language-and-contact.mmd`](diagrams/sequence-language-and-contact.mmd).

{{mmd:diagrams/sequence-language-and-contact.mmd}}

## 3.4 Navigation

- Links are real `<a href>` elements, so they work with the keyboard, middle-click, "open in new tab" and without JavaScript-aware crawlers. A global click handler turns same-site clicks into `history.pushState` (no full reload).
- The current page is marked with `aria-current="page"`; after a page change the window scrolls to the top and focus moves to the page's `<h1>`, so screen readers announce the new page (AC-11).
- A "skip to main content" link is the first focusable element.
- On narrow screens the menu button has `aria-expanded` and `aria-controls`; Escape or choosing a link closes it.

## 3.5 Language-switching mechanism

1. The language is the first part of the path: `/kk/projects`, `/ru/projects`, `/en/projects`.
2. The selector on every page links to **the same page** in the other two languages (`hreflang`, and `lang` on each link so a screen reader pronounces "Қазақша" in Kazakh).
3. On every page change `applyPageMeta()` sets `<html lang>` (`kk`, `ru`, `en`), the translated `<title>`, meta description, Open Graph title and `<link rel="alternate" hreflang>` for the other languages.
4. The bare address `/` redirects to the language remembered in `localStorage`, else the first supported language in `navigator.languages`, else English (FR-13).
5. Validation messages come from the same dictionary, so the form never shows browser-language messages (`validationBehavior="aria"` turns off native browser bubbles).

## 3.6 Storage approach

| Data | Where | Why |
|---|---|---|
| Texts in three languages | TypeScript files compiled into the JS bundle | Typed, versioned in git, no database needed |
| Chosen language | `localStorage["lang"]` in the visitor's browser | No cookie, nothing on the server |
| Form messages | `private/messages.jsonl` on the server, one JSON object per line | Simple append, readable in the File Manager, no database credentials to protect |
| Rate-limit state | `private/rate.json`: counters for the current 10-minute window only, keyed by HMAC-SHA-256(IP, server secret + window number); older windows dropped on every request (review R-1) | Spam protection without storing IP addresses |
| Salt | `private/salt.txt`, 32 random bytes made on first request | Secret is created on the server, never in git |

## 3.7 Design decisions and trade-offs

**DD-01 — Static SPA with the language in the URL (instead of PHP-rendered pages or a language cookie).**
*Why:* shareable links that always open the same language, a language switch that keeps the page, simple hosting (any static host), fast client-side navigation.
*Trade-off:* pages are rendered by JavaScript, so a browser with JavaScript disabled sees only a short `<noscript>` message with contacts in three languages; search engines that do not run JavaScript see less. Needs an `.htaccess` rewrite so deep links work after reload.

**DD-02 — One typed dictionary file per language (instead of JSON files or an i18n library).**
*Why:* TypeScript makes a missing key a build error, there is no extra dependency, and the content stays separate from the components.
*Trade-off:* a non-programmer cannot edit texts without touching `.ts` files; all languages are in one bundle (about 20 kB of text, acceptable).

**DD-03 — HeroUI v3 with only the needed component styles (instead of the full style bundle or no UI library).**
*Why:* HeroUI gives accessible, keyboard-ready components and a dark theme, which the author already used in the MedBase project. Importing `@heroui/styles` as a whole produced 691 kB of CSS (DEF-03); importing only the ten used components cut it to 95 kB (12 kB gzip), meeting NFR-04. The photo gallery added Tabs and Modal; their styles load only with the gallery's own chunk (`gallery.css`), so every other page still downloads 106 kB of CSS.
*Trade-off:* when a new HeroUI component is used, its CSS line must be added to `src/styles.css` by hand.

**DD-04 — Contact form stored in a private file by PHP (instead of e-mail, a database or a third-party form service).**
*Why:* e-mail from the free plan is limited and would need extra setup; a database adds credentials to protect; third-party form services send visitor data to another company. A file outside the web's reach needs no secrets.
*Trade-off:* the author has to open the File Manager to read messages; no notifications. Mitigated by recommending Telegram for urgent contact.

**DD-05 — No authentication.**
*Why:* nothing private is published, so there is nothing to protect; a cosmetic login earns no credit and adds risk.
*Trade-off:* no private photo area (out of scope, B-13).

## 3.8 Reuse and licences

Reused components: HeroUI v3 (Apache-2.0) with React Aria (Apache-2.0), React (MIT), Tailwind CSS (MIT), the GitHub Octicons mark (MIT). All other code, icons and texts were written for this project. Full table: [`../LICENSES.md`](../LICENSES.md).

## 3.9 Visual design

Dark theme only (author's choice), one accent colour, basketball orange (`oklch(0.74 0.17 52)`), which ties the page to the author's sport. System fonts, generous spacing, cards with soft borders. Animations are subtle (fade-in on scroll, a ball that turns three times and stops) and switch off for visitors who ask for reduced motion. Contrast of text and accent on the dark background passes WCAG AA (checked by axe, T-12).

Final result (local production build, Playwright screenshots; the same set from the live site is in 8.3):

| Desktop | Mobile |
|---|---|
| ![English home, desktop](screenshots/local/desktop-en-home.png) | ![Russian home, mobile](screenshots/local/mobile-ru-home.png) |
| ![Kazakh education, desktop](screenshots/local/desktop-kk-education.png) | ![Kazakh projects with the menu open, mobile](screenshots/local/mobile-kk-menu-open.png) |
| ![Kazakh contact form with validation errors](screenshots/local/desktop-kk-contact-errors.png) | ![English contact page, mobile, full page](screenshots/local/mobile-en-contact.png) |
