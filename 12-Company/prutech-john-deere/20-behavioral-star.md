---
title: 12. Behavioral — STAR
description: 'Part 20 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): Behavioral — STAR'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 20/22
---

# 12. Behavioral — STAR

> **Why this matters:** Glassdoor reports say Deere runs **explicitly STAR-format behavioural interviews, often with two interviewers and a culture-fit lens**, and names three recurring questions: a difficult coworker, a challenge on a team project, and how you deal with diversity. This is a **scored round**, not a formality — and you flagged STAR storytelling as a weak area. It is also the **cheapest marks in the entire loop**: the material is already true, it just needs structure and rehearsal. **Est. study time: 3 hours, mostly out loud.**

## 12.1 Method — STAR-R

| Letter | What goes here | Time | The failure |
|---|---|---|---|
| **S — Situation** | The context in **two sentences**. Where, when, what was at stake | 10 s | **Spending 60 seconds here.** The single most common failure |
| **T — Task** | _Your_ specific responsibility. Not the team's | 10 s | Saying "we were asked to…" and never arriving at what _you_ owned |
| **A — Action** | What **you** did, with enough technical substance to be credible. 3–4 concrete steps | 45 s | Passive voice; "we"; no detail |
| **R — Result** | The outcome, **quantified** | 15 s | No number, or a vague "it went well" |
| **R — Reflection** | What you learned or would do differently | 10 s | Skipping it. **This is the senior signal** |

**Target: ~90 seconds.** Time yourself. If you're at three minutes, you're losing the interviewer.

**The three rules:**

1. **"I", not "we".** _"We migrated the platform"_ tells the interviewer nothing about you. _"I designed the phased plan and wrote the routing layer; two other engineers ported endpoints against it"_ tells them everything — including that you can credit others without hiding behind them.
2. **Quantify, or say the placeholder honestly.** If you can't remember the number, say the _shape_: "roughly a 40% reduction" or "about a quarter of the endpoints". Never invent a precise figure — a fabricated number is the one thing that can't be recovered from if probed.
3. **End on reflection.** _"What I'd do differently now is…"_ converts a story about the past into evidence of judgement in the future. It's the difference between a mid-level and a senior answer.

**Common mistakes, ranked by how often they cost people offers:** too much Situation → no Result → no Reflection → blaming someone → picking a story with no real difficulty in it → answering a different question than the one asked.

## 12.2 Story bank

> **Seven assets. Learn which story answers which question, so you're selecting rather than searching.** If you have to think for five seconds about which story to use, you've already lost some of the answer.

| # | Story | Competencies it proves | Deere value | Questions it answers |
|---|---|---|---|---|
| **1** | **UTEC — OpenSearch + CDC pipeline** (~2 s → ~200 ms; migrate/sync/re-index tooling) | Ownership, scale, technical depth, performance | Innovation, Quality | Biggest technical achievement · performance improvement · complex system you designed · a time you improved something nobody asked you to |
| **2** | **UTEC — VAPT hardening** (0 critical / 0 high, unblocked an enterprise onboarding) | Security, rigour, working to an external standard | **Integrity**, Quality | Security work · a high-pressure deadline · working with an external team · attention to detail |
| **3** | **Vkonnect — EC2 → Lambda migration** (phased, zero downtime, ~40% latency and ~35% cost reduction) | Migration, risk management, cost, judgement | Commitment | Complex migration · cost/performance improvement · a decision you had to defend · a long project you saw through |
| **4** | **UTEC — the stale connection bug** (intermittent errors ~5% → near zero) | Debugging, production ownership, depth | Quality | A difficult bug · a production incident · how you debug · a time you were wrong about the cause |
| **5** | **iProgrammer — CI/CD with the post-deploy Postman gate** (report emailed to client + team as sign-off) | Process improvement, quality culture, client communication | Quality, Integrity | Improving how the team works · building trust with a client · a process you introduced |
| **6** | **P&G Olay — BigCommerce → Shopify GraphQL migration** | Adaptability, learning fast, cross-team delivery | Innovation | Learning a new technology · ambiguous requirements · working with a third-party platform |
| **7** | **EY Risk.ai — agentic AI platform** (~90% of human-analyst accuracy; 45 min → 5 min; audit trail satisfied compliance) | Ambiguity, innovation, working with regulation | Innovation | Something new/uncertain · a project with no precedent · balancing innovation and control |
| **7b** | **Mentoring the junior dev through async/event loop** (independent within 2 weeks) | Mentoring, patience, teaching | **Humanity** | Mentoring · helping a struggling teammate · a code review that mattered |

