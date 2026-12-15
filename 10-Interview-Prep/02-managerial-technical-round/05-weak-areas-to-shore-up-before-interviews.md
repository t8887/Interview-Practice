---
title: §5 — Weak Areas to Shore Up Before Interviews
description: 'Part 5 of 5 of Managerial & Technical-Managerial Round Prep: Weak Areas to Shore Up Before Interviews'
tags: [interview-prep, prep]
level: intermediate
status: active
updated: 2026-12-15
part: 5/5
---

# §5 — Weak Areas to Shore Up Before Interviews

Ordered by **(probability of being asked) × (damage if you fumble it)**.

| # | Gap | Why it's dangerous | The fix, concretely |
|---|---|---|---|
| 1 | **Inconsistent facts about yourself** — "5 years" vs 6; search improvement recorded as 5s→50ms / 2s→200ms / "30% faster" across this repo | Interviewers cross-reference your CV and your answers. An inconsistency about _your own work_ reads as fabrication, and it contaminates everything else you said. | Decide the true numbers **today**. Write them in [CLAUDE.md](../../CLAUDE.md), fix [01-stories-behavioral.md](../01-stories-behavioral.md) and this file, and never say another version. |
| 2 | **No real STAR stories for the "failure" questions** — [M17](./03-behavioral-managerial.md#m17-describe-a-production-issue-you-solved), [M18](./03-behavioral-managerial.md#m18-tell-me-about-a-situation-where-your-original-technical-approach-didnt-work), [M35](./03-behavioral-managerial.md#m35-tell-me-about-a-time-you-had-to-work-with-a-difficult-team-member-or-stakeholder), [M39](./04-ownership-delivery.md#m39-tell-me-about-a-production-incident-you-were-responsible-for-what-changed-afterward), [M40](./04-ownership-delivery.md#m40-describe-a-time-you-missed-a-deadline-or-delivered-something-with-defects), [M48](./03-behavioral-managerial.md#m48-tell-me-about-a-time-you-received-difficult-feedback) | These are guaranteed in any managerial round, and they're the hardest to improvise. A structured hypothetical is visibly not a memory. | Write **six real stories**, 150 words each, into [01-stories-behavioral.md](../01-stories-behavioral.md), in STAR. You have the raw material — sync failures, migration overruns, the Lambda cutover, client escalations. This is the single highest-value hour of prep available to you. |
| 3 | **Event-loop internals** (self-identified) | Asked in almost every Node round, and the ordering question (`nextTick` / microtask / timer / `setImmediate`) is a binary pass-fail. | [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md). Then say the ordering out loud, from memory, three times. Also learn `monitorEventLoopDelay` and `UV_THREADPOOL_SIZE` well enough to use in a sentence. |
| 4 | **System design at scale beyond what you've run** (self-identified) | You'll be asked to design something bigger than millions-of-users single-region. Bluffing fails on the second follow-up. | Practise the _scoping_ move, not the content: design confidently at your real scale, then say "beyond that I'd be reasoning from principles". Rehearse [T15](./02-system-design.md#t15-design-a-production-grade-nodejs-api-using-aws-from-scratch) end-to-end **on paper, drawing the boxes**. See [07-System-Design/](../../07-System-Design/README.md). |
| 5 | **Measurement evidence** — you claim a 10× improvement but the "how did you measure it" answer is unconfirmed | It's the most natural follow-up to your best story, and "I'm not sure" there undermines the claim. | Recall what you actually used — CloudWatch, APM, timing logs, manual. Write it into [T13](./01-the-five-finalised-ans-to-technical-deep-dive.md#t13-describe-a-real-performance-optimisation-youve-implemented)/[M30](./04-ownership-delivery.md#m30-tell-me-about-a-performance-optimisation-you-implemented-and-how-you-measured-its-impact). Informal is fine; vague is not. |
| 6 | **No formal lead/mentoring instance** — [M26](./03-behavioral-managerial.md#m26-how-would-you-mentor-a-junior-nodejs-developer), [M34](./03-behavioral-managerial.md#m34-walk-me-through-how-youd-onboard-a-new-backend-developer-in-their-first-week), [M38](./03-behavioral-managerial.md#m38-how-do-you-balance-mentoring-juniors-with-meeting-your-own-deadlines) | For senior/lead roles these are asked directly, and generic method answers score noticeably below named-person answers. | Identify anyone you actually helped — a junior on UTEC, Risk.ai, or a service-company team. One named person with one concrete thing you taught them fixes all three questions. |
| 7 | **Cache stampede, saga/outbox, circuit breaker** — the "senior differentiator" follow-ups in [T7](./01-the-five-finalised-ans-to-technical-deep-dive.md#t7-explain-how-and-why-youve-used-redis), [M22](./02-system-design.md#m22-when-would-you-create-a-microservice-instead-of-adding-functionality-to-an-existing-service), [F2](./01-the-five-finalised-ans-to-technical-deep-dive.md#f2-if-a-nodejs-api-starts-experiencing-high-response-times-as-concurrent-users-increase-how-would-you-investigate-and-improve-it) | You raise each of these yourself in your answers, which invites the follow-up. Raising a concept you can't then defend is worse than not raising it. | One paragraph each, out loud. Stampede → single-flight/jittered TTL/stale-while-revalidate. Saga → compensating actions. Circuit breaker → closed/open/half-open. |
| 8 | **Worker Threads and memory-leak debugging are method-only, not experience** | You'll be asked "have you actually done this?" | Don't fake it. Say "here's my approach; I haven't shipped one in production". Optionally close the gap for real — a small Worker Threads demo and one heap-snapshot diff would take an evening and convert both into experience. |
| 9 | **Serverless local development / testing story** | Likely follow-up on [T15](./02-system-design.md#t15-design-a-production-grade-nodejs-api-using-aws-from-scratch), and a known weak spot in serverless work generally. | Decide your honest answer now: serverless-offline, LocalStack, or dev-stack-in-AWS. |
| 10 | **Angular** | Named in profile. Bluffing it is an unnecessary self-inflicted wound. | One sentence, no apology, move on. See the risk table at the top. |

## Every [ASSUMPTION] in this file — the fill-in checklist

Work through these before your next round. Each one is a place I filled a gap you must confirm or replace.

- [ ] [T9](./01-the-five-finalised-ans-to-technical-deep-dive.md#t9-explain-your-ec2-to-lambdaserverless-experience) — how traffic was actually cut over from EC2 to Lambda (gateway routing / LB / DNS)
- [ ] [T12](./01-the-five-finalised-ans-to-technical-deep-dive.md#t12-explain-your-react-frontend-to-node-backend-flow-including-authentication) — refresh tokens or re-login; token stored in localStorage or httpOnly cookie
- [ ] [T7](./01-the-five-finalised-ans-to-technical-deep-dive.md#t7-explain-how-and-why-youve-used-redis) — did you use Redis for anything beyond caching (sessions, rate limiting, locks)?
- [ ] [T4](./01-the-five-finalised-ans-to-technical-deep-dive.md#t4-how-would-you-detect-and-fix-a-memory-leak) — any real memory leak you debugged? If yes, replace the method answer with the story
- [ ] [T5](./01-the-five-finalised-ans-to-technical-deep-dive.md#t5-when-would-you-use-worker-threads) — any production Worker Threads usage? If not, keep the honest framing
- [ ] [T13](./01-the-five-finalised-ans-to-technical-deep-dive.md#t13-describe-a-real-performance-optimisation-youve-implemented) / [M30](./04-ownership-delivery.md#m30-tell-me-about-a-performance-optimisation-you-implemented-and-how-you-measured-its-impact) — reconcile the search-latency number; confirm the measurement tool
- [ ] [T14](./02-system-design.md#t14-describe-a-production-incident-and-how-you-would-troubleshoot-it) / [M17](./03-behavioral-managerial.md#m17-describe-a-production-issue-you-solved) / [M39](./04-ownership-delivery.md#m39-tell-me-about-a-production-incident-you-were-responsible-for-what-changed-afterward) — one real incident, told three ways (solved / owned / troubleshooting method)
- [ ] [M18](./03-behavioral-managerial.md#m18-tell-me-about-a-situation-where-your-original-technical-approach-didnt-work) — was the query-tuning-first attempt real, and how long did it take?
- [ ] [M26](./03-behavioral-managerial.md#m26-how-would-you-mentor-a-junior-nodejs-developer) / [M38](./03-behavioral-managerial.md#m38-how-do-you-balance-mentoring-juniors-with-meeting-your-own-deadlines) — name a real person you helped
- [ ] [M31](./04-ownership-delivery.md#m31-describe-a-time-you-had-to-make-an-architectural-decision-under-time-pressure) — the real deadline behind the Vkonnect incremental-migration decision
- [ ] [M32](./03-behavioral-managerial.md#m32-tell-me-about-a-time-you-disagreed-with-a-technical-decision-made-by-a-senior-engineer-or-manager) — was the OpenSearch decision genuinely a disagreement with someone senior?
- [ ] [M35](./03-behavioral-managerial.md#m35-tell-me-about-a-time-you-had-to-work-with-a-difficult-team-member-or-stakeholder) — a real difficult-stakeholder situation
- [ ] [M37](./04-ownership-delivery.md#m37-describe-a-situation-where-a-projects-requirements-changed-mid-development) — the real mid-development change (Olay platform migration or Risk.ai model change)
- [ ] [M40](./04-ownership-delivery.md#m40-describe-a-time-you-missed-a-deadline-or-delivered-something-with-defects) — a real missed deadline or shipped defect
- [ ] [M42](./03-behavioral-managerial.md#m42-how-have-you-contributed-to-improving-a-teams-development-process) — did you _propose_ the CI/CD and Postman pipelines, or implement someone else's design?
- [ ] [M43](./04-ownership-delivery.md#m43-tell-me-about-a-time-you-pushed-back-on-scope-to-protect-quality-or-timeline) — a real scope pushback
- [ ] [M45](./04-ownership-delivery.md#m45-tell-me-about-managing-client-expectations-as-a-foreign-contractor-when-things-werent-going-well) — a real client engagement that went badly
- [ ] [M48](./03-behavioral-managerial.md#m48-tell-me-about-a-time-you-received-difficult-feedback) — real feedback you received

## Rehearsal plan

Reading this file is not preparation. Speaking it is.

| Pass | What | Time |
|---|---|---|
| **1** | Fix the facts (risk table at the top) and fill the [ASSUMPTION] checklist. Nothing else matters until this is done. | 60–90 min |
| **2** | Read **only the keyword flows**. Cover the answers. For each flow, speak an answer aloud from the keywords alone. | 45 min |
| **3** | Record yourself on the six failure stories ([M17](./03-behavioral-managerial.md#m17-describe-a-production-issue-you-solved), [M18](./03-behavioral-managerial.md#m18-tell-me-about-a-situation-where-your-original-technical-approach-didnt-work), [M35](./03-behavioral-managerial.md#m35-tell-me-about-a-time-you-had-to-work-with-a-difficult-team-member-or-stakeholder), [M39](./04-ownership-delivery.md#m39-tell-me-about-a-production-incident-you-were-responsible-for-what-changed-afterward), [M40](./04-ownership-delivery.md#m40-describe-a-time-you-missed-a-deadline-or-delivered-something-with-defects), [M48](./03-behavioral-managerial.md#m48-tell-me-about-a-time-you-received-difficult-feedback)). Listen back for: do you say "I" or "we"? Do you land a result? | 40 min |
| **4** | Draw [T15](./02-system-design.md#t15-design-a-production-grade-nodejs-api-using-aws-from-scratch) on paper without looking. Then draw the request path for an authenticated write that triggers a notification. | 30 min |
| **5** | Out loud, answer every "follow-up trap" in the file without reading the answer above it. The traps are where interviews are actually lost. | 60 min |

> **The night before any interview:** read only the risk table at the top, the keyword-flow column, and your six real stories. Nothing else.

---

_Generated 2026-09-17. Every project fact here comes from your own dictated answers, [CLAUDE.md](../../CLAUDE.md), and [01-stories-behavioral.md](../01-stories-behavioral.md). Nothing external was fetched. Everything I had to supply is tagged [ASSUMPTION] and listed in the checklist above._

<!-- nav:start -->

---

[← Previous](./04-ownership-delivery.md) · [Folder index](./README.md)

<!-- nav:end -->
