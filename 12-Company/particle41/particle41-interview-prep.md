---
topic: Particle41 — Full Stack JavaScript & Database Developer
level: company-prep
status: active
last_reviewed: 2026-09-09
next_review: night-before-each-round
sources_verified: 2026-09-09 (Greenhouse JD + Built In JD fetched live ✅ · particle41.com fetched live ✅ · Glassdoor DIRECT FETCH BLOCKED 403 — search-snippet evidence only ⚠️ · AmbitionBox / Fishbowl / Reddit — no role-specific Particle41 interview evidence found ❌. Full ledger in §30.)
---

# Particle41 — Full Stack JavaScript & Database Developer — Interview Prep

> **Candidate:** Onkar Sawant · ~6 yrs · Pune · Immediate joiner · Node/TS/React/AWS
> **Current stage:** 🎯 **Assessment received** — this file is cut for that first.
> **Rule of this file:** anything a topic file already covers is a **link, not a restatement**. Only Particle41-specific reasoning, gap-filling, and drills live here. (CLAUDE.md rule 3 + the `/prep-company` contract.)

**Prerequisites (read these first, they are the load-bearing files):**
[03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md) · [01-JavaScript/01-closures-promises-polyfills.md](../../01-JavaScript/01-closures-promises-polyfills.md) · [04-React/01-hooks-deep-dive.md](../../04-React/01-hooks-deep-dive.md) · [06-SQL-MySQL-MongoDB/01-joins-indexing.md](../../06-SQL-MySQL-MongoDB/01-joins-indexing.md)

**Related company files (high reuse):**
[coforge-tech-lead](../coforge-tech-lead/coforge-prep.md) (services-model framing, STAR bank, salary script) · [kaiser-permanente](../kaiser-permanente-node-fullstack.md) (Node full-stack, Mongo, "which req am I in" discipline) · [capgemini-L2](../capgemini-L2-interview-prep.md) (**the deepest UTEC project detail in the repo — your project answers live there**) · [teksystems-hsbc](../teksystems-hsbc/teksystems-hsbc-nodejs-backend.md) (Node backend Q bank) · [tcs-L2-hr](../tcs-L2-hr-preparation.md) (HR/salary) · [metron-security-doselect](../metron-security-doselect-prep.md) (timed online-assessment tactics)

---

## Table of Contents

