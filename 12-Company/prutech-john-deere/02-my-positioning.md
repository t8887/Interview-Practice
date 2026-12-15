---
title: 3. My positioning
description: 'Part 2 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): My positioning'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 2/22
---

# 3. My positioning

> **Why this matters:** the first 90 seconds of every round sets the frame the interviewer tests against. An AWS-first opening makes the rest of the hour an AWS conversation — which is the conversation you want. **Est. study time: 60 minutes, then rehearse aloud until it's boring.**

## 3.1 "Tell me about yourself"

**Rule:** present → past → why here. AWS in the first sentence. No chronology from college. No listing every employer.

### 60-second version (default — use this unless they ask for more)

> _"I'm Onkar — a senior software engineer with about six years building backend systems in Node.js and TypeScript on AWS, mostly serverless._
>
> _Most of my recent work has been event-driven: Lambda behind API Gateway, SQS and EventBridge for decoupling, DynamoDB and MySQL for storage, and OpenSearch when the read patterns outgrow the database. On a construction SaaS platform called UTEC — roughly 6 million users — I built the search layer and the change-data-capture pipeline that keeps OpenSearch in sync with the source of truth, and took a search path from about two seconds down to around 200 milliseconds. I also own the infrastructure side: nested CloudFormation stacks, the CI/CD pipelines, and a VAPT security-hardening pass across the API surface._
>
> _Before that I led a migration of a telemedicine platform from EC2-hosted Express to Lambda, endpoint by endpoint, with no downtime._
>
> _What draws me to this role is that it's the same shape of problem at a bigger scale — high-volume machine data, DynamoDB and OpenSearch and S3 — and it's an AWS-first team, which is where I do my best work."_

**Timing:** ~55 seconds spoken at a calm pace. If you're finishing in 40, you're rushing.

### 2-minute version (use when they say "walk me through your background")

> _"I'm Onkar, a senior engineer based in Pune, about six years in, working almost entirely in Node.js and TypeScript on AWS._
>
> _**What I do day to day:**_ _I build backend services and the infrastructure under them. Concretely that's Lambda and API Gateway for the API tier, SQS, SNS and EventBridge for anything asynchronous, DynamoDB and MySQL for persistence, S3 for objects, OpenSearch for search and aggregations, and CloudFormation for all of it. I'm as comfortable writing the stack template as the handler._
>
> _**The project I'd point at first**_ _is UTEC, a construction-industry SaaS with around 6 million users. Two pieces are mine. First, search: the platform was doing everything through MySQL, and the queries that mattered were too slow and couldn't do fuzzy matching. I designed the OpenSearch index mappings and analyzers, built the CDC pipeline — changes flow out of MySQL through a queue into a Lambda that indexes into OpenSearch — and wrote the operational tooling around it: a full migration script, an incremental sync, and a targeted re-index by user or order ID for when something drifts. That last one matters more than it sounds; a sync pipeline you can't repair by hand is a liability. Search went from about two seconds to around 200 milliseconds. Second, I ran a VAPT hardening pass across the API surface — parameterised queries, a validation layer on every endpoint, security headers, rate limiting, dependency scanning in CI — and we cleared the audit with no critical or high findings, which unblocked an enterprise customer onboarding._
>
> _**Before UTEC,**_ _at Vkonnect Health I led the migration of a MERN telemedicine backend from EC2 to Lambda. Phased, endpoint by endpoint, because a big-bang rewrite of a system people depend on is a bad trade. And on the P&G Olay account I did a BigCommerce-to-Shopify migration where the whole data layer moved to GraphQL._
>
> _**One thing I'll flag as a bonus rather than a headline:**_ _I've also built agentic AI systems — an LLM-based risk-assessment platform at EY with tool-calling, RAG and an evaluation harness. I mention it because it's where the industry is going, but it isn't what I'm selling for this role._
>
> _**Why this role:**_ _the JD is Node plus AWS with real depth expected on both, and what's public about Deere's stack — DynamoDB, Kinesis, OpenSearch, S3 — overlaps with three of the four things I've actually run in production. The fourth, Kinesis, is the one I'm deliberately closing, and I'd rather tell you that up front than have you find it."_

