## Exchange 6 — Checking a review suggestion by experiment (R-8)

**Prompt (from the reviewer's report, R-8, verbatim):**

> `style-src 'unsafe-inline'` may not be needed: React's `style={{...}}` is applied through the CSSOM, which CSP does not block (uncertain whether HeroUI injects `<style>` tags). […] Try removing `'unsafe-inline'` and run the e2e suite.

**AI response, step 1.** The AI's first draft of the decision said, without checking, that the UI library "sets inline styles for positioning". Before keeping that claim, it wrote (verbatim):

> The doc claims React Aria needs `'unsafe-inline'`. I'll check that by removing it and running the e2e suite:

```text
$ sed -i "s/style-src 'self' 'unsafe-inline'/style-src 'self'/" vite.config.ts && npm run build && npx playwright test --project=chrome-desktop

  2 failed
    [chrome-desktop] › tests\e2e\site.spec.ts:211:1 › T-24 malformed #fragment does not break the page (review R-6)
    [chrome-desktop] › tests\e2e\site.spec.ts:220:1 › T-15 pages load without console errors or failed requests
  6 skipped
  20 passed (57.7s)
```

```text
+   "console: Applying inline style violates the following Content Security Policy directive 'style-src 'self''. Either the 'unsafe-inline' keyword, a hash ('sha256-38RhXrc7EdReTKsOm23ZPOCUgniTUUcjky8QOOrQx6o='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked.",
```

**AI response, step 2 (verbatim):**

> Confirmed: without `'unsafe-inline'`, every page shows CSP violations and T-15 fails. Reverting, and recording this evidence in the doc:

```text
15:    "style-src 'self' 'unsafe-inline'",
  6 skipped
  22 passed (50.6s)
```

**Evaluation.**
- *Two AI claims disagreed:* the reviewer said "probably not needed", and the main agent said "needed". Neither had evidence. A 1-minute experiment settled it: the components inject inline styles, and the strict policy blocks them on every page. The test that caught it (T-15, "no console errors") was written for a different purpose, which shows the value of broad tests.
- *Decision:* `'unsafe-inline'` stays for styles only. Inline scripts stay forbidden (`script-src 'self'`, checked by T-16). The HSTS and `frame-ancestors` parts of R-8 were accepted.
- *Lesson:* a confident sentence in an AI-written document is still a claim. It has to be tested or removed.
