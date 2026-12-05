# Licences of reused components

The site's own code is under the MIT licence (`LICENSE`). Texts about the author are © 2026 Baigel Chinaliyev.
The production bundle contains these third-party packages (59 runtime packages in `package-lock.json`: 30 MIT, 27 Apache-2.0, 1 BSD-3-Clause, 1 0BSD).

| Component | Version | Licence | Why it is used |
|---|---|---|---|
| @heroui/react | 3.2.8 | Apache-2.0 | Accessible UI components: Button, Card, Chip, Alert, TextField, Input, TextArea, Label, Description, FieldError |
| @heroui/styles | 3.2.8 | Apache-2.0 | Styles and dark theme for those components |
| react-aria-components, @react-aria/* (dependencies of HeroUI) | 1.23.x / 3.x | Apache-2.0 | Keyboard and screen-reader behaviour of the components |
| react, react-dom | 19.3.1 | MIT | UI rendering |
| tailwindcss | 4.3.5 | MIT | Utility CSS (build time) |
| tailwind-variants | 4.0.2 | MIT | Class name variants used by HeroUI |
| GitHub Octicons "mark-github" path | — | MIT | GitHub icon next to repository links |

Development-only tools (not shipped): Vite (MIT), TypeScript (Apache-2.0), Vitest (MIT), Playwright (Apache-2.0), axe-core (MPL-2.0) via @axe-core/playwright.
