## Exchange 3 — Testing and debugging (axe-core finds DEF-04)

**Input given to the AI (verbatim Playwright output of test T-12, the axe-core WCAG 2.1 AA scan, failing in all three browsers):**

```text
+ Array [
    +   "label-content-name-mismatch: 3 × Elements must have their visible text as part of their accessible name",
    + ]

      174 |       await page.emulateMedia({ reducedMotion: "reduce" }); // all content visible, no fade-in mid-scan
      175 |       const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    > 176 |       expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`), `${lang} ${target}`).toEqual([]);
          |                                                                                                            ^
      177 |     }
      178 |   }
      179 | });
```

**AI response (verbatim code changes in `src/components/LanguageSwitcher.tsx`):**

```diff
                 aria-current={current ? "true" : undefined}
-                aria-label={DICTS[code].langName}
                 onClick
```

```diff
-                {DICTS[code].langShort}
+                {/* Accessible name "ҚАЗ Қазақша": starts with the visible label (WCAG 2.5.3, defect DEF-04) */}
+                {DICTS[code].langShort}
+                <span className="sr-only"> {DICTS[code].langName}</span>
               </a>
```

**Re-run after the fix (verbatim, end of output):**

```text
3 skipped
  60 passed (1.2m)
```

**Evaluation.**
- *The bug was the AI's own.* It had added `aria-label="Қазақша"` to a link that shows "ҚАЗ". A speech-input user who says "click ҚАЗ" would not hit the link (WCAG 2.5.3 Label in Name). I would not have seen this by eye; the automated test did.
- *The fix is right and minimal:* the accessible name now starts with the visible text ("ҚАЗ Қазақша"), and the full name is still read by screen readers.
- *Verified:* T-12 passes on 6 page types × 3 languages × 3 browsers. This is why the test suite includes axe and does not only check that pages open.
