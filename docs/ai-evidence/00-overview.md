# AI Evidence

**Tool:** Claude Code (desktop app, Code tab), model Claude Opus 5.5. A second agent (a read-only sub-agent started from the same tool) did the independent code review.

**What "exact" means here.** Prompts written by the author are copied verbatim, spelling kept. The only change is that the student ID is masked in this public copy. AI answers are copied verbatim from the session transcript. The assistant also ran commands and edited files; where an exchange is made of tool output and code changes, those are copied verbatim too (terminal output, diffs). The author's evaluation of each exchange follows it.

| # | Purpose | Input | Output | Verdict |
|---|---|---|---|---|
| 1 | Planning | Author's first prompt + assignment PDF | Deliverables, split of work, 11 questions | Useful, 2 corrections needed |
| 2 | Requirements → first version | Author's facts and design wishes | Whole site in 3 languages | Worked, 2 visible defects |
| 3 | Debugging with tests | Failing axe-core test output | Fix of the language links (DEF-04) | Correct fix, verified |
| 4 | Refactoring | Build output: 695 kB of CSS | Wrong first diagnosis, then selective imports → 95 kB | Second attempt correct |
| 5 | Agentic review | Review brief | 12 findings R-1…R-12 | 4 real bugs, some suggestions rejected |
| 6 | Verifying a review suggestion | R-8 "try removing `'unsafe-inline'`" | Experiment: strict CSP breaks every page | Suggestion rejected on evidence |
| 7 | Deployment | Deployed URL | Deployed-site tests | See exchange 7 |