**Coverage check — make sure you have one story for each of these, because they're the standard competency grid:**

| Competency | Primary story | Backup |
|---|---|---|
| Ownership / scale | 1 | 3 |
| Security | 2 | 1 |
| Migration / risk | 3 | 6 |
| Debugging / incident | 4 | 1 |
| Process / quality | 5 | 2 |
| Collaboration / conflict | 5 | 6 |
| Mentoring | 7b | 5 |
| Ambiguity | 7 | 6 |
| **Failure / learning** | ⚠️ **See Q12 — you need one. Fill it in.** | |

## 12.3 Twelve questions with full answers

> **Placeholders in `[brackets]` are yours to fill.** An answer with a real number beats a great answer with a vague one. Fill them _before_ you rehearse, so you rehearse the final version.

---

**B1 🔴 "Tell me about a difficult coworker."** _(reported at Deere)_
<details>
<summary>Full answer</summary>

> **S:** On the UTEC platform there was a senior engineer on an adjacent team whose reviews on my PRs were blocking for days at a time — long comments, often about style preferences rather than correctness, and sometimes reopened after I'd addressed them.
>
> **T:** I owned the search and sync pipeline and my work needed his team's sign-off to merge. The delay was starting to affect the delivery date, and I needed the relationship to work for months, not just for this PR.
>
> **A:** First I checked whether I was the problem — I re-read the comments assuming he was right, and some of them genuinely were, particularly about error handling consistency. Then I asked for 20 minutes on a call instead of continuing in comment threads, because a written thread was making it worse. I opened with what I wanted to understand rather than what I wanted him to stop doing: _"You've flagged this pattern a few times — help me understand the standard you're applying, because I'd rather write it the right way first time than go back and forth."_ What came out was that his team had been burned by inconsistent error handling in a shared library and he'd become the informal gatekeeper for it, with no written standard behind it. So I proposed the thing that fixed the cause: we wrote the conventions down — a short document plus lint rules — and I offered to do the writing. After that, reviews were about code, not about taste.
>
> **R:** Review turnaround went from `[several days]` to `[under a day]`, the conventions doc was adopted by `[both teams / the wider group]`, and we worked well together for the rest of my time on the project.
>
> **R (reflection):** What I took from it is that "difficult" usually means _there's an unstated expectation_. I now try to surface the standard early — a five-minute conversation before I write the code rather than a long argument after it. I also learned that moving a stuck conversation out of a comment thread and into a call is almost always the right move; text makes disagreement feel more adversarial than it is.

**20-second version:** _"A reviewer on an adjacent team was blocking my PRs over style. I assumed he had a reason, asked for a call instead of arguing in comments, found out his team had been burned by inconsistent error handling and he was gatekeeping an unwritten standard. So we wrote it down and added lint rules. Reviews went from days to same-day, and it removed the friction for everyone else too."_

**Likely follow-ups:**

- _"What if he'd refused to talk?"_ — Then I'd escalate to a process question rather than a person question: raise "our review turnaround is blocking delivery" with the leads and propose an SLA. Escalate the problem, not the person.
- _"Were you ever the difficult coworker?"_ — Have a real answer ready. `[Fill in — e.g. a time you were too rigid in a review.]` Admitting one is much stronger than claiming none.
- _"What if you'd been right and he'd been wrong?"_ — Then the conversation ends the same way: write the standard down and let it be arbitrated by the team, not by whoever is more stubborn.

