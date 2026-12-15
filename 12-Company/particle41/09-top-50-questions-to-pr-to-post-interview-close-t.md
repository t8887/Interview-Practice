---
title: Top 50 questions to prepare to Post-interview — close the repo gaps
description: 'Part 9 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: Top 50 questions to prepare; Top 15 live-coding problems; Rapid revi…'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 9/9
---

# Top 50 questions to prepare to Post-interview — close the repo gaps

## 43. Top 50 questions to prepare

Ranked by probability. 🔥 almost-certain fundamentals · 🟠 high probability · 🟡 worth preparing.

**🔥 1–20 — do not enter without these**

- [ ] 1. Explain the event loop. Where do microtasks fit?
- [ ] 2. Is Node single-threaded? (§11.1 — answer with the layers.)
- [ ] 3. Predict this output. (setTimeout versus promise versus sync.)
- [ ] 4. What is a closure? Give one from your own code.
- [ ] 5. `Promise.all` versus `allSettled` versus `race` versus `any`.
- [ ] 6. async/await error handling; sequential versus parallel.
- [ ] 7. `this` in the four call forms; arrow functions.
- [ ] 8. Shallow versus deep copy; what the JSON round-trip destroys.
- [ ] 9. `var` versus `let` versus `const`; hoisting and the TDZ.
- [ ] 10. Write debounce. Now throttle. Difference in one line. ✍️
- [ ] 11. Why does a React component re-render, and how do you stop it?
- [ ] 12. `useEffect` dependencies, cleanup, and the stale closure.
- [ ] 13. SQL: second-highest salary, and the naive version's trap.
- [ ] 14. Composite index on `(a,b,c)` — which queries use it?
- [ ] 15. INNER versus LEFT JOIN; when a LEFT JOIN becomes an INNER one.
- [ ] 16. The N+1 problem — three places it appears, and the fix for each.
- [ ] 17. REST verbs, idempotency, and 401 versus 403.
- [ ] 18. JWT structure; signed not encrypted; access versus refresh.
- [ ] 19. Walk me through your main project's architecture.
- [ ] 20. Tell me about yourself.

**🟠 21–38 — high probability**

- [ ] 21. API is fine at 100 users, dies at 10,000. Investigate. (§12.)
- [ ] 22. How do you find a memory leak in Node?
- [ ] 23. Worker threads versus cluster versus child process.
- [ ] 24. Express middleware order and async error handling.
- [ ] 25. CSS: 3×3 grid with three diagonal items. ✍️ 🟢
- [ ] 26. Grid versus Flexbox — when each?
- [ ] 27. `position` values, and why sticky silently fails.
- [ ] 28. MongoDB: embed or reference, and how you decide.
- [ ] 29. Mongo aggregation — why `$match` first?
- [ ] 30. Offset versus cursor pagination, with both failure modes.
- [ ] 31. Query went from 150 ms to 2 s at 20 million rows. (§19.)
- [ ] 32. GraphQL versus REST, and what GraphQL costs you.
- [ ] 33. N+1 in GraphQL resolvers and DataLoader.
- [ ] 34. `interface` versus `type`; `unknown` versus `any`.
- [ ] 35. Unit versus integration tests; what do you mock?
- [ ] 36. Here is an Express endpoint — write tests for five cases. ✍️
- [ ] 37. Two Sum, or longest substring without repeating characters. ✍️
- [ ] 38. Here is broken code — find the bugs. (§25.)

**🟡 39–50 — worth preparing**

- [ ] 39. Lambda versus EC2, and Lambda's real drawbacks.
- [ ] 40. SNS versus SQS versus EventBridge.
- [ ] 41. Make a Node API highly available on AWS.
- [ ] 42. Design a rate limiter. What happens when Redis is down?
- [ ] 43. Design a notification system. (**Yours — lead with it.**)
- [ ] 44. Review this code — what problems do you see? (§26.)
- [ ] 45. How do you validate AI-generated code? (§29.)
- [ ] 46. SOLID, or one design pattern you have actually used.
- [ ] 47. Transactions, ACID, isolation levels.
- [ ] 48. Promise concurrency limiter. ✍️
- [ ] 49. Tell me about a disagreement with an engineer. (ELITE — Teamwork.)
- [ ] 50. Why Particle41? And what do we do?

