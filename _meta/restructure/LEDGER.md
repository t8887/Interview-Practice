# Restructure v2 ledger

One row per decision. No personal identifiers in this file (public repo).

| # | Phase | Decision | Reason |
| --- | --- | --- | --- |
| 1 | 0 | Branch is `restructure-v2`, not `restructure/v2` | A local branch `restructure` already exists; git cannot nest `restructure/v2` under it, and branches must not be deleted (R5) |
| 2 | 0 | `/Restructure/` (untracked folder holding the prompt and the app spec docs) added to `.git/info/exclude` | Keeps it out of commits and out of the checker; the prompt copy is tracked at `_meta/restructure/PROMPT.md` |
| 3 | 0 | No `wip/pre-restructure-*` snapshot branch | Working tree was clean except the excluded `Restructure/` folder |
| 4 | 2 | JS puzzles merge allowance of 1060 tokens in allowances.json | Duplicate headings/banner from 06-answers.md and the Puzzle/Problem words in converted headings; verified by counting (773+102+54+pointer lines) |
| 5 | 2 | Baseline is built from tag pre-restructure-v2 and git-ignored | 2.4 MB JSON; reproducible with npm run baseline |
| 6 | 2 | questions.json: healthsystems 29/45 found (16 appended), setu-health 28/45 (17 appended), teksystems-hsbc 42/45 (3 appended); JSON removed | Part 5.5 verification with 90% token-overlap heuristic; appended items may partly duplicate README questions (kept: nothing lost) |
| 7 | 3 | Compensation figures redacted on salary-context lines only; bare CTC/LPA terms, payments amounts and Java literals allowlisted by hash with reasons | Part 11; privacy-scan reports 0 unallowlisted hits |
| 8 | 3 | Allowances for the fingerprint gate are exact per-file token and code-block counts of redacted text | Redaction removes tokens by design; values are not stored |
| 9 | 3 | Old git history still holds the original values | Needs filter-repo and a force-push by the owner (not done here) |
| 10 | 4 | Fixed 5 closing fences written as a fence plus a stray quote in the Capgemini file; the baseline applies the same fix | The broken fences swallowed later questions and mis-rendered on GitHub; no tokens change |