</details>

---

**B2 🔴 "Tell me about a challenge on a team project."** _(reported at Deere)_
<details>
<summary>Full answer</summary>

> **S:** At UTEC we had `[3 weeks]` to deliver OpenSearch-backed search for a client demo — the first time the platform had had anything beyond a MySQL `LIKE` query, on a system with around 6 million users.
>
> **T:** I owned the design and delivery: index mappings, the sync pipeline, and the query layer. The demo date was fixed and the scope as written was larger than the time available.
>
> **A:** I broke it into daily milestones and identified the critical path — the index mapping and the CDC pipeline, because everything else depended on them and they were the parts I couldn't fake. Then I made an explicit scope call with the PM: autocomplete and faceted filtering were nice-to-haves and would come _after_ the demo, not before. That was an uncomfortable conversation to have on day two rather than day fifteen, and it was the single most important thing I did. I delivered core search on day 12, added facets by day 18, and kept three days for testing. I sent a short written progress note every day so nobody had to ask.
>
> **R:** The demo went well, autocomplete shipped the following sprint, and search latency went from roughly `[2 seconds]` to around `[200 ms]`.
>
> **R (reflection):** The lesson was that **descoping early is a gift and descoping late is a failure**. Saying "we won't have facets" on day two gave the PM time to manage the client's expectations. If I'd said it on day fifteen it would have been a crisis. I now try to identify the cut line before I start, not when I run out of time.

**20-second version:** _"Three weeks to deliver OpenSearch-backed search for a client demo, on a scope that didn't fit. I identified the critical path, and on day two I told the PM which nice-to-haves were coming after the demo rather than before. Core search shipped day 12, facets day 18, three days left for testing. ~2s to ~200ms."_

**Likely follow-ups:**

- _"What if the PM had said no?"_ — Then I'd present the trade-off with the risk attached — "we can attempt all of it and risk the demo, or guarantee the core" — and let them own the decision with the information. My job is to make the trade-off visible, not to make the call alone.
- _"What was hardest technically?"_ — The sync pipeline: getting OpenSearch to stay consistent with MySQL under real write volume, and building the repair tooling for when it didn't. §4.9 has the depth.

</details>

---

**B3 🔴 "How do you work with diverse teams?"** _(reported at Deere)_
<details>
<summary>Full answer</summary>

> **S:** Most of my work has been with distributed teams — on the P&G Olay project the stakeholders were in the US, the delivery team was in India, and the platform vendor's support was in a third timezone. At UTEC the users were construction and manufacturing professionals, which is a very different audience from the engineers building for them.
>
> **T:** My job was to deliver against requirements I was often receiving second-hand, across a 10-plus hour time difference, without the luxury of walking over to someone's desk.
>
> **A:** Three things that actually work, and I'd say they're skills rather than attitudes. First, **I write things down.** A decision made on a call that isn't written up did not happen — so I send a short summary with what was decided, what's open, and who owns what. That single habit removes most timezone friction, because someone waking up eight hours later gets answers instead of questions. Second, **I ask clarifying questions in writing, early**, with my assumption stated: "I'm assuming X — tell me if that's wrong" is far better than a question, because a busy stakeholder can correct it in four words instead of writing a paragraph. Third, **I don't assume shared context.** Different backgrounds means different defaults — about what "done" means, about how directly disagreement is expressed, about whether silence means agreement. With the UTEC users specifically, I had to stop describing features in engineering terms and start describing them in terms of the work they were doing on site.
>
> **R:** Practically: `[fill in — e.g. the Olay migration delivered on schedule with the US stakeholders]`, and I've been asked back to `[client/team]` `[fill in]`.
>
> **R (reflection):** The thing I've changed most is assuming that silence means agreement. In some teams people will tell you directly that they disagree; in others they won't, especially across a seniority or cultural gap. So I now ask specifically — "what's the part of this you're least comfortable with?" — rather than "any concerns?", because the second one gets a polite no.