**Coaching notes:**

- That last sentence is a **power move**. Naming your own gap before they probe it converts a weakness into a credibility signal. Only do it once per loop.
- Never open with _"I have 6 years of experience in IT industry and I have worked on various technologies."_ That sentence tells the interviewer nothing and costs you your best 8 seconds.
- Do not list Reapmind and iProgrammer by name in the opener. Employers are context; projects are evidence.

## 3.2 Why PruTech · why John Deere · why a contract role

**Why PruTech** _(vendor screen)_
> _"Honestly, the client and the work decide it for me — and this one is a strong match. What I look for in the vendor is that the engagement is clearly defined and that I'm talking to the client's engineers early rather than sitting behind a wall of screening. PruTech has been placing engineers since 1998 and has an India presence, so the working model is established. If the engagement is what it looks like, I'm ready to start immediately."_

**Why John Deere** _(client rounds — this one has to be genuine)_
> _"Two reasons, one technical and one not._
>
> _Technical: this is a connected-device data problem at real scale. Hundreds of thousands of machines on cellular links that drop, streaming telemetry that has to land, be queryable in near real time, and still be there a year later for analysis. That's the interesting version of the systems I've been building — I've done the search-and-sync layer and the event-driven ingestion, just not at that volume, and the public AWS stack overlaps with mine on DynamoDB, OpenSearch and S3._
>
> _Non-technical: the software has a consequence attached. If a combine goes down mid-harvest, that isn't a degraded user experience, it's someone's season. I've worked on SaaS where the worst case was an annoyed user. I'd rather work where uptime means something."_

**Why a contract / staff-augmentation role** _(be ready — they will ask)_
> _"I've delivered through a services model for most of my career, so it's familiar ground — I'm used to being the engineer embedded in a client team and being judged on output. What I care about is scope and ownership: I want to own components end to end, not pick up tickets at the edge. If the engagement is that, contract-versus-payroll isn't the thing that decides it for me."_
>
> Then ask: _"Is there a conversion path, and what's typical here?"_ — ask it **once**, in the vendor round, not in the client round.

⚠️ **Do not** say _"I'm looking for stability"_ in a contract conversation, and do not volunteer concerns about contract length. Ask the factual question (§14.1) and move on.

## 3.3 Differentiators — the seven things that separate you

Rank them; lead with 1–3 unless the conversation opens a door to the others.

| # | Differentiator | The 15-second version | Where it pays off |
|---|---|---|---|
| 1 | **Event-driven serverless at real scale** | _"6M-user platform, Lambda + SQS + EventBridge, and I've had to debug it — duplicate processing, visibility-timeout misses, throttles."_ | §4.2, §4.4, every design |
| 2 | **OpenSearch sync pipelines** | _"Full migrate, incremental sync, targeted re-index, plus a change-watching Lambda. I've run the operational side, not just the query DSL."_ | 🎯 **direct overlap with Deere's public stack** |
| 3 | **Deep CloudFormation ownership** | _"Nested stacks, drift, rollback recovery. Most people at my level consume infra; I write it."_ | §4.12 — genuinely rare at 5–6 yrs |
| 4 | **CI/CD with an automated post-deploy gate** | _"Our pipeline ran the full Postman collection after every deploy and emailed the report to the client and the team. It was the deploy sign-off."_ | §4.13 — memorable and unusual |
| 5 | **A completed EC2 → Lambda migration** | _"Phased, endpoint by endpoint, zero downtime. I know what breaks: connections, cold starts, timeouts, and the limits you hit at the edge."_ | §4.2, §5.5 strangler fig |
| 6 | **Security hardening under audit (VAPT)** | _"I've had an external pentest team try to break my APIs and had to close every finding."_ | §4.1, §6.9 |
| 7 | **GraphQL migration** (P&G Olay) | _"Whole data layer moved to Shopify's GraphQL API — including the N+1 and over-fetching problems that come with it."_ | §6.7 — and the JD names GraphQL |
| 8 | **Agentic AI** _(bonus — never the lead)_ | _"I've shipped an LLM platform with tool-calling, RAG and evals."_ | §4.18 — deploy only if they open the door |

