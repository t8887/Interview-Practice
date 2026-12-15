# Restructure v2 ledger

One row per decision. No personal identifiers in this file (public repo).

| # | Phase | Decision | Reason |
| --- | --- | --- | --- |
| 1 | 0 | Branch is `restructure-v2`, not `restructure/v2` | A local branch `restructure` already exists; git cannot nest `restructure/v2` under it, and branches must not be deleted (R5) |
| 2 | 0 | `/Restructure/` (untracked folder holding the prompt and the app spec docs) added to `.git/info/exclude` | Keeps it out of commits and out of the checker; the prompt copy is tracked at `_meta/restructure/PROMPT.md` |
| 3 | 0 | No `wip/pre-restructure-*` snapshot branch | Working tree was clean except the excluded `Restructure/` folder |