**20-second version:** _"Most of my work has been across timezones — US stakeholders, India delivery. The practical skill is writing things down: decisions summarised, assumptions stated explicitly so people can correct them in four words. And I've learned not to read silence as agreement — I ask what someone is least comfortable with rather than whether they have concerns."_

**Coaching note:** this question is about **inclusion and practical collaboration**, not politics. Keep it concrete and behavioural. The "silence isn't agreement" observation is genuinely good and specific enough to be memorable.

</details>

---

**B4 🔴 "Tell me about a production incident you owned."**
<details>
<summary>Full answer</summary>

> **S:** At UTEC we started seeing intermittent failures and occasional stale data from the Lambda functions talking to MySQL — roughly `[5%]` of requests, with no obvious pattern, and it had been dismissed as "flaky" for a while before I picked it up.
>
> **T:** I took ownership of diagnosing it. Intermittent is the worst category because it doesn't reproduce on demand and everyone has a theory.
>
> **A:** I started by making it measurable instead of anecdotal — added structured logging around the database calls with a request ID and the connection's age, so I could correlate failures with something. The pattern that emerged was that failures clustered after periods of low traffic. That pointed at connection reuse: Lambda keeps the execution environment warm and my module-level connection alive, but MySQL had already closed the connection server-side after its idle timeout. The application was handing out a socket that was already dead. The fix was a health check before reuse — ping the connection and reconnect if it fails — plus explicit handling of the "server has gone away" error rather than letting it surface as a generic failure.
>
> **R:** Intermittent errors went from about `[5%]` to near zero. More usefully, the logging I added stayed and gave us visibility we didn't have before.
>
> **R (reflection):** Two things. Technically, I'd internalised that a Lambda execution environment is **frozen** between invocations rather than idle — my code's assumption that "if I have a connection object, I have a connection" was wrong, and understanding the freeze/thaw model is what made the diagnosis obvious in hindsight. Process-wise: the bug had been known for a while and treated as noise. I now treat "it's just flaky" as a red flag — intermittent failures are usually a real bug with a narrow trigger, and they get worse as traffic grows.

**20-second version:** _"About 5% of our Lambda-to-MySQL calls were failing intermittently and it had been written off as flaky. I added structured logging and found failures clustered after idle periods — Lambda was reusing connections MySQL had already timed out. Added a ping-before-reuse and reconnect handling; errors went to near zero. The lesson is that 'it's just flaky' usually means a real bug with a narrow trigger."_

**Likely follow-ups:**

- _"How would you prevent this class of problem?"_ — RDS Proxy takes connection lifecycle out of the application entirely (§4.7 Q62). And bounded concurrency so connection count is a designed number rather than an emergent one.
- _"Why didn't anyone catch it earlier?"_ — Because 5% intermittent looks like network noise until you instrument it. That's an argument for structured logging as a default, not as an incident response.

</details>

---

**B5 🔴 "Tell me about improving performance or cost."**
<details>
<summary>Full answer</summary>

> **S:** At Vkonnect Health the telemedicine backend was a monolithic Node service on EC2. Traffic was growing, response times were degrading, and every deployment meant downtime for users — which for a healthcare product is worse than it sounds.
>
> **T:** I led the migration from EC2-hosted Express to Lambda behind API Gateway.
>
> **A:** The decision I'm proudest of is that I **didn't rewrite it**. I designed a phased migration, endpoint by endpoint, so at any moment the system was in a working state and we could stop. Concretely: I refactored Express routes into standalone handlers, set up API Gateway with custom authorizers for JWT validation so auth moved to the edge, dealt with the two things that actually bite in this migration — connection management for MySQL and cold starts — and built a CI/CD pipeline with SAM so deploys were automated rather than manual. Then CloudWatch alarms on error rate and latency, so we'd know if a migrated endpoint regressed.
>
> **R:** p95 response time dropped roughly `[40%]` — around `[800 ms to 480 ms]` — infrastructure cost fell about `[35%]` by moving from always-on instances to pay-per-use, and deployments became zero-downtime. The team adopted serverless as the default for new work after that.
>
> **R (reflection):** What I'd do differently: I'd invest in the observability _first_, before migrating the first endpoint. We measured after each move; measuring the baseline properly up front would have made every comparison cleaner and would have caught the connection problem sooner. And I'd be clearer up front about the operational cost of the model — 245-plus functions is a lot of surface area, and that's a real trade-off I'd want the team to accept deliberately rather than discover.