| # | Section | Why it's there |
|---|---|---|
| [0](#0-how-to-use-this-file) | How to use this file | 3 reading modes by time remaining |
| [1](#1--do-not-enter-the-assessment-without-these) | 🚨 Do not enter without these | Red-flag checklist |
| [2](#2-evidence--confidence-legend) | Evidence & confidence legend | The classification contract |
| [3](#3-the-particle41-interview-process--working-model) | Interview process | Stages + confidence bars |
| [4](#4--assume-every-technical-round-can-become-live-coding) | ⚠️ Live-coding warning | The single biggest behavioural risk |
| [5](#5-the-assessment--highest-priority) | **The assessment** | Priority-ordered prep |
| [6](#6-particle41-company-decode) | Company decode | What they do, why you, ELITE |
| [7](#7-jd--repo-coverage-map) | JD → repo coverage map | **Where your real gaps are** |
| [8](#8-javascript--) | JavaScript 🔥🔥🔥🔥🔥 | Link-first + P41 cut |
| [9](#9-javascript-output-quiz--24-questions) | 24 output questions | Self-quiz, collapsible |
| [10](#10-typescript--) | TypeScript 🔥🔥🔥 | |
| [11](#11-nodejs--) | Node.js 🔥🔥🔥🔥🔥 | Runtime, concurrency, APIs |
| [12](#12-nodejs-performance--the-10000-user-scenario) | Node performance scenario | The scripted answer |
| [13](#13-nodejs-memory-leaks) | Memory leaks | 5 debugging scenarios |
| [14](#14-worker-threads-vs-cluster-vs-child-process) | Worker threads vs cluster | |
| [15](#15-react--) | React 🔥🔥🔥🔥 | 10 live exercises |
| [16](#16-htmlcss--the-reported-round) | **HTML/CSS — the reported round** | ⚠️ **your biggest repo gap** |
| [17](#17-dsa--live-coding--26-problems) | DSA / live coding | 26 problems |
| [18](#18-sql--) | SQL 🔥🔥🔥🔥 | 16 problems + playground |
| [19](#19-database-performance--the-20-million-row-scenario) | DB performance scenario | |
| [20](#20-mongodb--) | MongoDB 🔥🔥🔥 | |
| [21](#21-rest-apis--) | REST APIs 🔥🔥🔥🔥 | |
| [22](#22-graphql--jd-required-repo-gap) | **GraphQL** | ⚠️ **JD-required, repo gap** |
| [23](#23-authentication--security--) | Auth & security 🔥🔥🔥 | |
| [24](#24-testing--jd-required-repo-gap) | **Testing** | ⚠️ **JD-required, repo gap** |
| [25](#25-debugging-round--12-find-the-bug-exercises) | 12 find-the-bug exercises | |
| [26](#26-code-review-round--5-exercises) | 5 code-review exercises | |
| [27](#27-aws--cloud--) | AWS / cloud 🔥🔥🔥 | |
| [28](#28-system-design--) | System design 🔥🔥🔥 | 10 problems |
| [29](#29-ai-assisted-engineering--the-agentic-software-factory-angle) | AI-assisted engineering | The Agentic Software Factory angle |
| [30](#30-project-deep-dive) | Project deep dive | Your 4 real projects |
| [31](#31-resume-cross-question-matrix) | Resume cross-question matrix | |
| [32](#32-tell-me-about-yourself) | Tell me about yourself | 30/60/90s |
| [33](#33-behavioral--the-elite-values) | Behavioral / ELITE | |
| [34](#34-team-lead--manager-round) | Team lead / manager round | |
| [35](#35-hr-round) | HR round | |
| [36](#36-questions-you-should-ask) | Questions you should ask | |
| [37](#37-mock-1--the-assessment) | Mock 1 — assessment | |
| [38](#38-mock-2--technical-round-60-minutes) | Mock 2 — technical round | |
| [39](#39-mock-3--team-lead-round-60-minutes) | Mock 3 — team lead round | |
| [40](#40-live-coding-communication-framework) | Live-coding communication | The 11-step script |
| [41](#41-preparation-priority-matrix) | Priority matrix | |
| [42](#42-reported-versus-predicted-question-bank) | Reported vs predicted bank | |
| [43](#43--top-50-questions-to-prepare) | 🎯 Top 50 questions | |
| [44](#44-top-15-live-coding-problems) | Top 15 coding problems | |
| [45](#45-rapid-revision-checklists) | Rapid revision | Night before / 2h / 30min |
| [46](#46-research-sources--evidence-ledger) | Research sources | **Read this before trusting any claim above** |

---

## 0. How to use this file

| Time left | Read |
|---|---|
| **7+ days** | §7 gap map → close the three ❌ gaps (CSS, GraphQL, backend testing) → §5 → then everything |
| **1–2 days** | §1 → §5 → §9 quiz → §17 top-15 → §30 project answers → §45 |
| **< 2 hours** | §1 → §45 (2-hour list) → §40 live-coding script → §32 tell-me-about-yourself |

**Discipline note (CLAUDE.md rule 1):** having read a section here is **not** evidence you can do it. Every ✍️-marked drill in this file must be *typed and run* before you tick its box. Reading the debounce implementation and writing debounce from a blank file under someone's gaze are different skills, and Particle41's reported loop tests the second one.

---

## 1. 🚨 Do not enter the assessment without these

Non-negotiables. Every one of these is either **🔵 in the official JD** or **🟢 reported by a Particle41 candidate** — none of this list is padding.

**JavaScript core**
- [ ] Event loop: call stack → microtask → macrotask ordering, and Node's phases → [event loop](../../03-NodeJS/01-event-loop.md)
- [ ] Promises: `all` / `allSettled` / `race` / `any` — and what each does on rejection
- [ ] `async`/`await` including error handling and sequential-vs-parallel await
- [ ] Closures — and the `var`-in-a-loop trap
- [ ] `this` binding: method, standalone, arrow, `new`
- [ ] `call` / `apply` / `bind` — and writing your own `bind`
- [ ] Shallow vs deep copy; `structuredClone` vs spread vs `JSON.parse(JSON.stringify())`
- [ ] Debounce and throttle **written from scratch**, no reference ✍️

**Node.js**
- [ ] Node architecture: V8 vs libuv vs the thread pool vs your JS thread — say it without the "single-threaded so it does one thing" cliché
- [ ] Worker threads vs cluster vs child process — when each
- [ ] What actually uses the libuv thread pool (fs, crypto, zlib, dns.lookup — **not** network I/O)
- [ ] Express middleware order, async error handling, centralized error middleware
- [ ] Memory-leak causes and how you'd take a heap snapshot

**React + CSS** 🟢 *reported round*
- [ ] Hooks: `useState`, `useEffect` deps + cleanup, `useMemo`/`useCallback`/`memo`, `useRef`
- [ ] Stale closure in `useEffect` — cause and two fixes
- [ ] Why re-renders happen and how you'd stop an unnecessary one
- [ ] **CSS Grid and Flexbox from memory** — `grid-template-columns`, `grid-area`, `place-items` ✍️
- [ ] `position` relative/absolute/fixed/sticky + stacking context / `z-index`
- [ ] **Build a 3×3 grid with three diagonal items, live, while narrating** (§16) ✍️

**Data**
- [ ] JOIN types and when a LEFT JOIN silently becomes an INNER JOIN
- [ ] Index selectivity, composite-index column order, covering index
- [ ] `EXPLAIN` — read a plan and name the fix
- [ ] Second/Nth highest salary; top-N per group with a window function
- [ ] Mongo: embed vs reference, compound index + ESR rule, `$lookup` cost
- [ ] N+1 — recognise it in code, in an ORM, and in a GraphQL resolver

**APIs & security**
- [ ] REST verb semantics + idempotency + status-code discipline
- [ ] **GraphQL vs REST, resolvers, the N+1 problem, DataLoader** ⚠️ *JD-required, weakest area — §22*
- [ ] JWT structure, access vs refresh, rotation, revocation, where to store tokens
- [ ] OWASP basics: injection (SQL **and** NoSQL), XSS, CSRF, CORS, rate limiting

**You**
- [ ] UTEC / EY Risk.ai / Vkonnect / P&G Olay — 2 minutes each, with numbers (§30)
- [ ] Every line of your resume defensible (§31)
- [ ] What Particle41 does, in 20 seconds (§6)

---

## 2. Evidence & confidence legend

Every claim in this file carries one of these. **If a claim has no badge, treat it as 🟠.**

| Badge | Means | Rule for you |
|---|---|---|
| 🟢 **REPORTED** | Described by an actual Particle41 candidate in a public interview report | Prepare it as if it will recur — but it is *one* data point, not a guarantee |
| 🔵 **OFFICIAL JD** | Written in Particle41's current live job posting | The safest signal in this file. They wrote it; they can ask it |
| 🟡 **HIGH-PROBABILITY** | Multiple weak signals + official responsibilities pointing the same way | Prepare fully; don't assert it to the interviewer as fact |
| 🟠 **PREDICTED** | Generated by me because it follows logically from the role and your level | Good practice material. Zero evidential weight |
| 🔴 **LOW-CONFIDENCE** | Old, isolated, different-role, aggregator-sourced, or unverifiable | Read once. Do not build your prep around it |

**What this file will never say:** *"Particle41 definitely asks X."* The public evidence base is roughly **10–12 submitted interview reports across all job titles**, most of them **not** for Full Stack JavaScript. That is a thin base and I am treating it as thin.

**Recency weighting (§46 has the dated ledger):**

```
2026        → High relevance          (weight heaviest)
2025        → High relevance
2023–2024   → Medium relevance
≤2022       → Historical signal only  (a pattern must repeat to count)
```

---

## 3. The Particle41 interview process — working model

### 3.1 What is actually reported

🟢 **REPORTED — Software Developer** (Glassdoor, surfaced via search snippets; the page itself returned **HTTP 403** to direct fetch, so I have the summary text, not the raw post — see §46):

```
Initial HR screening  (background · interests · salary expectations)
        ↓
One or more technical rounds
        ↓
Live coding — React, CSS, positioning of a div in different layouts, frontend architecture
        ↓
Discussion with the Team Lead
        ↓
Decision / HR
```

🟢 **REPORTED — process shape, one candidate:** HR phone call → discussion with the HR head → technical round(s) → HR round for salary. That candidate described the whole thing completing in **3 days**.

🟢 **REPORTED — aggregate numbers** (Glassdoor, all job titles combined, small n):

| Metric | Value | Caveat |
|---|---|---|
| Interview reports submitted | **~10–12** | across **all** titles, not Full Stack JS |
| Positive experience | **58–60%** | i.e. ~4 in 10 candidates did not enjoy it |
| Difficulty | **3.0–3.1 / 5** | mid — not a FAANG algorithm bar |
| Average process length | **~12 days** | one report says 3 days |
| Hardest-rated roles | **QA Analyst and Software Developer** | your role family is on the harder side |

🔴 **LOW-CONFIDENCE but worth knowing:** at least one public report describes interviewers as *"arrogant and unprepared."* Isolated and unverifiable. **Its only use is emotional preparation** — if a round feels hostile or disorganised, that is a known failure mode of this loop and not a signal about you. Stay warm, keep narrating, don't get rattled.

🟡 **The multiple-technical-round pattern.** QA-role reports describe *HR → Tech 1 → Tech 2 → HR/salary → offer*; another describes *Lead round → Team Lead round → HR*. **Different roles, so this does not confirm the Full Stack sequence** — but "more than one technical conversation, with a team lead near the end" recurs across independent reports, which is the part worth planning for.

### 3.2 Your working model

You already have the assessment, so the pipeline you should plan against is:

```mermaid
flowchart TD
    A["Application / Recruiter contact"] --> B["🎯 Online Assessment — YOU ARE HERE"]
    B --> C["Technical Round 1"]
    C --> D["Technical Round 2 / Live Coding"]
    D --> E["Team Lead / Engineering Manager"]
    E --> F["HR / Compensation"]
    F --> G["Offer"]
```

| Stage | Confidence | Basis |
|---|---|---|
| Online assessment | `█████` **Confirmed for me** | You received it |
| Technical round | `████░` High probability | 🟢 reported in every public account |
| Second technical / live coding | `███░░` Probable | 🟢 reported for Software Developer and QA; role-mismatch risk |
| Team Lead / EM round | `███░░` Probable | 🟢 "discussion with team lead" reported twice, different roles |
| HR / salary | `████░` High probability | 🟢 reported; salary discussed at *both* ends by one account |
| Offer | `██░░░` Unknown | No reliable conversion data |

**No percentages appear in this table on purpose.** With ~10 reports across all titles, a number like "72% get a second round" would be invented precision.

### 3.3 Three things to actually do with this

1. **Salary comes up early.** 🟢 The HR screen reportedly covers salary expectations up front. Have the ₹ anchor loaded *before* round 0, not after round 3 — §35, and the full script in [tcs-L2-hr §9](../tcs-L2-hr-preparation.md).
2. **The team lead round is a real gate, not a formality.** Two independent reports place a lead/team-lead conversation near the decision. Prepare §34 and §39 properly.
3. **Ask which team and which client.** Particle41 embeds engineers with *customer* teams. "Which client engagement is this role for, and what is that team's actual stack?" is a genuinely differentiating question here (§36) — the same discipline the [Kaiser file §0](../kaiser-permanente-node-fullstack.md) had to learn the hard way.

---

## 4. ⚠️ Assume every technical round can become live coding

This is the highest-leverage behavioural adjustment in this file.

**The evidence:**
- 🟢 Live coding is **explicitly reported** in the Software Developer loop — React, CSS, div positioning, frontend architecture.
- 🔴 An older Senior .NET Developer report mentions Particle41 using an **online coding environment** (~2 rounds). Different role, older, weakly sourced — historical signal only.
- 🔴 A **user-supplied** report (2026, Data Engineer) says the candidate was expected to **open an IDE during the interview**. ⚠️ **I could not independently verify this** in any accessible source, and it is a different role family. It is listed here because it points the same direction as the 🟢 evidence, not because it stands on its own.

**Two independent signals pointing at "they will watch you type" is enough to prepare for it.** Assume it. The downside of over-preparing is one wasted evening; the downside of being surprised is the round.

### 4.1 The ten-point readiness drill ✍️

Do this **once, timed, the day before any technical round.** All ten, start to finish, in under 10 minutes.

- [ ] 1. Open VS Code to an **empty folder** in under 15 seconds (have `code .` on PATH; know your scratch dir).
- [ ] 2. Create `scratch.mjs` and write a function — no template, no boilerplate hunting.
- [ ] 3. Run it: `node scratch.mjs`. Know that `.mjs` gives you ESM `import` with zero config, and `.js` gives you CommonJS `require` unless `package.json` says otherwise. **Do not lose 90 seconds to `Cannot use import statement outside a module` on camera.**
- [ ] 4. Talk while typing. Not narrating syntax — narrating *intent*: "I'm using a Map here because I need O(1) lookup by id."
- [ ] 5. Write test calls as you go: `console.log(fn([1,2,3]))` **before** you finish the function, so you have a target.
- [ ] 6. Recover from a syntax error out loud: read the line number, say what it means, fix it. Silence during a stack trace reads as panic.
- [ ] 7. State complexity unprompted at the end: "this is O(n) time, O(k) space where k is distinct keys."
- [ ] 8. Produce a working version **first**, then say "now let me clean that up" — never refactor before it runs.
- [ ] 9. Absorb a requirement change gracefully: "OK, so now duplicates are allowed — that changes the Set to a Map with counts. One moment."
- [ ] 10. **Turn Copilot / any AI autocomplete OFF before the call.** Ghost text on a shared screen looks like cheating even when it isn't, and Particle41's own positioning (§29) means they care specifically about whether *you* can judge code. Have the toggle memorised.

### 4.2 Environment pre-flight

```bash
node -v            # know your version; Node 22 = top-level await, native fetch, --watch
npm -v
code -v            # `code .` must work from your terminal
```

Rehearse **screen share of a single window**, not the whole desktop. Your desktop has other companies' prep files on it (this repo has 20+ company folders) — sharing that is a real, avoidable unforced error.

---

## 5. The assessment — highest priority

### 5.1 What I know and refuse to guess

**Known:** you have received an assessment for a Particle41 software/full-stack role.

**Not known, and not invented here:** the provider (HackerRank / Codility / DoSelect / Greenhouse-native / take-home), duration, question count, question format, whether it is proctored, whether the camera is required, whether it is IDE-based or MCQ.

⚠️ **Open the invite email and fill this in before you study further.** The answers change your prep materially:

| Field | Fill in | Why it changes your prep |
|---|---|---|
| Provider | | DoSelect/HackerRank ⇒ auto-graded, hidden tests. Take-home ⇒ readme, tests, and structure are graded |
| Duration | | < 60 min ⇒ speed over elegance. > 2 h ⇒ they expect tests and error handling |
| Question count / mix | | MCQ-heavy ⇒ §9 output quiz is the highest-yield prep. Coding-heavy ⇒ §17 |
| Proctored / camera | | Determines whether you can use a second screen at all |
| Deadline | | Drives which row of §0 you're in |

If it is a **DoSelect-style timed platform**, the tactical playbook you already wrote is in [metron-security-doselect-prep.md](../metron-security-doselect-prep.md) — read its assessment-mechanics section, not its security content.

### 5.2 Probability-ordered assessment prep

Ranking is derived from: 🔵 the live JD's own emphasis + 🟢 what the reported loop actually tested + the fact that the title is **"Full Stack JavaScript & Database Developer"** — *database* is in the job title, which is unusual and is the strongest single hint in the posting.

| Priority | Area | Why it ranks here | Section |
|---|---|---|---|
| **P1** | **JavaScript fundamentals + output prediction** | Universal for any JS assessment; MCQ-friendly; your repo's strongest asset | §8, §9 |
| **P1** | **SQL query writing** | 🔵 *"Database"* is literally in the job title; SQL + NoSQL both named | §18 |
| **P2** | **Practical coding (arrays/strings/hashmaps)** | 🟡 difficulty 3.0/5 ⇒ easy–medium, not hard | §17 |
| **P2** | **Node/Express API reasoning** | 🔵 "strong understanding of server-side languages", Node ecosystem named | §11, §21 |
| **P3** | **React behaviour + hooks** | 🟢 reported in the live round; plausible in an assessment | §15 |
| **P3** | **MongoDB queries / aggregation** | 🔵 NoSQL named alongside SQL | §20 |
| **P4** | **CSS/layout output questions** | 🟢 reported live, less common in auto-graded assessments | §16 |
| **P4** | **TypeScript typing questions** | 🔵 named, but usually probed in conversation not assessment | §10 |

### 5.3 Assessment tactics

- **Read every question first, then rank.** Bank the certain marks before touching the one that looks interesting.
- **Working beats elegant.** A brute force that passes all tests scores; an elegant half-finished solution scores zero.
- **If tests are hidden, write your own edge cases:** empty input, single element, all-duplicates, negative numbers, `null`/`undefined`, and — for strings — the empty string. This is exactly the habit §17 drills.
- **Read the I/O contract twice.** More assessment failures come from returning an array where they wanted a count than from algorithmic weakness.
- **On a take-home, ship a README.** State assumptions, how to run it, what you'd do with more time. 🔵 The JD names *unit tests, integration tests, design patterns, and code smells* — a take-home is where they check whether those words mean anything to you. Even two tests beat zero.
- **Don't gold-plate.** 🔵 The JD wants "clean, efficient, maintainable" — not a framework you invented on a Sunday.

---

## 6. Particle41 company decode

### 6.1 What they actually are ✅ *verified from particle41.com, 2026-09-09*

| Fact | Detail |
|---|---|
| What they sell | **AI & software development consulting** — "managed engineering capacity" for growth-stage and mid-market companies |
| Services | Strategy & consulting (product mgmt, fractional CTO, technical due diligence, cost optimisation) · Application development (web, mobile, UI/UX) · DevOps & performance · Data & analytics · **AI** (strategy, chatbots, generative AI, ML) · Cloud · **Application modernisation** (cloud migration, microservices, integration) |
| Founder | **Ben Johnson** — serial entrepreneur, five exits |
| US HQ | **Frisco, Texas** |
| India presence | **Pune** — a real office, with a distinct Glassdoor review pool (29 reviews, 3.6/5) 🟢 |
| Staffing model | Senior people only — architects, engineers, data specialists with enterprise backgrounds; delivered in **healthcare, fintech, logistics, SaaS** |
| Commercial promises | No equity taken · no long-term contracts · full accountability · **radical transparency** · client owns all IP |
| Delivery model | **"Agentic Software Factory"** — experienced people paired with AI agents; humans set direction and review outputs, AI "handles the high-volume execution," inside established quality standards |
| Values | **ELITE** — Empowering, Leadership, Innovation, Teamwork, Excellence (in the JD itself, verbatim) 🔵 |
| Open roles (Sep 2026) | ~26, mostly India-remote: Full Stack JS & Database, Full Stack .NET, Frontend, Python, QA, AI Engineer, Data Engineer, DevOps (AWS/Azure/GCP), Senior Dev & Technical PM 🔵 |

### 6.2 "What does Particle41 do?" — say this out loud

**20-second version**

> "They're a software and AI consulting firm out of Frisco, Texas, with a delivery centre in Pune. Companies that need senior engineering capacity but don't want to build a team hire Particle41 to embed one — application development, cloud, DevOps, data and AI. Their pitch is senior-only staffing plus an AI-augmented delivery model."

**60-second version**

> "Particle41 sells managed engineering capacity to growth-stage and mid-market companies — the segment that's past the prototype but can't justify hiring twelve engineers. They cover the whole arc: strategy and technical due diligence at one end, then application development, cloud and DevOps, data and analytics, AI, and application modernisation. The differentiators they lead with are that every engineer is senior — architects and specialists with enterprise backgrounds — and what they call an Agentic Software Factory, where experienced engineers direct AI agents and review the output rather than typing every line themselves. Commercially they compete on transparency: no equity, no lock-in contracts, and the client keeps all the IP. Founder is Ben Johnson, five prior exits. For an engineer that means client-embedded work — you're on a customer's team, so communication and judgement matter as much as throughput."

### 6.3 "Why Particle41?" — your genuine answer

Built only from facts about you that exist in this repo. Say it in your own words; don't recite.

> "Three reasons, and they're specific.
>
> First, the model matches how I've actually worked. Almost all my delivery has been client-embedded — at iProgrammer I was the client-side technical owner for UltraTech's UTEC platform, running demos and closing a VAPT audit directly with the client's security team. I already know that the job is making the client confident, not just making code work. That's Particle41's whole model.
>
> Second, the technical shape lines up almost exactly. Node and TypeScript, React, both SQL and NoSQL, REST and GraphQL, AWS. UTEC was Node on AWS serverless with MySQL, MongoDB, Redis and OpenSearch behind it — I've had to make the SQL-versus-NoSQL call for real, per access pattern, not as an interview opinion.
>
> Third — and this is the part I actually find interesting — the Agentic Software Factory positioning. At EY I re-architected Risk.ai from a GPT-4 pipeline into an agentic system with LangGraph orchestration, RAG grounding and MCP tools, in a risk domain where a wrong answer has consequences. So I've been on the inside of the problem Particle41 is selling: getting AI-generated output to a standard you'd actually put in front of a client. Most engineers are using AI to write code faster. I've had to build the evaluation and audit layer that decides whether the output is trustworthy. That's the part I'd want to bring."

**Do not say:** "I want to work with cutting-edge technology" or anything else lifted off their homepage. The recruiter has read the homepage.

### 6.4 Risks to go in with your eyes open about

| Signal | Reading |
|---|---|
| 58–60% positive interview experience 🟢 | Roughly four in ten candidates report a poor process. Don't read a scrappy round as rejection |
| Pune: 3/5 work-life balance, 2.9/5 D&I, 71% recommend 🟢 | Mixed. Ask §36's team-health questions properly — they're diligence, not filler |
| Consulting model | Utilisation, client rotation, and possible US-hours overlap. **Ask about working hours explicitly** — this is the most common unpleasant surprise in US-client Indian delivery centres |
| "Senior professionals exclusively" | Good for you at ~6 YOE. It also means the bar assumes you can operate without hand-holding from day one |

---

## 7. JD → repo coverage map

🔵 Requirements below are quoted from the **live** Greenhouse posting *Full Stack Javascript & Database Developer — India, Remote*, cross-checked against the Built In posting for *Full Stack Javascript Developer* (that one shows **removed 27 Jan 2026**; its longer responsibility list still matches, so I use it as corroboration, not as the primary source).

| 🔵 JD requirement | Your repo coverage | Verdict |
|---|---|---|
| HTML5, **CSS3**, responsive interfaces | **Almost nothing.** `flexbox`/`z-index` appear only *inside* [04-React/05](../../04-React/05-patterns-interview-questions.md) and [04-React/06](../../04-React/06-mnc-frequently-asked.md); **zero hits for `grid-template` or `flex-direction` across the entire repo** | ❌ **GAP — and it's the one that was actually reported (§16)** |
| JavaScript (senior depth) | [01-JavaScript/](../../01-JavaScript/01-closures-promises-polyfills.md) — 6 files, ~4,750 lines, incl. a **1,666-line puzzle bank** + 1,510 lines of answers | ✅ **Strongest area** |
| TypeScript | [02-TypeScript/](../../02-TypeScript/01-generics.md) — 6 files: generics, utility types, narrowing, interfaces vs types, async | ✅ Solid |
| React.js | [04-React/](../../04-React/01-hooks-deep-dive.md) — hooks, reconciliation, memoisation, state mgmt, patterns | ✅ Solid |
| Next.js, Angular | Next.js: named as a gap in `_meta` (`04-React/09-nextjs-rendering.md` planned, not written). Angular: none | ⚠️ Conceptual only — §15.6 |
| Tailwind, Bootstrap | None | ⚠️ Low stakes — §16.7 |
| Node.js ecosystem, server-side | [03-NodeJS/](../../03-NodeJS/01-event-loop.md) — event loop (~1,000 lines, recently audited), async patterns, streams/workers, error handling, Express design | ✅ **Strongest backend area** |
| **REST APIs** | [03-NodeJS/05-express-design.md](../../03-NodeJS/05-express-design.md) + [07-System-Design/01-auth-caching-api.md](../../07-System-Design/01-auth-caching-api.md) | ✅ Good |
| **GraphQL APIs** | **3 total mentions repo-wide** — 2 in [07-System-Design/04](../../07-System-Design/04-mnc-frequently-asked.md), 1 in [15-AWS-Services/networking.md](../../15-AWS-Services/networking.md) | ❌ **GAP — JD-named (§22)** |
| API documentation / OpenAPI | None | ⚠️ Thin — §21.6 |
| OAuth, JWT | [07-System-Design/01-auth-caching-api.md](../../07-System-Design/01-auth-caching-api.md) + [15-AWS-Services/security.md](../../15-AWS-Services/security.md) | ✅ Adequate |
| SQL — MySQL, PostgreSQL | [06-SQL-MySQL-MongoDB/](../../06-SQL-MySQL-MongoDB/01-joins-indexing.md) — joins/indexing, transactions/isolation, EXPLAIN tuning + a **runnable playground** with seeded schema and 6 reference solutions | ✅ **Strong, and uniquely provable** |
| NoSQL — MongoDB | [06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md) | ✅ Good |
| **Unit + integration tests** | [04-React/08-testing.md](../../04-React/08-testing.md) — **72 lines, React-only, salvaged from another company file.** Backend testing: **zero** | ❌ **GAP — JD-named twice (§24)** |
| Performance bottlenecks, code smells | [06-SQL/04-explain-performance-tuning.md](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md), [04-React/03-memoization-performance.md](../../04-React/03-memoization-performance.md), [03-NodeJS/03-streams-workers.md](../../03-NodeJS/03-streams-workers.md) | ✅ Good |
| Design patterns, best practices | [14-Design-Patterns/](../../14-Design-Patterns/README.md) — SOLID, coupling/cohesion, DRY/KISS/YAGNI, anti-patterns, factory, singleton | ✅ Good |
| Git, collaborative workflows | Scattered; branching-strategy content is in [kaiser §3.5](../kaiser-permanente-node-fullstack.md) | ⚠️ Adequate to talk about |
| AWS / Azure / GCP | [15-AWS-Services/](../../15-AWS-Services/README.md) — 9 files + cheatsheet. Azure/GCP: comparison only | ✅ AWS strong (§27) |
| Agile: sprint planning, standups, reviews | [coforge §](../coforge-tech-lead/coforge-prep.md) estimation/WBS material | ✅ Via stories (§34) |
| Mentoring junior developers | [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) — the Vkonnect async-patterns mentoring story | ✅ One real story (§33) |
| Min 3 years, CS degree | ~6 yrs — **above the floor** | ✅ |

### 7.1 The three gaps, ranked by evidence

Everything else in this file is revision. **These three are net-new work.**

1. **CSS / layout — ❌ nothing in the repo, and 🟢 the single most specifically reported thing in a Particle41 loop.** Highest evidence-weighted risk in this entire preparation. Do §16 with your hands, not your eyes. Suggested permanent home: **create `04-React/10-css-layout-fundamentals.md`** (or a new `23-HTML-CSS/` folder) after the interview.
2. **GraphQL — ❌ 3 mentions repo-wide, and 🔵 the JD names it in the responsibilities.** "Create RESTful, GraphQL APIs" is a *responsibility*, not a nice-to-have. §22 is written to be sufficient for an interview conversation; it is not sufficient to claim GraphQL production experience. Suggested home: **create `03-NodeJS/07-graphql-apis.md`**.
3. **Backend testing — ❌ zero Jest/Supertest content, and 🔵 the JD names unit *and* integration tests as a responsibility.** §24 covers it. Suggested home: **create `03-NodeJS/08-testing-jest-supertest.md`** (already flagged as a planned file in `_meta/state.json`, still unwritten).

**Honest framing if asked about GraphQL in the room:** *"I've consumed GraphQL — the P&G Olay storefront migration moved us onto Shopify's GraphQL API, and collapsing about six REST round-trips on the product page into one query is exactly the over-fetching problem GraphQL solves. I've designed fewer GraphQL servers than I've designed REST ones, so I'd be honest that schema and resolver design is the side I'd be picking up fastest."* That is defensible and true. Claiming deep server-side GraphQL is not.

---

## 8. JavaScript — 🔥🔥🔥🔥🔥

**Your repo already owns this topic.** ~4,750 lines across six files. This section adds only the Particle41 cut: what they're likely to probe, in what form, and the traps.

**Revision (don't re-read all of it — pick by weakness):**
- [01-closures-promises-polyfills.md](../../01-JavaScript/01-closures-promises-polyfills.md) — closures, promise internals, **polyfills you may be asked to write live**
- [02-advanced-senior-level.md](../../01-JavaScript/02-advanced-senior-level.md) — senior-depth topics
- [03-pattern-based-must-know.md](../../01-JavaScript/03-pattern-based-must-know.md) — the pattern cheat-codes
- [04-mnc-frequently-asked.md](../../01-JavaScript/04-mnc-frequently-asked.md) — the standard bank
- [05-tricky-output-puzzles.md](../../01-JavaScript/05-tricky-output-puzzles.md) — **50+ puzzles, sectioned by trap type** · answers in [06-answers.md](../../01-JavaScript/06-answers.md)

### 8.1 Topic map — Particle41 cut

For each: what they may test · the 30-second answer · the trap · the follow-up. Depth lives in the linked files.

#### var / let / const, scope, hoisting, TDZ — 🔥🔥🔥🔥🔥
**Likely question:** "Explain hoisting. What is the temporal dead zone?"
**30-second answer:** All declarations are hoisted; only `var` is *initialised* to `undefined`. `let`/`const` are hoisted but unreachable until their declaration executes — that window is the TDZ, and touching the binding inside it throws `ReferenceError`. `var` is function-scoped, `let`/`const` are block-scoped.
**Trap:** saying "let isn't hoisted." It is — that is *why* the error is a `ReferenceError` about initialisation rather than an undefined-variable error.
**Follow-up:** "So why did the classic `for (var i…)` + `setTimeout` loop print the same number three times, and why does `let` fix it?" One binding for the whole loop versus a fresh binding per iteration. → [Puzzle 5](../../01-JavaScript/05-tricky-output-puzzles.md)

#### Closures — 🔥🔥🔥🔥🔥
**Likely question:** "What is a closure? Give a real use." 🟡 near-universal in JS screens.
**30-second answer:** A function plus the lexical environment it was created in, kept alive after the outer function returns. It is how JavaScript does private state.
**Real use from your work:** the debounce and throttle wrappers, and memoisation caches — both hold state in a closure rather than on an object.
**Trap:** the loop-variable capture above, and unintentionally retaining large objects. A closure over a request object keeps that whole request alive, which is a **real memory-leak source** (§13).
**Follow-up ✍️:** "Write `once(fn)` that only ever calls `fn` the first time."

```js
const once = (fn) => {
  let called = false, result;
  return function (...args) {
    if (!called) { called = true; result = fn.apply(this, args); }
    return result;
  };
};
```

#### Event loop, microtasks vs macrotasks — 🔥🔥🔥🔥🔥
**Likely question:** ordering of `setTimeout` vs `Promise.then` vs sync code. The most predictable JavaScript question in existence.
**30-second answer:** Synchronous code runs to completion. Then the **entire microtask queue** drains — promise continuations, `queueMicrotask`, and in Node `process.nextTick` ahead of them. Only then does the loop take the next macrotask: a timer, an I/O callback, `setImmediate`. Microtasks drain fully between *every* macrotask, so a runaway promise chain can starve timers.
**Trap:** conflating browser and Node. Node has phases — timers, pending, poll, check, close — `process.nextTick` has its own queue ahead of promises, and `setImmediate` fires in the check phase.
**Follow-up:** "`setTimeout(fn, 0)` vs `setImmediate(fn)` inside an I/O callback — which runs first?" Inside an I/O callback `setImmediate` **always** wins, because you are already in the poll phase and check comes next. At the top level the order is genuinely non-deterministic.
**Revision:** [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md) — read its Common Misconceptions section specifically, because it lists the wrong models most candidates recite.

#### Promises: all / allSettled / race / any — 🔥🔥🔥🔥🔥

| Method | Settles when | On rejection |
|---|---|---|
| `Promise.all` | all fulfil | **rejects immediately** on the first rejection; the others still run, their results are discarded |
| `Promise.allSettled` | all settle | never rejects; returns `{status, value \| reason}[]` |
| `Promise.race` | first to **settle** | rejects if the first settled one rejected |
| `Promise.any` | first to **fulfil** | rejects only if all reject, with an `AggregateError` |

**Trap:** "`Promise.all` cancels the others." It does not. JavaScript promises are not cancellable — the work continues and you have simply stopped listening, which matters when those calls have side effects.
**Follow-up 🟠, very likely at your level:** "You need results from five services, and one being down shouldn't fail the page." → `allSettled`, then degrade per field. That is a *product* answer, which is what a senior is scored on.

#### async / await and error handling — 🔥🔥🔥🔥🔥
**30-second answer:** `async` makes a function return a promise; `await` suspends it until the awaited value settles, resuming as a microtask. `try/catch` around `await` works because rejection becomes a thrown exception.
**The trap that actually costs marks — sequential awaits in a loop:**

```js
// ❌ 5 × 200ms = 1000ms
for (const id of ids) results.push(await fetchUser(id));

// ✅ ~200ms — but now one failure rejects everything
const results = await Promise.all(ids.map(fetchUser));

// ✅ bounded concurrency — the senior answer (§17 P25)
const results = await mapWithLimit(ids, 5, fetchUser);
```

**Follow-up:** "What happens to a rejected promise nobody awaits?" Unhandled rejection — and in Node 15+ that **terminates the process** by default. Which is why `process.on('unhandledRejection')` and async-error middleware exist (§21).

#### this, arrow functions, call / apply / bind — 🔥🔥🔥🔥
**30-second answer:** `this` is set by the *call site*. Method call gives the object; a plain call gives `undefined` in strict mode; `new` gives the new instance; `call`/`apply`/`bind` set it explicitly. Arrow functions have **no own `this`** — they close over the enclosing scope permanently, which is why `bind` has no effect on one.
**Trap:** an arrow function used as an object method. `this` is not the object.
**Follow-up ✍️ — a genuine live-coding favourite:** "Implement `Function.prototype.myBind`."

```js
Function.prototype.myBind = function (context, ...boundArgs) {
  const fn = this;
  return function (...callArgs) {
    // `new` support: when called as a constructor, ignore the bound context
    return fn.apply(this instanceof fn ? this : context, [...boundArgs, ...callArgs]);
  };
};
```

Mentioning the `new` case unprompted is a senior signal. → [polyfills](../../01-JavaScript/01-closures-promises-polyfills.md)

#### Prototypes and inheritance — 🔥🔥🔥
**30-second answer:** Every object has an internal prototype link. Property lookup walks that chain until it hits `null`. `class` is syntax over this — `extends` sets the chain, it does not introduce a new mechanism.
**Trap:** confusing `__proto__`, the instance's link, with `.prototype`, the object a constructor function gives its instances.
**Follow-up:** "`Object.create(null)` — why would you?" A dictionary with no inherited keys, so a key named `toString` or `constructor` cannot collide. Also the safe shape for anything resembling prototype pollution.

#### Shallow vs deep copy — 🔥🔥🔥🔥
**30-second answer:** Spread and `Object.assign` copy one level; nested objects stay shared. For a deep copy use `structuredClone()`, which handles Dates, Maps, Sets and cycles. `JSON.parse(JSON.stringify(x))` is the old trick and it **silently destroys** `undefined`, functions, `Date` (becomes a string), `Map`, `Set`, `NaN`/`Infinity`, and throws on cycles.
**Follow-up:** "So when is the JSON round-trip still fine?" On plain JSON-shaped data you already know is JSON-safe, such as a config object off the wire. Knowing *when* the bad tool is acceptable is the senior answer.

#### Map / Set / WeakMap / WeakSet — 🔥🔥🔥
**30-second answer:** `Map` takes any key type, preserves insertion order, has `.size`, and is faster for frequent add and delete. Object keys coerce to strings. `Set` gives O(1) membership and dedupe. The Weak variants hold keys weakly, so entries vanish when the key is garbage-collected — the correct choice for **metadata attached to objects you don't own**, precisely because they cannot leak.
**Follow-up:** "Why can't you iterate a `WeakMap`?" Because entries can disappear between two ticks, so iteration order would leak garbage-collection timing into observable behaviour.

#### Modules — CommonJS vs ESM — 🔥🔥🔥
**30-second answer:** CommonJS `require` is synchronous and resolved at runtime, so it can be conditional. ESM `import` is statically analysable, hoisted, asynchronous, gives real live bindings and enables tree-shaking. `.mjs` or `"type": "module"` selects ESM; `.cjs` forces CommonJS.
**Trap in the room:** ESM has **no `__dirname` and no `require`**. The workaround via `import.meta.url` and `fileURLToPath` is exactly the thing that eats ninety seconds on a shared screen — §4.1 point 3.

#### Currying, higher-order functions, debounce, throttle — 🔥🔥🔥🔥🔥 ✍️
Both debounce and throttle are on the §44 top-15 list. Write them from a blank file. Implementations live in [debounce-throttle.js](../../01-JavaScript/Practice/debounce-throttle.js) and [01-closures-promises-polyfills.md](../../01-JavaScript/01-closures-promises-polyfills.md).
**The one-liner that must be instant:** debounce waits for the noise to stop, firing once after quiet, which is search-as-you-type. Throttle fires at most once per interval regardless, which is scroll, resize and rate limits.

### 8.2 Checkboxes

- [ ] var/let/const, hoisting, TDZ
- [ ] Closures, plus `once`/memoise written from blank ✍️
- [ ] Event loop ordering, browser **and** Node phases
- [ ] All four Promise combinators including failure semantics
- [ ] async/await: sequential vs parallel vs bounded concurrency
- [ ] `this` in all four call forms; `myBind` from blank ✍️
- [ ] Prototype chain; class as sugar
- [ ] Shallow vs deep copy, including what the JSON round-trip destroys
- [ ] Map / Set / WeakMap / WeakSet
- [ ] CommonJS vs ESM and the ESM gotchas
- [ ] debounce and throttle from blank ✍️
- [ ] Optional chaining and `??` versus `||`

---

## 9. JavaScript output quiz — 24 questions

**Purpose: timed self-testing, not teaching.** Cover the answers, allow yourself **45 seconds each**, write your answer down before expanding.

> **Not a duplicate of the repo bank.** [05-tricky-output-puzzles.md](../../01-JavaScript/05-tricky-output-puzzles.md) holds 50+ puzzles with full explanations and [06-answers.md](../../01-JavaScript/06-answers.md) holds the worked solutions. These 24 are a **different, assessment-shaped set** — shorter and faster, covering the traps that auto-graded platforms favour. Where one maps to a repo puzzle, the link is on the answer.

### Q1 — var in a loop
```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);
```
<details><summary>Answer</summary>

**Expected output:** `3 3 3 0 1 2`
**Reason:** `var` has one function-scoped binding shared by all three callbacks; by the time the timers fire the loop is finished and `i` is 3. `let` creates a fresh binding per iteration that each closure captures.
**Common wrong answer:** `0 1 2 0 1 2`
→ [Puzzle 5](../../01-JavaScript/05-tricky-output-puzzles.md)
</details>

### Q2 — microtask vs macrotask
```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```
<details><summary>Answer</summary>

**Expected output:** `A D C B`
**Reason:** synchronous code first, then the microtask queue drains completely before any macrotask, so `C` beats `B` even at zero milliseconds.
**Common wrong answer:** `A D B C`, assuming 0 ms means immediate.
</details>

### Q3 — nextTick vs promise vs setImmediate (Node)
```js
setImmediate(() => console.log(1));
process.nextTick(() => console.log(2));
Promise.resolve().then(() => console.log(3));
setTimeout(() => console.log(4), 0);
console.log(5);
```
<details><summary>Answer</summary>

**Expected output:** `5 2 3 4 1`
**Reason:** synchronous `5`, then the nextTick queue which sits ahead of promises, then microtasks, then the loop itself — timers phase `4`, check phase `1`.
**Common wrong answer:** placing `3` before `2`. The `4` before `1` part at top level is usually this but genuinely timing-dependent; the `2` before `3` part is not.
→ [event loop](../../03-NodeJS/01-event-loop.md)
</details>

### Q4 — async function return value
```js
async function f() { return 1; }
f().then(v => console.log(v));
console.log(2);
```
<details><summary>Answer</summary>

**Expected output:** `2 1`
**Reason:** an async function always returns a promise, so `.then` is a microtask and runs after the current synchronous block.
**Common wrong answer:** `1 2`
</details>

### Q5 — await ordering
```js
async function a() { console.log(1); await b(); console.log(2); }
async function b() { console.log(3); }
a();
console.log(4);
```
<details><summary>Answer</summary>

**Expected output:** `1 3 4 2`
**Reason:** `a` runs synchronously up to the `await`; `b` runs synchronously through its body printing `3`; the `await` then yields, so `4` runs before `a` resumes at `2`.
**Common wrong answer:** `1 3 2 4`, forgetting that `await` yields even on an already-resolved value.
</details>

### Q6 — Promise.all rejection
```js
const p = (n, ok = true) => new Promise((res, rej) =>
  setTimeout(() => (ok ? res(n) : rej(n)), n * 10));

Promise.all([p(1), p(2, false), p(3)])
  .then(v => console.log('ok', v))
  .catch(e => console.log('err', e));
```
<details><summary>Answer</summary>

**Expected output:** `err 2`
**Reason:** `all` rejects on the first rejection. `p(3)` still runs to completion — nothing is cancelled — its result is simply discarded.
**Common wrong answer:** `err [2]` (it is the raw reason, not an array), or believing `p(3)` is aborted.
</details>

### Q7 — allSettled shape
```js
Promise.allSettled([Promise.resolve(1), Promise.reject('x')])
  .then(r => console.log(JSON.stringify(r)));
```
<details><summary>Answer</summary>

**Expected output:** `[{"status":"fulfilled","value":1},{"status":"rejected","reason":"x"}]`
**Reason:** `allSettled` never rejects; each entry is a status object. The key is `reason`, not `error`.
**Common wrong answer:** `[1,"x"]`
</details>

### Q8 — this in a method vs an arrow
```js
const obj = {
  n: 42,
  reg() { return this.n; },
  arrow: () => this?.n,
};
console.log(obj.reg(), obj.arrow());
```
<details><summary>Answer</summary>

**Expected output:** `42 undefined`
**Reason:** `reg` is called as a method so `this` is `obj`. The arrow captured `this` from the enclosing module scope, where there is no `n`.
**Common wrong answer:** `42 42`
</details>

### Q9 — losing this
```js
const counter = { n: 0, inc() { this.n++; return this.n; } };
const f = counter.inc;
console.log(f());
```
<details><summary>Answer</summary>

**Expected output:** `TypeError` in strict mode or an ES module; `NaN` in a sloppy-mode CommonJS file.
**Reason:** detaching the method loses the receiver. In strict mode `this` is `undefined`, so reading `.n` throws. In sloppy mode `this` becomes `globalThis`, `globalThis.n` is `undefined`, and `undefined++` is `NaN`.
**Why it matters:** this is the most common cause of "it works as `obj.method()` but breaks when passed as a callback." Fix with `bind` or an arrow wrapper.
</details>

### Q10 — call vs apply vs bind
```js
function greet(a, b) { return `${this.name}${a}${b}`; }
const o = { name: 'X' };
console.log(greet.call(o, 1, 2), greet.apply(o, [3, 4]), greet.bind(o, 5)(6));
```
<details><summary>Answer</summary>

**Expected output:** `X12 X34 X56`
**Reason:** `call` takes arguments individually, `apply` takes an array, `bind` returns a new function with arguments partially applied.
**Common wrong answer:** expecting `bind` to invoke immediately. It returns a function.
</details>

### Q11 — object reference
```js
const a = { v: 1 };
const b = a;
b.v = 2;
const c = { ...a };
c.v = 3;
console.log(a.v, b.v, c.v);
```
<details><summary>Answer</summary>

**Expected output:** `2 2 3`
**Reason:** `b` is the same reference, so the mutation is visible through `a`. Spread creates a new top-level object, so `c` is independent.
**Common wrong answer:** `1 2 3`
</details>

### Q12 — shallow copy is shallow
```js
const orig = { user: { name: 'A' }, tags: ['x'] };
const copy = { ...orig };
copy.user.name = 'B';
copy.tags.push('y');
console.log(orig.user.name, orig.tags.length);
```
<details><summary>Answer</summary>

**Expected output:** `B 2`
**Reason:** spread copies one level; `user` and `tags` are still the same references.
**Fix:** `structuredClone(orig)`
**Common wrong answer:** `A 1`, assuming spread deep-copies. **This is the highest-frequency real bug on this list.**
</details>

### Q13 — JSON round-trip losses
```js
const o = { a: undefined, b: () => 1, c: new Date(0), d: NaN, e: new Set([1]) };
console.log(JSON.parse(JSON.stringify(o)));
```
<details><summary>Answer</summary>

**Expected output:** `{ c: '1970-01-01T00:00:00.000Z', d: null, e: {} }`
**Reason:** `undefined` and functions are dropped from objects entirely, a `Date` serialises to a string and does not come back as a `Date`, `NaN` becomes `null`, and a `Set` has no JSON representation so it serialises as `{}`.
**Common wrong answer:** expecting `a` and `b` to survive, or `c` to still be a `Date`.
</details>

### Q14 — destructuring defaults
```js
const { a = 1, b = 2, c = 3 } = { a: null, b: undefined };
console.log(a, b, c);
```
<details><summary>Answer</summary>

**Expected output:** `null 2 3`
**Reason:** destructuring defaults fire only for `undefined`, never for `null`. Same rule as default parameters.
**Common wrong answer:** `1 2 3`
</details>

### Q15 — nested destructuring against null
```js
const res = { data: { items: [{ id: 7 }] }, meta: null };
const { data: { items: [{ id: first }] }, meta: { page } = {} } = res;
console.log(first, page);
```
<details><summary>Answer</summary>

**Expected output:** throws `TypeError: Cannot destructure property 'page' of 'res.meta' as it is null.`
**Reason:** the `= {}` default applies only when `meta` is `undefined`. It is `null`, so destructuring proceeds against `null` and throws.
**Common wrong answer:** `7 undefined`. This exact bug is why API contracts that use `null` for "absent" are painful to consume.
</details>

### Q16 — ?? versus ||
```js
console.log(0 || 'd');
console.log(0 ?? 'd');
console.log('' || 'd');
console.log('' ?? 'd');
console.log(null ?? 'd');
```
<details><summary>Answer</summary>

**Expected output:** `d`, `0`, `d`, `` (empty string), `d`
**Reason:** `||` falls back on any falsy value — `0`, `''`, `false`, `NaN`. `??` falls back only on `null` and `undefined`.
**Why it matters:** `const port = cfg.port || 3000` silently ignores a legitimately configured port `0`, and `const limit = q.limit || 20` ignores `limit=0`.
</details>

### Q17 — optional chaining short-circuit
```js
const o = null;
console.log(o?.a.b.c);
const p = { a: null };
console.log(p?.a?.b);
console.log(p.a.b);
```
<details><summary>Answer</summary>

**Expected output:** `undefined`, `undefined`, then throws `TypeError: Cannot read properties of null (reading 'b')`
**Reason:** `?.` short-circuits the *entire* chain to its right, so the first line is safe despite `.b.c`. The third line has no guard.
**Common wrong answer:** expecting the first line to throw.
</details>

### Q18 — coercion
```js
console.log([] + {});
console.log([] == false);
console.log('2' > '10');
console.log(2 > 10);
```
<details><summary>Answer</summary>

**Expected output:** `[object Object]`, `true`, `true`, `false`
**Reason:** `[]` stringifies to the empty string and `{}` to `[object Object]`. `[] == false` becomes `'' == 0` becomes `0 == 0`. Two strings compare **lexicographically**, so `'2' > '10'` because `'2' > '1'`. Numbers compare numerically.
**Where it bites for real:** sorting numeric strings from a database, and `arr.sort()` with no comparator, which sorts by string.
</details>

### Q19 — equality table
```js
console.log(null == undefined, null === undefined);
console.log(NaN === NaN, Object.is(NaN, NaN));
console.log(0 === -0, Object.is(0, -0));
```
<details><summary>Answer</summary>

**Expected output:** `true false`, `false true`, `true false`
**Reason:** `null == undefined` is a special case of loose equality and they are loosely equal to nothing else. `NaN` is not equal to itself under `===`. `Object.is` treats `NaN` as equal to itself and distinguishes `+0` from `-0`.
</details>

### Q20 — sort mutates, and sorts as strings
```js
const nums = [10, 9, 1];
const sorted = nums.sort();
sorted.push(99);
console.log(nums, sorted === nums);
```
<details><summary>Answer</summary>

**Expected output:** `[1, 10, 9, 99] true`
**Reason:** `sort` converts elements to strings by default, giving `'1' < '10' < '9'`, **and sorts in place**, returning the same array reference. So `sorted` *is* `nums`.
**Fix:** `[...nums].sort((a, b) => a - b)`, or `nums.toSorted((a, b) => a - b)` on Node 20+.
**Common wrong answer:** `[10, 9, 1]` for `nums`, assuming `sort` returns a copy.
</details>

### Q21 — reduce with no initial value
```js
console.log([1, 2, 3].reduce((a, b) => a + b));
console.log([].reduce((a, b) => a + b, 0));
console.log([].reduce((a, b) => a + b));
```
<details><summary>Answer</summary>

**Expected output:** `6`, `0`, then throws `TypeError: Reduce of empty array with no initial value`
**Reason:** with no initial value the first element seeds the accumulator; on an empty array there is nothing to seed with.
**Rule:** always pass the initial value. It also fixes the accumulator's type, which matters in TypeScript.
</details>

### Q22 — array holes are not undefined
```js
const a = [1, , 3];
console.log(a.length, a.map(x => 2), 1 in a);
```
<details><summary>Answer</summary>

**Expected output:** `3`, `[2, <1 empty item>, 2]`, `false`
**Reason:** a hole is not `undefined` — the index genuinely does not exist. `map`, `forEach` and `filter` **skip holes** while preserving them in the output. `Array.from({length: 3})` produces real `undefined` values instead, which is why `new Array(3).map(...)` never works and `Array.from` does.
</details>

### Q23 — class field versus prototype method
```js
class A {
  v = 1;
  m() { return 'proto'; }
  f = () => 'field';
}
const a = new A();
console.log(Object.keys(a), typeof A.prototype.m, typeof A.prototype.f);
```
<details><summary>Answer</summary>

**Expected output:** `[ 'v', 'f' ] function undefined`
**Reason:** class fields, including arrow-function fields, are own properties created per instance. Methods live on the prototype and are shared.
**Trade-off worth saying aloud:** arrow fields auto-bind `this`, which is handy for React callbacks, at the cost of one function object per instance — and they are invisible to prototype-level patching or spying in tests.
</details>

### Q24 — the closer
```js
const arr = [1, 2, 3];
arr.forEach(async (n) => {
  await new Promise(r => setTimeout(r, 10));
  console.log(n);
});
console.log('done');
```
<details><summary>Answer</summary>

**Expected output:** `done`, then `1 2 3` about ten milliseconds later.
**Reason:** `forEach` ignores the returned promise entirely, so it does not wait — and **nothing can catch a rejection** from those callbacks. This is the number one async bug in real Node code.
**Fix:** `for (const n of arr) { await … }` for sequential, or `await Promise.all(arr.map(async n => …))` for parallel.
**Follow-up they will ask:** "Now do it with a concurrency limit of two." → §17 P25.
</details>

**Score yourself.** 20+ of 24 means ready. 15 to 19 means drill the misses against [05-tricky-output-puzzles.md](../../01-JavaScript/05-tricky-output-puzzles.md). Under 15 means JavaScript is your bottleneck and nothing else matters first.

- [ ] Ran all 24 cold, timed
- [ ] Re-ran the misses 48 hours later

---

## 10. TypeScript — 🔥🔥🔥

🔵 Named in the JD as "modern JavaScript/TypeScript frameworks." Usually probed in conversation rather than auto-graded, but a TypeScript take-home is plausible.

**Revision:** [01-generics](../../02-TypeScript/01-generics.md) · [02-utility-types](../../02-TypeScript/02-utility-types.md) · [03-narrowing](../../02-TypeScript/03-narrowing.md) · [04-interfaces-vs-types](../../02-TypeScript/04-interfaces-vs-types.md) · [05-async-and-advanced](../../02-TypeScript/05-async-and-advanced.md) · [06-mnc-frequently-asked](../../02-TypeScript/06-mnc-frequently-asked.md)

### 10.1 The five worth rehearsing aloud

**1. interface versus type — 🔥🔥🔥🔥**

> "Interfaces are open. They support declaration merging, so a later declaration adds to an earlier one, which is how you augment third-party types. Type aliases are closed but far more expressive — unions, intersections, tuples, conditional and mapped types. My rule is interfaces for object shapes that might be extended or augmented, type aliases for everything else, unions especially, since an interface cannot express one."

**2. unknown versus any versus never — 🔥🔥🔥🔥**

> "`any` switches the checker off. `unknown` is the honest top type — it accepts anything but lets you do nothing until you narrow it, which is exactly what you want at a trust boundary like a request body or a third-party response. `never` is the bottom type: no value has it. It is what a function that always throws returns, and it is how you get compile-time exhaustiveness."

```ts
type Status = 'draft' | 'sent' | 'paid';

function label(s: Status): string {
  switch (s) {
    case 'draft': return 'Draft';
    case 'sent':  return 'Sent';
    case 'paid':  return 'Paid';
    default: {
      const _exhaustive: never = s; // add a status → this line stops compiling
      return _exhaustive;
    }
  }
}
```

Show that snippet. Exhaustiveness checking is the most useful thing TypeScript does that most people never use.

**3. Utility types — know these cold**

| Type | Does |
|---|---|
| `Partial<T>` | all properties optional — PATCH bodies |
| `Required<T>` | all properties required |
| `Readonly<T>` | all properties readonly |
| `Pick<T, K>` | keep the named keys |
| `Omit<T, K>` | drop the named keys — **the API-response idiom, `Omit<User, 'passwordHash'>`** |
| `Record<K, V>` | dictionary type |
| `ReturnType<F>` / `Parameters<F>` | derive from a function |
| `Awaited<T>` | unwrap a promise |
| `NonNullable<T>` | strip `null` and `undefined` |

**4. Type guards and narrowing — 🔥🔥🔥**

```ts
type ApiOk<T> = { ok: true;  data: T };
type ApiErr   = { ok: false; error: string };
type ApiResult<T> = ApiOk<T> | ApiErr;

// discriminated union — narrowing on the literal `ok` field
function unwrap<T>(r: ApiResult<T>): T {
  if (r.ok) return r.data;   // narrowed to ApiOk<T>
  throw new Error(r.error);  // narrowed to ApiErr
}

// user-defined type guard at an untrusted boundary
const isUser = (v: unknown): v is { id: string } =>
  typeof v === 'object' && v !== null &&
  'id' in v && typeof (v as { id: unknown }).id === 'string';
```

**Say this:** *"A type guard is a runtime check the compiler agrees to trust. Which means if I lie in the predicate, TypeScript believes me — so at a real trust boundary I would rather use Zod and get validation and the type from one source of truth."* At UTEC you used Joi for exactly this, which is the real-experience version of that answer.

**5. Generics over an API layer — the practical one 🟠**

```ts
async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} → ${res.status}`);
  return res.json() as Promise<T>;
}

const user = await apiGet<{ id: string; email: string }>('/api/users/1');
```

**The follow-up that separates seniors:** "What is dishonest about that function?" The `as Promise<T>` is an unchecked assertion. The runtime shape is whatever the server sent; `T` is a hope. The fix is to parse with a schema and derive `T` from it.

**Also know:** `keyof`, `typeof`, mapped types, conditional types, function overloads, `satisfies`, and why an `enum` is often better replaced by a `const` object plus a union type, since enums emit runtime code and `const enum` behaves oddly across build tools.

- [ ] interface vs type, with the merging example
- [ ] unknown vs any vs never, plus the exhaustiveness snippet ✍️
- [ ] All nine utility types above
- [ ] Discriminated union and a user-defined type guard ✍️
- [ ] The honest answer about generically typed API responses

---

## 11. Node.js — 🔥🔥🔥🔥🔥

🔵 The JD asks for "a strong understanding of server-side languages" and names the Node.js ecosystem. Your repo is strong here — [03-NodeJS/](../../03-NodeJS/01-event-loop.md) is six files, and the event-loop file alone runs about a thousand audited lines.

**Revision:** [01-event-loop](../../03-NodeJS/01-event-loop.md) · [02-async-patterns](../../03-NodeJS/02-async-patterns.md) · [03-streams-workers](../../03-NodeJS/03-streams-workers.md) · [04-error-handling](../../03-NodeJS/04-error-handling.md) · [05-express-design](../../03-NodeJS/05-express-design.md) · [06-mnc-frequently-asked](../../03-NodeJS/06-mnc-frequently-asked.md)

### 11.1 The architecture answer — say it with this precision

🔵 Highly likely in any Node round. **Never** answer with "Node is single-threaded so it can only do one thing." That single sentence marks you as mid-level, and §55 of your own brief calls it out.

**The layers, kept distinct:**

```
┌─────────────────────────────────────────────────────────────┐
│  Your JavaScript                                            │
│  ONE thread. Your code never runs concurrently with itself. │
├─────────────────────────────────────────────────────────────┤
│  V8            compiles + runs JS, owns the heap and GC     │
├─────────────────────────────────────────────────────────────┤
│  libuv         the event loop + the thread pool             │
│    • event loop: phases, polls for completed I/O            │
│    • thread pool (default 4): fs, crypto, zlib, dns.lookup  │
├─────────────────────────────────────────────────────────────┤
│  OS async I/O  epoll / kqueue / IOCP                        │
│  Network sockets live HERE — NOT in the thread pool         │
└─────────────────────────────────────────────────────────────┘
```

**The 45-second spoken version:**

> "There is one thread running my JavaScript, so my code never races with itself and I get no data races for free. But the process is not single-threaded. V8 runs the JavaScript and owns the heap. libuv runs the event loop and also owns a small thread pool, four threads by default. The critical distinction people get wrong is what uses that pool: filesystem operations, `crypto.pbkdf2` and `scrypt`, `zlib`, and `dns.lookup`. **Network I/O does not** — sockets are handled by the operating system's own async mechanism, epoll or kqueue or IOCP, and the loop just polls for readiness. That is why one Node process can hold tens of thousands of open connections on four threads: the sockets were never occupying threads in the first place. When I genuinely need parallel CPU, that is worker threads, and when I need to use all the cores for the same server, that is cluster or multiple containers."

**Follow-ups you should expect:**

| Question | Answer |
|---|---|
| "So Node can't use multiple cores?" | One *event loop* uses one core. `cluster` forks a process per core sharing a listening socket; in containers I would rather run N replicas and let the orchestrator schedule them, since a crashed replica is easier to reason about than a crashed fork |
| "What is `UV_THREADPOOL_SIZE`?" | Raises the pool above four. Worth doing for fs- or crypto-heavy workloads. **Story hook:** at Vkonnect, bcrypt logins queued behind file operations, and tuning the pool was part of that fix |
| "Why is bcrypt async better than sync?" | The sync version blocks the one JS thread for the entire cost factor. The async version goes to the thread pool, so other requests keep being served |
| "Event loop phases, in order?" | timers → pending callbacks → idle/prepare → **poll** → **check** (`setImmediate`) → close callbacks. `process.nextTick` and the microtask queue drain **between every phase**, not once per loop turn |

### 11.2 Concurrency vocabulary — 🔥🔥🔥

- **Concurrency** is interleaving progress on many tasks. Node does this superbly with one thread.
- **Parallelism** is literally simultaneous execution on multiple cores. Node needs worker threads, cluster or multiple processes.
- **I/O-bound** work waits on something else — a database, an API, a disk. Node is excellent at it.
- **CPU-bound** work occupies the processor — hashing, image resizing, big JSON serialisation, parsing a huge CSV. This is where Node hurts, because it blocks the one thread and every other request queues behind it.
- **Thread-pool exhaustion** is the subtle one: fire fifty concurrent `fs.readFile` calls with four pool threads and requests 5 through 50 queue, even though the event loop looks idle. It presents as latency with low CPU, which is the confusing symptom.

### 11.3 Express and API design — 🔥🔥🔥🔥

**Revision:** [05-express-design.md](../../03-NodeJS/05-express-design.md) · [04-error-handling.md](../../03-NodeJS/04-error-handling.md)

The Particle41 cut — the things a full-stack interviewer actually probes:

**Middleware order is behaviour, not style.** Middleware runs in registration order. Auth must precede the route, error middleware must come last, and body parsing must precede anything reading `req.body`. A common bug is registering a 404 handler before routes that are declared later.

**Async errors do not propagate on their own.** In Express 4, a rejection inside an async handler is *not* caught, and the request hangs until it times out.

```js
// ❌ Express 4: this rejection is never caught, the request hangs
app.get('/u/:id', async (req, res) => {
  const u = await db.find(req.params.id);
  res.json(u);
});

// ✅ wrap it
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
app.get('/u/:id', ah(async (req, res) => { res.json(await db.find(req.params.id)); }));

// ✅ centralized error middleware — four arguments, registered LAST
app.use((err, req, res, _next) => {
  const status = err.statusCode ?? 500;
  req.log?.error({ err, reqId: req.id }, 'request failed');
  res.status(status).json({
    error: {
      code: err.code ?? 'INTERNAL',
      // never leak internals on a 500
      message: status === 500 ? 'Internal server error' : err.message,
      requestId: req.id,
    },
  });
});
```

**Worth saying:** *"Express 5 finally forwards rejections from async handlers to the error middleware, so the wrapper becomes unnecessary — but I would still keep an explicit operational-versus-programmer-error distinction, because those two deserve different responses."*

**The rest of the API checklist**, each of which is a plausible follow-up:

| Concern | The senior answer |
|---|---|
| Validation | Schema at the edge — Zod or Joi. Reject early, never trust a client. **You did exactly this at UTEC across 245+ endpoints during the VAPT work** |
| Centralized errors | One `AppError` class with `statusCode` and `isOperational`; the middleware above; a stable machine-readable error code |
| Logging | Structured JSON (pino), one correlation id per request propagated to downstream calls, never log tokens or PII |
| Versioning | `/v1` in the path for a public API, because it is the most cacheable and debuggable. Header versioning is cleaner in theory and harder to operate |
| Pagination | Cursor-based for anything large or live; offset only for small, stable admin tables (§21) |
| Idempotency | An `Idempotency-Key` header on POST, stored with the response, so a retry replays rather than duplicates. Essential for payments — you used PayU at UTEC |
| Retries | Exponential backoff plus jitter, only on idempotent operations, with a circuit breaker so a slow dependency does not cascade |
| Rate limiting | Token bucket in Redis, keyed by user or API key rather than raw IP, returning `429` with `Retry-After` (§28.1) |
| Graceful shutdown | On `SIGTERM`, stop accepting connections, drain in-flight requests, close pools, then exit. Without this, every deploy drops requests |

- [ ] Architecture answer, spoken, without the single-threaded cliché
- [ ] Event loop phases in order, plus what uses the thread pool
- [ ] Async error wrapper and error middleware written from blank ✍️
- [ ] The nine API concerns above, one sentence each

---

## 12. Node.js performance — the 10,000-user scenario

🟡 **High probability at your level.** The JD explicitly names identifying "performance bottlenecks," and a scenario question is the cheapest way for an interviewer to test whether experience is real.

> **"A Node API is fine with 100 users. At 10,000 concurrent users response time explodes. How do you investigate?"**

### 12.1 The shape of a good answer

The mistake almost everyone makes is jumping straight to a fix. **Lead with the method, not the guess.** The point you are being scored on is that you measure before you change anything.

```
        Reproduce under load (autocannon / k6)
                     │
              Look at the metrics
                     │
      ┌──────┬───────┼────────┬──────────┬─────────┐
     CPU   Memory  Event-  Database  External   Network
                   loop lag           APIs
                     │
             Isolate ONE bottleneck
                     │
              Fix the one thing
                     │
           Load test again — did it move?
                     │
           Repeat, or stop when the SLO is met
```

### 12.2 The spoken answer

> "First I would reproduce it, because a report is not a measurement. I would put load on a staging environment with autocannon or k6 at a level where the problem appears, so I have something I can rerun after each change.
>
> Then I read four numbers before touching any code. **CPU** — if it is pinned at 100%, I have compute in the request path. **Event-loop lag** — this is the one that is specific to Node, and it is the one I look at first. If lag is high while CPU is low, something is blocking the loop. If both are high, I have genuine CPU work. **Memory and the GC** — RSS climbing across the test without settling means a leak, and heavy old-space collection shows up as periodic latency spikes. **Downstream timing** — the p95 of every database query and every third-party call, because in my experience the API is usually innocent and something behind it is slow.
>
> That fork determines everything after it, so let me take the branches."

### 12.3 The branches — know each cause and its fix

| Symptom | Likely cause | Fix |
|---|---|---|
| High event-loop lag, low CPU | A sync call in the request path: `fs.readFileSync`, `JSON.parse` on a huge payload, `crypto.pbkdf2Sync`, a regex with catastrophic backtracking | Move to the async variant; stream large payloads; fix the regex. **This is the single most common cause** |
| High event-loop lag, high CPU | Genuine CPU work — image processing, PDF generation, big aggregations in JavaScript | Worker threads (§14), or move it out to a queue and return `202 Accepted` |
| CPU pinned across all cores | Under-provisioned, or one process on a multi-core box | `cluster`, or scale replicas horizontally behind a load balancer |
| Latency rises with concurrency, CPU low, DB CPU low | **Connection-pool exhaustion.** Requests are queuing for a connection | Size the pool deliberately; add timeouts; find the query that holds connections too long. **Story hook: this is precisely the Vkonnect evening-peak incident** |
| One endpoint slow, DB CPU high | Missing index, or a full table scan | `EXPLAIN`, then index (§19) |
| Query count scales with result count | **N+1** | Eager join, an `IN` batch, or DataLoader in GraphQL (§22) |
| Slow only for large result sets | No pagination; serialising tens of thousands of rows | Cursor pagination; stream the response |
| Repeated identical reads | No caching | Redis with a deliberate TTL and an explicit invalidation story (§27) |
| Latency tracks a third party | External API is the bottleneck | Timeouts, circuit breaker, cache, or make it asynchronous behind a queue |
| Latency grows over the test, memory climbing | Leak (§13) | Heap snapshots, diff them |
| Many small outbound calls | New TCP and TLS handshake each time | HTTP keep-alive: a shared `Agent` with `keepAlive: true` |
| Large JSON responses | Bandwidth and serialisation | gzip/brotli compression, field selection, pagination |

### 12.4 The close — what earns the senior mark

> "Then I would fix **one** thing and rerun the same load test, because if I change five things I learn nothing about which one mattered. And I would separate the two questions that get conflated here: is the service slow, or is it merely saturated? If a single request is slow at low load, that is an optimisation problem. If a single request is fast but p95 degrades under concurrency, that is a capacity or queueing problem, and the answer is more likely pool sizing, caching or horizontal scaling than clever code.
>
> Finally I would leave behind whatever was missing that made this hard to diagnose — event-loop lag on a dashboard, per-dependency latency, and an alert on the leading indicator instead of the customer complaint."

That last sentence is worth memorising. It is a *lead* answer, and 🟢 a lead round is reported in this loop.

- [ ] Can deliver §12.2 unprompted in about ninety seconds
- [ ] Can name a cause and its fix for every row of §12.3
- [ ] Know one command to measure event-loop lag (`perf_hooks.monitorEventLoopDelay`, or Clinic.js)

---

## 13. Node.js memory leaks

🟡 A natural follow-up to §12, and a favourite for separating people who have run production from people who have not. **You have a real story here** — the Lambda stale-connection bug in [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md).

### 13.1 The nine sources

| Source | How it leaks |
|---|---|
| Module-scope / global state | A `const cache = {}` at module scope lives for the process's lifetime. Nothing evicts it |
| Uncleared timers | `setInterval` that is never cleared keeps its closure, and everything the closure references, alive forever |
| Event listeners | Adding a listener per request without removing it. The classic warning is `MaxListenersExceededWarning` |
| Closures | A callback closing over a large request or buffer keeps it alive as long as the callback is reachable |
| Unbounded caches | A `Map` used as a cache with no size limit and no TTL is a memory leak with a friendly name |
| Retained references | Keeping the whole parent object when you only needed one field. Very common with `Buffer.slice`, which shares the parent's memory |
| Large buffers | Reading a whole file into memory instead of streaming |
| Growing arrays | An in-memory queue, or an in-memory log or metrics array that is appended to and never drained |
| Connections | Pools that are created per request instead of once, or never closed |

### 13.2 How you investigate — the tool ladder

1. **Confirm it is a leak, not just a big heap.** Run steady load and watch `process.memoryUsage()` — specifically `heapUsed` and `rss` — across a long window. A leak *does not come back down after garbage collection*; a busy service simply plateaus higher. Without this step you will optimise something that was never broken.
2. **Reproduce under load**, so the growth is fast enough to see.
3. **Take two heap snapshots** with `node --inspect`, then Chrome DevTools → Memory → Heap snapshot: one at steady state, one after a few minutes of load.
4. **Diff them.** The Comparison view sorted by delta tells you which constructor grew. That single view solves most leaks.
5. **Follow the retainer path** on the largest offender. It shows you exactly what is holding the object, which is nearly always the actual answer.
6. **In production**, watch RSS and heapUsed in your APM (CloudWatch, Datadog, New Relic) with an alert on sustained growth, not on a single threshold breach.

**Vocabulary to use correctly:** RSS is the total resident memory of the process, which includes buffers and native memory. `heapUsed` is only V8's JavaScript heap. A leak in `Buffer`s shows in RSS while the heap looks calm — a distinction that impresses precisely because most candidates conflate them.

### 13.3 Five debugging scenarios ✍️

<details><summary><b>Scenario 1 — memory climbs steadily, restarts fix it for a day</b></summary>

**Findings:** heapUsed grows monotonically under constant traffic and never recovers after GC.
**Diagnosis path:** two snapshots and a diff. Growth concentrated in one constructor.
**Most likely culprits:** a module-scope `Map` cache with no eviction, or a `setInterval` accumulating.
**Fix:** bound the cache — an LRU with a max size and a TTL. You have an LRU implementation to reference at [16-DSA-Practice/design/lru-cache.js](../../16-DSA-Practice/design/lru-cache.js), which makes this a nice interview bridge from data structures to production.
**The line that scores:** "an unbounded cache is a memory leak with better marketing."
</details>

<details><summary><b>Scenario 2 — MaxListenersExceededWarning after some hours</b></summary>

**Findings:** the warning names an emitter and a count that crosses eleven.
**Diagnosis:** something registers a listener per request on a long-lived emitter — a shared database client, a socket, `process`.
**Fix:** register once at startup, or pair every `on` with an `off` in a `finally`. Raising `setMaxListeners` hides the symptom and is the wrong answer.
**Follow-up they may ask:** "when *is* raising the limit correct?" When you genuinely have a known, bounded, larger number of subscribers, and you set it deliberately rather than to silence a warning.
</details>

<details><summary><b>Scenario 3 — RSS is huge, heapUsed looks normal</b></summary>

**Findings:** the JavaScript heap is calm, the process is enormous.
**Diagnosis:** native memory — `Buffer`s, or a native addon. Typically a file upload or an image pipeline reading whole files into memory.
**Fix:** stream instead of buffering — `pipeline(readStream, transform, writeStream)`. Also check `Buffer.slice`, which **shares** the parent buffer's memory, so slicing 10 bytes out of a 50 MB buffer can retain all 50 MB. `Buffer.from(slice)` copies and releases the parent.
**Story hook:** the UTEC S3 thumbnail and watermarking Lambdas are exactly this shape of workload.
</details>

<details><summary><b>Scenario 4 — memory spikes only during the nightly report</b></summary>

**Findings:** a sawtooth, correlated with a cron job. Sometimes an out-of-memory kill.
**Diagnosis:** the job loads an entire result set into an array before writing it.
**Fix:** stream the query and process in batches; write output as a stream rather than building one giant string. If it must be in memory, give the job its own process so it cannot take the API down with it.
**The senior point:** an API process and a batch process have opposite memory profiles and should not share a container.
</details>

<details><summary><b>Scenario 5 — a serverless function degrades across invocations</b></summary>

**Findings:** cold invocations are fine, warm containers get slower and occasionally return stale data.
**Diagnosis:** module-scope state persisting across invocations on a reused container — a growing array, or a pooled connection that the database has since closed.
**Fix:** treat module scope as deliberately shared. Cache only what is safe to share (configuration, a client), never per-request state. For connections, validate before reuse and handle the server-gone-away error with a reconnect.
**This is your real story.** Per your behavioural notes, the UTEC Lambdas were returning intermittently stale data because Lambda reused MySQL connections that had already timed out; the fix was pooling with keep-alive checks, a health-check query before reuse, and automatic reconnection, taking intermittent errors from roughly 5% to near zero. Tell it in that order: symptom, hypothesis, evidence, fix, measurement.
</details>

- [ ] All nine leak sources
- [ ] The RSS-versus-heapUsed distinction
- [ ] Taken an actual heap snapshot at least once ✍️
- [ ] Scenario 5 told out loud in under two minutes

---

## 14. Worker threads vs cluster vs child process

🟡 A predictable follow-up to §12, and 🔵 justified by the JD's performance and optimisation language.

**Revision:** [03-NodeJS/03-streams-workers.md](../../03-NodeJS/03-streams-workers.md)

### 14.1 Why Node handles I/O concurrency without any of them

Because I/O concurrency was never a threading problem. When you `await` a query, your JavaScript yields, the socket is registered with the OS, and the loop serves other requests until the OS says the data is ready. Ten thousand waiting requests cost ten thousand cheap registrations, not ten thousand threads. **Adding threads to an I/O-bound Node service usually makes it slower**, because you have added coordination cost to solve a problem that did not exist.

### 14.2 When CPU work breaks that model

There is one JavaScript thread. A three-second synchronous hash occupies it for three seconds, during which nothing else runs — not other requests, not timers, not health checks. Concurrency collapses to one. This is why a single expensive endpoint can take down an otherwise healthy service, and why event-loop lag is the metric that reveals it.

### 14.3 The comparison

| | **Worker Threads** | **Cluster** | **Child Process** | **Async I/O** |
|---|---|---|---|---|
| Unit | Thread inside the process | Forked Node processes | A separate process, any program | No extra unit |
| Memory | Separate heaps, shared via `SharedArrayBuffer` | Fully separate | Fully separate | Shared, one heap |
| Startup cost | Low (~ms) | Higher | Highest | None |
| Communication | `postMessage`, structured clone | IPC | IPC, stdio, pipes | n/a |
| Use it for | **CPU-bound work in-process** — hashing, image resizing, parsing, compression | **Using all cores for the same HTTP server** | **Running another program** — ffmpeg, a Python script, a shell tool | **Everything I/O** — the default |
| Do not use for | I/O | CPU-bound work in one request | Anything you can do in-process | CPU-bound work |

**The distinction interviewers actually want:** cluster gives you *more of the same server*; worker threads give you *somewhere to put the expensive thing* so the server stays responsive. They solve different problems and are often used together.

### 14.4 Scenario questions

<details><summary><b>"Image and video processing is blocking API requests. What do you change?"</b> 🟠</summary>

Answer in two tiers, and say the tiers out loud.

**If it must be synchronous to the request** — the user waits for a thumbnail — put the CPU work in a **worker-thread pool** sized near the core count, keep the HTTP handler as a thin async caller, and set a timeout so one pathological file cannot occupy a worker forever. The event loop stays free and other endpoints keep their latency.

**But the better answer for video is usually not to do it in the request at all.** Accept the upload, write it to object storage, enqueue a job, return `202 Accepted` with a status URL, and process it in a separate worker service, notifying via webhook or WebSocket when it is ready. That gives you retries, back-pressure, independent scaling, and an API that cannot be taken down by a large file.

**Then make it concrete from your own work:** *"That is essentially what we did at UTEC. S3 thumbnail generation and watermarking were separate Lambdas triggered by upload events rather than work in the request path, and the notification engine used SNS fan-out into SQS so a slow channel could not block the others. Serverless made the split obvious, but the same reasoning applies to a container: put CPU work behind a queue unless the user genuinely has to wait for it."*

**Expect the pushback:** "Isn't a queue over-engineering for thumbnails?" Concede honestly — for small images with a fast library, an in-process worker pool is simpler and correct. The queue earns its complexity when jobs are slow, failure-prone, or need retrying. Judgement, not dogma, is what is being scored.
</details>

<details><summary><b>"CSV export of a million rows times out. What do you do?"</b> 🟠</summary>

Do not build the string in memory. Stream the query, transform to CSV rows in a `Transform` stream, and pipe to the response with `Content-Disposition` set. Memory stays flat regardless of row count.

If it still exceeds a sensible request lifetime, make it a job: enqueue, generate to S3, deliver a presigned URL by email or notification. **You built the presigned-URL service at UTEC**, so this is a story rather than a theory. Note the trade-off honestly: a streamed download is simpler and gives instant feedback, but it cannot be retried and it holds a connection open.
</details>

<details><summary><b>"A regex is pinning CPU at 100%. What is happening?"</b> 🟠</summary>

Catastrophic backtracking — nested quantifiers over a crafted input, which is a real denial-of-service vector called ReDoS. It presents as one core pinned with event-loop lag through the roof. Fixes: rewrite the pattern to avoid ambiguous nesting, anchor it, bound the input length before matching, or use a linear-time engine. **Relevant to you:** input validation and sanitisation at the edge was part of the UTEC VAPT work, and bounding input length before an expensive operation is the cheap general defence.
</details>

- [ ] Can explain why I/O needs no threads
- [ ] The four-column comparison table
- [ ] The two-tier answer for the image/video question
- [ ] Streaming as the answer to large exports

---

## 15. React — 🔥🔥🔥🔥

🟢 **Reported directly**: React featured in the live-coding round for a Software Developer, together with CSS and frontend architecture. 🔵 React is also named first in the JD's framework list.

**Revision:** [01-hooks-deep-dive](../../04-React/01-hooks-deep-dive.md) · [02-rendering-reconciliation](../../04-React/02-rendering-reconciliation.md) · [03-memoization-performance](../../04-React/03-memoization-performance.md) · [04-state-management](../../04-React/04-state-management.md) · [05-patterns-interview-questions](../../04-React/05-patterns-interview-questions.md) · [06-mnc-frequently-asked](../../04-React/06-mnc-frequently-asked.md) · [08-testing](../../04-React/08-testing.md) · [Redux](../../05-Redux/01-redux-toolkit-fundamentals.md)

### 15.1 The five they are most likely to probe

**1. Why did this component re-render?** A component re-renders when its state changes, when its context value changes, or when its parent re-renders — **not** because its props "changed," since a parent re-render re-renders children regardless of prop equality unless you memoise. Fixes in order of preference: move state down so fewer components sit below it; lift the expensive subtree into a prop so it does not re-create; then `React.memo`, `useMemo`, `useCallback`. Reach for memoisation *last*, because it has a real cost and most badly-performing React is badly-shaped state.

**2. The `useEffect` dependency array and the stale closure.** An effect captures the values from the render in which it ran. Give it `[]` and it captures the first render forever.

```jsx
// ❌ logs 0 forever — count is captured from the first render
useEffect(() => {
  const id = setInterval(() => console.log(count), 1000);
  return () => clearInterval(id);
}, []);

// ✅ fix 1 — functional update, no dependency on the value at all
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []);

// ✅ fix 2 — a ref holding the latest value, when you need to read it
const latest = useRef(count);
useEffect(() => { latest.current = count; });
```

**Two fixes, named, is the senior answer.** Name the third too if pushed: put `count` in the deps and accept that the interval is torn down and recreated each change, which is correct but wasteful.

**3. Cleanup and race conditions in data fetching.** The bug: two rapid searches, the slower first response arrives last and overwrites the newer one.

```jsx
useEffect(() => {
  const ctl = new AbortController();
  let alive = true;
  (async () => {
    try {
      const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctl.signal });
      if (alive) setResults(await r.json());
    } catch (e) {
      if (e.name !== 'AbortError' && alive) setError(e);
    }
  })();
  return () => { alive = false; ctl.abort(); };
}, [q]);
```

**4. `useMemo` vs `useCallback` vs `React.memo`.** `useMemo` caches a computed value; `useCallback` caches a function identity; `React.memo` skips a child's re-render when props are shallow-equal. They only work *together* — `React.memo` on a child is useless if the parent passes a fresh inline arrow every render, which is the single most common wasted optimisation in React code, and a great thing to spot in a code review (§26).

**5. Keys and reconciliation.** Keys tell React which element is which across renders. Using the array index as a key breaks the moment the list can reorder, insert or delete — state gets attached to the wrong row, inputs keep the previous row's text. Use a stable id. Deeper: [02-rendering-reconciliation.md](../../04-React/02-rendering-reconciliation.md).

**Also be ready for:** controlled vs uncontrolled inputs, lifting state, Context (and why it re-renders every consumer when the value identity changes), `useReducer` for state with interdependent transitions, error boundaries, `React.lazy` with `Suspense` for route-level code splitting, and custom hooks as the way you share logic rather than duplicating effects.

### 15.2 Ten live React exercises ✍️

🟢 Live coding is reported. **Type these. Reading them is worth almost nothing.** Each lists the requirement, the trap, and the follow-up you should expect.

<details><summary><b>1. Search with debounce</b> — the most likely React live exercise</summary>

**Requirement:** an input that queries an API only after the user stops typing for 300 ms, with loading and error states, and no stale results.

```jsx
function useDebounced(value, ms = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);   // ← the whole trick is this cleanup
  }, [value, ms]);
  return v;
}

function Search() {
  const [q, setQ] = useState('');
  const [state, setState] = useState({ loading: false, error: null, items: [] });
  const dq = useDebounced(q, 300);

  useEffect(() => {
    if (!dq) { setState({ loading: false, error: null, items: [] }); return; }
    const ctl = new AbortController();
    setState(s => ({ ...s, loading: true, error: null }));
    fetch(`/api/search?q=${encodeURIComponent(dq)}`, { signal: ctl.signal })
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(items => setState({ loading: false, error: null, items }))
      .catch(e => { if (e.name !== 'AbortError') setState({ loading: false, error: e.message, items: [] }); });
    return () => ctl.abort();
  }, [dq]);

  return (
    <div>
      <input value={q} onChange={e => setQ(e.target.value)} aria-label="Search" />
      {state.loading && <p>Loading…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      <ul>{state.items.map(i => <li key={i.id}>{i.name}</li>)}</ul>
    </div>
  );
}
```

**Edge cases:** empty query should not fire a request; the in-flight request must be aborted; trailing whitespace; the user clearing the box mid-flight.
**Follow-ups:** "Debounce or throttle here, and why?" Debounce, because you only care about the final value. "Where would you put the debounce if this were a real app?" A custom hook, as above, so it is testable. "What does the abort actually prevent?" The out-of-order response overwriting a newer one, which is a correctness bug, not a performance one.
</details>

<details><summary><b>2. Pagination</b></summary>

**Requirement:** page through a list with previous and next, disabled at the boundaries, keeping the page in the URL.

**Trap:** deriving `totalPages` without guarding a zero-item result, giving "Page 1 of 0"; and not resetting to page 1 when a filter changes.
**Follow-up:** "Offset or cursor pagination on the backend?" This is where a full-stack candidate scores by crossing the boundary — see §21.4. Say that offset breaks under concurrent inserts because rows shift between pages, and gets slow at high offsets because the database still scans everything it skips.
</details>

<details><summary><b>3. Todo list</b></summary>

**Requirement:** add, toggle, delete, filter by all/active/done.
**Trap:** using the array index as a key, which breaks on delete; mutating state with `push` instead of returning a new array.
**Follow-up:** "When would you switch to `useReducer`?" Once transitions get interdependent — undo, bulk operations, optimistic updates — a reducer keeps the transition logic in one testable place.
</details>

<details><summary><b>4. Modal</b></summary>

**Requirement:** open and close, close on Escape and on backdrop click, do not close on content click.
**Trap:** forgetting `stopPropagation` on the content; leaving the Escape listener registered after unmount, which is a small memory leak and exactly §13.
**Follow-up:** "Accessibility?" `role="dialog"`, `aria-modal`, focus moved into the modal on open, focus restored on close, focus trapped while open. Say this even briefly. 🔵 The JD names responsive, user-friendly interfaces, and accessibility awareness is rare enough to be a differentiator.
</details>

<details><summary><b>5. Tabs</b></summary>

**Requirement:** a tab list where only the active panel renders.
**Trap:** losing panel state on switch when that was not intended, and no keyboard support.
**Follow-up:** "Controlled or uncontrolled?" Offer both and say why a library exposes both — uncontrolled is simpler, controlled is needed once the parent must drive or persist the selection.
</details>

<details><summary><b>6. Fetch with loading and error states</b></summary>

**Requirement:** load data on mount, showing loading, error with retry, empty, and success.
**Trap:** three separate `useState` calls that can express impossible combinations such as loading and error simultaneously. A single status union — `'idle' | 'loading' | 'error' | 'success'` — cannot.
**Follow-up:** "Would you use React Query?" Yes for real applications, because server state is not client state — caching, deduplication, refetch and stale-while-revalidate are not things worth rebuilding. **Story hook from your notes:** on Vkonnect, moving fetch state into query caching deleted about a third of the Redux code.
</details>

<details><summary><b>7. Infinite scroll</b></summary>

**Requirement:** load the next page when a sentinel element scrolls into view.
**Trap:** using a scroll listener instead of `IntersectionObserver`; firing multiple loads for the same page because the guard is missing; never disconnecting the observer.
**Follow-up:** "Infinite scroll or pagination?" Infinite scroll for feeds; pagination when users need to find and return to a specific position. Also note that infinite scroll makes the footer unreachable, which is a real product cost.
</details>

<details><summary><b>8. Form validation</b></summary>

**Requirement:** email and password with per-field errors, validating on blur and on submit, with submit disabled while invalid.
**Trap:** validating on every keystroke from the first render, so the form is red before the user has typed anything. Track "touched."
**Follow-up:** "At scale?" `react-hook-form` because uncontrolled inputs avoid a re-render per keystroke, plus a Zod schema shared with the backend so validation has one source of truth. **Story hook:** the Vkonnect patient-intake forms, where shared schemas killed the whole class of "frontend allows it, backend rejects it" bugs.
</details>

<details><summary><b>9. Memoized expensive list</b></summary>

**Requirement:** a list of 5,000 rows with a filter that stays responsive.
**Trap:** `React.memo` on the row while the parent passes `onClick={() => …}` inline, which defeats it completely. Wrap the handler in `useCallback` and the derived list in `useMemo`.
**Follow-up:** "What if it is 100,000 rows?" Memoisation stops being the answer; you virtualise, rendering only the visible window. Knowing where the technique runs out is the senior signal.
</details>

<details><summary><b>10. The Particle41-style CSS layout exercise</b> 🟢 — see §16.5</summary>

Reconstructed from the reported round. Do it there, with your hands.
</details>

### 15.3 Next.js and Angular — the conceptual answer 🔵

Both are in the JD. Your repo has neither, and pretending otherwise fails on the first follow-up. Prepare **comparison**, not depth.

**On Next.js** — you have real adjacent experience, and there is a Next.js app in this very repository at [prepverse/](../../prepverse/docs/ARCHITECTURE.md) if you need something concrete to point at:

> "I have not shipped a large Next.js application, but I have made the decision it exists to serve. The real question is where rendering happens. Server-rendering earns its keep when first paint and SEO are revenue — a commerce storefront — and costs you a render tier to run and scale. For an authenticated dashboard there is no SEO benefit and the added operational surface is not free. Concretely: the Olay storefront was the SSR case, and UTEC, which is entirely behind a login, was correctly a single-page app behind CloudFront. Same stack, opposite decisions, and the reason is the workload rather than the fashion. On the App Router specifically, the thing I would be learning is the server-component boundary — what can no longer use hooks or browser APIs, and where the serialisation boundary sits."

**On Angular:**

> "I have not worked in Angular. What I would say is that the difference that matters is not syntax — it is that Angular is opinionated and batteries-included, with dependency injection, RxJS and structure prescribed, whereas React gives you a rendering library and leaves architecture to you. That is a genuine trade: Angular gives consistency across a large team for free, and React gives flexibility you then have to govern yourself. Coming from React with strong TypeScript I would expect RxJS to be the real learning curve, not the templates."

**Do not bluff either one.** 🟢 The reported loop includes a team-lead conversation, and inflated claims are exactly what a lead round is for.

- [ ] The five probable topics, spoken
- [ ] Stale closure — two fixes named
- [ ] Fetch with abort, written from blank ✍️
- [ ] Exercises 1, 6, 8, 9 typed and run ✍️
- [ ] Next.js and Angular comparison answers rehearsed

---

## 16. HTML/CSS — the reported round

> **Read this section twice.** It is the highest-risk area in this entire file, for one reason: 🟢 CSS layout and div positioning is the **most specifically reported thing** in a Particle41 interview, and ❌ your repository contains essentially **nothing** on it. Every other section here is revision. This one is new work.

**Repo reality check:** searching the whole repository for `grid-template` and `flex-direction` returns **zero matches**. `flexbox` and `z-index` appear only in passing inside two React files. You have no CSS notes.

**After this interview, create `04-React/10-css-layout-fundamentals.md`** and move the durable parts of this section there, per CLAUDE.md rule 4.

### 16.1 The reported exercise

🟢 A Software Developer candidate reported a live-coding task involving building a visual layout with three elements or images positioned **diagonally within a 3 × 3 arrangement**.

⚠️ **The reconstruction below is mine, not the original problem.** I do not have the original wording, only the description of its shape. Do not walk in expecting this exact task.

**What is actually being evaluated — and this matters more than the puzzle:**

> Can the candidate read a visual requirement, explain an approach *before* coding, implement it live, style it correctly, and keep talking the whole time?

That is a communication test wearing a CSS costume. A candidate who narrates a slightly clumsy Grid solution beats a silent candidate who produces a perfect one.

### 16.2 The Grid solution — learn this one first

```html
<div class="grid">
  <div class="cell a">1</div>
  <div class="cell b">2</div>
  <div class="cell c">3</div>
</div>
```

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 8px;
  aspect-ratio: 1;          /* keeps the 3×3 square as it scales */
  max-width: 480px;
}

/* explicit placement — row then column, 1-indexed */
.a { grid-area: 1 / 1; }
.b { grid-area: 2 / 2; }
.c { grid-area: 3 / 3; }

.cell {
  display: grid;
  place-items: center;      /* the shortest centring in CSS */
  background: #4f46e5;
  color: #fff;
  border-radius: 8px;
}
```

**Say while typing:** *"I'm using Grid because the requirement is explicitly two-dimensional — rows and columns — and Grid lets me place each item by coordinate rather than fake it with margins. `grid-area: 1 / 1` is row-start / column-start. `aspect-ratio: 1` keeps it square as it scales, so the diagonal stays a diagonal."*

That short narration demonstrates: correct tool choice, knowledge of the syntax, and awareness of responsive behaviour. Those are the three things being marked.

### 16.3 The four variations — prepare all of them ✍️

**A. The opposite diagonal (top-right to bottom-left):**
```css
.a { grid-area: 1 / 3; }
.b { grid-area: 2 / 2; }
.c { grid-area: 3 / 1; }
```

**B. Dynamic N × N, generated in React** — the follow-up most likely to be asked, because it turns a CSS question into a full-stack one:

```jsx
function Diagonal({ n = 3, reverse = false }) {
  const items = Array.from({ length: n }, (_, i) => ({
    id: i,
    row: i + 1,
    col: reverse ? n - i : i + 1,
  }));

  return (
    <div
      className="grid"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${n}, 1fr)`,
        gridTemplateRows: `repeat(${n}, 1fr)`,
        gap: 8,
        aspectRatio: '1',
      }}
    >
      {items.map(({ id, row, col }) => (
        <div key={id} className="cell" style={{ gridRow: row, gridColumn: col }}>
          {id + 1}
        </div>
      ))}
    </div>
  );
}
```

**Note what makes this a good answer:** only the diagonal cells are rendered at all, rather than rendering all n² cells and hiding most of them. If asked to render the full grid with the diagonal highlighted, that is the version where the index-to-coordinate maths is `row === col`, and for the anti-diagonal `row + col === n + 1`.

**C. Flexbox alternative** — worth knowing, and worth being honest that it is the worse tool here:

```css
.flex-grid { display: flex; flex-direction: column; gap: 8px; }
.row       { display: flex; gap: 8px; flex: 1; }
.slot      { flex: 1; aspect-ratio: 1; }         /* invisible spacer */
.slot.filled { background: #4f46e5; border-radius: 8px; }
```

**Say:** *"Flexbox is one-dimensional, so I have to build rows and then fill each row with placeholder slots to hold the position. It works, and it is what we did before Grid, but I am now describing the layout in terms of spacers rather than coordinates, which is more code and less intent. If the requirement is a grid, Grid is the honest answer."* Being able to argue the trade-off is worth more than either implementation.

**D. Absolute positioning** — mention only to reject it: it requires a positioned ancestor and hard-coded percentages, and it does not survive a change to n. Naming a solution you rejected, with the reason, is a strong senior habit.

### 16.4 CSS fundamentals you must not fumble

| Topic | The answer that must be instant |
|---|---|
| **Box model** | content → padding → border → margin. `box-sizing: border-box` makes width include padding and border, which is why almost every stylesheet sets it globally |
| **`position`** | `static` default · `relative` offset from its normal spot, **and creates a containing block for absolute children** · `absolute` removed from flow, positioned against the nearest positioned ancestor · `fixed` against the viewport · `sticky` relative until a scroll threshold, then fixed within its parent |
| **Why sticky "doesn't work"** | Three usual causes: no threshold given (`top: 0` is required), an ancestor with `overflow: hidden` or `auto`, or the parent being too short to scroll within |
| **Specificity** | inline (1,0,0,0) > id (0,1,0,0) > class/attribute/pseudo-class (0,0,1,0) > element/pseudo-element (0,0,0,1). `!important` overrides all of it and is a debt you take on |
| **`z-index`** | Only applies to positioned elements (or flex/grid children). It is **scoped to a stacking context** — so `z-index: 9999` inside a context loses to a sibling context with a lower one. Contexts are created by `position` plus a `z-index`, and also by `opacity < 1`, `transform`, `filter`, `will-change`. **The `transform` case is the one that catches people** |
| **Centring** | Grid: `place-items: center`. Flex: `justify-content: center; align-items: center`. Absolute: `inset: 0; margin: auto` on a sized box |
| **Flex axes** | `justify-content` runs along the **main** axis, `align-items` across the **cross** axis. `flex-direction: column` swaps which is which. This is the most common flexbox confusion, so say it deliberately |
| **`flex: 1`** | Shorthand for `flex-grow: 1; flex-shrink: 1; flex-basis: 0%`. The `0%` basis is why `flex: 1` gives equal widths and `flex-grow: 1` alone does not |
| **`display`** | `block` · `inline` (ignores width/height and vertical margins) · `inline-block` · `flex` · `grid` · `none` removes it from the layout entirely, unlike `visibility: hidden` which keeps its space |
| **Overflow** | `visible` · `hidden` clips **and creates a scroll container, which breaks sticky descendants** · `scroll` always shows bars · `auto` shows them when needed |
| **Responsive** | Mobile-first: base styles, then `@media (min-width: …)` to add. Prefer intrinsic sizing — `minmax()`, `auto-fit`, `clamp()` — over breakpoint proliferation |
| **Semantic HTML** | `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`, `button` for actions and `a` for navigation. Free accessibility and free SEO |
| **Accessibility basics** | Alt text, label every input, keyboard reachability, visible focus, sufficient contrast, do not disable outlines without a replacement |

**The one-line responsive grid worth memorising** — it impresses out of proportion to its length:
```css
grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
```
No media query, no breakpoints: the grid fits as many 240px-minimum columns as will fit and shares the leftover space.

### 16.5 The drill ✍️

Set a timer. **Twenty minutes, one HTML file, no framework, no Google.**

1. 3 × 3 grid, three items on the main diagonal, responsive, square. **Narrate aloud the whole time, as if screen-sharing.**
2. Without stopping, flip it to the opposite diagonal.
3. Convert to a React component taking `n` and `reverse` as props.
4. Answer out loud: "why Grid and not Flexbox here?"

- [ ] Ran the 20-minute drill, narrating ✍️
- [ ] Grid solution written from memory, no reference ✍️
- [ ] React N × N version written ✍️
- [ ] Flexbox alternative, plus the honest trade-off
- [ ] Every row of the §16.4 table answered instantly
- [ ] The `auto-fit` / `minmax` one-liner memorised
- [ ] Can explain `z-index` failing inside a `transform`ed ancestor

### 16.6 Likely CSS interview questions 🟠

1. Centre a div horizontally and vertically — give three ways.
2. Difference between `display: none`, `visibility: hidden`, and `opacity: 0`. (Layout removed; space kept but invisible; visible-space and **still interactive**, which is the one people forget.)
3. Explain the box model and what `border-box` changes.
4. When Grid, when Flexbox? (Two dimensions versus one; content-driven versus layout-driven.)
5. How does `position: sticky` work and why does it silently fail?
6. What creates a stacking context?
7. `em` versus `rem` versus `%` versus `vh/vw` versus `clamp()`.
8. How would you make this layout responsive without media queries?
9. What is specificity, and how do you fix a specificity war? (Lower it — do not escalate with `!important`.)
10. CSS Modules, styled-components, or Tailwind — and why? (Scoping strategy, runtime cost, and team consistency.)

### 16.7 Tailwind and Bootstrap 🔵

Both are named in the JD; neither is in your repo. One paragraph is enough:

> "Tailwind is utility-first: you compose styles in the markup and the build strips everything unused, so the shipped CSS stays small and there is no naming debate. The cost is verbose markup and a real dependency on the extraction step. Bootstrap is component-first — you get a design system and a grid immediately, which is why it wins for internal tools and admin panels, and why it loses when the design is custom, since you spend your time overriding it. I have worked mostly with CSS Modules and plain CSS. What carries across is that all three are answers to the same question, which is how you scope styles so one team's CSS cannot break another's."

---

## 17. DSA / live coding — 26 problems

**Calibration first.** 🟢 Reported interview difficulty is **3.0–3.1 out of 5**, and reported coding is practical rather than competitive. This is **not** a FAANG algorithm loop. Do not spend a week on dynamic programming for this company. Spend it on arrays, strings, hash maps, and the async-JavaScript problems that a Node interviewer actually reaches for.

**Revision:** [08-DSA/01-arrays-strings](../../08-DSA/01-arrays-strings.md) · [02-hash-maps](../../08-DSA/02-hash-maps.md) · [03-two-pointers](../../08-DSA/03-two-pointers.md) · [04-stack-queue](../../08-DSA/04-stack-queue.md) · [05-sliding-window](../../08-DSA/05-sliding-window.md) · [06-linked-list](../../08-DSA/06-linked-list.md) · [10-binary-search](../../08-DSA/10-binary-search.md) · [11-mnc-frequently-asked](../../08-DSA/11-mnc-frequently-asked.md) · [12-prefix-sum](../../08-DSA/12-prefix-sum.md) · [03-pattern-based-must-know](../../01-JavaScript/03-pattern-based-must-know.md)

**Log every problem you solve in [16-DSA-Practice/LOG.md](../../16-DSA-Practice/LOG.md).** Per CLAUDE.md rule 1, a solved-and-logged problem is evidence; a read problem is not. That log currently sits at zero.

### 17.1 The core twelve — full treatment

<details><summary><b>P1 — Two Sum</b> · hash map · Easy</summary>

**Brute force:** every pair, O(n²).
**Optimised:** one pass, storing value → index; for each `n`, look for `target - n` in the map.
**Complexity:** O(n) time, O(n) space.
**Edge cases:** no solution; duplicates (`[3,3]`, target 6); negatives; the same element must not be used twice.

```js
const twoSum = (nums, target) => {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);   // set AFTER the check — that ordering is the trap
  }
  return [];
};
```

**Follow-up:** "What if the array is sorted?" Two pointers, O(1) extra space. "All pairs, not one?" Then duplicate handling becomes the whole problem, and you must decide whether pairs are by index or by value.
</details>

<details><summary><b>P2 — Longest substring without repeating characters</b> · sliding window · Medium</summary>

**Brute force:** every substring, check uniqueness. O(n³) or O(n²) with a set.
**Optimised:** sliding window with a map of character → last index. When you see a repeat *inside the window*, jump the left edge past it.
**Complexity:** O(n) time, O(min(n, charset)) space.
**Edge cases:** empty string; all identical; all distinct; spaces and non-ASCII.

```js
const lengthOfLongestSubstring = (s) => {
  const last = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    // only move left forward, never backward — the classic bug
    if (last.has(ch) && last.get(ch) >= left) left = last.get(ch) + 1;
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
};
```

**The bug to mention aloud:** without `last.get(ch) >= left`, a repeat from *before* the window drags `left` backwards and the answer is wrong. Saying that unprompted is a strong signal.
**Follow-up:** "Return the substring, not the length." Track the best left index too.
</details>

<details><summary><b>P3 — Valid parentheses</b> · stack · Easy</summary>

**Optimised:** push openers, and on a closer check the top matches. Valid only if the stack is empty at the end.
**Complexity:** O(n) / O(n).
**Edge cases:** empty string is valid; `"]"` alone; `"("` alone — the unclosed case is the one people forget.

```js
const isValid = (s) => {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;   // ← the forgotten line
};
```

**Follow-up:** "Return the index of the first invalid character," or "handle other characters between brackets."
</details>

<details><summary><b>P4 — Palindrome check</b> · two pointers · Easy</summary>

**Optimised:** two pointers from both ends, skipping non-alphanumerics, comparing case-insensitively.
**Complexity:** O(n) time, **O(1) space** — which is the point, because the one-liner `s === [...s].reverse().join('')` is O(n) space.
**Edge cases:** empty and single-character are palindromes; punctuation and spaces; mixed case.

```js
const isPalindrome = (s) => {
  let i = 0, j = s.length - 1;
  const ok = (c) => /[a-z0-9]/i.test(c);
  while (i < j) {
    while (i < j && !ok(s[i])) i++;
    while (i < j && !ok(s[j])) j--;
    if (s[i].toLowerCase() !== s[j].toLowerCase()) return false;
    i++; j--;
  }
  return true;
};
```

**Say this:** "The reverse-and-compare one-liner is fine and I would ship it for short strings. Two pointers is O(1) space and stops early on the first mismatch, so it is what I would use if the input can be large." Showing you know both, and when each is right, is worth more than either.
</details>

<details><summary><b>P5 — Frequency counter</b> · hash map · Easy</summary>

**The most reused pattern on this list** — anagrams, duplicates, majority element, first unique, and character counts all reduce to it.

```js
const freq = (arr) => arr.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());
```

**Why `Map` and not an object:** any key type, no prototype-key collisions (a key literally named `constructor`), insertion order preserved, and `.size`.
**Follow-up:** "Are these two strings anagrams?" Compare frequency maps, or sort both — and state the trade-off: sorting is O(n log n) with no extra space, counting is O(n) time with O(k) space.
</details>

<details><summary><b>P6 — Remove duplicates</b> · set · Easy</summary>

```js
const unique       = (arr) => [...new Set(arr)];                       // primitives
const uniqueBy     = (arr, key) => [...new Map(arr.map(o => [o[key], o])).values()];  // objects, last wins
const uniqueByFirst = (arr, key) => {
  const seen = new Set();
  return arr.filter(o => !seen.has(o[key]) && seen.add(o[key]));       // first wins
};
```

**The follow-up that always comes:** "these are objects, dedupe by `id`." `Set` compares by reference, so it does nothing for objects. Then: "do you keep the first or the last occurrence?" Both versions are above — asking that question yourself is the senior move.
</details>

<details><summary><b>P7 — Count unique values in a sorted array</b> · two pointers · Easy</summary>

```js
const countUnique = (arr) => {
  if (arr.length === 0) return 0;   // the edge case that fails most attempts
  let i = 0;
  for (let j = 1; j < arr.length; j++) if (arr[i] !== arr[j]) arr[++i] = arr[j];
  return i + 1;
};
```

**The point of the exercise:** O(1) space, in-place, exploiting sortedness. If you reach for a `Set` here you have answered a different question — say that out loud, then give the two-pointer version.
</details>

<details><summary><b>P8 — Merge two sorted arrays</b> · two pointers · Easy</summary>

```js
const merge = (a, b) => {
  const out = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  while (i < a.length) out.push(a[i++]);   // drain — both drains are required
  while (j < b.length) out.push(b[j++]);
  return out;
};
```

**Edge cases:** one array empty; different lengths; duplicates across both. Using `<=` rather than `<` keeps the merge **stable**, which matters when the elements are objects.
**Follow-up:** "Merge k sorted arrays." A min-heap gives O(n log k); pairwise merging is simpler and acceptable to state as the pragmatic option.
</details>

<details><summary><b>P9 — Find the duplicate</b> · set · Easy</summary>

```js
const firstDuplicate = (arr) => {
  const seen = new Set();
  for (const x of arr) { if (seen.has(x)) return x; seen.add(x); }
  return null;
};
```

**Follow-up worth knowing:** "Constant space, given `n + 1` numbers in the range 1 to n." Floyd's cycle detection, treating values as pointers, in O(n) time and O(1) space. You do not need to code it here — knowing it exists and naming it is enough at this bar.
</details>

<details><summary><b>P10 — Group anagrams</b> · hash map · Medium</summary>

```js
const groupAnagrams = (words) => {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');       // canonical form
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
};
```

**Complexity:** O(n · k log k) where k is the word length.
**Follow-up:** "Avoid the sort." Use a 26-slot count array as the key, giving O(n · k). Mention that the count key only holds for a known alphabet, which is the honest caveat.
</details>

<details><summary><b>P11 — Flatten a nested array</b> · recursion · Easy–Medium</summary>

```js
// built-in
const flat = (arr, depth = Infinity) => arr.flat(depth);

// recursive — what they actually want to see
const flatten = (arr) =>
  arr.reduce((acc, x) => acc.concat(Array.isArray(x) ? flatten(x) : x), []);

// iterative — no stack-overflow risk on deep nesting
const flattenIter = (arr) => {
  const stack = [...arr], out = [];
  while (stack.length) {
    const x = stack.pop();
    Array.isArray(x) ? stack.push(...x) : out.push(x);
  }
  return out.reverse();
};
```

**Follow-up:** "What breaks the recursive version?" Very deep nesting overflows the call stack, which is why the iterative version exists. Naming the failure mode is the whole point of the question.
</details>

<details><summary><b>P12 — Array intersection</b> · set · Easy</summary>

```js
const intersection = (a, b) => {
  const set = new Set(b);
  return [...new Set(a)].filter(x => set.has(x));
};
```

**Complexity:** O(n + m). The nested-loop version is O(n · m) — state that you rejected it.
**Follow-up:** "Preserve duplicate counts." Then it is a frequency-map problem (P5), decrementing counts as you match. **Ask which one they want** rather than guessing; the ambiguity is deliberate.
</details>

### 17.2 The async twelve — where a Node interview actually goes 🟡

These matter more for Particle41 than tree traversal does. 🔵 The role is Node-heavy, and these are the problems Node interviewers reach for.

<details><summary><b>P13 — Debounce</b> ✍️ — on the top-15 list</summary>

```js
function debounce(fn, wait = 300, { leading = false } = {}) {
  let timer = null;
  return function (...args) {
    const callNow = leading && timer === null;
    clearTimeout(timer);
    timer = setTimeout(() => { timer = null; if (!leading) fn.apply(this, args); }, wait);
    if (callNow) fn.apply(this, args);
  };
}
```
**Traps:** using an arrow for the returned function loses `this`; forgetting `clearTimeout`; not forwarding arguments.
**Follow-up:** "Add `cancel()` and `flush()`." Both are a few lines, and knowing why a real library has them shows you have used one.
</details>

<details><summary><b>P14 — Throttle</b> ✍️ — on the top-15 list</summary>

```js
function throttle(fn, limit = 300) {
  let last = 0, timer = null;
  return function (...args) {
    const now = Date.now();
    const remaining = limit - (now - last);
    if (remaining <= 0) { last = now; fn.apply(this, args); }
    else if (!timer) {                       // trailing call — do not drop the last event
      timer = setTimeout(() => { last = Date.now(); timer = null; fn.apply(this, args); }, remaining);
    }
  };
}
```
**The distinction, said in one line:** debounce waits for quiet, throttle enforces a rate.
</details>

<details><summary><b>P15 — Promise concurrency limiter</b> ✍️ — the best single senior-signal problem on this list</summary>

**Requirement:** run n async tasks with at most k in flight.

```js
async function mapWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;

  const worker = async () => {
    while (next < items.length) {
      const i = next++;                 // claim an index — sync, so no race
      results[i] = await fn(items[i], i);
    }
  };

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
```

**Why this is the good version:** k workers pulling from a shared cursor keeps exactly k in flight at all times, whereas chunking into batches of k idles while it waits for the slowest member of each batch. Say that difference out loud.
**Edge cases:** empty input; `limit` greater than the item count; `limit` of 0 should throw rather than hang forever; one task rejecting kills the whole thing unless you wrap with `allSettled` semantics.
**Follow-ups:** "Preserve input order?" It already does, because results are written by index. "Fail fast or collect errors?" Both are legitimate — ask which they want.
**Real relevance:** this is exactly the shape of "call a third-party API for 5,000 records without being rate-limited," which is UTEC's ten-plus integrations.
</details>

<details><summary><b>P16 — Retry with exponential backoff</b> ✍️ — on the top-15 list</summary>

```js
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function retry(fn, { attempts = 3, base = 200, factor = 2, jitter = true } = {}) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn(i);
    } catch (err) {
      lastErr = err;
      if (err.retryable === false || i === attempts - 1) break;
      const delay = base * factor ** i;
      await sleep(jitter ? delay * (0.5 + Math.random() / 2) : delay);
    }
  }
  throw lastErr;
}
```

**The three points that earn the mark:**
1. **Jitter**, so a thousand clients retrying do not synchronise into a thundering herd.
2. **Do not retry non-idempotent operations** blindly. A retried POST can charge a card twice — pair it with the idempotency key from §21.
3. **Do not retry a 400.** Retry timeouts, 429 and 5xx; a validation failure will fail identically forever.

Raising point 2 unprompted is a genuinely senior signal.
</details>

<details><summary><b>P17 — Async task runner / sequential pipeline</b></summary>

```js
const pipeline = (...fns) => (input) => fns.reduce((p, f) => p.then(f), Promise.resolve(input));
```
**Follow-up:** "Now add a per-step timeout." `Promise.race` against a rejecting timer — and note that the losing promise still runs, since JavaScript promises are not cancellable, which is why `AbortController` exists for real cancellation.
</details>

<details><summary><b>P18 — Promisify a callback API</b></summary>

```js
const promisify = (fn) => (...args) =>
  new Promise((res, rej) => fn(...args, (err, val) => (err ? rej(err) : res(val))));
```
**Follow-up:** "What does Node's own `util.promisify` add?" It honours `util.promisify.custom`, and it handles callbacks that yield multiple values. Knowing the built-in exists is part of the answer.
</details>

<details><summary><b>P19 — Implement Promise.all</b></summary>

```js
const promiseAll = (promises) =>
  new Promise((resolve, reject) => {
    const out = new Array(promises.length);
    let done = 0;
    if (promises.length === 0) return resolve([]);        // the forgotten base case
    promises.forEach((p, i) => {
      Promise.resolve(p).then(                            // wrap — entries may not be promises
        (v) => { out[i] = v; if (++done === promises.length) resolve(out); },
        reject                                            // first rejection wins
      );
    });
  });
```
**Three details that are marked:** the empty-array case resolves immediately; `Promise.resolve(p)` handles non-promise entries; results are written **by index**, not pushed, so order is preserved regardless of completion order.
</details>

<details><summary><b>P20 — Deep clone</b></summary>

```js
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);            // cycle handling

  let out;
  if (Array.isArray(value))    out = [];
  else if (value instanceof Date) return new Date(value);
  else if (value instanceof Map)  out = new Map();
  else if (value instanceof Set)  out = new Set();
  else out = Object.create(Object.getPrototypeOf(value));

  seen.set(value, out);
  if (out instanceof Map) for (const [k, v] of value) out.set(k, deepClone(v, seen));
  else if (out instanceof Set) for (const v of value) out.add(deepClone(v, seen));
  else for (const k of Reflect.ownKeys(value)) out[k] = deepClone(value[k], seen);
  return out;
}
```
**Open by saying `structuredClone` exists and is the right production answer**, then write this because they want to see the recursion, the cycle handling via `WeakMap`, and the special cases.
</details>

<details><summary><b>P21 — Event emitter</b></summary>

```js
class Emitter {
  #listeners = new Map();
  on(evt, fn)   { (this.#listeners.get(evt) ?? this.#listeners.set(evt, []).get(evt)).push(fn); return this; }
  off(evt, fn)  { this.#listeners.set(evt, (this.#listeners.get(evt) ?? []).filter(f => f !== fn)); return this; }
  once(evt, fn) { const w = (...a) => { this.off(evt, w); fn(...a); }; return this.on(evt, w); }
  emit(evt, ...a) {
    // copy before iterating — a handler may unsubscribe during emit
    for (const fn of [...(this.#listeners.get(evt) ?? [])]) fn(...a);
    return this;
  }
}
```
**The detail that scores:** copying the array before iterating, because a listener that removes itself during `emit` would otherwise corrupt the iteration. **Tie it to §13:** every `on` needs a matching `off`, or you have the listener leak.
</details>

<details><summary><b>P22 — Memoize with a cache key</b></summary>

```js
const memoize = (fn, keyFn = (...a) => JSON.stringify(a)) => {
  const cache = new Map();
  return (...args) => {
    const k = keyFn(...args);
    if (!cache.has(k)) cache.set(k, fn(...args));
    return cache.get(k);
  };
};
```
**The follow-up that matters most, and it is §13 again:** "What is wrong with this in a long-running server?" The cache is unbounded — it is a memory leak. Production needs an LRU with a max size and a TTL. You have [lru-cache.js](../../16-DSA-Practice/design/lru-cache.js) to point at.
</details>

<details><summary><b>P23 — Chunk an array / batch API calls</b></summary>

```js
const chunk = (arr, size) => {
  if (size < 1) throw new RangeError('size must be >= 1');   // guard against an infinite loop
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};
```
**Why it appears in Node interviews:** every batch API has a maximum items-per-call. **Story hook:** the UTEC notification engine batched SQS at 10 for high priority and 100 for low priority, deliberately, to trade latency against invocation cost.
</details>

<details><summary><b>P24 — Deep get / safe path access</b></summary>

```js
const get = (obj, path, fallback) => {
  const keys = Array.isArray(path) ? path : path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let cur = obj;
  for (const k of keys) {
    if (cur == null) return fallback;
    cur = cur[k];
  }
  return cur === undefined ? fallback : cur;
};
```
**Follow-up:** "Why not just use `?.`?" Because optional chaining needs the path at author time. This is for a path known only at runtime, from configuration or a query string.
</details>

### 17.3 The remaining pattern coverage

Skim these, do not grind them. Each links to the repo file that teaches it.

| # | Problem | Pattern | Difficulty | Note |
|---|---|---|---|---|
| P25 | Maximum subarray (Kadane) | running sum | Medium | [prefix-sum](../../08-DSA/12-prefix-sum.md) |
| P26 | Move zeroes to the end, in place | two pointers | Easy | [two-pointers](../../08-DSA/03-two-pointers.md) |
| P27 | Best time to buy and sell stock | single pass min | Easy | Track the minimum so far |
| P28 | Binary search + first/last occurrence | binary search | Easy–Med | [variants](../../08-DSA/15-binary-search-variants.md) |
| P29 | Merge overlapping intervals | intervals | Medium | Sort by start, then merge |
| P30 | Reverse a linked list | linked list | Easy | [linked-list](../../08-DSA/06-linked-list.md) — iterative three-pointer |
| P31 | Detect a cycle in a linked list | fast/slow | Easy | Floyd's |
| P32 | Min stack (O(1) minimum) | stack | Medium | [stack-queue](../../08-DSA/04-stack-queue.md) |
| P33 | Queue from two stacks | stack | Easy | Amortised O(1) — say "amortised" |
| P34 | First non-repeating character | frequency map | Easy | Two passes |
| P35 | Longest common prefix | strings | Easy | Vertical scan |
| P36 | Rotate an array by k, in place | reversal trick | Medium | Reverse all, then the two parts |

**Sanity rule:** if you cannot finish a problem in 25 minutes, it is above the reported bar for this company. Move on.

- [ ] P1–P12 solved from blank, logged in [LOG.md](../../16-DSA-Practice/LOG.md) ✍️
- [ ] P13–P16 solved from blank — **the highest-yield four for a Node role** ✍️
- [ ] P17–P24 read, and at least four typed ✍️
- [ ] P25–P36 skimmed, patterns recognised

---

## 18. SQL — 🔥🔥🔥🔥

**Why this ranks so high here:** 🔵 the job title itself is **"Full Stack Javascript & Database Developer."** *Database* is in the title. That is the strongest single signal in the posting, and it is why SQL sits at P1 in the assessment ranking rather than P3.

**Revision:** [01-joins-indexing](../../06-SQL-MySQL-MongoDB/01-joins-indexing.md) · [02-transactions-isolation](../../06-SQL-MySQL-MongoDB/02-transactions-isolation.md) · [04-explain-performance-tuning](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) · [05-mnc-frequently-asked](../../06-SQL-MySQL-MongoDB/05-mnc-frequently-asked.md)

### 18.1 ⭐ Use the playground — you already built it

This is your unfair advantage and almost nobody has one: [06-SQL-MySQL-MongoDB/playground/](../../06-SQL-MySQL-MongoDB/playground/README.md) is a **runnable MySQL environment** with a deterministic seed and a checker.

```bash
cd 06-SQL-MySQL-MongoDB/playground
./q.sh --status                      # connectivity + row counts — run this first
./q.sh -f mine.sql                   # run your attempt
./q.sh -f mine.sql --check solutions/01-second-highest-salary.sql   # compare RESULT SETS
./q.sh -x "SELECT …"                 # EXPLAIN ANALYZE
```

**Six reference solutions already exist**, each targeting a trap the seed data deliberately plants:
[01 second-highest salary](../../06-SQL-MySQL-MongoDB/playground/solutions/01-second-highest-salary.sql) (the tie trap) · [02 departments with no employees](../../06-SQL-MySQL-MongoDB/playground/solutions/02-departments-with-no-employees.sql) (anti-join) · [03 customers with no orders](../../06-SQL-MySQL-MongoDB/playground/solutions/03-customers-with-no-orders.sql) (**the `NOT IN` + NULL trap**) · [04 products never ordered](../../06-SQL-MySQL-MongoDB/playground/solutions/04-products-never-ordered.sql) · [05 employees out-earning their manager](../../06-SQL-MySQL-MongoDB/playground/solutions/05-employees-out-earning-manager.sql) (self-join) · [06 top 5 customers by revenue](../../06-SQL-MySQL-MongoDB/playground/solutions/06-top-5-customers-by-revenue.sql) (join fan-out plus tie-break).

⚠️ **Per `_meta/state.json`, those six have never been run against a live database.** Running them is a 20-minute task that converts six unverified files into six verified ones, and it is the highest-value SQL prep available to you. Set the MySQL credentials in `~/.my.cnf` inside WSL, then `./q.sh --status`, then `./verify.sh`.

### 18.2 The sixteen problems

Problems 1–6 have runnable reference solutions above. Write your own first, then `--check`.

<details><summary><b>1. Second highest salary</b> — the most-asked SQL interview question in existence</summary>

```sql
-- Portable, and correct on ties (DISTINCT matters)
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Window-function version — MySQL 8 / PostgreSQL
SELECT DISTINCT salary
FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rk FROM employees) t
WHERE rk = 2;
```
**The trap:** `LIMIT 1 OFFSET 1` returns the second *row*, not the second distinct *salary*. If the top salary is shared by two people it returns the top salary again. The playground seed plants this tie deliberately.
**Follow-up:** "Return NULL when there is no second salary." The `MAX` version already does; the `LIMIT` version returns an empty set, which is a different thing and often breaks the caller.
</details>

<details><summary><b>2. Nth highest salary</b></summary>

```sql
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rk FROM employees
) t WHERE rk = :n;
```
**Say the difference, it is a favourite:** `ROW_NUMBER` never ties and gives 1,2,3,4. `RANK` ties and **skips**, giving 1,1,3. `DENSE_RANK` ties and does **not** skip, giving 1,1,2. For "Nth highest salary" `DENSE_RANK` is nearly always the intended semantics.
</details>

<details><summary><b>3. Find duplicate records</b></summary>

```sql
SELECT email, COUNT(*) AS n
FROM customers
GROUP BY email
HAVING COUNT(*) > 1;
```
**The concept they are checking:** `WHERE` filters rows *before* grouping; `HAVING` filters groups *after*. You cannot use an aggregate in `WHERE`.
</details>

<details><summary><b>4. Delete duplicates, keeping the lowest id</b></summary>

```sql
-- MySQL 8 / PostgreSQL
WITH ranked AS (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) rn
  FROM customers
)
DELETE FROM customers WHERE id IN (SELECT id FROM ranked WHERE rn > 1);

-- Classic self-join form
DELETE c1 FROM customers c1
JOIN customers c2 ON c1.email = c2.email AND c1.id > c2.id;
```
**Say this before running anything:** "I would run it as a `SELECT` first to see exactly what it would delete, inside a transaction, and I would confirm the uniqueness rule with whoever owns the data — because 'duplicate' is a business definition, not a technical one." That sentence is worth more than the query.
</details>

<details><summary><b>5. Latest record per user</b> — the top-N-per-group pattern</summary>

```sql
-- Window function — the modern answer
SELECT * FROM (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, id DESC) rn
  FROM orders o
) t WHERE rn = 1;

-- Correlated-subquery form, portable to older MySQL
SELECT o.* FROM orders o
WHERE o.order_date = (SELECT MAX(o2.order_date) FROM orders o2 WHERE o2.customer_id = o.customer_id);
```
**The trap:** the second form returns **two rows** for a customer with two orders at the same timestamp. The window version with a tie-breaking `id` returns exactly one. Mentioning that unprompted is a strong signal.
**Index that makes it fast:** `(customer_id, order_date DESC)`.
</details>

<details><summary><b>6. Top 3 employees per department</b></summary>

```sql
SELECT department_id, name, salary FROM (
  SELECT e.*, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) rk
  FROM employees e
) t
WHERE rk <= 3
ORDER BY department_id, salary DESC;
```
**Follow-up:** "`DENSE_RANK` or `ROW_NUMBER` here?" It depends on whether ties should all be included. `DENSE_RANK` can return four rows for "top 3" when two salaries tie — which is usually what a human means by top three, but you should say the choice out loud rather than let it be an accident.
</details>

<details><summary><b>7. Users with no orders</b> — the NULL trap</summary>

```sql
-- LEFT JOIN anti-join — usually the best plan
SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

-- NOT EXISTS — equally good, and NULL-safe
SELECT c.id FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);

-- ⚠️ NOT IN — silently returns ZERO ROWS if any customer_id is NULL
SELECT c.id FROM customers c WHERE c.id NOT IN (SELECT customer_id FROM orders);
```
**Explain why:** `NOT IN` with a NULL in the list evaluates to UNKNOWN for every row, never TRUE, so the result is empty. This is the single most valuable SQL gotcha to be able to explain, and your playground seed plants it on purpose.
</details>

<details><summary><b>8. Running total</b></summary>

```sql
SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM payments;
```
**Follow-up:** "Per customer?" Add `PARTITION BY customer_id`. "What if two payments share a date?" The default frame with `ORDER BY` alone is `RANGE`, which lumps peer rows together and gives the same total to both. Writing `ROWS` explicitly, as above, is the fix — and knowing the `ROWS` versus `RANGE` distinction is a genuinely senior detail.
</details>

<details><summary><b>9. Monthly sales report</b></summary>

```sql
SELECT DATE_FORMAT(order_date, '%Y-%m') AS month,
       COUNT(*)      AS orders,
       SUM(total)    AS revenue,
       AVG(total)    AS avg_order_value
FROM orders
WHERE order_date >= '2026-01-01'
GROUP BY DATE_FORMAT(order_date, '%Y-%m')
ORDER BY month;
```
**The performance trap to raise:** wrapping the indexed column in a function, as in `WHERE YEAR(order_date) = 2026`, makes the predicate **non-sargable** and prevents the index being used. Keeping the column bare on the left of a range comparison, as above, keeps the index in play. Note the `GROUP BY` expression is fine, because it is not the filter.
**Follow-up:** "Months with no orders are missing." True — you need a calendar table or a generated series and a LEFT JOIN. Spotting the gap yourself is the point.
</details>

<details><summary><b>10. Month-over-month growth</b></summary>

```sql
WITH monthly AS (
  SELECT DATE_FORMAT(order_date, '%Y-%m') AS month, SUM(total) AS revenue
  FROM orders GROUP BY 1
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 2) AS pct_change
FROM monthly;
```
**The detail that scores:** `NULLIF(x, 0)` to avoid division by zero. Also know `LEAD` as the forward-looking twin.
</details>

<details><summary><b>11. Employees earning more than their manager</b> — self-join</summary>

```sql
SELECT e.name AS employee, m.name AS manager, e.salary, m.salary AS manager_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
```
**Note:** this is an INNER JOIN, so employees with no manager are excluded — which is usually correct here, but say it, because "does this include the CEO?" is the obvious follow-up.
</details>

<details><summary><b>12. Second-order aggregate — customers above the average order value</b></summary>

```sql
WITH per_customer AS (
  SELECT customer_id, AVG(total) AS avg_total FROM orders GROUP BY customer_id
)
SELECT c.name, p.avg_total
FROM per_customer p
JOIN customers c ON c.id = p.customer_id
WHERE p.avg_total > (SELECT AVG(total) FROM orders);
```
**Concept:** you cannot nest aggregates directly (`AVG(AVG(x))` is invalid), so you need a CTE or a derived table. That is precisely what is being tested.
</details>

<details><summary><b>13. Pagination — offset versus cursor</b></summary>

```sql
-- Offset — fine for page 3, terrible for page 3000
SELECT * FROM orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 60;

-- Keyset / cursor — constant cost regardless of depth
SELECT * FROM orders
WHERE (created_at, id) < (:last_created_at, :last_id)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```
**Two problems with OFFSET, and say both:** the database still reads and discards every skipped row, so page 3000 scans 60,000 rows; and under concurrent inserts rows **shift between pages**, so a user sees an item twice or never. Keyset pagination fixes both, at the cost of losing "jump to page 50."
**Index required:** `(created_at DESC, id DESC)` — the same columns as the sort, in the same order.
</details>

<details><summary><b>14. The N+1 problem, in SQL terms</b></summary>

```sql
-- ❌ what an ORM does lazily: 1 + N queries
SELECT * FROM orders WHERE customer_id = 1;      -- then, per row:
SELECT * FROM order_items WHERE order_id = ?;    -- × N

-- ✅ one query
SELECT o.id, i.* FROM orders o
JOIN order_items i ON i.order_id = o.id
WHERE o.customer_id = 1;

-- ✅ or two, which is often better than a wide join with fan-out
SELECT * FROM order_items WHERE order_id IN (:ids);
```
**The senior nuance:** a JOIN duplicates the parent row once per child, so for a wide parent with many children the two-query `IN` batch transfers less data and is frequently faster. Detect it in development with a query-count-per-request metric. **Story hook:** the Olay GraphQL resolvers used DataLoader batching from day one for exactly this reason (§22).
</details>

<details><summary><b>15. Optimise a slow query</b> — the process, not the answer</summary>

```sql
EXPLAIN ANALYZE
SELECT o.* FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE c.country = 'IN' AND o.status = 'pending'
ORDER BY o.created_at DESC LIMIT 20;
```
**What to look for, in order:** the access `type` (`ALL` means a full scan), `rows` examined versus rows returned, `Using filesort` and `Using temporary`, and whether the chosen index is the one you expected. Full walkthrough: [04-explain-performance-tuning.md](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) — see §19 for the scripted version of this scenario.
</details>

<details><summary><b>16. Transactions and isolation</b></summary>

```sql
START TRANSACTION;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
```
**ACID in one line each:** Atomicity, all or nothing. Consistency, constraints hold at the boundaries. Isolation, concurrent transactions do not see each other's partial work. Durability, a commit survives a crash.

| Level | Prevents | Still allows |
|---|---|---|
| Read uncommitted | nothing | dirty reads |
| Read committed | dirty reads | non-repeatable reads, phantoms |
| **Repeatable read** (MySQL/InnoDB default) | dirty + non-repeatable | phantoms in the standard; InnoDB largely prevents them with gap locks |
| Serializable | everything | nothing, at a throughput cost |

**PostgreSQL's default is Read Committed; MySQL's is Repeatable Read.** Knowing that the two differ by default is a good detail for a role naming both.
**Deadlock, in one sentence:** two transactions each hold what the other needs; the database detects the cycle and kills one, so **your application must be prepared to retry**. Prevent them by acquiring locks in a consistent order and keeping transactions short.
Deeper: [02-transactions-isolation.md](../../06-SQL-MySQL-MongoDB/02-transactions-isolation.md)
</details>

### 18.3 Indexing — the answers that must be instant 🔥🔥🔥🔥

| Concept | Answer |
|---|---|
| What an index is | A B+ tree ordered on the key. Point lookups and **range scans** are fast because leaves are linked. That is why an index helps `ORDER BY` and `BETWEEN`, not just equality |
| **Composite index order** | Leftmost-prefix rule. An index on `(a, b, c)` serves `a`, `(a,b)`, `(a,b,c)` — **not** `b` alone. This is the single most-asked indexing question |
| **ESR rule** | Equality first, then Sort, then Range. `WHERE status = ? AND created_at > ? ORDER BY created_at` wants `(status, created_at)` |
| Covering index | The index contains every column the query needs, so the engine never touches the row. Shows as `Using index` |
| Selectivity | Distinct values over total rows. Indexing a boolean is usually pointless; indexing an email is excellent. A low-selectivity leading column wastes a composite index |
| **Why not index everything** | Every index slows every write, occupies memory and disk, and gives the planner more chances to choose wrongly. Indexes are a read-write trade you make deliberately |
| Non-sargable predicates | `WHERE YEAR(d) = 2026`, `WHERE col LIKE '%x'`, and implicit type coercion all disable the index. Rewrite as a range |
| Clustered index | InnoDB stores the row *in* the primary-key tree, so secondary indexes carry the PK and need a second lookup. That is why a huge or random PK, such as a random UUID, hurts everything |

- [ ] Ran `./q.sh --status` and `./verify.sh` against a live database ✍️
- [ ] Solved problems 1–6 myself, then `--check`ed against the reference solutions ✍️
- [ ] Can explain the `NOT IN` NULL trap
- [ ] `ROW_NUMBER` versus `RANK` versus `DENSE_RANK`, instantly
- [ ] Leftmost-prefix rule and the ESR rule
- [ ] Offset versus cursor pagination, with both failure modes
- [ ] Isolation levels, and the MySQL/PostgreSQL default difference

---

## 19. Database performance — the 20-million-row scenario

🟡 High probability. 🔵 The JD names performance bottlenecks explicitly, and *Database* is in the job title.

> **"An endpoint returned in 150 ms. The table grew from 100k to 20 million rows and it now takes 2 seconds. Walk me through it."**

**The failure mode to avoid:** answering "add an index" in the first ten seconds. It is often the right fix and it is always the wrong *answer*, because the question is testing method.

### 19.1 The eleven-step walkthrough

**1. Confirm what actually changed.** Latency, or throughput, or both? One endpoint or many? Did it degrade gradually with the row count, or step-change on a deploy? Gradual growth points at the data; a step change points at a code or schema change. Ask before diagnosing.

**2. Get the query and its real timing.** Application-side p50 and p95, then the database's own view — slow-query log, `pg_stat_statements`, or Performance Insights. Find out whether the two-second figure is one slow query or forty fast ones.

**3. `EXPLAIN ANALYZE`.** The estimated plan tells you what the planner intended; `ANALYZE` tells you what actually happened and how long each node took. Always use the second.

**4. Look for the full scan.** `type: ALL` in MySQL, `Seq Scan` in PostgreSQL, with `rows` examined far exceeding rows returned. Twenty million examined to return twenty is the whole story.

**5. Consider the index — with its cost.** The candidate index is the filter columns plus the sort columns. But say the cost out loud: every write now maintains it, it consumes buffer-pool memory that other queries were using, and creating it on a 20-million-row table locks or takes time unless built online or concurrently. `CREATE INDEX CONCURRENTLY` in PostgreSQL exists precisely because of this.

**6. Check selectivity before adding it.** An index on `status` where 95% of rows are `active` will be ignored by the planner, correctly, because a scan is cheaper. If the leading column is not selective, the index is decoration.

**7. Get the composite order right.** ESR: equality columns first, then sort, then range. `WHERE tenant_id = ? AND status = ? AND created_at > ? ORDER BY created_at DESC` wants `(tenant_id, status, created_at)`. Getting the order wrong produces an index the planner will not use, which is the most common self-inflicted wound here.

**8. Fix the pagination.** At 20 million rows, `OFFSET 100000` is a guaranteed problem regardless of indexes, because the rows are still read and discarded. Move to keyset pagination (§18.2 problem 13).

**9. Ask whether the query needs to be live at all.** Is this a dashboard recomputing an aggregate over the whole table on every load? Then the fix is a cached or materialised result with a defined staleness budget, not a faster scan. Redis with a short TTL, or a summary table maintained on write, is often a hundred times better than any index.

**10. Read replicas — for the right problem.** Replicas fix *read capacity*, not *query slowness*. A slow query is slow on a replica too. They also introduce replication lag, so a read straight after a write can return stale data — which is a correctness bug, not a performance one, and you must say that.

**11. Partitioning, last and reluctantly.** When a table is genuinely enormous and queries have a natural boundary, usually time, partitioning lets the planner prune whole partitions and makes dropping old data instant. The cost is real: every query that does not include the partition key now touches every partition, unique constraints get complicated, and operations get harder. **It is the right answer far less often than people reach for it.**

### 19.2 The trade-off close

> "Rank by effort against payoff. A missing index is usually minutes of work for most of the win, so it goes first. Fixing pagination is cheap and permanent. Caching is powerful but you are trading correctness for speed, so it needs an explicit staleness budget and an invalidation story that someone will have to maintain. Replicas cost money and add lag. Partitioning is a schema change you cannot easily undo. I would ship the index, measure, and stop as soon as the SLO is met — because every layer after that is permanent complexity someone will be on call for.
>
> And I would ask one question before any of it: is 20 million rows going to be 200 million next year? If yes, the honest answer is not an index — it is archival or partitioning now, before it is an incident."

That last paragraph is the senior answer.

### 19.3 Your real story

You have a genuine one from UTEC, and it is better than a hypothetical: the admin service-request listing ran MySQL queries with 60+ fields, multiple joins and `LIKE` conditions, and the fix was not an index — it was **moving the workload to OpenSearch** with keyword fields and pre-indexed data, which made filtering instant. Tell it as: the query shape was wrong for a relational engine, not merely un-indexed. That is a *choose the right store* story, which is a level above an *add an index* story. Details in [capgemini §Feature 2](../capgemini-L2-interview-prep.md) and [20-Redis-OpenSearch/opensearch](../../20-Redis-OpenSearch/opensearch/README.md).

- [ ] Can walk all eleven steps without notes
- [ ] Can state the cost of each fix, not only the benefit
- [ ] The OpenSearch story, told in under two minutes

---

## 20. MongoDB — 🔥🔥🔥

🔵 NoSQL is named in the JD alongside SQL, and 🔵 the job title says *Database Developer*. Expect the comparison question.

**Revision:** [03-mongodb-schema-aggregation.md](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md)

### 20.1 Embed or reference — the question they will actually ask

**The rule, stated as a rule:** embed when the data is read together and bounded; reference when it grows without bound or is accessed independently.

| Embed | Reference |
|---|---|
| Read together, almost always | Accessed independently |
| Bounded growth — an address, order line items | Unbounded — a user's activity log |
| Updated together, atomically | Updated on different schedules |
| One document stays comfortably under 16 MB | Many-to-many, or shared between parents |

**The guardrail to name:** the 16 MB document limit. If an embed decision can approach it, the decision was wrong. And the unbounded-array anti-pattern is worse than the size limit suggests, because MongoDB has to rewrite and move the document as it grows.

**Say this, because it is the actual principle:** *"You design a Mongo schema from the access patterns, not from the entities. In SQL you normalise first and then optimise reads; in Mongo you decide what a single read has to return and shape the document around that. Which means the schema question is really 'what does the screen need in one query.'"*

**Your real examples, from [coforge-prep](../coforge-tech-lead/coforge-prep.md):** Vkonnect consult records embedded prescription snapshots deliberately — immutability by copy, so a later change to the drug catalogue cannot rewrite history. Vitals used the bucket pattern, one document per patient-day rather than one per reading, because per-reading documents would have produced millions of tiny documents with terrible index locality. Both are real design decisions with reasons, which is exactly what makes them good answers.

### 20.2 Indexes

- **Compound indexes follow the same leftmost-prefix rule as SQL**, and the same **ESR** ordering — equality, sort, range.
- **Multikey indexes** are what you get when you index an array field. Each element gets an entry. You cannot have two array fields in one compound index.
- `explain("executionStats")` is the equivalent of `EXPLAIN ANALYZE`. Look at `totalKeysExamined` versus `totalDocsExamined` versus `nReturned`. **`COLLSCAN` is the smoking gun**; `IXSCAN` is what you want.
- A **covered query** is served entirely from the index — no document fetch — which requires the projection to exclude `_id` unless `_id` is in the index.
- **Text indexes** for search, but be honest: for real search you reach for OpenSearch or Elasticsearch, which you actually did at UTEC.

### 20.3 Aggregation pipeline

```js
db.orders.aggregate([
  { $match: { status: 'paid', createdAt: { $gte: since } } },   // ← FIRST, always
  { $group: { _id: '$customerId', total: { $sum: '$amount' }, n: { $sum: 1 } } },
  { $sort:  { total: -1 } },
  { $limit: 10 },
  { $lookup: { from: 'customers', localField: '_id', foreignField: '_id', as: 'customer' } },
  { $unwind: '$customer' },
  { $project: { _id: 0, name: '$customer.name', total: 1, n: 1 } },
]);
```

**The single most important optimisation rule, and they will check for it:** put `$match` first, so the pipeline filters before it does any work, and so the stage can use an index. A `$match` after a `$group` has already paid for the whole aggregation.

**Put `$lookup` late and keep it small.** `$lookup` is a left outer join and it is expensive — it runs per input document. Filtering and limiting to ten before the lookup means ten lookups rather than a hundred thousand. Saying that is the difference between having used aggregation and having read about it.

**Also know:** `$unwind` explodes an array into one document per element, `$facet` runs several sub-pipelines over the same input, and `allowDiskUse` exists because a pipeline stage has a 100 MB memory limit.

### 20.4 The rest, briefly

**Pagination:** the same keyset argument as SQL — sort by `_id` or by a compound key and use `$gt` against the last seen value. `skip()` degrades exactly like `OFFSET`.

**Transactions:** multi-document ACID transactions exist since 4.0 on replica sets. But the honest senior framing is: *"if you find yourself needing multi-document transactions frequently, that is usually a signal the schema is modelled relationally in a document database. The single-document atomic update is the native tool, and it covers most cases."*

**Replication:** a replica set is a primary plus secondaries with automatic failover via election. Reads can go to secondaries with a read preference, at the cost of eventual consistency. Write concern (`w: 'majority'`) trades latency for durability; read concern controls what you are allowed to see.

**Sharding:** horizontal partitioning by shard key. **The shard key is the decision you cannot easily undo** — a monotonically increasing key like a timestamp creates a hot shard, because every write goes to the same place. Hashed keys spread writes but destroy range-query locality. Say that trade-off; it is the whole question.

### 20.5 MongoDB versus SQL — the answer that avoids the trap

The trap is answering with marketing ("Mongo is flexible and scales"). The senior answer is about access patterns and consistency:

> "I would not choose by preference, I would choose by shape. Relational wins when the data genuinely is relational and you need multi-entity transactional integrity — orders, payments, ledgers — and when queries are ad hoc, because SQL and a query planner beat hand-shaped documents for questions you did not anticipate. Document databases win when reads are naturally document-shaped, when the schema varies per record, and when you would rather pay in duplication than in joins.
>
> At UTEC we ran both deliberately. MySQL held the transactional core — profiles, orders, anything with real integrity requirements — and MongoDB held the notification delivery logs, because those are write-heavy, append-only, and every channel returns a different response shape. Forcing that into a relational schema would have meant either a sparse table or a JSON column pretending to be a document. And search went to OpenSearch, because neither of them is a search engine. The decision is per workload, not per company."

That answer is strong precisely because it is true and specific to your work.

- [ ] Embed versus reference, with the 16 MB guardrail
- [ ] The bucket pattern, explained with the Vkonnect vitals example
- [ ] Compound index leftmost-prefix and ESR
- [ ] `$match` first, `$lookup` late — and why
- [ ] Shard key trade-off
- [ ] The SQL-versus-Mongo answer, rehearsed aloud

---

## 21. REST APIs — 🔥🔥🔥🔥

🔵 "Create RESTful, GraphQL APIs to enable communication between backend and front-end applications" is a JD responsibility, verbatim.

**Revision:** [03-NodeJS/05-express-design.md](../../03-NodeJS/05-express-design.md) · [07-System-Design/01-auth-caching-api.md](../../07-System-Design/01-auth-caching-api.md)

### 21.1 Verbs, semantics, and the two properties they test

| Verb | Semantics | Safe | Idempotent |
|---|---|---|---|
| GET | read | ✅ | ✅ |
| POST | create, or a non-idempotent action | ❌ | ❌ |
| PUT | full replace | ❌ | ✅ |
| PATCH | partial update | ❌ | ⚠️ depends — `{"status":"paid"}` is; `{"$inc":{"views":1}}` is not |
| DELETE | remove | ❌ | ✅ (a second delete returns 404 or 204; the *state* is unchanged) |

**Safe** means no state change. **Idempotent** means N identical requests leave the same state as one. The PATCH row is the interesting one and the one worth volunteering, because it shows you understand the property rather than having memorised a table.

### 21.2 Status codes — the ones that get confused

| Code | Use |
|---|---|
| 200 / 201 / 204 | OK · Created (with a `Location` header) · No Content |
| 202 | **Accepted** — queued for async processing. The right answer for the video-upload question in §14 |
| 400 vs 422 | Malformed request versus well-formed but semantically invalid. Pick one convention and be consistent |
| **401 vs 403** | 401 means *I do not know who you are* — authentication failed or is missing. 403 means *I know who you are and you may not* — authorisation failed. **Confusing these is a classic screening question** |
| 404 vs 403 | Sometimes you deliberately return 404 for a forbidden resource, so you do not leak that it exists |
| 409 | Conflict — a duplicate, or a failed optimistic-concurrency check |
| 429 | Rate limited — always send `Retry-After` |
| 500 vs 503 | We broke versus we are temporarily unavailable; 503 with `Retry-After` is the honest one during a dependency outage |

### 21.3 REST principles, briefly

Resources as nouns and hierarchies (`/customers/42/orders`), verbs carried by the HTTP method, statelessness so any instance can serve any request, and a uniform interface. Be pragmatic out loud: *"HATEOAS is the part of REST almost nobody implements, and I would not add it without a reason. What I hold to strictly is resource naming, correct verbs, correct status codes, and a consistent error envelope, because those are what make an API predictable to a consumer."*

### 21.4 Pagination, filtering, sorting

```
GET /orders?status=paid&sort=-created_at&limit=20&cursor=eyJ...
```
Offset for small stable admin lists; **cursor for anything large or live**, for the two reasons in §18.2 problem 13. Whitelist sortable fields — never interpolate a sort field into SQL, which is an injection vector people forget because they are watching the `WHERE` clause.

### 21.5 The error envelope

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "email must be a valid address",
    "details": [{ "field": "email", "issue": "format" }],
    "requestId": "01J8X…"
  }
}
```
**Three properties that matter:** a stable machine-readable `code` so clients can branch without string-matching prose; a human `message`; and a `requestId` that also appears in your logs, so a support ticket becomes a log query. Never leak stack traces or SQL.

### 21.6 Design a production user/order API 🟠

**Resources**

```
POST   /v1/auth/register
POST   /v1/auth/login            → access + refresh tokens
POST   /v1/auth/refresh
POST   /v1/auth/logout

GET    /v1/users/me
PATCH  /v1/users/me

GET    /v1/orders?status=&cursor=&limit=
POST   /v1/orders                 (Idempotency-Key header)
GET    /v1/orders/:id
PATCH  /v1/orders/:id             (status transitions only)
DELETE /v1/orders/:id             (soft delete → cancelled)
GET    /v1/orders/:id/items
```

**Folder structure — layered, and defensible in a code review**

```
src/
  app.js                 # express wiring only
  server.js              # listen + graceful shutdown
  config/                # env parsing, validated at boot (fail fast)
  routes/                # HTTP surface: v1/orders.routes.js
  controllers/           # HTTP in → service call → HTTP out. No business logic
  services/              # business logic. Framework-free, unit-testable
  repositories/          # data access. The ONLY place SQL/Mongo lives
  models/                # schemas / ORM entities
  middleware/            # auth, validate, rateLimit, errorHandler, requestId
  validators/            # Zod schemas, shared with types
  utils/                 # logger, AppError
  jobs/                  # queue consumers
tests/
  unit/  integration/  fixtures/
```

**The rule that justifies the structure, and say it exactly like this:** *"Dependencies point inward. A controller may call a service; a service must never import `req` or `res`. That one rule is what makes the business logic testable without HTTP, and it is what stops the codebase turning into 800-line route handlers."*

**Request flow**

```mermaid
flowchart LR
  C[Client] --> RL[rateLimit] --> ID[requestId + logger] --> A[authenticate]
  A --> Z[authorize RBAC] --> V[validate schema] --> CT[controller]
  CT --> S[service] --> R[repository] --> DB[(database)]
  S -.-> Q[queue] -.-> W[worker]
  CT --> RES[response]
  A -.error.-> E[errorHandler]
  V -.error.-> E
  S -.error.-> E
```

**Order-creation specifics worth volunteering:** validate the payload, check stock and price **server-side** rather than trusting the client's numbers, wrap order and items in a transaction, use the idempotency key so a retry cannot double-charge, and emit an event so notification and analytics are asynchronous rather than inline. That last point is your UTEC notification-engine architecture, so you can say it from experience.

### 21.7 OpenAPI 🔵 — thin in your repo, worth two minutes

The JD names API documentation and OpenAPI. You do not need depth:

> "I would keep the spec next to the code rather than in a wiki, because a document that drifts is worse than none. Two workable approaches: generate the spec from Zod or Joi schemas that are already validating requests, so documentation and validation cannot disagree; or write the spec first and generate types and a client from it when there is a separate frontend team. Either way the value is the same — a contract both sides can test against, plus a client SDK you did not hand-write."

- [ ] Safe versus idempotent, including the PATCH nuance
- [ ] 401 versus 403, instantly
- [ ] The error envelope and why `requestId` matters
- [ ] The layered folder structure and the dependencies-point-inward rule
- [ ] Idempotency keys on POST

---

## 22. GraphQL — JD-required repo gap

> **Repo status: ❌ three mentions in the entire repository.** 🔵 The JD names GraphQL in a responsibility line. This section is written to make you competent in *conversation*. It does not make you a GraphQL server engineer, and you should not claim to be one.
>
> **After the interview, create `03-NodeJS/07-graphql-apis.md`.**

### 22.1 The honest positioning statement

Lead with this if GraphQL comes up. It is true, it is specific, and it converts a gap into a credible answer:

> "I have consumed GraphQL in production rather than designed a lot of it. On the P&G Olay migration we moved from BigCommerce's REST API to Shopify's GraphQL Storefront API, and the product page went from roughly six round-trips to one query shaped exactly for that surface. So I have lived the problem GraphQL solves and the operational cost it brings — but if you asked me where I am strongest, it is REST design and the data layer underneath, and schema and resolver design is the side I would be picking up fastest."

### 22.2 GraphQL versus REST

| | REST | GraphQL |
|---|---|---|
| Shape | Server defines the response per endpoint | **Client requests exactly the fields it needs** |
| Fetching | Over-fetching and under-fetching are structural | One request, precisely shaped |
| Endpoints | Many URLs | One endpoint, typically `POST /graphql` |
| Versioning | `/v1`, `/v2` | Evolve the schema; deprecate fields rather than version |
| **Caching** | **HTTP caching just works** — URL is the key, CDNs help for free | Hard. Everything is a POST to one URL; you need persisted queries or a client cache |
| Errors | HTTP status codes | Usually **200 with an `errors` array**, which surprises people |
| Monitoring | Per-endpoint metrics are natural | Per-endpoint metrics are meaningless; you need per-field tracing |
| Best for | Service-to-service, simple resources, cache-heavy public APIs | Many varied clients, aggregation layers, mobile where payload size matters |

**The senior line:** *"GraphQL moves complexity from the client to the server. That is a good trade when you have many different clients and over-fetching is a real cost — a storefront, a mobile app. It is a bad trade for a single first-party frontend or for service-to-service calls, where you have given up free HTTP caching and per-endpoint observability to solve a problem you did not have."*

### 22.3 The mechanics

```graphql
type User  { id: ID!, name: String!, orders(first: Int = 10): [Order!]! }
type Order { id: ID!, total: Float!, status: OrderStatus!, user: User! }
enum OrderStatus { PENDING PAID SHIPPED }

type Query {
  user(id: ID!): User
  orders(status: OrderStatus, first: Int = 20, after: String): OrderConnection!
}
type Mutation {
  createOrder(input: CreateOrderInput!): CreateOrderPayload!
}
```

`!` means non-null. `[Order!]!` is a non-null list of non-null orders — and **a non-null field that resolves to null nulls out its whole parent**, which is the schema-design trap worth knowing.

**Resolvers** — one function per field, receiving `(parent, args, context, info)`:

```js
const resolvers = {
  Query: {
    user: (_, { id }, ctx) => ctx.loaders.user.load(id),
  },
  User: {
    // called once PER USER — this is where N+1 is born
    orders: (user, { first }, ctx) => ctx.loaders.ordersByUser.load(user.id),
  },
};
```

**Fragments and variables**, which the JD-adjacent client work uses:

```graphql
fragment OrderCard on Order { id total status }
query GetOrders($status: OrderStatus) {
  orders(status: $status, first: 20) { edges { node { ...OrderCard } } }
}
```

### 22.4 The N+1 problem and DataLoader — the question they will ask

Fetch 100 users, ask for each user's orders, and the `User.orders` resolver runs 100 times, issuing 100 queries. **DataLoader** batches all the loads that occur within a single tick of the event loop into one call, and caches per request.

```js
import DataLoader from 'dataloader';

const makeLoaders = (db) => ({
  ordersByUser: new DataLoader(async (userIds) => {
    const rows = await db.query('SELECT * FROM orders WHERE user_id IN (?)', [userIds]);
    const byUser = new Map(userIds.map(id => [id, []]));
    for (const r of rows) byUser.get(r.user_id).push(r);
    // MUST return results in the SAME ORDER as the requested keys
    return userIds.map(id => byUser.get(id));
  }),
});

// one loader set PER REQUEST — a shared loader would leak data between users
app.use('/graphql', (req, res, next) => { req.loaders = makeLoaders(db); next(); });
```

**Two details that separate people who have used it from people who have read about it:** the batch function must return results **in the same order as the keys**, and loaders must be created **per request** — a module-level loader caches across users, which is a data-leak bug, not a performance one. Volunteering the second point is a strong signal.

**Notice the connection to §12 and §18.** N+1 is the same bug in three costumes: an ORM loop, a GraphQL resolver, and a REST endpoint calling another endpoint per item. Saying that out loud shows the concept is genuinely yours.

### 22.5 Auth, authorisation, and the operational hazards

- **Authentication** happens before GraphQL — the same JWT middleware, putting the user on the context.
- **Authorisation belongs in the resolvers or the data layer**, not the gateway, because one query can touch many resources with different rules. Field-level checks, or better, authorise in the service so REST and GraphQL cannot diverge.
- **Query depth and complexity limiting is mandatory on a public endpoint.** A client can request `user { orders { user { orders { … } } } }` and hand you a denial of service in one request. REST has no equivalent hazard, and this is the difference people forget.
- **Persisted queries** — the client sends a hash instead of the query text — restore caching and stop arbitrary queries in one move.
- **Errors:** partial success is normal, so returning 200 with an `errors` array is by design. For expected business failures, prefer a union or a result type in the schema so the failure is typed rather than a string in an array.
- **Pagination:** the Relay cursor connection spec — `edges`, `node`, `cursor`, `pageInfo` — is verbose but it is the convention, and it is keyset pagination underneath, exactly as in §18.
- **Subscriptions** run over WebSockets for real-time updates. Say the honest thing: they add a stateful, hard-to-scale tier, and for many cases polling or server-sent events is the cheaper correct answer.

- [ ] The honest positioning statement, rehearsed
- [ ] The comparison table, especially caching and observability
- [ ] Query, mutation, resolver signature
- [ ] N+1 and DataLoader, including order and per-request scope ✍️
- [ ] Depth and complexity limiting
- [ ] Why 200-with-errors is by design

---

## 23. Authentication & security — 🔥🔥🔥

🔵 The JD names OAuth and JWT. **And you have the strongest possible story here**, because the UTEC VAPT work is real security engineering, not a hobby.

**Revision:** [07-System-Design/01-auth-caching-api.md](../../07-System-Design/01-auth-caching-api.md) · [15-AWS-Services/security.md](../../15-AWS-Services/security.md)

### 23.1 The whiteboard flow

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    participant D as Database
    C->>A: POST /login (email, password)
    A->>D: fetch user by email
    D-->>A: user + password hash
    A->>A: bcrypt/argon2 compare (constant time)
    A-->>C: access token (15 min) + refresh token (httpOnly cookie)
    C->>A: GET /orders (Authorization: Bearer …)
    A->>A: verify signature, exp, iss, aud
    A->>A: authorize — RBAC check on the route
    A-->>C: 200 data
    C->>A: POST /refresh (cookie)
    A->>D: is this refresh token still valid?
    A-->>C: new access token + ROTATED refresh token
```

**Say this while drawing:** *"Authentication answers who you are; authorisation answers what you may do. They are separate steps and separate middleware, and conflating them is how you end up with a user who can read another tenant's data because the route only checked that a valid token existed."*

### 23.2 JWT — the details that get probed

**Structure:** `header.payload.signature`, base64url-encoded, dot-separated.

**The point people miss, and it is the best single question here:** a JWT is **signed, not encrypted**. Anyone holding the token can read the payload — paste it into jwt.io. So it must never contain anything secret. The signature guarantees integrity and origin, not confidentiality.

| Concern | Answer |
|---|---|
| Signing vs encryption | JWS signs (integrity, readable). JWE encrypts (confidential). Almost everyone means JWS |
| HS256 vs RS256 | HS256 is a shared secret, fine when one service issues and verifies. RS256 uses a private key to sign and a public key to verify, so many services verify without holding the signing key. Prefer RS256 in a microservice estate |
| **The `alg: none` attack** | An early JWT vulnerability: attacker sets the algorithm to `none` and a naive library accepts an unsigned token. **Always pin the expected algorithm** in verification options rather than trusting the header |
| Claims to validate | `exp`, `nbf`, `iss`, `aud`, and your own — validating `aud` is what stops a token issued for one service being replayed at another |
| Access token lifetime | Short — 5 to 15 minutes. Short lifetime is what makes revocation-by-expiry tolerable |
| Refresh token | Long-lived, stored server-side or as a hash, and **rotated on every use**. If an already-used refresh token is presented, treat it as theft: revoke the whole family and force re-authentication |
| **Revocation** | The genuine weakness of stateless JWTs — you cannot un-issue one. Options: keep lifetimes short; maintain a deny-list in Redis keyed by `jti`; or a per-user `tokenVersion` claim you bump on logout-everywhere and password change |

**Storage — the trade-off, stated honestly:**

| Where | Risk |
|---|---|
| `localStorage` | Readable by **any** JavaScript on the page, so a single XSS steals the token. Immune to CSRF |
| `httpOnly` cookie | JavaScript cannot read it, so XSS cannot exfiltrate it. But it is sent automatically, so you now need CSRF defence |
| **Recommended** | Refresh token in an `httpOnly; Secure; SameSite=Strict` cookie; access token in memory only. XSS cannot read the refresh token, `SameSite` handles most CSRF, and a page reload silently refreshes |

**The mature line:** *"There is no storage location that is safe under XSS. If an attacker runs JavaScript on your origin they can make authenticated requests whether or not they can read the token. So the real defence is preventing XSS — output encoding, a content-security policy, and not trusting user HTML — and token storage is damage limitation on top of that."*

### 23.3 OAuth 2.0 and OIDC

**One sentence each:** OAuth 2.0 is a **delegated authorisation** framework — it lets an application act on a user's behalf without their password. OpenID Connect is a thin identity layer on top that adds an `id_token`, which is what "Sign in with Google" actually uses. **Saying that OAuth is authorisation and OIDC is authentication is the crisp answer** to a question most candidates fumble.

**Flows:** Authorization Code + PKCE for web and mobile — PKCE removes the need for a client secret in a public client and defeats code interception. Client Credentials for machine-to-machine. **Implicit flow is deprecated**; say so if it comes up, because knowing what is obsolete is a signal.

**API keys** identify an application rather than a user, carry no expiry by default, and are for server-to-server. They are not a substitute for user authentication.

**RBAC:** roles on the token or looked up per request, checked in middleware. **Your real implementation:** UTEC used a Lambda REQUEST authorizer with JWT validation plus **Redis-cached permissions** — the caching is the interesting part, because it is how you avoid a database round-trip on every single request, and it forces you to have thought about invalidation when a role changes. Details in [capgemini](../capgemini-L2-interview-prep.md).

### 23.4 The security checklist — with your VAPT story attached

🔵 The JD does not name security explicitly, but 🟠 a senior full-stack candidate who cannot discuss injection and XSS will not pass a lead round.

| Threat | Defence | Your evidence |
|---|---|---|
| **SQL injection** | Parameterised queries only. Never string-concatenate. Whitelist identifiers such as sort columns, which cannot be parameterised | ✅ **VAPT: switched to parameterised queries across the platform** |
| **NoSQL injection** | Mongo takes objects, so `{ email: { $gt: "" } }` from a JSON body matches everything. **Validate types**, and never pass `req.body` straight into a query | ✅ Schema validation at the edge |
| **XSS** | Escape on output, not on input. Content-Security-Policy. Never `dangerouslySetInnerHTML` with user content. Sanitise with DOMPurify when HTML is genuinely required | ✅ **VAPT: eliminated XSS; CSP headers added** |
| **CSRF** | `SameSite` cookies plus a synchroniser token for state-changing requests. Not a concern for a pure Bearer-token API, which is a nuance worth stating | ✅ Secure cookie configuration |
| **CORS** | A browser-enforced allow-list, and **not** a security control on its own — a non-browser client ignores it entirely. Never reflect the origin with credentials enabled | ✅ CORS configured during VAPT |
| **Rate limiting** | Token bucket in Redis, keyed by user or key. Tighter limits on login and password reset to blunt credential stuffing | ✅ Implemented |
| **Password hashing** | bcrypt with a tuned cost, or argon2id. Never MD5, SHA-1, or an unsalted hash. Use a constant-time comparison | ✅ |
| **Secrets** | Environment or a secrets manager. Never in the repository. Rotate. Scan history — a leaked key stays in git forever | ✅ Dependency scanning via `npm audit` in CI |
| **Headers** | Helmet: HSTS, `X-Content-Type-Options`, frame options, CSP | ✅ **Helmet.js configured during VAPT** |
| **Upload security** | Validate the content type by inspecting the file rather than trusting the extension; cap size; store outside the web root; **use presigned URLs so the file never transits your API** | ✅ **You built the presigned-URL service at UTEC** |
| **CSV injection** | A cell starting `=`, `+`, `-` or `@` executes in Excel — a genuinely obscure finding | ✅ **VAPT: fixed CSV injection** |

**The story to tell (STAR, from your own notes):** UTEC needed to pass VAPT before a major enterprise client could be onboarded. You ran OWASP ZAP scans, triaged by severity, switched to parameterised queries, added CSP, CORS and rate limiting, built a Joi/Zod validation layer across the endpoints, put `npm audit` in CI, and configured Helmet and secure cookies. **Result: passed on the second audit with zero critical and zero high findings, across 245+ API endpoints, and the client onboarded.** Full version: [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md).

- [ ] The auth sequence, drawn from memory ✍️
- [ ] Signed-not-encrypted, and the `alg: none` attack
- [ ] Refresh rotation and theft detection
- [ ] Token storage trade-off, plus the "XSS beats all of it" line
- [ ] OAuth versus OIDC in one sentence
- [ ] Every row of the threat table, with your VAPT evidence

---

## 24. Testing — JD-required repo gap

> **Repo status: ❌** [04-React/08-testing.md](../../04-React/08-testing.md) is **72 lines, React-only**, and was itself salvaged out of another company's prep file. **There is no backend testing content in this repository at all.** 🔵 The JD names it twice, as a responsibility: *"write unit tests and validate the functionality of developed features, and write integration tests to ensure different elements function as intended."*
>
> **After the interview, create `03-NodeJS/08-testing-jest-supertest.md`** — it is already listed as a planned file in `_meta/state.json` and still unwritten.

### 24.1 The testing philosophy answer

> "I think in terms of confidence per unit of maintenance. Unit tests for logic with real branching — pricing, validation, state transitions — because they are fast and they pin behaviour precisely. Integration tests at the API boundary for the paths that actually matter, because they are what tell me the wiring works, and wiring is where things break. A thin end-to-end layer over the flows that lose money if they break.
>
> The rule I hold to is testing behaviour rather than implementation. If I refactor a service and the tests break while the behaviour did not, the tests were wrong. That is also why I mock at the edges — the database, the third-party HTTP call, the clock — and not at every internal function boundary. Over-mocked tests pass while production is broken, which is worse than no test at all because it is a false signal."

That paragraph answers "what's your testing strategy" at senior level. Rehearse it.

### 24.2 Unit versus integration versus end-to-end

| | Unit | Integration | E2E |
|---|---|---|---|
| Scope | one function or module | route → service → repository → test database | real browser, full stack |
| Dependencies | mocked | real database, mocked third parties | everything real |
| Speed | milliseconds | hundreds of milliseconds | seconds |
| Tells you | this logic is right | the pieces fit | the user can do the thing |
| Tools | Jest / Vitest | **Jest + Supertest** | Playwright / Cypress |

### 24.3 The API under test

```js
// src/routes/orders.js
router.post('/orders', authenticate, validate(createOrderSchema), async (req, res, next) => {
  try {
    const order = await orderService.create(req.user.id, req.body);
    res.status(201).location(`/v1/orders/${order.id}`).json(order);
  } catch (err) { next(err); }
});
```

### 24.4 Write these five tests ✍️

🔵 This is exactly the exercise the JD implies, and 🟠 it is a plausible take-home component.

```js
import request from 'supertest';
import app from '../src/app.js';
import { orderService } from '../src/services/order.service.js';

jest.mock('../src/services/order.service.js');

const auth = (t = 'valid.jwt.here') => ['Authorization', `Bearer ${t}`];

describe('POST /v1/orders', () => {
  afterEach(() => jest.resetAllMocks());   // isolation: no test may depend on another

  // 1 — SUCCESS
  it('creates an order and returns 201 with a Location header', async () => {
    orderService.create.mockResolvedValue({ id: 'o1', total: 100 });

    const res = await request(app)
      .post('/v1/orders').set(...auth())
      .send({ items: [{ productId: 'p1', qty: 2 }] });

    expect(res.status).toBe(201);
    expect(res.headers.location).toBe('/v1/orders/o1');
    expect(res.body).toEqual({ id: 'o1', total: 100 });
    // assert the boundary too — that the service got what the route promised
    expect(orderService.create).toHaveBeenCalledWith('u1', {
      items: [{ productId: 'p1', qty: 2 }],
    });
  });

  // 2 — INVALID INPUT
  it('rejects an empty items array with 400 and a field-level error', async () => {
    const res = await request(app).post('/v1/orders').set(...auth()).send({ items: [] });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
    expect(res.body.error.details[0].field).toBe('items');
    expect(orderService.create).not.toHaveBeenCalled();   // ← proves it failed at the edge
  });

  // 3 — UNAUTHORIZED
  it('returns 401 when the Authorization header is missing', async () => {
    const res = await request(app).post('/v1/orders').send({ items: [{ productId: 'p1', qty: 1 }] });
    expect(res.status).toBe(401);
    expect(orderService.create).not.toHaveBeenCalled();
  });

  // 4 — NOT FOUND
  it('returns 404 when a referenced product does not exist', async () => {
    orderService.create.mockRejectedValue(
      Object.assign(new Error('product not found'), { statusCode: 404, code: 'PRODUCT_NOT_FOUND' })
    );
    const res = await request(app).post('/v1/orders').set(...auth())
      .send({ items: [{ productId: 'ghost', qty: 1 }] });

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('PRODUCT_NOT_FOUND');
  });

  // 5 — DATABASE FAILURE
  it('returns 500 without leaking internals when the database fails', async () => {
    orderService.create.mockRejectedValue(new Error('ECONNREFUSED 10.0.0.5:3306'));
    const res = await request(app).post('/v1/orders').set(...auth())
      .send({ items: [{ productId: 'p1', qty: 1 }] });

    expect(res.status).toBe(500);
    expect(res.body.error.message).toBe('Internal server error');
    expect(JSON.stringify(res.body)).not.toContain('10.0.0.5');   // ← a SECURITY assertion
  });
});
```

**Four things in that file are what an interviewer is actually looking for:** asserting the call *into* the service, not only the response; asserting the service was **not** called on a rejected request; asserting the `Location` header rather than only the status; and asserting that internals do not leak on a 500. That last one is a security test disguised as an error test, and almost nobody writes it.

### 24.5 The techniques worth naming

- **Testing async:** always `await` or return the promise. A forgotten `await` makes a test pass while asserting nothing — the single most common false-green in JavaScript testing.
- **Rejections:** `await expect(fn()).rejects.toThrow(AppError)`.
- **Time:** `jest.useFakeTimers()` and `jest.advanceTimersByTime(300)` — this is how you test the debounce from §17 P13 without a real 300 ms wait.
- **HTTP mocking:** `nock` or `msw`. Do not hit a third party in a test suite.
- **Test isolation:** each test sets up its own data and cleans up. Tests that must run in a given order are broken tests. Use a transaction rolled back per test, or truncate between tests.
- **Test data:** factory functions with overrides, `makeOrder({ status: 'paid' })`, so a schema change is one edit rather than forty.
- **Coverage:** useful as a *floor* on critical paths, actively harmful as a target — chasing 100% produces tests written to touch lines rather than to assert behaviour. Say that; it reads as experience.
- **React Testing Library:** query by role and label, the way a user finds things, not by test id or class. `userEvent` over `fireEvent`. Wrap network in `msw`. → [04-React/08-testing.md](../../04-React/08-testing.md)

- [ ] The philosophy answer, rehearsed aloud
- [ ] The five tests typed and run against a real Express app ✍️
- [ ] Fake timers used to test debounce ✍️
- [ ] Can explain why over-mocking is worse than no test

---

## 25. Debugging round — 12 find-the-bug exercises

🟠 Predicted, but strongly implied: 🔵 the JD names "identify and resolve software defects, code smells, and performance bottlenecks," and 🟢 live coding is reported. Being handed broken code is the cheapest way to test debugging.

**Read each, find the bug, then expand.**

### B1 — async/await in a loop
```js
async function getAll(ids) {
  const out = [];
  ids.forEach(async (id) => out.push(await fetchUser(id)));
  return out;   // always []
}
```
<details><summary>Bug + fix</summary>

`forEach` does not await its callback, so `getAll` returns before any push happens — and rejections are unhandleable. Fix: `return Promise.all(ids.map(fetchUser))`, or a `for…of` loop with `await` if sequencing matters. Add bounded concurrency (§17 P15) when `ids` can be large.
</details>

### B2 — the promise that never rejects visibly
```js
app.get('/u/:id', async (req, res) => {
  const user = await db.findUser(req.params.id);   // throws when the DB is down
  res.json(user);
});
```
<details><summary>Bug + fix</summary>

In Express 4 a rejection inside an async handler is not caught, so `next(err)` is never called, the response is never sent, and **the request hangs until the client times out**. Fix: the `asyncHandler` wrapper from §11.3, or Express 5. Also: no 404 handling when the user does not exist.
</details>

### B3 — error middleware that never runs
```js
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));
app.get('/health', (req, res) => res.send('ok'));
```
<details><summary>Bug + fix</summary>

Error middleware is registered **before** the routes, so it never sees their errors — Express matches in registration order. Move it last. Second bug: `err.message` is returned to the client on a 500, leaking internals. Return a generic message and log the detail with a request id.
</details>

### B4 — the memory leak
```js
const cache = {};
app.get('/report/:id', async (req, res) => {
  const { id } = req.params;
  if (!cache[id]) cache[id] = await buildExpensiveReport(id);
  res.json(cache[id]);
});
```
<details><summary>Bug + fix</summary>

An unbounded module-scope cache that nothing evicts — heap grows until the process dies, and reports are served stale forever. Fix: an LRU with a max size and a TTL, or Redis with an explicit expiry, plus an invalidation rule. **Second, subtler bug:** two concurrent requests for a cold `id` both run the expensive build. Cache the *promise* rather than the resolved value to deduplicate in-flight work.
</details>

### B5 — the stale closure
```jsx
function Timer() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN(n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>{n}</p>;
}
```
<details><summary>Bug + fix</summary>

The interval closes over `n` from the first render, so it forever computes `0 + 1`, and the display sticks at 1. Fix: the functional update `setN(c => c + 1)`, which needs no dependency at all. Alternative fixes: add `n` to the deps and accept the interval being recreated, or hold the latest value in a ref (§15.1).
</details>

### B6 — the useEffect race
```jsx
useEffect(() => {
  fetch(`/api/search?q=${q}`).then(r => r.json()).then(setResults);
}, [q]);
```
<details><summary>Bug + fix</summary>

Three bugs. No cleanup, so a slow earlier response can land after a faster later one and overwrite it with stale data — a correctness bug. No error handling, so a failed fetch rejects unhandled. And `q` is not URL-encoded, so a query containing `&` or `#` breaks the request. Fix: `AbortController` plus an `alive` flag, a `.catch`, and `encodeURIComponent` (§15.1).
</details>

### B7 — the SQL bug
```js
const q = `SELECT * FROM users WHERE name LIKE '%${req.query.name}%' ORDER BY ${req.query.sort}`;
const rows = await db.query(q);
```
<details><summary>Bug + fix</summary>

**SQL injection on both interpolations.** Fix the `LIKE` with a parameter: `WHERE name LIKE ?` with `` `%${name}%` `` passed as a value. **The `ORDER BY` cannot be parameterised** — placeholders bind values, not identifiers — so it must be whitelisted: `const sort = ALLOWED.includes(req.query.sort) ? req.query.sort : 'created_at'`. That second half is the part most candidates miss, because they only think about the `WHERE` clause. Also: `SELECT *` will happily return the password hash, and there is no `LIMIT`.
</details>

### B8 — the MongoDB bug
```js
const user = await User.findOne({ email: req.body.email, password: req.body.password });
if (user) return res.json({ token: sign(user) });
```
<details><summary>Bug + fix</summary>

**NoSQL injection.** A JSON body of `{"email":{"$gt":""},"password":{"$gt":""}}` matches the first user in the collection and logs the attacker in as them. Two independent failures: the body is not type-validated, and **the password is stored and compared in plaintext**. Fix: validate that both fields are strings, look up by email alone, then `bcrypt.compare` the password against a stored hash. Also return the same generic error for unknown email and wrong password, so the endpoint does not enumerate accounts.
</details>

### B9 — the race condition
```js
async function withdraw(accountId, amount) {
  const acct = await db.get(accountId);
  if (acct.balance < amount) throw new Error('insufficient funds');
  await db.update(accountId, { balance: acct.balance - amount });
}
```
<details><summary>Bug + fix</summary>

Classic read-then-write race. Two concurrent withdrawals both read a balance of 100, both pass the check, and both write 50 — the account has paid out 100 twice. The `await` between the read and the write is precisely where another request interleaves.

Three fixes, and naming more than one is the senior answer: do it in **one atomic statement**, `UPDATE accounts SET balance = balance - ? WHERE id = ? AND balance >= ?` and check the affected-row count; or take a **pessimistic lock** with `SELECT … FOR UPDATE` inside a transaction; or use **optimistic concurrency** with a version column and retry on conflict. The atomic single statement is usually best because it needs no lock held across a round-trip.
</details>

### B10 — the authentication bug
```js
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  const payload = jwt.decode(token);
  if (!payload) return res.status(401).json({ error: 'unauthorized' });
  req.user = payload;
  next();
}
```
<details><summary>Bug + fix</summary>

**`jwt.decode` does not verify the signature.** It just base64-decodes. Anyone can hand-craft `{"sub":"admin","role":"admin"}`, base64 it, and be an administrator. Fix: `jwt.verify(token, key, { algorithms: ['RS256'], issuer, audience })` inside a try/catch — and **pin the algorithm explicitly** to close the `alg: none` attack. Secondary issues: no expiry check (which `verify` handles), and the whole token payload is trusted as `req.user` rather than extracting the claims you need.
</details>

### B11 — the performance bug
```js
app.get('/orders', async (req, res) => {
  const orders = await Order.find({});
  for (const o of orders) {
    o.customer = await Customer.findById(o.customerId);
    o.items    = await Item.find({ orderId: o._id });
  }
  res.json(orders);
});
```
<details><summary>Bug + fix</summary>

Three compounding problems. **No pagination** — `find({})` loads every order in the collection into memory. **N+1, twice over** — two extra queries per order, so 1,000 orders means 2,001 queries, executed **sequentially** because each is awaited in the loop. And the whole thing is serialised into one enormous JSON response.

Fix: paginate with a cursor and a limit; replace the loop with one `$lookup` aggregation, or batch with `Customer.find({_id: {$in: ids}})` and `Item.find({orderId: {$in: ids}})` and stitch in memory; and return only the fields the client needs. This single example touches §12, §18 and §22 — it is the best all-round rehearsal on this list.
</details>

### B12 — the blocked event loop
```js
app.get('/report', (req, res) => {
  const raw = fs.readFileSync('./big.json', 'utf8');
  const rows = JSON.parse(raw);
  const hash = crypto.pbkdf2Sync(req.query.k, 'salt', 100000, 64, 'sha512');
  res.json({ n: rows.length, hash: hash.toString('hex') });
});
```
<details><summary>Bug + fix</summary>

Every operation here is synchronous, so the one JavaScript thread is blocked for the whole duration and **no other request is served** — including health checks, which is how this takes an instance out of the load balancer. Symptom: event-loop lag through the roof while CPU may look moderate.

Fix: `fs.promises.readFile`, or better, stream and parse incrementally so a large file does not enter the heap whole; `crypto.pbkdf2` in its async form, which uses the libuv thread pool; and if the parsing is genuinely heavy, a worker thread or a queued job returning `202` (§14). Note the honest nuance: async `pbkdf2` does not make it free, it moves it to the pool — with four pool threads, five concurrent requests still queue.
</details>

- [ ] All 12 diagnosed without expanding the answer
- [ ] B9 — can name all three race fixes
- [ ] B10 — can explain decode versus verify
- [ ] B11 — can name all three problems

---

## 26. Code review round — 5 exercises

🟡 **This section carries extra weight for Particle41 specifically.** 🔵 The JD names design patterns, best practices, code smells and maintainability, and ✅ the company's own positioning is an "Agentic Software Factory" where engineers **review AI-generated output** rather than typing every line. Judging code is close to the centre of the job as they describe it. §29 continues this theme.

**For each: what problems can you identify?** Try to find them before expanding. **Review in a fixed order** — correctness, then security, then performance, then maintainability — so you never freeze wondering what to say first.

<details><summary><b>R1 — the user registration endpoint</b></summary>

```js
app.post('/register', async (req, res) => {
  const { email, password, role } = req.body;
  const existing = await db.query(`SELECT * FROM users WHERE email = '${email}'`);
  if (existing.length) return res.status(400).send('User exists');
  const id = await db.query(
    `INSERT INTO users (email, password, role) VALUES ('${email}', '${password}', '${role}')`
  );
  console.log('registered', email, password);
  res.json({ id, email, role, apiKey: 'sk_live_4eC39H' });
});
```

**Security** — SQL injection on every interpolation. **The password is stored in plaintext**; it must be bcrypt or argon2id. **`role` comes from the request body**, so anyone can register as an administrator: this is a privilege-escalation vulnerability and it is the most serious defect here. The password is written to the logs. A live secret key is hardcoded and returned to the client.
**Correctness** — a race between the existence check and the insert means two concurrent registrations both pass; the real defence is a unique constraint on `email` plus catching the duplicate-key error. No input validation on email format or password strength.
**API design** — 400 for an existing user should probably be 409 Conflict. The response body is a bare string rather than the error envelope. No rate limiting on a public endpoint invites enumeration and abuse.
**Maintainability** — data access, business logic and HTTP are all in one handler; none of this is unit-testable without an HTTP server (§21.6).
**The line to say:** *"I'd block this on the role assignment and the plaintext password before we even discuss style."* Leading with severity is how a senior reviews.
</details>

<details><summary><b>R2 — the data-processing service</b></summary>

```js
class ReportService {
  async generate(userId) {
    const user = await db.users.findById(userId);
    const orders = await db.orders.find({ userId });
    let total = 0;
    for (const o of orders) {
      const items = await db.items.find({ orderId: o.id });
      for (const i of items) total += i.price * i.qty;
    }
    const csv = orders.map(o => `${o.id},${o.date},${total}`).join('\n');
    fs.writeFileSync(`/tmp/${userId}.csv`, csv);
    await sendEmail(user.email, 'Report', csv);
    return { total };
  }
}
```

**Performance** — N+1 on items, executed sequentially. Unbounded: a user with 100,000 orders builds the whole CSV in memory. `writeFileSync` blocks the event loop (§12).
**Correctness** — `total` is accumulated across all orders but written into **every CSV row**, so each row shows the grand total rather than that order's total. That is a real, shipped-looking bug and finding it is the point of the exercise.
**Security** — `userId` is interpolated into a filesystem path, so a crafted value is a path-traversal risk. There is no check that the caller is allowed to read this user's data.
**Reliability** — if `sendEmail` fails the work is lost with no retry. The temp file is never cleaned up. Nothing is transactional.
**Design** — the class does four unrelated things: query, compute, render, deliver. Split it, and move the whole thing to a queued job that writes to object storage and emails a presigned link — which is exactly the UTEC pattern you built.
</details>

<details><summary><b>R3 — the React component</b></summary>

```jsx
function UserList({ filter }) {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch('/api/users').then(r => r.json()).then(setUsers);
  });
  const visible = users.filter(u => u.name.includes(filter));
  return (
    <ul>
      {visible.map((u, i) => (
        <li key={i} onClick={() => alert(u.id)}
            dangerouslySetInnerHTML={{ __html: u.bio }} />
      ))}
    </ul>
  );
}
```

**The critical bug** — `useEffect` has **no dependency array**, so it runs after *every* render. It fetches, sets state, re-renders, fetches again: an infinite request loop that will hammer the API. This is the one to lead with.
**Security** — `dangerouslySetInnerHTML` with a user-supplied bio is stored XSS. Either render it as text or sanitise with DOMPurify.
**Correctness** — the index as a key breaks when the filtered list reorders. `u.name.includes(filter)` throws if `name` is null, and it is case-sensitive, which is probably not intended.
**Performance** — no cleanup, so unmounting mid-flight sets state on a dead component and a slow response can overwrite a newer one. Filtering runs on every render.
**Accessibility** — a click handler on a non-interactive `li` with no keyboard equivalent and no role.
</details>

<details><summary><b>R4 — the API client with a retry</b></summary>

```js
const API_KEY = 'sk_live_51H8xK2eZvKYlo2C';

export async function callPaymentApi(payload) {
  for (let i = 0; i < 5; i++) {
    try {
      const res = await fetch('https://api.payments.com/charge', {
        method: 'POST',
        headers: { 'X-Api-Key': API_KEY },
        body: JSON.stringify(payload),
      });
      return await res.json();
    } catch (e) {
      console.log('retrying');
    }
  }
}
```

**Security** — a live payment key hardcoded in source, which is now in git history forever. Move it to a secrets manager and **rotate the key**, because deleting the line does not un-leak it.
**Correctness, and this is the severe one** — retrying a **non-idempotent charge** can bill the customer up to five times. It needs an idempotency key so the provider deduplicates (§21). Worse, `fetch` **does not throw on a 4xx or 5xx**; it only rejects on a network failure. So `res.ok` is never checked, an error body is returned as if it were success, and the retry loop does not even fire for the cases you wanted to retry.
**Reliability** — no backoff, so five immediate retries amplify load against a struggling dependency; no jitter; no timeout, so a hung connection hangs the caller forever; no circuit breaker. Falling out of the loop returns `undefined` rather than throwing, so the caller cannot tell success from failure.
**Observability** — `console.log('retrying')` records nothing useful: no attempt number, no status, no request id, no correlation to the payload.
**Fix:** §17 P16 plus an explicit timeout, an `res.ok` check, retry only on 429 and 5xx, and an idempotency key.
</details>

<details><summary><b>R5 — the "clever" utility</b></summary>

```js
export const p = (a, b, c) => a ? (b ? a[b] ? a[b] : c : a) : c;

export function process(data) {
  var result = [];
  for (var i = 0; i < data.length; i++) {
    if (data[i].type == 'A') { result.push({ ...data[i], v: data[i].val * 1.1 }); }
    else if (data[i].type == 'B') { result.push({ ...data[i], v: data[i].val * 1.2 }); }
    else if (data[i].type == 'C') { result.push({ ...data[i], v: data[i].val * 1.3 }); }
  }
  return result;
}
```

**Maintainability** — `p` is unreadable and untestable, and its name conveys nothing. The nested ternary should be `a?.[b] ?? c`. `process` shadows a Node global, which is a genuine hazard.
**Design** — the multiplier chain is a lookup table pretending to be control flow: `const RATES = { A: 1.1, B: 1.2, C: 1.3 }` turns three branches into one line, and adding a type becomes a data change rather than a code change. Unknown types are silently dropped, which hides bad data instead of surfacing it. Floating-point multiplication on what look like monetary values will produce rounding errors — money should be integer minor units.
**Style** — `var` instead of `const`; `==` instead of `===`; an index loop where `map` or `flatMap` expresses the intent.
**The review point that matters most:** these are not style nits, they are a maintenance cost. **But say the constructive version:** "the multiplier table would make this a data change rather than a code change" lands far better than "this is bad code." 🔵 The JD explicitly names collaboration and mentoring, and how you deliver a review is being assessed alongside what you find.
</details>

### 26.1 The review framework — use this out loud

1. **Correctness** — does it do what it claims? Edge cases, error paths, races.
2. **Security** — injection, authentication, authorisation, secrets, data exposure.
3. **Performance** — N+1, unbounded queries or memory, blocking calls, missing pagination.
4. **Reliability** — retries, timeouts, idempotency, partial failure, cleanup.
5. **Maintainability** — naming, structure, testability, duplication.
6. **Tests** — what is missing, and what would you require before merging?

**Then rank by severity and say so:** "blockers, then things I'd want changed, then preferences." A reviewer who does not distinguish between a privilege-escalation bug and a `var` is not yet a senior reviewer, and that distinction is precisely what §29 says Particle41 is hiring for.

- [ ] All five reviewed before expanding
- [ ] Found the role-assignment bug in R1
- [ ] Found the running-total bug in R2
- [ ] Found the missing dependency array in R3
- [ ] Found the double-charge risk and the `res.ok` bug in R4
- [ ] Can deliver a review constructively, ranked by severity
---

## 27. AWS / cloud — 🔥🔥🔥

🔵 The JD names AWS, Azure and GCP together, which is services-company phrasing for "some cloud, we will place you." AWS is your strongest platform, so lead with it and be brief and honest about the other two.

**Revision:** [15-AWS-Services/00-cheatsheet.md](../../15-AWS-Services/00-cheatsheet.md) · [compute](../../15-AWS-Services/compute.md) · [databases](../../15-AWS-Services/databases.md) · [messaging-integration](../../15-AWS-Services/messaging-integration.md) · [networking](../../15-AWS-Services/networking.md) · [security](../../15-AWS-Services/security.md) · [storage](../../15-AWS-Services/storage.md) · [iac-devops](../../15-AWS-Services/iac-devops.md)

**Your credibility here is unusually high:** UTEC ran 245+ Lambda functions across five nested CloudFormation stacks. Very few candidates at this level have operated serverless at that size. Do not undersell it.

### 27.1 The four practical questions 🟠

<details><summary><b>"When would you choose Lambda over EC2?"</b></summary>

> "It comes down to the traffic shape and who I want operating the thing. Lambda when the workload is spiky or unpredictable, when the work is genuinely event-driven, and when I would rather not own patching, scaling and capacity — I pay per invocation and idle costs nothing. EC2, or a container on ECS or EKS, when the load is steady, when I need long-running processes or WebSocket connections, when I have specific runtime or memory requirements, or when the per-request price at high steady volume makes Lambda more expensive than a reserved instance.
>
> The honest costs of Lambda that people skip: cold starts, especially in a VPC; the fifteen-minute execution ceiling; and the database connection problem, because a thousand concurrent Lambdas will exhaust a relational connection pool, which is why RDS Proxy exists. We ran into exactly that at UTEC and used RDS Proxy plus connection reuse.
>
> UTEC was the right call for Lambda — bursty traffic driven by campaigns, hundreds of small independent handlers, and no server management for a 110-person team. If it had been one steady high-throughput service, I would have containerised it."

Volunteering the drawbacks is what makes this answer land.
</details>

<details><summary><b>"SNS versus SQS versus EventBridge?"</b></summary>

| | SNS | SQS | EventBridge |
|---|---|---|---|
| Model | pub/sub fan-out, push | queue, pull | event bus with content-based routing |
| Consumers | many, each gets a copy | one consumer per message | many, filtered by rule |
| Retention | none — no consumer means the message is gone | up to 14 days | archive and replay |
| Ordering | FIFO topics available | FIFO queues available | no ordering guarantee |
| Use for | one event, several reactions | decoupling and buffering work | routing by event content, third-party and SaaS integration |

> "The pattern I actually used at UTEC is SNS fan-out into SQS per consumer, which is the standard combination — SNS gives you one-to-many so the publisher doesn't need to know its subscribers, and the SQS queue in front of each consumer gives you buffering, retries and a dead-letter queue. In the notification engine, one publish reached push, SMS, email and WhatsApp independently, so a failure in the email path could not block SMS, and adding a channel was a new subscription rather than a code change.
>
> EventBridge is the one I would reach for when routing depends on the *content* of the event, or when integrating a SaaS provider, and it gives you archive and replay, which SNS does not. For high-throughput internal fan-out, SNS plus SQS is cheaper and simpler."
</details>

<details><summary><b>"How would you make a Node API highly available on AWS?"</b></summary>

> "Multi-AZ at every layer, because a single availability zone is a single point of failure.
>
> Containers on ECS Fargate across at least two availability zones, behind an Application Load Balancer doing health checks and draining unhealthy targets. Auto-scaling on a signal that reflects the real bottleneck — for a Node API that is usually request count or latency rather than CPU, since an I/O-bound service can be saturated at 30% CPU. RDS Multi-AZ with automatic failover, and read replicas if reads dominate. ElastiCache for sessions and hot reads so the database is not the hot path. Anything slow or failure-prone goes behind SQS so a spike queues instead of timing out.
>
> Then the parts people forget: graceful shutdown on SIGTERM so a deploy does not drop in-flight requests; rolling or blue-green deploys; CloudWatch alarms on p95 latency, error rate and queue depth rather than only on CPU; and a tested runbook. Availability is an operational property, not an architecture diagram — if failover has never been rehearsed, you do not know that you have it.
>
> The serverless variant of the same thing is API Gateway plus Lambda, which is multi-AZ by default. That is what UTEC ran, and it is why availability was largely someone else's problem — but the trade is cold starts and the connection-pool issue, so it is a choice, not a free win."
</details>

<details><summary><b>"How do you handle secrets and least privilege?"</b></summary>

> "Secrets Manager or SSM Parameter Store with encryption, never environment variables committed anywhere, and rotation where the service supports it. For IAM, a role per function or service with only the actions and resources it needs — the failure mode I have actually seen is a shared execution role that accumulates permissions until every function can do everything, which is how one compromised handler becomes total compromise. At UTEC we had a shared Lambda execution role, and that is genuinely the thing I would change if I rebuilt it: scoping per stack would have cost little and bought real blast-radius reduction."

Naming a weakness in your own architecture, with the fix, is one of the strongest senior signals available. Interviewers remember it.
</details>

### 27.2 The service map worth having ready

| Need | Service | The one thing to say |
|---|---|---|
| Compute | Lambda / ECS Fargate / EC2 | Event-driven vs containerised vs full control |
| API front door | API Gateway / ALB | Gateway gives auth, throttling and validation for free; ALB is cheaper at very high volume |
| Object storage | S3 | Presigned URLs so uploads bypass your API; lifecycle rules to Infrequent Access and Glacier |
| Relational | RDS (MySQL/Postgres) | Multi-AZ for availability, replicas for read scale, **RDS Proxy for Lambda** |
| NoSQL | DynamoDB | Design from access patterns; the partition key decides everything; beware hot partitions |
| Cache | ElastiCache Redis | Sessions, hot reads, rate-limit counters |
| Queue / events | SQS, SNS, EventBridge | See the table above |
| Search | OpenSearch | **Your UTEC migration — a genuine differentiator** |
| Observability | CloudWatch, X-Ray | Metrics, logs, alarms; X-Ray traces to find the slow hop |
| Identity | IAM, Cognito | IAM for services, Cognito for end users. **UTEC used Cognito with custom OTP triggers** |
| CDN | CloudFront | Static assets and caching at the edge |
| IaC | CloudFormation / SAM / CDK | **You hit the 500-resource stack limit and designed nested stacks around it** |

### 27.3 Azure and GCP — the honest 30 seconds 🔵

> "My depth is AWS. The mapping transfers cleanly though — Lambda to Azure Functions or Cloud Functions, SQS to Service Bus or Pub/Sub, S3 to Blob Storage or Cloud Storage, RDS to Azure SQL or Cloud SQL, CloudWatch to Monitor or Cloud Logging. What actually transfers is not the service names, it is the reasoning: managed versus self-run, how you decouple with a queue, how you scale reads, how you do least-privilege identity. I would be productive on Azure or GCP within a couple of weeks; I would not claim to have run production on either."

That is exactly the right register for a consultancy that places engineers across all three.

- [ ] The four practical answers, spoken
- [ ] SNS versus SQS versus EventBridge table
- [ ] The Lambda drawbacks, volunteered
- [ ] The nested-stack and RDS Proxy stories
- [ ] The honest Azure/GCP framing

---

## 28. System design — 🔥🔥🔥

🟡 Reasonable probability in the team-lead round. Scope for a ~6-year engineer is **one service designed well**, not a global platform.

**Revision:** [07-System-Design/01-auth-caching-api](../../07-System-Design/01-auth-caching-api.md) · [02-queues-scaling-observability](../../07-System-Design/02-queues-scaling-observability.md) · [03-architecture-scenarios](../../07-System-Design/03-architecture-scenarios.md) · [in-depth/08-classic-design-problems](../../07-System-Design/in-depth/08-classic-design-problems.md) · [04-caching](../../07-System-Design/in-depth/04-caching.md) · [06-message-queues](../../07-System-Design/in-depth/06-message-queues.md)

**The framework, every time:** requirements and scale → API → data model → architecture → caching → queues → scaling → failure handling → security → observability → trade-offs. **Spend the first five minutes on requirements.** Designing before clarifying is the most common failure, and interviewers score it heavily.

### 28.1 Rate limiter — the most likely one to be asked

**Requirements:** limit per user or API key, per endpoint class, across multiple instances, returning 429 with `Retry-After`.
**Algorithm:** token bucket. It allows short bursts, which fixed windows do not, and it avoids the boundary problem where a fixed window permits 2× the limit across a window edge. Sliding-window log is more accurate and more expensive.
**Distributed:** Redis, since counters must be shared across instances. Use a Lua script so check-and-decrement is atomic — otherwise you have the §25 B9 race, at scale.
**Failure mode, and this is the question that separates candidates:** if Redis is down, do you fail open or fail closed? For general API protection, fail **open** and alert, because taking the whole API down to enforce a rate limit is worse than the abuse. For login endpoints, fail **closed**. Having a per-endpoint answer is the senior response.
**Trade-offs:** per-instance in-memory limiting is simpler and needs no dependency, but the effective limit becomes N × the intended one.

### 28.2 Notification system — ⭐ **you have built this, so lead with it if given a choice**

**Requirements:** multi-channel (push, SMS, email, WhatsApp), per-user preferences, templating, delivery logging, retries, priority.
**Architecture (yours, from UTEC):** API validates and resolves templates and preferences → publish to SNS on a **priority topic** → SNS fans out to per-channel SQS queues → a Lambda per channel calls the provider → delivery logs to MongoDB → failures to a dead-letter queue; invalid FCM tokens are deactivated automatically; email bounces come back through SNS.
**The design decisions to narrate as decisions:** priority routing, with high-priority queues at batch size 10 and no delay for OTPs, and low-priority at batch 100 with a 45-second window to cut invocation cost. SNS fan-out rather than direct invocation, so one failing channel cannot block the others and a new channel is a subscription rather than a code change. Mongo for logs because writes are append-only with a different response shape per channel.
**Trade-offs to volunteer:** you analysed the DocumentDB I/O cost at roughly $922 a month for 4.19 billion I/Os and found a log table growing about 200,000 records per three to four months — so you can talk about the *cost* of a design, which almost no candidate can.
**What you would change:** idempotency on send so a retry cannot double-notify, and a scheduled-send path.

### 28.3 The remaining eight, in brief

| # | Problem | The decisions that matter |
|---|---|---|
| 3 | **URL shortener** | Base62 of a counter versus a hash; the collision-retry loop; read-heavy so cache aggressively; 301 versus 302 and why 302 keeps your analytics; custom aliases need uniqueness; expiry |
| 4 | **File upload** | **Presigned URLs so the file never touches your API** (you built this); multipart for large files; virus scan asynchronously; the metadata row and the object can diverge, so reconcile; CloudFront for delivery |
| 5 | **Chat** | WebSockets and the fact that they are **stateful**, so you need sticky routing or a Redis pub/sub backplane; message ordering per conversation; delivery receipts; offline users need a push fallback; storage grows forever, so plan archival |
| 6 | **Order API** | Transactions across order and items; idempotency keys; state machine for status transitions with illegal transitions rejected; inventory reservation and the race on the last item; events out for notification and analytics |
| 7 | **Search service** | Index versus source of truth; the CDC pipeline to keep them in sync — **yours was MySQL → SQS → Lambda → OpenSearch**; analyzers and boosting; faceting; the index is eventually consistent and the product must tolerate that |
| 8 | **Background jobs** | Queue plus workers; visibility timeout; at-least-once delivery means **consumers must be idempotent**; DLQ and a replay path; separate queues so a slow job type cannot starve others; scheduled versus event-driven |
| 9 | **Audit logging** | Append-only and immutable; who, what, when, before and after; asynchronous so it never blocks the request, but then you must handle the case where the audit write fails after the action succeeded; retention and tamper-evidence. **You built this at EY for regulatory compliance** |
| 10 | **Scalable Node API** | Stateless instances behind a load balancer; sessions in Redis; connection pooling; caching layers; queues for slow work; horizontal scaling with health checks; graceful shutdown; observability on event-loop lag |

### 28.4 The trade-off vocabulary

Have a sentence ready for each: **consistency versus availability** (and that CAP is about behaviour during a partition, not a general preference); **latency versus throughput**; **cache invalidation** — TTL versus write-through versus explicit bust, and that the hardest part is not the mechanism but knowing every place a value is derived; **at-least-once versus exactly-once**, and that exactly-once delivery does not exist end to end, so you get idempotent consumers instead; **sync versus async**, where async buys resilience and costs you the simple error path and observability.

- [ ] The eleven-step framework, memorised
- [ ] Rate limiter designed end to end, including the fail-open question
- [ ] The notification system told as **your** design, with the cost numbers
- [ ] One trade-off sentence for each concept in §28.4

---

## 29. AI-assisted engineering — the Agentic Software Factory angle

### 29.1 What is actually true, and what is not

✅ **Verified from particle41.com:** Particle41 markets an **"Agentic Software Factory"** — experienced professionals paired with AI agents through delivery, where engineers "set direction and review outputs" while AI "handles the high-volume execution," inside established quality standards, with all IP belonging to the client. AI strategy, generative AI, chatbots and machine learning are named services. They have an open **AI Engineer** role covering RAG, agentic workflows, MCP servers and conversational agents.

⚠️ **What I could not verify:** I fetched both the live *Full Stack Javascript & Database Developer* posting and the corroborating *Full Stack Javascript Developer* posting. **Neither mentions AI tools at all.** So the claim that this specific role's posting discusses tools such as Claude is **not supported by the postings I can read**. It may be true of a different req or of newer material I could not access.

**What that means for you, practically:** treat AI-assisted engineering as **🟡 high-probability company-level context** — it is genuinely central to how Particle41 sells itself, so a lead or manager may well raise it — but **🟠 predicted** as an interview topic for this role, not reported. Prepare it well. Do not walk in assuming the whole loop is about AI.

### 29.2 Why you are unusually well-placed here

Most candidates will answer with "I use Copilot and I check the output." You have built the layer underneath. From your own repository: at EY you re-architected **Risk.ai** from a GPT-4 pipeline into an agentic system with LangGraph orchestration, RAG grounding over regulatory documents and MCP tool integration; you built **output validation with Zod schemas** so risk reports were structurally guaranteed; you built an **evaluation framework** testing agent accuracy against labelled cases; and you built **audit logging of every agent decision and tool call** to satisfy financial-regulatory requirements. Reported outcomes: roughly 90% match with human analyst accuracy, and a client risk report going from about 45 minutes manual to about 5 minutes agent-plus-review.

**That last phrase — "agent plus review" — is the whole point.** You did not remove the human; you made the human's review cheap and auditable. That is precisely the model Particle41 is selling.

### 29.3 The five questions and how to answer them 🟠

<details><summary><b>"How do you use AI tools while maintaining code quality?"</b></summary>

> "I use it where the cost of being wrong is low and verification is cheap — boilerplate, test scaffolding, a first draft of a migration, unfamiliar syntax, explaining a codebase I have just joined. I do not use it as an authority on anything I could not check.
>
> The discipline is that I have to be able to explain every line I ship, because I am the one on call for it. Practically that means: I review generated code the same way I review a colleague's pull request, in the order correctness, security, performance, maintainability. I never accept a diff I have not read end to end. And I am most careful precisely where it is most confident, because plausible and correct are different properties and the model does not distinguish them.
>
> The place it has genuinely changed my throughput is tests and refactors — mechanical, high-volume, easy to verify. The place I do not let it lead is architecture, because a wrong architectural decision is expensive to reverse and the model has no stake in maintaining it."
</details>

<details><summary><b>"How do you validate AI-generated code?"</b></summary>

> "Layered, cheapest first. Type checking and lint catch the trivial mistakes. Then tests — but with the important caveat that I do not let the same model write the code and its tests unexamined, because it will happily test the behaviour it implemented rather than the behaviour I asked for. Then the security pass: injection, authentication and authorisation, secrets, data exposure. Then I read it for the failure modes a model characteristically produces.
>
> Concretely, the ones I check for every time: **hallucinated packages and APIs** — a method that reads perfectly and does not exist; **missing error handling**, because the happy path is what gets generated; **unbounded queries and missing pagination**; **N+1**, because generating per-item queries in a loop looks clean; **race conditions**, because a read-then-write across an await is invisible unless you are looking; **blocking synchronous calls**; and **outdated patterns** from training data, like callback-style Node or a deprecated auth flow.
>
> And one thing I insist on: it runs. Generated code that has never executed is a hypothesis."
</details>

<details><summary><b>"Where should AI-generated code NOT be trusted blindly?"</b></summary>

> "Four categories. **Anything security-relevant** — auth, crypto, permission checks, input validation — because a subtly wrong permission check looks exactly like a right one and no test catches it unless you thought to write that test. **Anything touching money or irreversible state**, payments, deletions, migrations, where a retry or an off-by-one is not recoverable. **Anything performance-critical at scale**, because generated code is correct on ten rows and quadratic on ten million. And **architecture**, because it optimises for looking reasonable, and a reasonable-looking wrong boundary is expensive for years.
>
> At EY that distinction was formal rather than a preference. Risk.ai produced risk assessments in a regulated domain, so the agent output was schema-validated, every decision and tool call was audit-logged, and a human analyst reviewed before anything counted. The design assumption was that the model would sometimes be wrong, so the system had to make wrongness visible and cheap to catch. That is the assumption I would bring to AI-generated code too."
</details>

<details><summary><b>"How would you review an AI-generated architecture?"</b></summary>

> "The same way I review any architecture, but with extra weight on two failure modes.
>
> First, **generated architectures are usually over-built**, because the training data is full of blog posts about scale. It will hand you Kafka, a service mesh and CQRS for a service with 40 requests a second. So my first question is always what the actual requirements and scale are, and what the simplest thing that meets them is. Complexity you did not need is not free — someone is on call for it.
>
> Second, **it will be strong on components and weak on the seams**. The boxes will be right and the failure behaviour between them will be unexamined. So I probe the edges: what happens when this call times out, what is the consistency guarantee here, is this consumer idempotent given at-least-once delivery, what is the rollback for this migration, where does the data actually live and who can read it.
>
> Then I would ask what was rejected and why, because an architecture without stated trade-offs is a diagram, not a decision. If the answer has no trade-offs in it, it has not been designed yet."
</details>

<details><summary><b>"How do you prevent hallucinated APIs or packages reaching production?"</b></summary>

> "Mostly by making it impossible rather than by being careful, because vigilance does not scale.
>
> A hallucinated *API* dies at type checking or at the first test run, which is one more reason for a strict TypeScript setup. A hallucinated *package* is the more dangerous one, because it can be real — **slopsquatting**, where someone registers a plausible package name that models commonly invent, and now `npm install` succeeds and you have shipped someone else's code. The defences are process, not attention: a committed lockfile so nothing resolves differently in CI, `npm audit` and dependency scanning in the pipeline, an explicit review step on any pull request that adds a dependency, and a genuine question about whether the dependency is warranted, since most small ones are not.
>
> At UTEC we had `npm audit` in CI from the VAPT work. I would add dependency-addition review to that, because a new package is a supply-chain decision and it deserves more scrutiny than a code change."
</details>

### 29.4 The AI code-review exercise 🟠

If they hand you generated code and say "review this," it is §26 with a different framing — use the same six-step order and rank by severity. R1 and R4 in §26 are deliberately written in the register that generated code tends to have: confident, plausible, structurally reasonable, and wrong in exactly the ways listed in §29.3.

- [ ] Can name the seven characteristic AI failure modes
- [ ] The four never-trust-blindly categories
- [ ] The EY Risk.ai validation story, told in two minutes
- [ ] Know what slopsquatting is
- [ ] Comfortable saying where AI does **not** help — hedging reads worse than a clear boundary

---

## 30. Project deep dive

**Ground rule: nothing in this section is invented.** Every fact comes from your own repository — [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md), [capgemini-L2](../capgemini-L2-interview-prep.md) which holds the deepest UTEC detail in the repo, and [coforge-prep](../coforge-tech-lead/coforge-prep.md). Where a number is bracketed it is one you should re-verify before saying it aloud.

### 30.1 UTEC / UltraTech — your strongest project

**One-liner:** UltraTech Cement's digital home-building platform connecting individual home builders with architects, engineers, contractors and dealers across India. Senior Node.js Developer, iProgrammer, roughly three years, 110-person team.

**Architecture:** fully serverless on AWS. **245+ Lambda functions in five nested CloudFormation stacks**, plus roughly 70 background Lambdas and a 17-function standalone notification engine. MySQL on RDS with read replicas via Sequelize plus raw `mysql2` for stored procedures; MongoDB/DocumentDB for notification logs and change history; Redis on ElastiCache; OpenSearch for search; S3 with presigned URLs behind CloudFront; API Gateway with a Lambda REQUEST authorizer doing JWT validation with Redis-cached permissions; ten-plus third-party integrations. Five environments.

**What you personally owned:** the notification engine, built greenfield. The Solr → OpenSearch migration. The nested-stack architecture. The presigned-URL service. The VAPT remediation. 100+ stored procedures. The call-centre module and eKYC.

**The full question set to rehearse:**

| Question | Your anchor |
|---|---|
| What was the problem? | A 110-person team shipping a multi-persona construction platform; search was slow, notifications were ad hoc, and the stack could not grow past CloudFormation's 500-resource limit |
| Why this architecture? | Bursty campaign-driven traffic, I/O-heavy work across 10+ third-party integrations, no ops team to run servers. Serverless matched the traffic shape and the team shape |
| Why Node? | The workload is almost entirely I/O — third-party calls and database round-trips. Non-blocking concurrency is exactly right, and one language across front and back for a large team |
| What did **you** implement? | The five items above. Be specific and use "I" for those and "we" for the rest — interviewers notice inflation |
| What was difficult? | The 500-resource limit forcing the nested-stack redesign; a zero-downtime search migration; Lambda connection reuse against MySQL |
| What failed? | The intermittent stale-data bug: Lambda reused MySQL connections the server had already closed. ~5% intermittent error rate |
| How did you debug it? | Correlated the errors with warm containers rather than cold, which pointed at reused module-scope state; confirmed the connection was already dead on reuse |
| How did you fix it? | Pooling with keep-alive, a health-check query before reuse, and automatic reconnect on the server-gone-away error. **~5% → near zero** |
| Performance work | Solr → OpenSearch: **[30%] faster queries**, plus geo-distance search that was not possible before. The admin listing moved off a 60-field multi-join MySQL query entirely |
| How did you measure it? | Query timings before and after; error rates; DocumentDB I/O cost analysis (~$922/month for 4.19B I/Os) |
| What would you redesign? | Per-stack IAM roles instead of one shared Lambda execution role — real blast-radius reduction for little cost. And idempotency on notification send |
| At 10× traffic? | Lambda scales, so the pressure moves to the database — RDS Proxy and read replicas, more aggressive Redis caching, and reserved concurrency so one endpoint cannot starve the account |
| Security | The whole VAPT programme (§23.4): parameterised queries, XSS, CSV injection, CSP, CORS, rate limiting, Helmet, `npm audit` in CI. **Zero critical, zero high on the second audit** |
| Deployment | SAM CLI, `samconfig.toml` per environment, `sam deploy`, git branch per environment, mandatory code review, Jira |
| Monitoring | CloudWatch alarms on error rate and latency; delivery logs in MongoDB; DLQs on the queues |

⚠️ **The number to be careful with:** your behavioural file says search latency went from 5 s to ~50 ms, while the capgemini file says the OpenSearch migration gave "30% faster query times," and the CLAUDE.md project anchor says "2s → 200ms." **These are three different claims.** Pick the one you can defend, say it consistently, and be ready for "how did you measure that." An interviewer who senses a number is decorative will dig, and inconsistency across your own answers is the worst possible outcome. **Resolve this before the interview.**

### 30.2 EY Risk.ai — your differentiator

**One-liner:** an agentic AI platform for compliance and risk assessment; you re-architected it from a GPT-4 prompt pipeline to a GPT-5.1 agentic system.
**What you built:** prompt infrastructure with templating per risk category; a tool-calling framework letting agents query the compliance database, fetch client data and compute risk scores; a RAG pipeline over regulatory documents; **Zod output validation** for structured reports; an **evaluation framework** against labelled cases; **audit logging of every decision and tool call** for regulatory compliance; LangGraph orchestration and MCP tool integration.
**Results:** ~90% match with human analyst accuracy; a client risk report from ~45 minutes manual to ~5 minutes agent-plus-review; the audit trail satisfied financial-regulatory requirements.
**Why it matters here:** §29. This is the exact problem Particle41's Agentic Software Factory positioning is about, and you have production experience of it in a domain where being wrong has consequences.
**The hard question to expect:** "How did you know it was 90% accurate?" Have the evaluation methodology ready — labelled test cases, what counted as a match, and what the failure modes were. If you cannot defend the number, do not lead with it.

### 30.3 Vkonnect Health — the migration and incident story

**One-liner:** MERN telemedicine platform; you led the EC2 → Lambda migration.
**What you did:** a phased endpoint-by-endpoint migration plan; Express routes refactored into Lambda handlers; API Gateway with custom authorizers for JWT; MySQL connection pooling for Lambda reuse; a SAM CI/CD pipeline; CloudWatch alarms.
**Results:** ~40% lower API response time (p95 800 ms → 480 ms); ~35% lower infrastructure cost; zero-downtime deploys; the team adopted serverless for new work.
**The incident story, and it is a good one:** consultation booking failures spiked at evening peak after a deploy. You declared the incident, communicated on a cadence, **rolled back first because mitigation beats diagnosis**, traced it to connection-pool exhaustion under peak, wrote a blameless postmortem, and shipped alerting on the leading metric plus a load test in the pipeline. Restored in about 40 minutes, no recurrence.
**Also here:** the mentoring story — pair-programming a junior developer through async patterns and the event loop over two sessions, plus a reference document, after which they shipped a feature with parallel API calls and proper error handling independently. 🔵 The JD names mentoring explicitly, so this one earns its place.

### 30.4 P&G Olay — the frontend and GraphQL story

**One-liner:** BigCommerce → Shopify migration for the Olay storefront.
**What it gives you:** your only real GraphQL experience — collapsing roughly six REST round-trips on the product page into one Storefront API query (§22); DataLoader batching in the resolvers; Shopify webhook handling with **deduplication by event id**, learned the hard way when they re-delivered; route and widget-level code splitting to protect first paint; the SSR-versus-SPA decision (§15.3).
**The estimation story:** you under-estimated catalogue-migration edge cases — multi-variant products, redirects — owned it explicitly to the client with an evidence-based re-estimate, split the remainder into fixed-scope weekly drops, and the revised plan held. **The learning to state:** the first estimate is a hypothesis, and unknown integrations now get a time-boxed spike before a committed number. 🔵 That is a services-company answer, and Particle41 is a services company.

- [ ] All four projects, two minutes each, with numbers
- [ ] **The search-latency number reconciled across the three files** ⚠️
- [ ] The stale-connection debugging story
- [ ] The Vkonnect incident story, STAR
- [ ] The EY evaluation methodology, defensible
- [ ] "I" versus "we" audited on every claim

---

## 31. Resume cross-question matrix

Purpose: make every resume line defensible. 🔥 very likely · 🟡 possible · 🟢 easy.

| Resume claim | Likely question | Follow-up | Risk | Prep |
|---|---|---|---|---|
| 245+ Lambda functions | "Walk me through how that's organised." | "Why not fewer, larger functions? What's the cold-start and deploy cost?" | 🔥 | §30.1 · [capgemini](../capgemini-L2-interview-prep.md) |
| Nested CloudFormation stacks | "Why nested?" | "How do you share resources between stacks? What happens when a nested stack fails to roll back?" | 🔥 | §27 |
| OpenSearch migration, search improved | "By how much, and how did you measure it?" | "Zero downtime how? What did you do about index/DB drift?" | 🔥 **⚠️ number conflict — fix it** | §30.1 |
| Notification engine, built from scratch | "Draw the architecture." | "Why SNS→SQS and not direct invocation? What if the same notification sends twice?" | 🔥 | §28.2 |
| VAPT: 0 critical, 0 high | "Which findings, and how did you fix them?" | "Why did it take a second audit?" | 🔥 | §23.4 |
| EC2 → Lambda, 40% faster / 35% cheaper | "Where did the 40% come from?" | "What got *worse*? Cold starts? Connection limits?" | 🔥 | §30.3 |
| EY Risk.ai, agentic re-architecture | "What is an agent here, concretely?" | "How did you evaluate it? What did it get wrong?" | 🔥 | §29.2, §30.2 |
| ~90% agent accuracy | "How was that measured?" | "What was the human review process?" | 🔥 **don't lead with it unless defensible** | §30.2 |
| Node.js + TypeScript, ~6 yrs | "Explain the event loop and the thread pool." | "Worker threads versus cluster?" | 🔥 | §11, §14 |
| React | "How do you stop unnecessary re-renders?" | "When is memoisation the wrong fix?" | 🔥 | §15 |
| MySQL, 100+ stored procedures | "Why stored procedures over application code?" | "How do you version and test them?" | 🟡 **have an honest answer — SPs are a debated choice** | §18 |
| MongoDB | "Embed or reference, and why?" | "What breaks at scale?" | 🟡 | §20 |
| Redis | "What did you cache, and how did you invalidate it?" | "What happens when Redis is down?" | 🟡 | §28.1 |
| GraphQL (Olay) | "What did you build versus consume?" | "N+1 in resolvers?" | 🟡 **⚠️ your weakest claim — see §22.1** | §22 |
| Microservices | "Where are your service boundaries?" | "How do you handle a distributed transaction?" | 🟡 | §28 |
| Mentoring juniors | "Tell me about a specific person." | "What did you change about how you explain things?" | 🟡 | §30.3 |
| Immediate joiner | "Why are you available immediately?" | — | 🟢 **prepare the layoff script** | §35 |
| Pune-based | "Are you open to hybrid or US-overlap hours?" | — | 🟢 **ask about shift** | §35 |

**The rule:** if a line on your resume cannot survive two follow-ups, either build the answer or take the line off. A claim you cannot defend costs more than the claim was ever worth.

---

## 32. Tell me about yourself

Three lengths. Learn the shape, not the words — a memorised paragraph sounds memorised, and 🟢 a reported HR screen opens on exactly this.

### 30 seconds — for the HR screen

> "I'm a full-stack engineer with about six years, mostly Node.js and TypeScript on the backend with React on the front, and AWS underneath. Most recently at EY I worked on Risk.ai, an agentic AI platform for compliance. Before that I spent nearly three years as the senior backend developer on UltraTech's UTEC platform — a fully serverless construction SaaS on AWS. I'm based in Pune, I'm available immediately, and I'm looking for a senior full-stack role where I own architecture rather than just tickets."

### 60 seconds — for a technical round

> "About six years, backend-leaning full stack — Node.js and TypeScript, React, AWS.
>
> The project I'd point to first is UTEC, UltraTech Cement's home-building platform, where I was senior Node developer for nearly three years on a 110-person team. Fully serverless — 245-plus Lambda functions across nested CloudFormation stacks, with MySQL, MongoDB, Redis and OpenSearch behind them. The three things I owned were a multi-channel notification engine I built from scratch, migrating search from Solr to OpenSearch, and the nested-stack architecture that let us scale past CloudFormation's resource limit. I also led the security remediation that got us through a VAPT audit with zero critical and zero high findings.
>
> Currently at EY I've been on Risk.ai, re-architecting it from a GPT-4 prompt pipeline into an agentic system — LangGraph orchestration, RAG over regulatory documents, and the validation and audit layer that made the output trustworthy in a regulated domain.
>
> What I'm looking for is a senior role where I'm close to architecture decisions and to the people I'm building for. This one caught my attention because the stack is what I already work in and because the embedded-team model is how I've actually worked."

### 90 seconds — for the team lead or manager

Use the 60-second version, then add:

> "On how I work — most of my delivery has been client-embedded, which shapes things. At iProgrammer I was the client-facing technical owner for UTEC: I ran sprint demos, defended estimates, and closed the VAPT findings directly with the client's security team. So I've learned that the job is making the client confident, not only making the code work.
>
> I've been doing lead work without the title for a while — owning modules end to end from design through production support, mentoring juniors, running estimation. One thing I'd call out honestly: on the Olay migration I under-estimated the catalogue edge cases. I owned that to the client with a re-estimate and split the rest into weekly fixed-scope drops, and the revised plan held. My rule since then is that unknown integrations get a time-boxed spike before I commit a number.
>
> The reason Particle41 specifically is the AI-augmented delivery model. At EY I built the evaluation and audit layer that decided whether agent output was trustworthy enough to act on. That's the hard half of the problem you're selling, and it's the part I'd want to keep working on."

**Delivery notes:** vary it, do not recite. Stop and let them interrupt. Finish on why *this* company, so the next question is theirs.

- [ ] All three rehearsed aloud, timed
- [ ] Recorded myself once and listened back

---

## 33. Behavioral — the ELITE values

🔵 **ELITE is verbatim in the job posting**, so this is not speculation: Empowering, Leadership, Innovation, Teamwork, Excellence.

**All answers below are built from real stories in [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) and [coforge-prep](../coforge-tech-lead/coforge-prep.md). Nothing is invented.** Use STAR, and spend most of your time on Action and Result.

### E — Empowering
**"Tell me about a time you helped someone else succeed."**
> **S:** A junior developer at Vkonnect was stuck in callback-heavy Node code with unhandled promise rejections. **T:** Get them unblocked without simply rewriting it for them. **A:** Two pair-programming sessions where I explained the event loop and async/await rather than just the fix, then wrote a short reference document of the common patterns they could use without me. **R:** Within two weeks they independently shipped a feature with parallel API calls and database queries, with proper error handling. **Learning:** the reference document mattered more than the pairing, because it worked when I was not there. I now default to leaving something behind rather than answering the same question twice.

### L — Leadership
**"Tell me about a time you took ownership without being asked."**
> **S:** UTEC was approaching CloudFormation's 500-resource-per-stack limit. Nobody had raised it; it would have blocked every future deployment. **T:** It was not assigned to anyone. **A:** I mapped the resource growth, designed a nested-stack architecture splitting the platform into five domain stacks with shared resources at the root, and brought a plan rather than a problem. **R:** We scaled past 245 Lambda functions without hitting the limit, and the split gave us clearer domain boundaries as a side benefit. **Learning:** the useful skill was noticing the constraint before it became an outage.

**Also usable:** the production incident at Vkonnect — declaring it, communicating on a cadence, rolling back before diagnosing, and writing the blameless postmortem (§30.3).

### I — Innovation
**"Tell me about a performance or architecture improvement you introduced."**
> **S:** UTEC's search ran on self-hosted Solr. It was slow, needed maintenance, and could not do proximity search, which matters when the product is "find a contractor near me." **T:** Modernise search without downtime. **A:** Designed OpenSearch index mappings with geo-point fields and a custom edge-n-gram analyser for autocomplete, built the CDC pipeline keeping the index in sync, ran **dual writes to both Solr and OpenSearch** during the transition, verified, cut reads over, then decommissioned Solr. **R:** Materially faster queries, a managed service with no server maintenance, and geo-distance search that was not previously possible. **Learning:** dual-write is what made it boring, and boring is the goal for a migration.

**The EY alternative, which is stronger for this company:** re-architecting Risk.ai from a prompt pipeline to an agentic design — and note *how* you won the argument, which is the part they are really testing. A senior stakeholder favoured extending the existing pipeline; you built a two-week spike with evaluation numbers on real cases, presented both options against **their** criteria of quality, cost and migration risk, and conceded a genuine drawback of your own approach — orchestration complexity. The data decided it. **Learning: disagree with prototypes and numbers, not adjectives, and give the other side an honest ledger.**

### T — Teamwork
**"Describe a disagreement with another engineer."**
> **S:** At Vkonnect the team wanted GraphQL for all APIs. I disagreed — most endpoints were simple CRUD and GraphQL added real cost without a matching benefit. **T:** Make the case without making it personal. **A:** Presented a concrete comparison rather than an opinion: REST would ship roughly two weeks sooner with the same functionality, and I named where GraphQL genuinely won, which was the complex product-catalogue endpoint. **R:** We compromised — REST internally, GraphQL for the catalogue. **Learning:** the compromise was better than my original position. I had been arguing against GraphQL generally when the real answer was per-endpoint.

### E — Excellence
**"Tell me about a production issue you prevented or fixed."**
> **S:** UTEC's Lambdas intermittently returned stale data, roughly 5% of the time, and it was not reproducible on demand. **T:** Find it — intermittent bugs get ignored until they become an incident. **A:** Correlated failures with warm rather than cold containers, which pointed at module-scope state surviving between invocations. Found Lambda was reusing MySQL connections that the server had already timed out. Fixed it with pooling plus keep-alive, a health-check query before reusing a pooled connection, and automatic reconnect on the server-gone-away error. **R:** Intermittent errors from ~5% to near zero. **Learning:** "intermittent" usually means there is a variable you have not identified yet. Here it was container warmth.

**The stronger excellence story if they want breadth:** the VAPT programme (§23.4) — zero critical and zero high on the second audit, across 245+ endpoints, which unblocked an enterprise client onboarding.

- [ ] One story per ELITE value, STAR, under two minutes each
- [ ] Every story ends with a **learning**, not just a result
- [ ] Two stories where you were **wrong** — the GraphQL disagreement and the Olay estimate
- [ ] No story invented, and "I" versus "we" audited

---

## 34. Team lead / manager round

🟢 A lead or team-lead conversation appears in two independent reports. Treat it as a real gate.

**The register to hit:** you are ~6 years in, interviewing for a senior individual-contributor role at a consultancy that staffs senior people onto client teams. They are checking that you can be put in front of a client, make a decision without supervision, and not need managing.

| Topic | The answer, compressed |
|---|---|
| **Architecture decisions** | Have one you owned end to end, and be able to name what you rejected and why. Nested stacks (§30.1) or the EY agentic re-architecture |
| **Ownership** | The 500-resource-limit story — you found it before it became an outage |
| **Mentoring** | The Vkonnect junior. Emphasise leaving a document behind, not just pairing |
| **Code review** | §26.1 — the six-step order, ranked by severity, delivered constructively. "I block on security and correctness; everything else is a comment, not a gate" |
| **Production incidents** | The Vkonnect evening-peak incident. **Mitigate before diagnosing**, communicate on a cadence, blameless postmortem, fix the detection gap not just the bug |
| **Deadlines** | The UTEC three-week OpenSearch demo: daily milestones, critical path first, explicitly deprioritised autocomplete and facets, core shipped day 12, facets day 18, three days for testing |
| **Technical debt** | "I argue for debt in the currency the business uses — risk and speed. 'This will slow every future change in this module by roughly a day' beats 'this is ugly.' And I fix debt in the path of work I am already doing rather than asking for a refactor sprint, which almost never gets approved" |
| **Refactoring** | Behaviour-preserving, tests first so you can prove it, and in small merged increments rather than a long-lived branch |
| **Requirement changes** | Expected, not a grievance. Re-estimate visibly and in writing, name what moves out, let the client choose. In services, a silent slip becomes an escalation |
| **Disagreement** | The EY spike-with-numbers story. Concede a real drawback of your own proposal — that is what makes it persuasive |
| **Agile** | Sprint planning with estimates from the team rather than for them, explicit spike tickets for unknowns, standups as blockers rather than status theatre, and retros that produce one change rather than ten |
| **Learning new tech** | Your real method: official docs, then build something small that is not a tutorial, then read the source of a library using it, then write it down. The Agentic AI work is the worked example |
| **Working with clients** | UTEC demos, defending estimates, closing VAPT findings with the client's security team. **This is your strongest fit signal for a consultancy** |
| **Remote work** | Written communication as the default, over-communicate status, overlap hours agreed explicitly. **Ask what their overlap expectation is** — a US-headquartered client base makes this a real question |
| **Ambiguous requirements** | "I write down what I think was asked, including what I have assumed, and send it back before building. Assumptions in writing get corrected; assumptions in your head get discovered at the demo" |

**The question most likely to catch you out 🟠:** *"You're joining a client team as an embedded engineer. Their code is a mess and their architecture is wrong. What do you do in week one?"*

> "Nothing structural. In week one I would ship something small and useful and learn why the code is the way it is — most 'wrong' architecture is a reasonable decision under constraints I cannot see yet, and an engineer who arrives and starts rewriting burns the credibility they need to change anything. I would keep a private list of what I would change and why. Then once I have shipped a few things and earned some trust, I would raise the two items with the highest cost-to-risk ratio, with evidence, and offer to do them inside work already planned rather than asking for permission to refactor. Being right in week one and ignored is worse than being right in month two and heard."

That answer is specifically calibrated to an embedded-consultancy model, which is what Particle41 sells.

- [ ] One prepared answer per row
- [ ] The week-one embedded-engineer question
- [ ] Technical debt framed in business currency
- [ ] Ready to **ask** about their overlap hours and client model

---

## 35. HR round

🟢 Reported: the HR screen covers background, interests and **salary expectations**, and one report has salary discussed again at the end. Be ready at both ends.

| Question | Your answer |
|---|---|
| **Tell me about yourself** | §32, 30-second version |
| **Why Particle41?** | §6.3. Lead with the embedded-team model matching how you have worked, then the stack, then the AI-delivery angle |
| **Why are you looking?** | ⚠️ **Sensitive — use your prepared script.** Per your notes, the EY Risk.ai division restructured and your team was affected; it was not performance-related. Keep it to two sentences, no negativity, then pivot forward to what you have been building since. Full script: [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) |
| **Current compensation** | Do not volunteer it. "I'd rather anchor on the role — my expectation is [X]. Happy to share current comp during documentation." If pressed, **state it honestly** — background verification and payslips will confirm it, and an inflated number is fatal — then immediately re-anchor on scope and market |
| **Expected compensation** | ⚠️ **Decide your number before the screen.** Your most recent anchor in this repo is **₹25 LPA** (coforge, lead-scope). Particle41 is a mid-size consultancy rather than a large services firm, and this is a senior individual-contributor role, so calibrate deliberately. Script: *"Based on ~6 years across Node, React and AWS, with serverless architecture and security remediation ownership, I'm targeting ₹[X] LPA. I'm open to discussing the overall package."* Full negotiation material: [tcs-L2-hr §9](../tcs-L2-hr-preparation.md) |
| **Notice period** | **Immediate joiner** — a genuine advantage for a consultancy staffing a client engagement. Say it early and unprompted; it is a differentiator, not a footnote |
| **Location** | Pune. They have a real Pune office and most India roles are listed remote, so this is a fit rather than a problem |
| **Remote or hybrid?** | Ask rather than assume — the current posting says India Remote, but a hybrid Pune role has also appeared on their board. **Also ask about working-hours overlap**, since the client base is US-centred |
| **Why should we hire you?** | "Three things. The stack is what I already do — Node, TypeScript, React, AWS, and both SQL and NoSQL, which your title asks for specifically. I've worked embedded with clients, which is your delivery model, including running demos and closing a security audit with a client's team. And I've built the evaluation and audit layer for a production agentic AI system, which is the hard half of the AI-augmented delivery you're selling" |
| **Strengths** | Backend depth with genuine architecture ownership; the security mindset from VAPT; and that you close the loop — you measure whether the thing you shipped actually worked |
| **Weakness** | Give a real one with the correction attached. The Olay under-estimate is ideal: you owned it, re-estimated with evidence, and now time-box a spike before committing a number on unknown integrations. **Do not use a fake weakness** — a lead round will see through it |
| **Career goal** | "Staying technical. Senior engineer to tech lead or architect on the individual-contributor track — deeper architecture ownership and mentoring, not people management" |
| **Competing offers** | Be honest without bluffing. "I have other conversations in progress; I'm not going to use them as leverage. If timelines matter on your side, tell me and I'll be transparent about mine." Bluffing an offer that does not exist is the one thing that can end a process outright |

- [ ] **Salary number decided and rehearsed** ⚠️
- [ ] Layoff script, two sentences, no negativity
- [ ] Immediate availability mentioned early
- [ ] A real weakness with a real correction
- [ ] Questions ready about hours and client model

---

## 36. Questions you should ask

Ask two or three per round. Nothing here is answerable from their homepage, which is the whole test.

### For the technical interviewer
- Which client engagement would this role sit on, and what is that team's actual stack? (**The most valuable question you can ask here** — a consultancy's "stack" varies per client, which is the lesson the [Kaiser file §0](../kaiser-permanente-node-fullstack.md) had to learn.)
- Is the JavaScript work mostly greenfield builds or modernising existing systems? The posting mentions application modernisation and those are quite different jobs.
- How much of the role is backend versus frontend in practice? The title says full stack and database, and I want to know where the weight really sits.
- Where does GraphQL actually appear in your work, versus REST?
- What does your testing setup look like on a typical engagement — is there a standard, or does it follow the client?

### For the team lead
- How do you onboard someone onto a client codebase you did not write? What does week one look like?
- What is the review bar? Who approves, and what blocks a merge?
- What is the on-call situation, and who owns production for client work?
- What is the hardest technical problem your team has hit in the last six months?
- When an engineer disagrees with a client's architectural decision, how does that conversation actually go?

### For the engineering manager
- Your site describes an "Agentic Software Factory" — what does that mean concretely for an engineer day to day? Which parts of delivery are actually agent-driven now, and what is the review process before anything reaches a client?
- How do you keep quality consistent across engagements when engineers rotate between clients?
- What does progression look like on the individual-contributor track, and what distinguishes the level above this one?
- How is utilisation handled — is there time for internal work, or is everything billable?
- What does a successful first ninety days look like in this role?

### For HR
- Remote or hybrid for this role, and what working-hours overlap is expected with US clients?
- How long is a typical client engagement, and how are people moved between them?
- What are the remaining stages and the expected timeline? (🟢 Reported processes range from about 3 to 12 days, so it is a fair question.)
- What is the split between fixed and variable compensation?

**Have three ready at all times, and prefer one that follows from something they just said.** Reading a list aloud is worse than asking one good spontaneous question.

---

## 37. Mock 1 — the assessment

**Rules: 75 minutes, timer running, no reference material, no AI, no autocomplete.** Write answers down before expanding anything. Score at the end.

### Section A — JavaScript output (5 questions, 5 min)

**A1**
```js
console.log(typeof null, typeof undefined, typeof NaN, typeof []);
```
<details><summary>Answer</summary>`object undefined number object` — `typeof null` is the famous historical bug; `NaN` is a number; arrays are objects. Use `Array.isArray()`.</details>

**A2**
```js
const o = { a: 1 };
const arr = [o, o];
arr[0].a = 2;
console.log(arr[1].a, JSON.stringify(arr));
```
<details><summary>Answer</summary>`2 [{"a":2},{"a":2}]` — both entries are the same reference.</details>

**A3**
```js
setTimeout(() => console.log('t'), 0);
Promise.resolve().then(() => console.log('p1')).then(() => console.log('p2'));
queueMicrotask(() => console.log('q'));
console.log('s');
```
<details><summary>Answer</summary>`s p1 q p2 t` — sync first. Then the microtask queue drains **in order**: `p1` was queued before `q`, and `p2` is only queued once `p1` resolves, so it lands after `q`. The timer is last.</details>

**A4**
```js
function f() { return this; }
const g = f.bind({ x: 1 }).bind({ x: 2 });
console.log(g().x);
```
<details><summary>Answer</summary>`1` — **a bound function cannot be rebound.** The second `bind` wraps the first, whose `this` is already fixed.</details>

**A5**
```js
const a = [1, 2, 3];
const b = a;
a.length = 0;
console.log(b, a === b);
```
<details><summary>Answer</summary>`[] true` — setting `length = 0` truncates in place, and `b` is the same array.</details>

### Section B — JavaScript coding (3 questions, 25 min)

**B1 (5 min)** Write `groupBy(arr, keyFn)` returning an object of arrays.
<details><summary>Solution</summary>

```js
const groupBy = (arr, keyFn) =>
  arr.reduce((acc, item) => {
    const k = keyFn(item);
    (acc[k] ??= []).push(item);
    return acc;
  }, Object.create(null));   // null prototype — a key named "constructor" cannot collide
```
Mention `Object.groupBy` exists in modern runtimes.
</details>

**B2 (8 min)** Write `debounce(fn, wait)` with a working `cancel()`.
<details><summary>Solution</summary>§17 P13, plus `wrapped.cancel = () => { clearTimeout(timer); timer = null; }`. Traps: `this` forwarding, argument forwarding, `clearTimeout` on every call.</details>

**B3 (12 min)** Given an array of orders `{id, customerId, total, status}`, return the top 3 customers by total value of `paid` orders, each with their order count. Sort by total descending, breaking ties by customer id ascending.
<details><summary>Solution</summary>

```js
const topCustomers = (orders, n = 3) => {
  const totals = new Map();
  for (const o of orders) {
    if (o.status !== 'paid') continue;
    const cur = totals.get(o.customerId) ?? { customerId: o.customerId, total: 0, count: 0 };
    cur.total += o.total;
    cur.count += 1;
    totals.set(o.customerId, cur);
  }
  return [...totals.values()]
    .sort((a, b) => b.total - a.total || String(a.customerId).localeCompare(String(b.customerId)))
    .slice(0, n);
};
```
**Marked on:** filtering before aggregating, the explicit tie-break (which the question asked for and most candidates skip), and O(n log k) rather than sorting inside a loop. Edge cases: empty input, no paid orders, fewer than three customers, floating-point totals on money.
</details>

### Section C — Node.js (2 questions, 10 min)

**C1** An endpoint takes 4 seconds and blocks every other request while it runs. Name three possible causes and the fix for each.
<details><summary>Answer</summary>Any three from §12.3, with the fix: a synchronous filesystem or crypto call → the async form; a CPU-heavy loop or huge `JSON.parse` → worker thread or a queued job; catastrophic regex backtracking → rewrite and bound the input. The key phrase is **event-loop blocking**, and the diagnostic is **event-loop lag high while CPU may be low**.</details>

**C2** What is wrong with this, and what happens in production?
```js
app.get('/users', async (req, res) => {
  const users = await User.find({});
  res.json(users);
});
```
<details><summary>Answer</summary>No pagination — the whole collection is loaded into memory and serialised, so memory scales with the table and the event loop blocks during serialisation. No error handling, so a database failure produces an unhandled rejection and a hanging request in Express 4. No field projection, so password hashes and internal fields may be returned. No limit on the response size. Fix: cursor pagination with a hard maximum limit, an explicit projection, and the async wrapper.</details>

### Section D — SQL (2 problems, 15 min)

**D1** Given `employees(id, name, department_id, salary)`, return each department's second-highest salary.
<details><summary>Solution</summary>

```sql
SELECT department_id, salary AS second_highest FROM (
  SELECT department_id, salary,
         DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) rk
  FROM employees
) t
WHERE rk = 2;
```
`DENSE_RANK` so ties are treated as one salary level. Departments with only one distinct salary correctly return no row — say that out loud, because the interviewer is checking whether you noticed.
</details>

**D2** `orders(id, customer_id, created_at, total)` has 20 million rows. This is slow — diagnose and fix it.
```sql
SELECT * FROM orders
WHERE YEAR(created_at) = 2026 AND customer_id = 42
ORDER BY created_at DESC LIMIT 20;
```
<details><summary>Solution</summary>

Two problems. `YEAR(created_at)` wraps the column in a function, making the predicate **non-sargable**, so no index on `created_at` can be used. And `SELECT *` prevents a covering index and moves unnecessary data.

```sql
SELECT id, customer_id, created_at, total FROM orders
WHERE customer_id = 42
  AND created_at >= '2026-01-01' AND created_at < '2027-01-01'
ORDER BY created_at DESC LIMIT 20;
```
Index: `(customer_id, created_at DESC)` — equality first, then the range and sort column, per ESR. Then confirm with `EXPLAIN ANALYZE`. Bonus: for deep paging, keyset rather than OFFSET.
</details>

### Section E — React (1 task, 12 min)

**E1** Build a component that fetches `/api/items` on mount and renders loading, error with a retry button, empty, and success states.
<details><summary>Solution sketch + what is marked</summary>

Use a single status union rather than three booleans; `AbortController` cleanup; a `reload` function for retry; a `key`ed list with stable ids; `!r.ok` throwing so HTTP errors are not treated as success. **The most commonly missed points:** the empty state as distinct from loading, and the cleanup. See §15.2 exercise 6.
</details>

### Section F — Debugging (1 task, 8 min)

**F1** Find every bug.
```js
router.post('/transfer', async (req, res) => {
  const { from, to, amount } = req.body;
  const acct = await db.get(from);
  if (acct.balance > amount) {
    await db.update(from, { balance: acct.balance - amount });
    await db.update(to,   { balance: (await db.get(to)).balance + amount });
    res.json({ ok: true });
  }
});
```
<details><summary>Answer</summary>

**Six.** (1) **Race condition** — read-then-write, so concurrent transfers overdraw (§25 B9). (2) **Not atomic** — the first update can succeed and the second fail, destroying money; it needs a transaction. (3) **`>` should be `>=`** — an exact-balance transfer is rejected. (4) **No else branch** — insufficient funds sends no response at all, so the request hangs. (5) **No validation** — `amount` could be negative, which reverses the transfer, or a string, which concatenates. (6) **No authorisation** — nothing checks that the caller owns the `from` account. Also: no idempotency key, so a client retry transfers twice.

Finding the missing `else` and the negative-amount case is what distinguishes a strong answer.
</details>

### Scoring

| Section | Max | Yours |
|---|---|---|
| A — output | 5 | |
| B — coding | 15 | |
| C — Node | 10 | |
| D — SQL | 15 | |
| E — React | 10 | |
| F — debugging | 10 | |
| **Total** | **65** | |

**52+ (80%)** ready · **39–51** revise the weak section then re-sit · **under 39** you have a foundation gap; work §8, §11 and §18 before anything else.

---

## 38. Mock 2 — technical round, 60 minutes

Have someone run this, or self-administer aloud with a timer and a recorder.

**0–5 · Introduction**
1. Tell me about yourself. (§32, 60-second version.)
2. Which project are you proudest of, and what was *your* part in it?

**5–15 · JavaScript**
3. Explain the event loop. Where do microtasks fit?
4. Predict the output — §37 A3.
5. `Promise.all` versus `allSettled` — when would you choose the second?
6. What is a closure? Give one from your own code.
7. Shallow versus deep copy. What does the JSON round-trip destroy?
8. Arrow functions and `this` — when does that bite you?

**15–25 · Node.js**
9. Is Node single-threaded? (**The trap question. §11.1.**)
10. What uses the libuv thread pool, and what does not?
11. Worker threads versus cluster.
12. How does Express error handling work, and what breaks with async handlers?
13. An API is fine at 100 users and dies at 10,000. Walk me through it. (**§12 — the big one, expect 5+ minutes.**)
14. How would you find a memory leak?

**25–40 · Live coding** ✍️
15. Implement a function that takes an array of async task functions and a concurrency limit, and runs them with at most `limit` in flight, preserving result order. (§17 P15.)
    - Follow-up: what if one rejects?
    - Follow-up: how would you test this? (Fake timers — §24.5.)
16. If time remains: longest substring without repeating characters. (§17 P2.)

**40–50 · React and databases**
17. Why does a component re-render, and how do you stop an unnecessary one?
18. What is a stale closure in `useEffect`? Show two fixes.
19. Second-highest salary in SQL, and the trap in the naive version.
20. Composite index on `(a, b, c)` — which queries can use it?
21. Embed or reference in MongoDB, and how do you decide?
22. Explain the N+1 problem in three different places it appears.

**50–57 · Project**
23. Walk me through the UTEC architecture. Why serverless?
24. What was the hardest bug you have debugged there?
25. What would you change if you rebuilt it? (**§27.1 — the shared IAM role answer.**)

**57–60 · Your questions** — §36, technical-interviewer set.

**Self-assessment:** did you narrate while coding? Ask clarifying questions before writing? State complexity unprompted? Say "I don't know" cleanly where true and offer how you would find out?

---

## 39. Mock 3 — team lead round, 60 minutes

Calibrated to ~6 years. **No fresher questions here** — these are judgement questions, and there is rarely one right answer. What is scored is whether you name trade-offs.

**Architecture (12 min)**
1. Design a multi-channel notification service. (**§28.2 — you have built this. Lead with it.**)
2. Why SNS fan-out into SQS rather than direct invocation? What does that cost you?
3. Same requirements, but on a single EC2 box with no AWS managed services. What changes?
4. Where would this design fall over at 100× volume?

**Performance (8 min)**
5. p95 went from 200 ms to 2 s over three months with no deploys. Where do you look?
6. The database is at 90% CPU. Walk me through it. (§19.)
7. When is caching the wrong answer?

**Production debugging (8 min)**
8. It is 2 a.m., checkout is failing for some users, and you are on call. What do you do in the first ten minutes? (**Mitigate before diagnosing. Communicate on a cadence. §30.3.**)
9. How do you run a postmortem so that it changes something?
10. Tell me about an incident you actually owned.

**API design (7 min)**
11. Design the orders API. Why those verbs and status codes?
12. A client retries a POST after a timeout and gets charged twice. Fix it.
13. Would you use GraphQL here? (**§22 — the honest positioning answer.**)

**Database (7 min)**
14. When would you choose MongoDB over PostgreSQL, and when have you been wrong about that?
15. A table has 20 million rows and a query has gone from 150 ms to 2 s. (§19.)
16. How do you do a zero-downtime schema migration on a live table?

**AWS (6 min)**
17. Make this Node API highly available. What does it cost? (§27.1.)
18. Lambda or containers for this workload, and why?
19. How do you handle secrets and least privilege across many functions?

**Project deep dive (7 min)**
20. Take one architectural decision you made and defend it. Then argue the opposite case.
21. What is the biggest technical mistake you have made, and what changed afterwards?

**Leadership (5 min)**
22. You join a client team and their architecture is wrong. Week one? (**§34 — the calibrated answer.**)
23. How do you handle a junior who keeps ignoring review feedback?
24. A client wants a feature you think is a bad idea. What do you do?
25. How do you argue for paying down technical debt?

**Your questions (3 min)** — §36, team-lead and manager sets.

**The bar:** at this level, "it depends" is a *correct* opening — provided you immediately say what it depends on. An answer with no trade-off in it reads as inexperience regardless of how confident it sounds.

---

## 40. Live-coding communication framework

🟢 Live coding is reported, and 🟢 roughly four in ten candidates report a poor interview experience, which means **communication is doing a lot of the work here.** How you talk through the problem is being scored alongside the code.

### The eleven steps

1. **Restate the problem** in your own words. Cheap, and it catches a misread before it costs you fifteen minutes.
2. **Ask clarifying questions.** Input size? Types guaranteed? Duplicates? Sorted? Can I mutate the input? What should an empty input return?
3. **State inputs and outputs** explicitly, including the exact return shape.
4. **Name edge cases out loud** before coding: empty, single element, all identical, negatives, very large.
5. **Give the brute force**, with its complexity, and say you are not going to write it. This proves you can see the problem whole.
6. **Give the better approach** and why it is better. Get agreement before typing.
7. **Write the code**, narrating intent rather than syntax. "I'm using a Map for O(1) lookup by id," not "now I write const."
8. **Run an example by hand**, out loud, on the smallest meaningful input.
9. **Test the edge cases** you named in step 4. Actually run them.
10. **State the complexity**, time and space, unprompted.
11. **Refactor or improve** if time remains — and say what you would do with more time if it does not.

### What to say when you are stuck

Silence is the only genuinely wrong answer. Use these:

> "Let me think about this out loud for a moment."
> "The brute force here is O(n²). I think there's a hash-map version — let me work out what I'd store as the key."
> "I'm going to write the working version first and optimise after, if that's alright."
> "I've hit something I'm unsure about. Can I check an assumption with you?"
> "I don't know that off the top of my head. What I'd do is [approach], and I'd verify with [source]."

**That last one is worth more than a bluffed answer.** An interviewer can tell, and a confident wrong answer costs far more than an honest gap.

### A worked conversation

> **Interviewer:** Given an array of integers and a target, return the indices of two numbers that sum to the target.
>
> **You:** "So I'm returning indices, not the values themselves. A couple of questions: can I assume exactly one solution exists, or should I handle none and multiple? Can the same element be used twice? And can the array contain negatives?"
>
> **Interviewer:** One solution, can't reuse the same element, negatives are possible.
>
> **You:** "Good — negatives rule out anything that assumes sortedness or positivity. Edge cases I'd want to handle: an array shorter than two elements, and duplicates like `[3,3]` with target 6, where both indices are valid and distinct.
>
> Brute force is two nested loops checking every pair, O(n²) time and O(1) space. I won't write that unless you want it, because there's a one-pass version. As I walk the array, for each number I know exactly what I need — target minus the current value. So I keep a map from value to index, and for each element I check whether its complement is already in the map. That's O(n) time and O(n) space. The one detail I need to get right is inserting *after* checking, otherwise an element could match itself when the target is double that value.
>
> Let me write it." *(writes the §17 P1 solution, narrating)*
>
> "Now let me trace it. `[2,7,11,15]`, target 9. i=0, value 2, I need 7, map is empty so no match, store 2 → 0. i=1, value 7, I need 2, that's in the map at index 0, so I return `[0,1]`. Correct.
>
> Edge case `[3,3]`, target 6: i=0 needs 3, not stored yet, store 3 → 0. i=1 needs 3, found at 0, returns `[0,1]`. Correct, and that's the case the insert-after ordering protects.
>
> O(n) time, O(n) space, one pass. If memory were constrained and I could sort, two pointers would be O(1) extra space at O(n log n) time — but sorting destroys the original indices, so I'd have to carry them along, which loses most of the saving. I'd keep the map."

That transcript is the target. Notice: no code was written until the approach was agreed, the trap was named before it could become a bug, and the trade-off was volunteered at the end.

- [ ] Eleven steps memorised
- [ ] Practised narrating on three problems, out loud, recorded ✍️
- [ ] The stuck-phrases feel natural rather than rehearsed

---

## 41. Preparation priority matrix

Adjusted from the default ordering using the evidence in this file. **Three changes, each justified:**

| Priority | Topic | Why this rank |
|---|---|---|
| 🔥🔥🔥🔥🔥 | **JavaScript** | Universal, and your strongest asset. §8, §9 |
| 🔥🔥🔥🔥🔥 | **Node.js** | 🔵 core to the role, and your strongest backend area. §11–§14 |
| 🔥🔥🔥🔥🔥 | **Live coding** | 🟢 reported directly. §17, §40 |
| 🔥🔥🔥🔥🔥 | **SQL / databases** | ⬆️ **raised** — 🔵 *"Database"* is in the job title. §18, §19 |
| 🔥🔥🔥🔥 | **React** | 🟢 reported in the live round. §15 |
| 🔥🔥🔥🔥 | **HTML/CSS** | ⬆️⬆️ **raised sharply from 🔥🔥** — 🟢 the single most specifically reported item, and ❌ a total repo gap. §16 |
| 🔥🔥🔥🔥 | **APIs (REST)** | 🔵 a named responsibility. §21 |
| 🔥🔥🔥🔥 | **Project architecture** | 🟢 a lead round is reported. §30 |
| 🔥🔥🔥 | **Debugging / code review** | ⬆️ **raised** — 🔵 "identify and resolve defects, code smells" plus the AI-review positioning. §25, §26 |
| 🔥🔥🔥 | **TypeScript** | 🔵 named. §10 |
| 🔥🔥🔥 | **MongoDB** | 🔵 named. §20 |
| 🔥🔥🔥 | **Auth / security** | 🔵 OAuth and JWT named; your VAPT story is strong. §23 |
| 🔥🔥🔥 | **Performance** | 🔵 named explicitly. §12, §19 |
| 🔥🔥🔥 | **AWS** | 🔵 named; your strongest cloud. §27 |
| 🔥🔥🔥 | **Testing** | 🔵 named twice, ❌ repo gap. §24 |
| 🔥🔥🔥 | **GraphQL** | ⬆️ **raised** — 🔵 a named responsibility, ❌ near-zero repo coverage. §22 |
| 🔥🔥 | **System design** | 🟡 likely in the lead round, but scoped to one service. §28 |
| 🔥🔥 | **Behavioral / HR** | 🟢 reported at both ends of the process. §33, §35 |
| 🔥🔥 | **AI-assisted engineering** | 🟡 company-level positioning, 🟠 not in this JD. §29 |
| 🔥 | **Next.js / Angular** | 🔵 named, but conceptual comparison is sufficient. §15.3 |

**If you only have one day:** §16 CSS drill, §9 output quiz, §17 P13–P16, §18 problems 1–7, §12 spoken, §30 project answers, §32 introduction.

---

## 42. Reported versus predicted question bank

The distinction this table draws is the most important thing in this file. **Do not treat a 🟠 row as though it were 🟢.**

| Question / topic | Area | Source type | Probability | Difficulty |
|---|---|---|---|---|
| React + CSS live layout, div positioning | Frontend | 🟢 **REPORTED** (Software Developer) | High | Medium |
| Frontend architecture discussion | Frontend | 🟢 **REPORTED** | High | Medium |
| Expected to open an IDE / online coding environment | Process | 🟢 REPORTED pattern (⚠️ different roles; the 2026 Data Engineer report is **user-supplied and unverified**) | High | — |
| HR screen: background, interests, **salary** | HR | 🟢 **REPORTED** | Very high | Low |
| Team-lead discussion near the decision | Process | 🟢 **REPORTED** (two roles) | High | Medium |
| Multiple technical rounds | Process | 🟢 REPORTED (QA roles; **not confirmed for Full Stack**) | Probable | — |
| Node.js architecture, event loop | Backend | 🔵 OFFICIAL JD → predicted question | High | Medium |
| SQL joins, indexing, optimisation | Database | 🔵 **OFFICIAL JD — "Database" is in the job title** | High | Medium |
| MongoDB schema design | Database | 🔵 OFFICIAL JD → predicted | High | Medium |
| REST API design | Backend | 🔵 OFFICIAL JD (a named responsibility) | High | Medium |
| REST versus GraphQL | Backend | 🔵 OFFICIAL JD → predicted | Medium-high | Medium |
| JWT and OAuth | Security | 🔵 OFFICIAL JD → predicted | Medium-high | Medium |
| Unit versus integration testing, Jest | Testing | 🔵 OFFICIAL JD (named twice) → predicted | Medium-high | Medium |
| Performance bottlenecks, code smells | Performance | 🔵 OFFICIAL JD (verbatim) → predicted | Medium-high | Hard |
| React hooks, `useEffect`, re-renders | Frontend | 🔵 JD + 🟢 reported React focus | High | Medium |
| TypeScript: types, generics, narrowing | Language | 🔵 OFFICIAL JD → predicted | Medium | Medium |
| Design patterns, SOLID | Practices | 🔵 OFFICIAL JD → predicted | Medium | Medium |
| Agile: sprints, standups, reviews | Practices | 🔵 OFFICIAL JD → predicted | Medium | Low |
| Mentoring juniors | Behavioural | 🔵 OFFICIAL JD → predicted | Medium | Low |
| AWS / Azure / GCP architecture | Cloud | 🔵 OFFICIAL JD → predicted | Medium | Medium |
| ELITE values behavioural questions | Behavioural | 🔵 **OFFICIAL JD (verbatim in the posting)** | Medium-high | Low |
| Next.js and Angular comparison | Frontend | 🔵 OFFICIAL JD → predicted | Medium | Low |
| Tailwind / Bootstrap | Frontend | 🔵 OFFICIAL JD → predicted | Low-medium | Low |
| OpenAPI / API documentation | Backend | 🔵 OFFICIAL JD → predicted | Low-medium | Low |
| JavaScript output prediction | Language | 🟠 PREDICTED (universal for JS assessments) | High for the assessment | Medium |
| Debounce / throttle from scratch | Language | 🟠 PREDICTED | Medium-high | Medium |
| Promise concurrency limiter | Async | 🟠 PREDICTED | Medium | Hard |
| Find-the-bug exercises | Debugging | 🟠 PREDICTED (from the JD's "resolve defects") | Medium | Medium |
| Code review of flawed code | Review | 🟠 PREDICTED (from the Agentic Software Factory positioning) | Medium | Medium |
| **Reviewing AI-generated code** | AI | 🟠 **PREDICTED — company positioning only. ⚠️ Not in either JD I fetched** | Medium | Medium |
| System design of a single service | Design | 🟠 PREDICTED (lead round) | Medium | Hard |
| Docker / Kubernetes | DevOps | 🔴 LOW-CONFIDENCE — not in this JD; it appears in their *separate* DevOps roles | Low | — |
| Python / data engineering | Data | 🔴 LOW-CONFIDENCE — a different role family entirely | Very low | — |
| .NET | Backend | 🔴 LOW-CONFIDENCE — their .NET role is a **separate posting** | Very low | — |

---

## 43. 🎯 Top 50 questions to prepare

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
- [ ] 5. **Array/object transformation — group and aggregate** — §37 B3 *(the most realistic full-stack task on this list)*
- [ ] 6. **Debounce** — §17 P13
- [ ] 7. **Throttle** — §17 P14
- [ ] 8. **Promise concurrency limiter** — §17 P15 *(the strongest senior signal)*
- [ ] 9. **Retry with exponential backoff** — §17 P16
- [ ] 10. **Flatten a nested array, recursive and iterative** — §17 P11
- [ ] 11. **React: fetch with loading, error, empty, retry** — §15.2 exercise 6
- [ ] 12. **React: searchable list with debounce** — §15.2 exercise 1
- [ ] 13. **CSS: 3×3 grid, three diagonal items, responsive** — §16.2 🟢 *reported*
- [ ] 14. **SQL: top-N per group, and optimise a slow query** — §18.2 problems 6 and 15
- [ ] 15. **Express: find and fix the bugs** — §25 B7, B10, B11

**Adjustment note:** items 12 and 13 rank higher than they would for a generic company, because 🟢 React and CSS layout are the only things directly reported in a Particle41 loop. Item 8 ranks high because 🔵 the role is Node-heavy and it is the single best discriminator between mid and senior.

---

## 45. Rapid revision checklists

### 🌙 Night before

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

### ⏰ Two hours before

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

### ⚡ Thirty minutes before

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
| **Glassdoor — Particle41 interviews** | ⚠️ **DIRECT FETCH BLOCKED — HTTP 403 on two attempts** (`.com` and `.co.in`). Evidence below is from **search-result summaries only**, not the raw posts: process shape (HR screen → technical rounds → live coding React/CSS/div positioning/frontend architecture → team lead); one report of HR call → HR head → technical → HR salary, completed in 3 days; ~10–12 reports across **all** titles; 58–60% positive; difficulty 3.0–3.1/5; ~12 days average; QA Analyst and Software Developer rated hardest; one report describing interviewers as arrogant and unprepared | 2026-09-09 | Software Developer, QA, mixed | 🟢 **Reported, but second-hand.** I could not read the original posts. Treat the *shape* as reliable and any specific wording as approximate |
| **Glassdoor — Particle41 reviews (Pune)** | ⚠️ Same 403 limitation, search summaries only: overall 3.9/5 from 49 reviews; Pune 3.6/5 from 29 reviews; Pune work-life 3/5, D&I 2.9/5, culture 3.2/5, career 3.5/5; 71% of Pune employees would recommend | 2026-09-09 | Company, Pune | 🟡 Medium — aggregate numbers, unverified individually |
| **AmbitionBox** | ❌ **No independently verifiable role-specific Particle41 interview evidence found or accessed.** Searches surfaced no Particle41 interview pages | 2026-09-09 | — | ❌ **No evidence** |
| **Fishbowl** | ❌ **No independently verifiable role-specific Particle41 interview evidence found or accessed.** | 2026-09-09 | — | ❌ **No evidence** |
| **Reddit** | ❌ **No Particle41 interview discussion surfaced** in any search performed | 2026-09-09 | — | ❌ **No evidence** |
| **Scoutify aggregator** | ⚠️ Fetched. Claims "20 interview questions" but **states outright that they mix real candidate reports with questions inferred from job postings**, and lists none. Also gives company facts inconsistent with the official site (calls Particle41 "Enterprise SaaS" and puts the HQ in Pune) | 2026-09-09 | — | 🔴 **Low — not used for any claim in this file** |
| **User-supplied research brief** | The 2026 Data Engineer "expected to open an IDE" report and the older Senior .NET "online coding environment" report came from the task brief, **not from a source I could access**. Used only as directionally corroborating the 🟢 reported live-coding signal | — | Data Engineer, .NET | 🔴 **Unverified — flagged wherever used (§4)** |
| **This repository** | ✅ All project facts, numbers and STAR stories are read from local files: [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md), [capgemini-L2](../capgemini-L2-interview-prep.md), [coforge-prep](../coforge-tech-lead/coforge-prep.md), `_meta/state.json`. **Nothing about your experience is invented** | 2026-09-09 | Candidate | ✅ Verified — with the ⚠️ number conflict flagged in §30.1 |

### 46.1 What this evidence base does not support

Stated plainly, so you do not over-trust this document:

1. **The Full Stack JavaScript interview sequence is not publicly confirmed.** The §3.2 model is an inference from a Software Developer report plus QA reports plus the fact that you have an assessment. Treat every stage below `█████` as a plan, not a fact.
2. **No public report describes a Particle41 *assessment*.** Section 5's format assumptions are mine. **Fill in §5.1 from your invite email.**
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

Then add a row for Particle41 to [12-Company/INDEX.md](../INDEX.md), log every problem you solved into [16-DSA-Practice/LOG.md](../../16-DSA-Practice/LOG.md), and record the actual interview questions here in a new section so the next candidate-you has 🟢 evidence instead of 🟠 predictions.

---

*Built 2026-09-09. Evidence classified per §2. Sources and their limits in §46. Nothing about Onkar's experience is invented — every project fact traces to a file in this repository, and the one internal inconsistency found is flagged in §30.1 rather than smoothed over.*