---

## 44. Top 15 live-coding problems

The shortlist to type in the last 48 hours. **Type them. Do not read them.**

- [ ] 1. **Two Sum** — §17 P1
- [ ] 2. **Longest substring without repeating characters** — §17 P2
- [ ] 3. **Valid parentheses** — §17 P3
- [ ] 4. **Frequency counter / group anagrams** — §17 P5, P10
- [ ] 5. **Array/object transformation — group and aggregate** — §37 B3 _(the most realistic full-stack task on this list)_
- [ ] 6. **Debounce** — §17 P13
- [ ] 7. **Throttle** — §17 P14
- [ ] 8. **Promise concurrency limiter** — §17 P15 _(the strongest senior signal)_
- [ ] 9. **Retry with exponential backoff** — §17 P16
- [ ] 10. **Flatten a nested array, recursive and iterative** — §17 P11
- [ ] 11. **React: fetch with loading, error, empty, retry** — §15.2 exercise 6
- [ ] 12. **React: searchable list with debounce** — §15.2 exercise 1
- [ ] 13. **CSS: 3×3 grid, three diagonal items, responsive** — §16.2 🟢 _reported_
- [ ] 14. **SQL: top-N per group, and optimise a slow query** — §18.2 problems 6 and 15
- [ ] 15. **Express: find and fix the bugs** — §25 B7, B10, B11

**Adjustment note:** items 12 and 13 rank higher than they would for a generic company, because 🟢 React and CSS layout are the only things directly reported in a Particle41 loop. Item 8 ranks high because 🔵 the role is Node-heavy and it is the single best discriminator between mid and senior.

---

## 45. Rapid revision checklists

### Night before

- [ ] Re-read §1 (red flags) and §7.1 (your three gaps)
- [ ] §9 output quiz — the ones you missed last time only
- [ ] Say the Node architecture answer aloud (§11.1)
- [ ] Say the 10,000-user investigation aloud (§12.2)
- [ ] Write the 3×3 diagonal grid from memory ✍️ 🟢
- [ ] Write debounce and throttle from memory ✍️
- [ ] SQL: second-highest salary, top-N per group, the `NOT IN` NULL trap
- [ ] Composite index leftmost-prefix and ESR
- [ ] JWT: signed not encrypted; access versus refresh; storage trade-off
- [ ] REST: idempotency, 401 versus 403
- [ ] React: why re-renders happen; the stale closure with two fixes
- [ ] Mongo: embed versus reference; `$match` first
- [ ] GraphQL: the honest positioning statement (§22.1)
- [ ] All four projects, two minutes each — **and confirm the search-latency number** ⚠️
- [ ] Tell me about yourself, 60-second version, aloud
- [ ] Why Particle41, and what Particle41 does (§6)
- [ ] Your salary number, decided and rehearsed
- [ ] Three questions to ask, written down (§36)
- [ ] Sleep. A tired brain fails live coding faster than a gap in knowledge does.

### Two hours before

- [ ] Re-read §1 only — nothing new goes in now
- [ ] Say the Node architecture answer aloud, once
- [ ] Say the event-loop ordering rule aloud, once
- [ ] Type debounce once, from blank ✍️
- [ ] Type the 3×3 grid once, from blank ✍️
- [ ] Re-read your own resume, top to bottom
- [ ] Re-read the §31 cross-question matrix — the 🔥 rows
- [ ] Re-read §6.1 company facts and §6.2 the 20-second explanation
- [ ] Re-read the §40 eleven steps and the stuck-phrases
- [ ] Eat something. Low blood sugar reads as slow thinking.
- [ ] Stop revising 30 minutes before. Cramming past this point lowers performance.

### Thirty minutes before