**20-second version:** _"Migrated a telemedicine backend from EC2 Express to Lambda, phased endpoint by endpoint rather than rewriting, so it was always in a working state. p95 down about 40%, infra cost down about 35%, and deploys became zero-downtime. What I'd change is investing in observability before the first endpoint instead of alongside it."_

**Coaching note:** the _"I didn't rewrite it"_ line is the senior signal in this story. Lead with the judgement, not the technology.

</details>

---

**B6 🔴 "Tell me about fixing security findings."**
<details>
<summary>Full answer</summary>

> **S:** UTEC needed to pass a VAPT — an external vulnerability assessment and penetration test — before a major enterprise client would onboard. The first audit came back with findings across the Node and React stack.
>
> **T:** I owned triaging the findings and closing them across the API surface, to a deadline set by the client's onboarding, not by us.
>
> **A:** I triaged by severity first rather than by how easy things were to fix — critical and high before anything cosmetic — because the audit was pass/fail on those. Then by class: SQL injection risks fixed by moving to parameterised queries everywhere, not just where the finding pointed; a validation layer added on _every_ endpoint using a schema library, so nothing reached a handler unvalidated; security headers and a proper CSP via Helmet; CORS tightened from permissive to an allow-list; rate limiting added; and dependency scanning wired into CI. The last one mattered most long-term: fixing findings is a snapshot, gating in CI is what stops them coming back.
>
> **R:** We passed on the second audit with **zero critical and zero high findings**, the enterprise client onboarded, and the practices became the default for new services.
>
> **R (reflection):** The realisation was that most findings weren't clever attacks — they were **missing defaults**. No validation on a handful of endpoints, a permissive CORS config nobody had revisited since local development. So the lasting fix wasn't the patches, it was making the secure thing the default: a validation layer you have to opt out of, and a CI gate. I'd now do that from day one rather than retrofit it, because retrofitting security across an existing API surface is several times the work.

**20-second version:** _"UTEC needed to pass an external pentest before an enterprise client would onboard. I triaged by severity, then fixed by class — parameterised queries everywhere, a validation layer on every endpoint, security headers, CORS allow-list, rate limiting, and dependency scanning gated in CI. Passed on the second audit with zero critical and zero high. The insight was that most findings were missing defaults, not clever attacks."_

</details>

---

**B7 🟠 "Tell me about a complex migration."**
<details>
<summary>Full answer</summary>

> **S:** On the P&G Olay account we migrated the storefront from BigCommerce to Shopify. The whole data layer changed — a different platform, a different API, and Shopify's is GraphQL where the previous one wasn't.
>
> **T:** I was responsible for `[fill in your specific scope — the data layer? specific integrations?]`.
>
> **A:** The parts that were genuinely hard weren't the obvious ones. Mapping the data models between two platforms that disagree about what a product _is_ — variants, options, metafields — took more care than writing any of the code. On the API side, moving to GraphQL meant confronting Shopify's cost-based rate limiting, which charges you by query complexity rather than request count, so a naively-written query that worked in testing would throttle in production; I had to shape queries to fetch what was needed and no more, and handle cursor-based pagination throughout. And `[fill in: how you validated the migration — a reconciliation script? a parallel run?]`.
>
> **R:** `[Fill in: what shipped, on what timeline, with what outcome.]`
>
> **R (reflection):** GraphQL taught me something I've carried since: the flexibility that makes it pleasant for a client is exactly what makes it dangerous at scale, because the client decides how expensive your query is. Shopify's complexity-based throttling is the platform defending itself against that, and I'd design any GraphQL API I owned with the same protection from the start.