**Rule for #8:** mention it **once**, late, framed as _"a bonus, not what I'm selling for this role."_ Leading with AI on an AWS-infrastructure interview reads as someone who'd rather be doing something else.

## 3.4 Honest gap bridges

**The three-line formula:** (1) what I _do_ know, (2) the adjacent thing I've actually operated, (3) the concrete step I'm taking. Never four lines. Never an apology. Never "but it's easy to pick up" — that's the phrase that fails you.

---

**Gap: Kinesis** — 🎯 highest priority; Deere's public AWS story names it.

> _"I haven't run Kinesis in production. What I do know is the model: shards, a partition key that determines ordering, consumers reading per shard with a checkpoint, and the failure mode being iterator age climbing when a consumer can't keep up. The adjacent thing I have run is DynamoDB Streams into Lambda, which is the same shard-and-checkpoint model with the same poison-record problem — a bad record blocking a shard until it ages out or you bisect the batch. I'm closing the gap by building a Kinesis → Lambda → DynamoDB pipeline this week, including deliberately creating a hot shard to watch what it does to iterator age."_

`[Fill in after lab (b): what you actually observed — iterator age curve, what the hot shard did.]` One real observation here beats the whole script.

---

**Gap: ECS / EKS / Fargate**

> _"My production work is Lambda-first, so I've architected around containers rather than operating them. I understand the ECS model — task definition, service, the split between the task role your code uses and the execution role the agent uses to pull the image and write logs, awsvpc networking, ALB target groups with health checks — and I know the decision boundary: I reach for Fargate when a workload is long-running, needs more than the Lambda timeout, has a heavy runtime, or is a container I don't want to rewrite. What I haven't done is tune an ECS service's autoscaling under real load or run an EKS cluster. I'm building a Dockerised Express API on Fargate behind an ALB via CDK to have the hands-on version."_

---

**Gap: RDS / Aurora specifics**

> _"I've written a lot of MySQL — schema design, indexing, reading EXPLAIN, fixing the slow query — but as a managed service I've consumed RDS rather than operated it. I haven't run an Aurora failover or tuned a parameter group. The part I do know cold is the part that bites Node teams: connection management from Lambda. Every warm execution environment holds its own connection, concurrency multiplies them, and you hit max_connections long before you hit any Lambda limit. I've hit the related bug — pooled connections timing out server-side and coming back as stale reads — and fixed it with a health check before reuse. The managed answer is RDS Proxy, and that's the lab I'm running."_

---

**Gap: Terraform / CDK**

> _"My IaC depth is CloudFormation — nested stacks, change sets, drift detection, and recovering a stack stuck in UPDATE_ROLLBACK_FAILED, which is a bad afternoon you only have once. CDK I've used lightly; the mental model is straightforward since it synthesises to the CloudFormation I already know, and the real difference is L2 constructs giving you sane defaults and least-privilege IAM you'd otherwise hand-write. Terraform I've read but not run — I know it keeps state as a file and that the state backend and locking are the operational crux, unlike CloudFormation where AWS holds state for you. If the team is on Terraform I'd expect to be slow for about two weeks, specifically around state and module layout, not the language."_

**Coaching note:** _"I'd expect to be slow for about two weeks"_ is a senior sentence. It shows calibrated self-assessment. Most candidates claim zero ramp-up and are believed by nobody.

---

**Gap: Docker / Kubernetes**