- [ ] **IDE open**, empty folder ready, an untitled `scratch.mjs` already created
- [ ] **`node -v` run in a terminal** — Node working, terminal working, in the same window you will share
- [ ] **Copilot and every AI autocomplete disabled** ⚠️
- [ ] Browser open, one clean window, **all other tabs and windows closed** — you have 20+ company prep folders on this machine
- [ ] Internet connection tested; phone hotspot ready as a fallback
- [ ] Charger plugged in
- [ ] Screen-sharing permissions granted and tested (macOS and Windows both prompt the first time)
- [ ] Microphone and camera tested; notifications and Slack silenced
- [ ] Pen and paper on the desk
- [ ] Printed or open: your resume, and this file's §1 and §6
- [ ] Water within reach; door shut; a calm two minutes before you join

---

## 46. Research sources — evidence ledger

**Read this before trusting any claim in this file.**

| Source | Evidence obtained | Date | Role | Confidence |
|---|---|---|---|---|
| **Greenhouse — Full Stack Javascript & Database Developer** (`job-boards.greenhouse.io/particle41llc/jobs/4484773008`) | ✅ **Fetched live in full.** India, remote. Min 3 yrs; BSc CS; HTML5/CSS3/JS; React or Angular; NextJS, Tailwind, Bootstrap; Node.js ecosystem; REST and GraphQL; MySQL, PostgreSQL, MongoDB; OAuth, JWT; AWS/Azure/GCP; Git; unit and integration tests; performance bottlenecks; Agile; design patterns; **ELITE values verbatim**. **No AI-tool mention** | 2026-09-09 | **Full Stack JS & DB — the target role** | 🔵 **Highest — primary source** |
| **Built In — Full Stack Javascript Developer** (`builtin.com/job/full-stack-javascript-developer/3959493`) | ✅ **Fetched live.** Longer responsibility list corroborating the above, adding OpenAPI documentation, sprint planning, standups, mentoring juniors. **Listing marked removed 27 Jan 2026.** **No AI-tool mention** | 2026-09-09 | Full Stack JS (adjacent, now closed) | 🔵 High — corroborating, slightly stale |
| **particle41.com** | ✅ **Fetched live.** AI & software development consulting; managed engineering capacity; services list; founder Ben Johnson, five exits; Frisco TX; senior-only staffing; healthcare, fintech, logistics, SaaS; **"Agentic Software Factory"** — engineers direct AI agents and review outputs; no equity, no lock-in, client owns IP | 2026-09-09 | Company | ✅ **Verified — official** |
| **Greenhouse job board index** | ✅ **Fetched live.** ~26 openings; India-remote for most software roles; separate .NET, Frontend, Python, QA, AI Engineer, Data Engineer, DevOps postings; a Pune hybrid role appears in the listing | 2026-09-09 | All roles | ✅ Verified |
| **Glassdoor — Particle41 interviews** | ⚠️ **DIRECT FETCH BLOCKED — HTTP 403 on two attempts** (`.com` and `.co.in`). Evidence below is from **search-result summaries only**, not the raw posts: process shape (HR screen → technical rounds → live coding React/CSS/div positioning/frontend architecture → team lead); one report of HR call → HR head → technical → HR salary, completed in 3 days; ~10–12 reports across **all** titles; 58–60% positive; difficulty 3.0–3.1/5; ~12 days average; QA Analyst and Software Developer rated hardest; one report describing interviewers as arrogant and unprepared | 2026-09-09 | Software Developer, QA, mixed | 🟢 **Reported, but second-hand.** I could not read the original posts. Treat the _shape_ as reliable and any specific wording as approximate |
| **Glassdoor — Particle41 reviews (Pune)** | ⚠️ Same 403 limitation, search summaries only: overall 3.9/5 from 49 reviews; Pune 3.6/5 from 29 reviews; Pune work-life 3/5, D&I 2.9/5, culture 3.2/5, career 3.5/5; 71% of Pune employees would recommend | 2026-09-09 | Company, Pune | 🟡 Medium — aggregate numbers, unverified individually |
| **AmbitionBox** | ❌ **No independently verifiable role-specific Particle41 interview evidence found or accessed.** Searches surfaced no Particle41 interview pages | 2026-09-09 | — | ❌ **No evidence** |
| **Fishbowl** | ❌ **No independently verifiable role-specific Particle41 interview evidence found or accessed.** | 2026-09-09 | — | ❌ **No evidence** |
| **Reddit** | ❌ **No Particle41 interview discussion surfaced** in any search performed | 2026-09-09 | — | ❌ **No evidence** |
| **Scoutify aggregator** | ⚠️ Fetched. Claims "20 interview questions" but **states outright that they mix real candidate reports with questions inferred from job postings**, and lists none. Also gives company facts inconsistent with the official site (calls Particle41 "Enterprise SaaS" and puts the HQ in Pune) | 2026-09-09 | — | 🔴 **Low — not used for any claim in this file** |
| **User-supplied research brief** | The 2026 Data Engineer "expected to open an IDE" report and the older Senior .NET "online coding environment" report came from the task brief, **not from a source I could access**. Used only as directionally corroborating the 🟢 reported live-coding signal | — | Data Engineer, .NET | 🔴 **Unverified — flagged wherever used (§4)** |
| **This repository** | ✅ All project facts, numbers and STAR stories are read from local files: [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md), [capgemini-L2](../capgemini-l2/README.md), [coforge-prep](../coforge-tech-lead/README.md), `_meta/state.json`. **Nothing about your experience is invented** | 2026-09-09 | Candidate | ✅ Verified — with the ⚠️ number conflict flagged in §30.1 |