**⚠️ This story has the most placeholders. Either fill them in properly or don't lead with it** — a story you can't answer follow-ups on is worse than one you don't tell.

</details>

---

**B8 🔴 "Tell me about disagreeing with a technical decision."**
<details>
<summary>Full answer</summary>

> **S:** At Vkonnect the team wanted to adopt GraphQL for all our APIs. The appeal was real — the frontend was doing multiple round trips for some screens.
>
> **T:** I thought it was the wrong call for most of what we had, and I was the one who had to say so.
>
> **A:** I made sure I wasn't just being conservative, so I looked at our actual endpoints: most were simple CRUD with a single resource, where GraphQL's flexibility bought nothing and cost us a resolver layer, a new caching story and a new set of failure modes. But one — the product catalogue — genuinely had the nested, variable-shape reads GraphQL is good at. So instead of arguing in the abstract, I put together a concrete comparison: what each approach would cost us in delivery time, and specifically that REST would ship about two weeks sooner for the same functionality. And I proposed the middle option rather than just opposing: REST for the internal CRUD APIs, GraphQL for the catalogue endpoint where it earned its place.
>
> **R:** That's what we did. We shipped on time and the catalogue endpoint got the benefit. Nobody had to be wrong.
>
> **R (reflection):** The thing I'd emphasise is that I changed the question from "GraphQL: yes or no" to "where does GraphQL pay for itself here". Technology arguments become identity arguments when they're framed as all-or-nothing, and they become engineering decisions when they're framed per-use-case. I also went and looked at the data first — having the actual endpoint breakdown meant the discussion was about evidence rather than preference.

**20-second version:** _"The team wanted GraphQL everywhere. I looked at our actual endpoints — most were simple CRUD where it bought nothing, but the product catalogue genuinely fit. So I reframed it from 'GraphQL yes or no' to 'where does it pay for itself', presented the delivery-time comparison, and we went REST for CRUD and GraphQL for the catalogue. Shipped on time."_

**Likely follow-up:** _"What if the decision had gone against you?"_ — _"Then I'd commit to it properly. Disagreeing before the decision is my job; undermining it afterwards isn't. I'd want us to agree what would tell us it was wrong, so it's reviewable rather than permanent."_ **That answer is worth memorising — "disagree and commit" is what senior interviewers are listening for.**

</details>

---

**B9 🔴 "Tell me about mentoring a junior developer."**
<details>
<summary>Full answer</summary>

> **S:** At Vkonnect a junior developer was struggling with async patterns in Node — callback nesting, unhandled promise rejections, and code that mostly worked but failed unpredictably under load.
>
> **T:** Nobody had assigned me to help, but I was reviewing their PRs and could see the same class of problem recurring. Fixing it in review comments wasn't working.
>
> **A:** The realisation was that they weren't bad at JavaScript — **nobody had ever explained the event loop to them**, so async behaviour looked arbitrary rather than deterministic. Comments on a PR can't fix a missing mental model. So I did two pair-programming sessions where I explained what actually happens: the single thread, the queues, why a promise resolves after the synchronous code finishes, why an un-awaited promise doesn't fail loudly. Then I wrote a short reference with the patterns they'd hit — parallel versus sequential awaits, error handling with async/await, the `forEach` trap — so they had something to return to when I wasn't there.
>
> **R:** Within about two weeks they independently shipped a feature with genuinely complex async flow — parallel API calls plus database queries — with correct error handling. `[Fill in: did the reference doc get used by others?]`
>
> **R (reflection):** What I took from it is to **diagnose the gap before teaching**. My instinct had been to correct the code; the actual problem was one level down. Ever since, when someone keeps making the same category of mistake, I assume it's a missing model rather than carelessness, and I ask them to explain what they think is happening — which is usually where the misconception is visible in ten seconds.