> _"I build and run containers — multi-stage Dockerfiles, non-root user, compose for local dev with Postgres and LocalStack — but I've not operated Kubernetes in production. I can read a Deployment and a Service, I know the difference between liveness, readiness and startup probes and why getting readiness wrong takes traffic to a pod that isn't ready, and I know requests versus limits and what OOMKilled means. Operating a cluster is a different job and I won't claim it."_

---

**Gap: Java / C#**

> _"Neither is my language. I read Java well enough to work in a codebase that has it, and I understand the runtime model differences that actually matter — the JVM giving you real threads and a shared mutable heap where Node gives you one loop and structured concurrency, and what that changes about how you design for CPU-bound work. If the team has Java services I'd be productive reading and making small changes early, and I'd not pretend to be the person who should own a new Spring Boot service in month one."_

⚠️ If they push into core Java (reported at Deere), go to §10.4 — know `Object`'s methods, the equals/hashCode contract, and String immutability. Three correct answers plus honest framing beats bluffing one.

---

**Gap: scale beyond what you've handled** _(if they say "we do X00,000 machines")_

> _"The largest system I've worked on is around 6 million users, and the honest difference at your volume isn't the code — it's that at that rate everything becomes a partitioning and backpressure question, and the failure modes get less forgiving. What I'd bring is that I've already been on the wrong side of the small versions: hot keys, a consumer falling behind, duplicate processing after a retry. Those don't change shape at scale, they just stop being survivable by luck."_

## 3.5 Project deep-dive scripts (reported round: "project deep dive")

Have these four ready in **two depths**: a 90-second summary, and a 5-minute version with a diagram you can draw. The interviewer picks.

| Project | The 90-second hook | The deep-dive spine (what to draw) | Where they'll probe |
|---|---|---|---|
| **UTEC — OpenSearch + CDC** | _"MySQL-only search, too slow and no fuzzy matching, on a 6M-user platform. I designed the index and the sync pipeline; ~2s → ~200ms."_ | MySQL → change capture → SQS → Lambda → OpenSearch, plus alias-based reindex and the manual repair tools | "What if the Lambda fails?" · "How do you reindex without downtime?" · "Dual-write vs CDC?" → §4.9 |
| **Vkonnect — EC2 → Lambda** | _"Phased migration of a MERN telemedicine backend, endpoint by endpoint, zero downtime."_ | ALB/API GW routing split, Express routes → handlers, JWT authorizer, connection handling, SAM pipeline, CW alarms | "How did you route traffic during the migration?" · "What broke?" (answer: connections + cold starts) → §5.5 |
| **UTEC — VAPT hardening** | _"External pentest before an enterprise onboarding. I triaged and closed the findings; cleared with 0 critical / 0 high."_ | The finding classes: injection, missing validation, headers, rate limiting, dependencies | "Which finding was hardest?" · "How do you stop regressions?" (answer: CI gates) → §6.9 |
| **P&G Olay — Shopify GraphQL** | _"BigCommerce to Shopify; the whole data layer moved to GraphQL."_ | Schema/query layer, pagination via cursors, rate limits, the N+1 trap | "Why is GraphQL harder to cache?" · "How do you stop an expensive query?" → §6.7 |

**Deep-dive discipline (this is the round where seniors separate from mids):**

1. **Start with the constraint, not the technology.** _"The problem was X, under constraint Y"_ — never _"we used OpenSearch."_
2. **Name a trade-off you made and the thing you gave up.** Every real decision cost something. If you can't name the cost, it sounds like you didn't make the decision.
3. **Name something that went wrong and what you changed.** Interviewers trust the engineer who has a scar more than the one with a flawless story.
4. **End on what you'd do differently now.** That's the reflection signal §12's STAR-R is built on.

---

<!-- nav:start -->

---

[← Previous](./01-top-25-must-know-to-company-client-context.md) · [Folder index](./README.md) · [Next →](./03-aws-deep-dive-the-core-part-1.md)

<!-- nav:end -->