### 46.1 What this evidence base does not support

Stated plainly, so you do not over-trust this document:

1. **The Full Stack JavaScript interview sequence is not publicly confirmed.** The §3.2 model is an inference from a Software Developer report plus QA reports plus the fact that you have an assessment. Treat every stage below `█████` as a plan, not a fact.
2. **No public report describes a Particle41 _assessment_.** Section 5's format assumptions are mine. **Fill in §5.1 from your invite email.**
3. **The AI-review angle is company positioning, not role evidence.** Neither JD I fetched mentions AI tools at all. §29 is worth preparing because the company sells the model, not because the role's posting asks for it.
4. **The evidence base is roughly ten to twelve interview reports across all job titles.** That is thin. Anything in this file marked 🟠 was generated by me.
5. **Glassdoor was never read directly.** Every 🟢 claim came through search summaries. The process shape recurs across independent summaries, which is why I trust the shape; individual wording may be imprecise.

### 46.2 Recency

| Age | Weight | What falls here |
|---|---|---|
| **2026** | High | Both JDs, the company site, the job board, the Glassdoor aggregate figures |
| **2025** | High | Nothing dated specifically to 2025 was found |
| **2023–2024** | Medium | The Software Developer live-coding report is **undated in the summaries I could read** — ⚠️ its age is unknown, which is a real limitation given it is the most specific evidence in this file |
| **≤2022** | Historical only | The Senior .NET "online coding environment" report |

---

## Post-interview — close the repo gaps

Per CLAUDE.md rule 4, durable knowledge belongs in a topic file, not a company file. After the loop, create these three, in this order:

1. **`04-React/10-css-layout-fundamentals.md`** — from §16. The largest evidence-weighted gap in the repository, and CSS will come up again at every company.
2. **`03-NodeJS/07-graphql-apis.md`** — from §22. Currently three mentions repo-wide.
3. **`03-NodeJS/08-testing-jest-supertest.md`** — from §24. Already listed as planned in `_meta/state.json` and still unwritten.

Then add a row for Particle41 to [12-Company/INDEX.md](../README.md), log every problem you solved into [16-DSA-Practice/LOG.md](../../16-DSA-Practice/LOG.md), and record the actual interview questions here in a new section so the next candidate-you has 🟢 evidence instead of 🟠 predictions.

---

_Built 2026-09-09. Evidence classified per §2. Sources and their limits in §46. Nothing about Onkar's experience is invented — every project fact traces to a file in this repository, and the one internal inconsistency found is flagged in §30.1 rather than smoothed over._

<!-- nav:start -->

---

[← Previous](./08-team-lead-manager-roun-to-reported-versus-predic.md) · [Folder index](./README.md) · [Next →](./technical-interview-prep.md)

<!-- nav:end -->