**20-second version:** _"A junior kept hitting the same async bugs. I realised the problem wasn't JavaScript, it was that nobody had explained the event loop — so async looked arbitrary to them. Two pairing sessions on the actual mechanics plus a short written reference, and within two weeks they shipped a feature with complex parallel async flow and correct error handling. The lesson was to diagnose the missing model rather than correct the code."_

**Coaching note:** the JD explicitly says "mentor junior developers", so this is a **targeted** question, not a generic one. Have it ready, and note the nice symmetry: your own weak area (§6.1) is the thing you taught someone else. That's worth mentioning if the conversation allows — it's honest and it's human.

</details>

---

**B10 🟠 "Tell me about a code review that changed an outcome."**
<details>
<summary>Full answer</summary>

> **S:** `[Choose one and fill it in. Two candidates:]`
> **Option A** — a PR where you caught something that would have failed in production (a missing `await`, an unbounded `Promise.all`, a query that would scan, a missing tenant filter).
> **Option B** — a PR where **someone caught something in _your_ code** and you were wrong. This is the braver choice and it usually scores higher, because it demonstrates you take review seriously rather than performing seniority.
>
> **T:** `[Your role — reviewer or author.]`
>
> **A:** The frame that works regardless of which you choose: explain **what you noticed and why it mattered**, then **how you raised it** — because the "how" is what the question is really about. The approach I'd describe: comment on the _consequence_, not the style ("this will process the batch sequentially, so at 500 records this endpoint will time out" is actionable; "use Promise.all" is an instruction). Offer the reasoning so the author can disagree. And for anything non-trivial, take it to a call rather than a thread (§B1).
>
> **R:** `[The concrete outcome — the bug never reached production / the pattern got adopted / you changed your approach.]`
>
> **R (reflection):** Code review is the highest-leverage teaching moment in a team, and it's also where the most unnecessary friction is created. I try to distinguish clearly between "this is broken", "this will hurt us later", and "this is my preference" — and to say which one I'm doing, because an unlabelled preference reads as a requirement.

**⚠️ Fill this one in properly** — it's the weakest-populated story in the bank, and the JD names code review explicitly.

</details>

---

**B11 🟠 "Tell me about ambiguous requirements."**
<details>
<summary>Full answer</summary>

> **S:** At EY, Risk.ai was an AI-powered compliance assessment platform, and when I joined the work the requirement was effectively "use AI to help analysts assess client risk". There was no precedent inside the team for what good looked like, and the underlying model technology was changing underneath us — we later re-architected from GPT-4 to GPT-5.1.
>
> **T:** I was responsible for the prompt infrastructure and the agent workflow — turning an aspiration into something that produced trustworthy output in a regulated context.
>
> **A:** I resolved the ambiguity by making it measurable before making it good. I built an **evaluation framework** with labelled test cases first, so "is this working?" had an answer that wasn't someone's opinion. Then the pieces: prompt templates with variable injection per risk category, a tool-calling framework so agents could query the compliance database and calculate scores instead of hallucinating them, a RAG pipeline over the regulatory documents, output validation with schemas so the result was structured and checkable rather than prose, and audit logging of every agent decision and tool call — because in a regulated context, "why did it say that" is a requirement, not a feature.
>
> **R:** Agent-generated assessments reached roughly `[90%]` agreement with human analysts, and the processing time for a client risk report went from about `[45 minutes]` manual to `[5 minutes]` of agent work plus review. The audit trail satisfied the compliance requirement.
>
> **R (reflection):** The general lesson, which I've applied since outside AI: when requirements are vague, **build the measurement before the thing**. Once there's an eval harness or a metric, the arguments about "is this good enough" become empirical and the requirement writes itself. And the re-architecture across model versions was only survivable because the evals existed — we could tell whether the new model was actually better rather than guessing.

