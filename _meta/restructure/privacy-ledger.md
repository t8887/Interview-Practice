# Privacy ledger

Counts only; no values. Originals are kept locally in `_meta/private-local/` (git-ignored).

| Category | Action | Lines |
| --- | --- | --- |
| Compensation figures (market bands, targets, offers) | Figure redacted, sentence kept | 121 |
| Candidate IDs, support contact, recruiter name and contact, mailbox address, owner identifiers | Redacted or replaced by a pointer | 7 |
| Bare terms (CTC, LPA), payments and regulatory amounts, Java literals, platform names | Kept and allowlisted with a reason | 77 entries in `_meta/tools/privacy-allowlist.json` |

## Redacted compensation lines per file

| File | Lines |
| --- | --- |
| `12-Company/deloitte/README.md` | 40 |
| `12-Company/citiustech-l1/README.md` | 22 |
| `12-Company/persistent-aws-backend/README.md` | 18 |
| `12-Company/tcs-l2-hr/README.md` | 16 |
| `_meta/REPOSITORY_ANALYSIS.md` | 8 |
| `12-Company/kaiser-permanente/README.md` | 7 |
| `12-Company/coforge-tech-lead/README.md` | 2 |
| `01-JavaScript/02-advanced-senior-level.md` | 1 |
| `12-Company/deloitte/cyber-1-hour-cram.md` | 1 |
| `12-Company/hcltech-mern/README.md` | 1 |
| `12-Company/particle41/08-team-lead-manager-roun-to-reported-versus-predic.md` | 1 |
| `12-Company/setu-health/README.md` | 1 |
| `_meta/MASTER_ROADMAP.md` | 1 |
| `_meta/PRODUCT_COMPANY_READINESS.md` | 1 |
| `12-Company/infosys-l2/README.md` | 1 |

Old commits still contain the original values. Removing them from history needs `git filter-repo --replace-text` and a force-push, which the owner must run; this run does not.
