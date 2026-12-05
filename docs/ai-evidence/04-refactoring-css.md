## Exchange 4 — Refactoring the CSS bundle

**Input (verbatim build output):**

```text
dist/index.html                   1.60 kB │ gzip:   0.79 kB
dist/assets/index-CH92202H.css  695.24 kB │ gzip:  53.98 kB
dist/assets/index-UbyHotEM.js   408.68 kB │ gzip: 130.80 kB

✓ built in 929ms
```

**AI response 1 (verbatim):**

> CSS весит 695 КБ, слишком много. Причина: нет `.gitignore`, и Tailwind сканирует `node_modules`. Исправляю.

**Result of attempt 1 (verbatim):**

```text
dist/index.html                   1.60 kB │ gzip:   0.79 kB
dist/assets/index--Cii4Eos.css  691.24 kB │ gzip:  53.35 kB
dist/assets/index-Ddi0tWNv.js   408.68 kB │ gzip: 130.80 kB
✓ built in 804ms
```

**AI response 2.** The AI read the HeroUI package (`node_modules/@heroui/styles/dist`), found that `@import "@heroui/styles"` pulls in the CSS of every component, and replaced it with the base styles plus the 10 components the site uses (alert, button, card, chip, description, field-error, input, label, textarea, textfield). Result (verbatim):

```text
dist/index.html                   1.60 kB │ gzip:   0.79 kB
dist/assets/index-CKdEPduG.css   95.03 kB │ gzip:  11.82 kB
dist/assets/index-BG96aJwS.js   408.68 kB │ gzip: 130.80 kB
✓ built in 697ms
```

> CSS ужался с 691 до 95 КБ. Запускаю e2e-тесты в Chrome, Edge и мобильном Chrome.

**Evaluation.**
- *The first diagnosis was wrong.* A missing `.gitignore` (Tailwind scanning `node_modules`) was a plausible guess. It saved only 4 kB, so the AI then measured the actual cause instead of guessing again. The `.gitignore` was still needed, so the change stayed.
- *The second fix was right:* 691 kB → 95 kB CSS (12 kB gzip), about 7 times smaller. This is decision DD-03.
- *Checked for regressions:* the full e2e suite and the screenshots in three languages were run again; nothing changed visually. The risk is that a future component must be added to the import list. AGENTS.md says so.