**20-second version:** _"Risk.ai started as 'use AI to assess client risk' with no precedent. I built the evaluation framework with labelled cases first, so 'is this working' had a real answer, then the prompt infrastructure, tool-calling, RAG and audit logging. Got to ~90% agreement with human analysts and 45 minutes down to 5. The lesson: when requirements are vague, build the measurement before the thing."_

</details>

---

**B12 🔴 "Tell me about a failure and what you changed."**
<details>
<summary>Answer — ⚠️ YOU MUST FILL THIS ONE IN</summary>

> ⚠️ **This is the gap in your story bank and it is the highest-risk question in the round.** Every senior candidate is asked it, and an unprepared answer defaults to either a fake weakness ("I work too hard") or a real one with no reflection attached. Both fail.

**What makes a good failure story:**

| Must have | Must not have |
|---|---|
| A real cost — time, money, trust, an outage | "It turned out fine anyway" |
| **You** responsible for a decision, not a victim of one | Blaming a colleague, a manager or a client |
| A specific, concrete change you made afterwards | A vague "I learned to communicate better" |
| Recent enough to be relevant, old enough to be resolved | Something so bad it raises a hiring concern |

**Candidate shapes from your own history — pick one and write it out properly:**

1. **The "it's just flaky" delay (B4).** You could frame this as a failure: the intermittent errors were known and tolerated for a while before someone owned them. If _you_ were one of the people who let it sit, that's an honest and quite strong story — the change being "I now treat intermittent as a real bug, not noise."
2. **The 245+ Lambda estate.** If the operational sprawl caused real pain — deploy times, monitoring gaps, functions nobody owned — that's a genuine "the decision was right and I under-weighted a cost" story, which is a _sophisticated_ failure story.
3. **An underestimate.** `[A time you committed to a date you missed — what you'd misjudged and what you now do differently when estimating.]`
4. **Something you shipped without adequate monitoring** and only found out about from a user.

**Structure to fill:**
> **S:** `[The context and what was at stake.]`
> **T:** `[What you had decided or committed to.]`
> **A:** `[What you did, including the misjudgement — state it plainly, without softening.]`
> **R:** `[The cost. Be specific. This is the part that makes it credible.]`
> **R:** `[The concrete change. Not "I learned" — "I now do X." A behaviour, testable by anyone who works with you.]`

**The delivery rule:** say it **calmly**. Defensiveness or excessive self-criticism both read badly. You're demonstrating that you can look at your own work honestly, which is exactly the trait that makes someone safe to give ownership to.

**`[ACTION: write this out this week and rehearse it. Do not walk into the behavioural round without it.]`**

</details>

## 12.4 The 5-minute daily STAR drill (for Gemini Live)

**Paste this into Gemini Live and run it every day until the interview:**

> _You are a behavioural interviewer at a large US engineering company. Ask me ONE behavioural question at a time from this list, in random order: a difficult coworker · a challenge on a team project · working with diverse teams · a production incident you owned · improving performance or cost · fixing security issues · a complex migration · disagreeing with a technical decision · mentoring a junior · a code review that mattered · ambiguous requirements · a failure and what changed._
>
> _After I answer, score me 1–5 on each of: **Structure** (did I follow Situation-Task-Action-Result-Reflection?), **Specificity** (did I use "I" and give concrete technical detail?), **Result** (did I quantify?), **Reflection** (did I say what I'd do differently?), and **Length** (was it 60–120 seconds?)._
>
> _Then tell me the ONE thing that would most improve the answer. Then ask ONE probing follow-up, the kind a real interviewer would use to test whether I actually did the work. Then move to the next question. Do not give me a model answer unless I ask for one._

**Rules for yourself:** answer **out loud**, standing up, with a timer. Don't read from this file. The goal is not memorisation — a memorised answer sounds memorised — it's that the _structure_ becomes automatic so you can improvise within it.

---

<!-- nav:start -->

---

[← Previous](./19-java-c-bridge-to-coding-round.md) · [Folder index](./README.md) · [Next →](./21-vendor-hr-round-prutec-to-cheat-sheets.md)

<!-- nav:end -->
