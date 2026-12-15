---
title: Managerial & Technical-Managerial Round Prep
description: 'Index of the 5-part guide: Managerial & Technical-Managerial Round Prep.'
tags: [interview-prep, prep]
status: active
updated: 2026-12-15
last_reviewed: 2026-09-17
next_review: night-before-any-interview
sources_verified: 2026-09-17 — all project facts taken ONLY from CLAUDE.md (owner profile), the owner's own dictated answers, and 10-Interview-Prep/01-stories-behavioral.md. Nothing fetched externally. Every technical detail I had to supply to complete an answer is tagged [ASSUMPTION] inline and must be confirmed or corrected by the owner before it is spoken.
---

# Managerial & Technical-Managerial Round Prep

> **Rule of this file:** these are _spoken_ answers, not documentation. They are written the way you would actually say them out loud — first person, contractions, short sentences, occasional self-correction. Do **not** memorise them word for word. Memorise the **keyword flow** under each one; the words will come.
>
> **Second rule:** anything tagged **[ASSUMPTION]** is me filling a gap you didn't give me. Read every one, and either (a) confirm it's true and delete the tag, or (b) replace it with what actually happened. Speaking an untagged assumption in an interview is how you get caught on the follow-up.

**Prerequisites (read these if you're cold on the underlying tech):** [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md) · [03-NodeJS/03-streams-workers.md](../../03-NodeJS/03-streams-workers.md) · [06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) · [07-System-Design/02-queues-scaling-observability.md](../../07-System-Design/02-queues-scaling-observability.md) · [15-AWS-Services/messaging-integration.md](../../15-AWS-Services/05-messaging-integration.md) · [20-Redis-OpenSearch/redis/README.md](../../20-Redis-OpenSearch/01-redis/README.md) · [20-Redis-OpenSearch/opensearch/README.md](../../20-Redis-OpenSearch/02-opensearch/README.md)

**Sibling files:** [01-stories-behavioral.md](../01-stories-behavioral.md) (STAR bank + layoff script — the raw material this file turns into speech) · [12-Company/coforge-tech-lead/coforge-prep.md](../../12-Company/coforge-tech-lead/README.md) (lead/mentoring depth) · [12-Company/tcs-L2-hr-preparation.md](../../12-Company/tcs-l2-hr/README.md) (pure-HR framing)

---

## Read this before you open any section

Four things will sink you faster than a wrong answer. Fix them first.

| # | Risk | What to do |
|---|---|---|
| 1 | **Your YOE number is inconsistent.** Your finalised Q1 says _"around 5 years"_. Your profile and every other repo file say **~6 years**. An interviewer who has your CV in front of them will hear the mismatch. | Pick one number — **6** — and say it the same way every time, in every round, including HR. |
| 2 | **Your headline metric is inconsistent across this repo.** UTEC search improvement appears as _5s → 50ms_ ([01-stories-behavioral.md](../01-stories-behavioral.md)), _"30% faster"_ (capgemini file), and **2s → 200ms** (CLAUDE.md). | Reconcile it **once**, write the reconciled number in CLAUDE.md, and use only that. This file uses **2s → 200ms** throughout. If the real number is different, find-and-replace before you rehearse. |
| 3 | **You are an IC, not a manager.** Many questions below (mentoring, stakeholders, missed deadlines) are asked as if you've led. Bluffing a lead title is detectable in one follow-up. | The honest frame that still scores: _"I haven't had a formal lead title, but on UTEC and Risk.ai I was the senior person on the backend, so I owned X, Y, Z."_ Own scope, not title. |
| 4 | **Angular.** Named explicitly in your profile as a thing not to bluff. | One sentence, no hedging: _"My primary framework is React. I understand Angular's concepts — components, services, DI, RxJS — but my production hands-on is React."_ Then move on. Don't over-apologise; it reads as weakness. |

---

## Table of Contents

- [§0 — The Five Finalised Answers](./01-the-five-finalised-ans-to-technical-deep-dive.md#0--the-five-finalised-answers) _(verbatim, formatting only)_
  - [F1 · Node.js hands-on experience](./01-the-five-finalised-ans-to-technical-deep-dive.md#f1-explain-your-hands-on-experience-with-nodejs-backend-development-what-type-of-applications-and-apis-have-you-developed)
  - [F2 · High response times under concurrency](./01-the-five-finalised-ans-to-technical-deep-dive.md#f2-if-a-nodejs-api-starts-experiencing-high-response-times-as-concurrent-users-increase-how-would-you-investigate-and-improve-it)
  - [F3 · React vs Angular experience](./01-the-five-finalised-ans-to-technical-deep-dive.md#f3-what-practical-experience-do-you-have-with-react-or-angular)
  - [F4 · Scripting language used professionally](./01-the-five-finalised-ans-to-technical-deep-dive.md#f4-which-scripting-language-have-you-used-professionally-and-what-automation-or-development-tasks-have-you-performed-with-it)
  - [F5 · Automating a repetitive deployment task](./01-the-five-finalised-ans-to-technical-deep-dive.md#f5-if-you-had-to-automate-a-repetitive-deployment-or-server-related-task-how-would-you-approach-it)
  - [The pattern to memorise](./01-the-five-finalised-ans-to-technical-deep-dive.md#the-pattern-to-memorise)
- [§1 — Technical Deep-Dive](./01-the-five-finalised-ans-to-technical-deep-dive.md#1--technical-deep-dive) _(T1–T13)_
  - [T1 · Walk me through a Node.js backend, request to database response](./01-the-five-finalised-ans-to-technical-deep-dive.md#t1-walk-me-through-a-nodejs-backend-youve-built-from-request-to-database-response)
  - [T2 · Troubleshooting a Node.js API slowing under load](./01-the-five-finalised-ans-to-technical-deep-dive.md#t2-how-would-you-troubleshoot-a-nodejs-api-slowing-down-under-load)
  - [T3 · The event loop in the context of a real HTTP request](./01-the-five-finalised-ans-to-technical-deep-dive.md#t3-explain-the-nodejs-event-loop-in-the-context-of-an-actual-http-request)
  - [T4 · Detecting and fixing a memory leak](./01-the-five-finalised-ans-to-technical-deep-dive.md#t4-how-would-you-detect-and-fix-a-memory-leak)
  - [T5 · When to use Worker Threads](./01-the-five-finalised-ans-to-technical-deep-dive.md#t5-when-would-you-use-worker-threads)
  - [T6 · Optimising a slow MySQL query](./01-the-five-finalised-ans-to-technical-deep-dive.md#t6-how-would-you-optimise-a-slow-mysql-query)
  - [T7 · How and why you've used Redis](./01-the-five-finalised-ans-to-technical-deep-dive.md#t7-explain-how-and-why-youve-used-redis)
  - [T8 · Why OpenSearch instead of MySQL](./01-the-five-finalised-ans-to-technical-deep-dive.md#t8-why-did-your-project-use-opensearch-instead-of-querying-mysql)
  - [T9 · EC2 → Lambda / serverless experience](./01-the-five-finalised-ans-to-technical-deep-dive.md#t9-explain-your-ec2-to-lambdaserverless-experience)
  - [T12 · React → Node flow including authentication](./01-the-five-finalised-ans-to-technical-deep-dive.md#t12-explain-your-react-frontend-to-node-backend-flow-including-authentication)
  - [T13 · A real performance optimisation you implemented](./01-the-five-finalised-ans-to-technical-deep-dive.md#t13-describe-a-real-performance-optimisation-youve-implemented)
- [§2 — System Design](./02-system-design.md#2--system-design) _(T10, T11, T14, T15, M22–M24, M28)_
  - [T10 · Designing asynchronous processing with SQS](./02-system-design.md#t10-how-would-you-design-asynchronous-processing-using-sqs)
  - [T11 · Scaling the backend to 10× traffic](./02-system-design.md#t11-how-would-you-scale-your-nodejs-backend-to-10-current-traffic)
  - [T14 · A production incident and how you'd troubleshoot it](./02-system-design.md#t14-describe-a-production-incident-and-how-you-would-troubleshoot-it)
  - [T15 · Design a production-grade Node.js API on AWS from scratch](./02-system-design.md#t15-design-a-production-grade-nodejs-api-using-aws-from-scratch)
  - [M22 · New microservice vs. extending an existing service](./02-system-design.md#m22-when-would-you-create-a-microservice-instead-of-adding-functionality-to-an-existing-service)
  - [M23 · Problems you've seen with microservices](./02-system-design.md#m23-what-problems-have-you-seen-with-microservices)
  - [M24 · When you'd choose a monolith](./02-system-design.md#m24-when-would-you-choose-a-monolith-instead)
  - [M28 · Estimating whether an API design will scale](./02-system-design.md#m28-how-do-you-estimate-whether-an-api-design-will-scale)
- [§3 — Behavioral / Managerial](./03-behavioral-managerial.md#3--behavioral--managerial) _(M16–M20, M26, M27, M32, M34–M36, M38, M42, M46–M48)_
  - [M16 · A technical decision that improved performance](./03-behavioral-managerial.md#m16-tell-me-about-a-technical-decision-you-made-that-improved-performance)
  - [M17 · A production issue you solved](./03-behavioral-managerial.md#m17-describe-a-production-issue-you-solved)
  - [M18 · When your original approach didn't work](./03-behavioral-managerial.md#m18-tell-me-about-a-situation-where-your-original-technical-approach-didnt-work)
  - [M19 · How you review another developer's code](./03-behavioral-managerial.md#m19-how-do-you-review-another-developers-code)
  - [M20 · Deciding whether code should be refactored](./03-behavioral-managerial.md#m20-how-do-you-decide-whether-code-should-be-refactored)
  - [M26 · Mentoring a junior Node.js developer](./03-behavioral-managerial.md#m26-how-would-you-mentor-a-junior-nodejs-developer)
  - [M27 · What you look for in a backend PR review](./03-behavioral-managerial.md#m27-what-do-you-look-for-during-a-backend-pull-request-review)
  - [M32 · Disagreeing with a senior engineer or manager](./03-behavioral-managerial.md#m32-tell-me-about-a-time-you-disagreed-with-a-technical-decision-made-by-a-senior-engineer-or-manager)
  - [M34 · Onboarding a new backend developer, week one](./03-behavioral-managerial.md#m34-walk-me-through-how-youd-onboard-a-new-backend-developer-in-their-first-week)
  - [M35 · A difficult team member or stakeholder](./03-behavioral-managerial.md#m35-tell-me-about-a-time-you-had-to-work-with-a-difficult-team-member-or-stakeholder)
  - [M36 · Code-review disagreements when you're confident you're right](./03-behavioral-managerial.md#m36-how-do-you-handle-code-review-disagreements-when-youre-confident-youre-right)
  - [M38 · Balancing mentoring against your own deadlines](./03-behavioral-managerial.md#m38-how-do-you-balance-mentoring-juniors-with-meeting-your-own-deadlines)
  - [M42 · Improving a team's development process](./03-behavioral-managerial.md#m42-how-have-you-contributed-to-improving-a-teams-development-process)
  - [M46 · Explaining a technical trade-off to a non-technical stakeholder](./03-behavioral-managerial.md#m46-how-do-you-explain-a-complex-technical-trade-off-to-a-non-technical-stakeholder)
  - [M47 · A skill you deliberately improved in the last year](./03-behavioral-managerial.md#m47-whats-a-technical-skill-youve-deliberately-improved-in-the-last-year-and-why)
  - [M48 · Receiving difficult feedback](./03-behavioral-managerial.md#m48-tell-me-about-a-time-you-received-difficult-feedback)
- [§4 — Ownership & Delivery](./04-ownership-delivery.md#4--ownership--delivery) _(M21, M25, M29–M31, M33, M37, M39–M41, M43–M45)_
  - [M21 · Clean architecture vs. delivery deadlines](./04-ownership-delivery.md#m21-how-do-you-balance-clean-architecture-against-delivery-deadlines)
  - [M25 · Handling technical debt](./04-ownership-delivery.md#m25-how-do-you-handle-technical-debt)
  - [M29 · Build internally vs. use an external service](./04-ownership-delivery.md#m29-how-do-you-decide-between-building-something-internally-and-using-an-external-service)
  - [M30 · A performance optimisation and how you measured impact](./04-ownership-delivery.md#m30-tell-me-about-a-performance-optimisation-you-implemented-and-how-you-measured-its-impact)
  - [M31 · An architectural decision under time pressure](./04-ownership-delivery.md#m31-describe-a-time-you-had-to-make-an-architectural-decision-under-time-pressure)
  - [M33 · In-house vs. third-party service or library](./04-ownership-delivery.md#m33-how-do-you-decide-when-to-build-something-in-house-versus-use-a-third-party-service-or-library)
  - [M37 · Requirements changing mid-development](./04-ownership-delivery.md#m37-describe-a-situation-where-a-projects-requirements-changed-mid-development)
  - [M39 · A production incident you were responsible for](./04-ownership-delivery.md#m39-tell-me-about-a-production-incident-you-were-responsible-for-what-changed-afterward)
  - [M40 · Missing a deadline or shipping defects](./04-ownership-delivery.md#m40-describe-a-time-you-missed-a-deadline-or-delivered-something-with-defects)
  - [M41 · Prioritising between competing stakeholders](./04-ownership-delivery.md#m41-how-do-you-prioritise-when-multiple-stakeholders-want-different-things-at-once)
  - [M43 · Pushing back on scope](./04-ownership-delivery.md#m43-tell-me-about-a-time-you-pushed-back-on-scope-to-protect-quality-or-timeline)
  - [M44 · Estimating effort for unfamiliar work](./04-ownership-delivery.md#m44-how-do-you-approach-estimating-effort-for-unfamiliar-work)
  - [M45 · Managing client expectations as an offshore contractor](./04-ownership-delivery.md#m45-tell-me-about-managing-client-expectations-as-a-foreign-contractor-when-things-werent-going-well)
- [§5 — Weak Areas to Shore Up Before Interviews](./05-weak-areas-to-shore-up-before-interviews.md#5--weak-areas-to-shore-up-before-interviews)
  - [Every [ASSUMPTION] in this file — the fill-in checklist](./05-weak-areas-to-shore-up-before-interviews.md#every-assumption-in-this-file--the-fill-in-checklist)
  - [Rehearsal plan](./05-weak-areas-to-shore-up-before-interviews.md#rehearsal-plan)

---

## Parts

<!-- index:start -->
| # | Note | What it covers | Level |
| --- | --- | --- | --- |
| 1 | [The Five Finalised Answers to Technical Deep-Dive](./01-the-five-finalised-ans-to-technical-deep-dive.md) | Part 1 of 5 of Managerial & Technical-Managerial Round Prep: The Five Finalised Answers; Technical Deep-Dive | intermediate |
| 2 | [§2 — System Design](./02-system-design.md) | Part 2 of 5 of Managerial & Technical-Managerial Round Prep: System Design | intermediate |
| 3 | [§3 — Behavioral / Managerial](./03-behavioral-managerial.md) | Part 3 of 5 of Managerial & Technical-Managerial Round Prep: Behavioral / Managerial | intermediate |
| 4 | [§4 — Ownership & Delivery](./04-ownership-delivery.md) | Part 4 of 5 of Managerial & Technical-Managerial Round Prep: Ownership & Delivery | intermediate |
| 5 | [§5 — Weak Areas to Shore Up Before Interviews](./05-weak-areas-to-shore-up-before-interviews.md) | Part 5 of 5 of Managerial & Technical-Managerial Round Prep: Weak Areas to Shore Up Before Interviews | intermediate |
<!-- index:end -->

<!-- nav:start -->

---

[↑ Parent index](../README.md)

<!-- nav:end -->
