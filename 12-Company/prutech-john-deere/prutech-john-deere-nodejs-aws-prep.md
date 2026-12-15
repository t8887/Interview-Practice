---
topic: PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS)
level: company-prep
status: active
vendor: PruTech Solutions (Iselin, NJ)
client: John Deere (Moline, IL)
role: Full Stack Developer — Node.js + AWS (5+ yrs)
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb, kinesis, opensearch, s3, ecs, behavioral-star, staff-aug]
created: 2026-09-19
last_reviewed: 2026-09-19
next_review: night-before-each-round
sources_verified: 2026-09-19 — company facts limited to the verified context block supplied with this build (AWS John Deere testimonial, investor.deere.com governance, Deere Operations Center FAQ, prutech.com, Glassdoor reports). AWS limits/behaviour marked 📌 Verify were NOT re-fetched live and must be checked against docs before the interview.
---

# PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS)

> **Candidate:** Onkar Sawant · ~6 yrs · Pune · immediate joiner · Node/TS/React + AWS serverless
> **The one-line signal:** the vendor's own requirement line is *"5+ years full stack developer with **strong knowledge on Node JS and AWS**. Optional but desirable: Java, React, C#."* Everything below that in the JD is boilerplate expansion. **Prep AWS first, Node second, everything else to a defensible floor.**
> **Deviation from the repo's usual company-file rule:** company files here are normally link-first. This one is deliberately **self-contained**, because it doubles as a NotebookLM source and a Gemini Live drill script — both need sections that stand alone without following links. Prerequisite links are still listed below and are the better place to go deep.

**Prerequisites (the load-bearing repo files — read these, this file assumes them):**
[15-AWS-Services/00-cheatsheet.md](../../15-AWS-Services/00-cheatsheet.md) · [15-AWS-Services/compute.md](../../15-AWS-Services/compute.md) · [15-AWS-Services/messaging-integration.md](../../15-AWS-Services/messaging-integration.md) · [15-AWS-Services/databases.md](../../15-AWS-Services/databases.md) · [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md) · [03-NodeJS/03-streams-workers.md](../../03-NodeJS/03-streams-workers.md) · [07-System-Design/in-depth/01-system-design-interview-prep.md](../../07-System-Design/in-depth/01-system-design-interview-prep.md) · [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md)

**Related company files (high reuse):**
[persistent-aws-backend-developer.md](../persistent-aws-backend-developer.md) (AWS backend Q bank) · [bolttech-multivision](../bolttech-multivision-interview-prep.md) (AWS-heavy + staff-aug framing + GenAI positioning) · [teksystems-hsbc](../teksystems-hsbc/teksystems-hsbc-nodejs-backend.md) (vendor→client loop, Node backend bank) · [capgemini-L2](../capgemini-L2-interview-prep.md) (**deepest UTEC project detail in the repo**) · [coforge-tech-lead](../coforge-tech-lead/coforge-prep.md) (services-model framing, salary script) · [encora-L2-backend-engineer.md](../encora-L2-backend-engineer.md) (Kubernetes Q&A)

---

## 0. How to use this file

Three tools, three jobs. Do not try to do all three at once.

| Tool | What it's for here | How |
|---|---|---|
| **Claude** (this repo) | Deep reasoning + code. Run the labs in §4.17, get the coding answers in §11 reviewed, pressure-test a system design from §5. | Open a section, attempt it cold, *then* read the answer. |
| **Gemini Live** | Spoken practice. You lose rounds on delivery, not knowledge. | Paste the interviewer prompt in §15.4, then run the 50 rapid-fire questions. 20 min/day. |
| **NotebookLM** | Passive reinforcement while commuting/walking. | Add this file as a source, use the audio-overview instruction in §15.5. Sections are written to be self-contained so the audio doesn't collapse into "as mentioned above". |

**Reading modes by time remaining:**

- **3 days:** §0 → §1 → §2.3 → §3 → §4 (P0 only) → §5 design 1 → §6.1 → §12 → §13. Study plan: §17 crash track.
- **7 days:** the 7-day track in §17.
- **Night before:** §0 Top 25 → §16 cheat sheets → §3 scripts → §12 story bank → §17 T-24h checklist.

**Conventions used throughout:**

- 🔴 **P0** — near-certain to be asked. 🟠 **P1** — likely. 🟢 **P2** — depth/bonus, answer it and you look senior.
- 📌 **Verify** — a number, quota or behaviour that AWS changes. Re-check the doc before the round; do not quote it cold from here.
- **"My hook"** — which of your real projects proves the point. If there's no real story, it says *"No direct story → bridge:"* and gives you an honest bridge. **Never convert a bridge into a claim.**
- `[square brackets]` — a placeholder **you** must fill with a real number. Every one is listed in §18.2 so you can sweep them in one pass.
- Answers are written **first person, as you'd speak them**. Coaching notes are in second person.

---

## 0.1 Table of contents

| # | Section | Why it's here | Est. |
|---|---|---|---|
| [1](#1-role-decoder) | Role decoder | JD line → what's actually tested → your evidence | 20 m |
| [2](#2-company--client-context) | Company & client context | PruTech vs Deere, the digital ecosystem, the loop | 45 m |
| [3](#3-my-positioning) | My positioning | TMAY, why-this-role, differentiators, gap bridges | 60 m |
| [4](#4-aws-deep-dive--the-core) | **AWS deep dive** | 🔥 the core of this role — 18 blocks, 75+ Q&A | 12 h |
| [5](#5-system-design--aws-centric) | **System design** | 🔥 weak area — 4 full + 4 lightning designs | 6 h |
| [6](#6-nodejs-deep-dive) | Node.js deep dive | Event loop internals (weak area) + 12 puzzles | 5 h |
| [7](#7-react) | React | Desirable, kept proportional + one machine-coding task | 2 h |
| [8](#8-databases) | Databases | SQL + DynamoDB modelling exercises | 2.5 h |
| [9](#9-docker--kubernetes) | Docker & Kubernetes | Named gap — get to a defensible floor | 1.5 h |
| [10](#10-java--c-bridge) | Java & C# bridge | Deere panels have asked core Java | 1 h |
| [11](#11-coding-round) | Coding round | 10 DSA + 8 utilities + 1 live API task | 5 h |
| [12](#12-behavioral--star) | **Behavioral — STAR** | 🔥 weak area — 12 full answers | 3 h |
| [13](#13-vendor--hr-round-prutech) | Vendor / HR round | The PruTech screen | 30 m |
| [14](#14-questions-to-ask) | Questions to ask | 5 vendor + 8 client | 15 m |
| [15](#15-mock-interviews--drills) | Mocks & drills | 3 scripted mocks + Gemini/NotebookLM packs | 3 h |
| [16](#16-cheat-sheets) | Cheat sheets | Numbers, old-vs-current, one-pagers | 45 m |
| [17](#17-study-plan) | Study plan | 3-day and 7-day tracks + T-24h/T-1h | 10 m |
| [18](#18-sources--further-reading) | Sources & placeholders | What was verified, what you must fill | 10 m |

---

## 0.2 🔥 Top 25 must-know

If you only get one evening, these are the twenty-five. Every one is 🔴 P0 and every one is a *"do you actually run this in production"* discriminator.

| # | Question | Where |
|---|---|---|
| 1 | Walk me through a Lambda cold start — and four ways you cut it | [§4.2 Q13](#42-lambda) |
| 2 | How does Lambda handle a partially failed SQS batch? | [§4.4 Q41](#44-messaging--events) |
| 3 | SQS vs SNS vs EventBridge vs Kinesis — pick one and defend it | [§4.4 Q44](#44-messaging--events) |
| 4 | Design a DynamoDB table for these access patterns (they will give you patterns) | [§4.5 Q49](#45-dynamodb) · [§8.3](#83-dynamodb-single-table-exercise) |
| 5 | Query vs Scan, and why a filter expression doesn't save you money | [§4.5 Q53](#45-dynamodb) |
| 6 | What is a hot partition and how do you fix one? | [§4.5 Q52](#45-dynamodb) |
| 7 | IAM policy evaluation logic — who wins, and what does cross-account need? | [§4.1 Q1](#41-iam-kms--security) |
| 8 | Lambda execution role vs ECS task role vs task execution role | [§4.1 Q5](#41-iam-kms--security) |
| 9 | Your Lambda is in a VPC and can't reach an external API. Debug it. | [§4.16 D7](#416-production-troubleshooting-drills) |
| 10 | API Gateway 502 vs 504 — which is your fault? | [§4.16 D4](#416-production-troubleshooting-drills) |
| 11 | The API Gateway timeout and what you do when work takes longer | [§4.3 Q30](#43-api-gateway--alb-appsync) |
| 12 | Lambda + RDS = "too many connections". Explain and fix. | [§4.7 Q77](#47-rds--aurora) · [§4.16 D5](#416-production-troubleshooting-drills) |
| 13 | S3 AccessDenied even though IAM allows it — name three causes | [§4.16 D8](#416-production-troubleshooting-drills) |
| 14 | S3 consistency: the old answer vs the current one | [§4.6 Q70](#46-s3--cloudfront) |
| 15 | Kinesis shard, partition key, ordering — and why iterator age climbs | [§4.4 Q45](#44-messaging--events) · [§4.16 D10](#416-production-troubleshooting-drills) |
| 16 | At-least-once delivery → how do you make a consumer idempotent? | [§4.4 Q47](#44-messaging--events) |
| 17 | Retries: exponential backoff **with jitter**, and why jitter matters | [§4.14 Q118](#414-well-architected-resilience--cost) |
| 18 | Lambda vs Fargate vs ECS-on-EC2 vs EKS — the decision | [§4.15](#415-service-selection-decision-tables) |
| 19 | Keeping OpenSearch in sync with the source of truth (your strongest story) | [§4.9 Q92](#49-opensearch-service) |
| 20 | Nested CloudFormation stacks — the coupling trap, and `UPDATE_ROLLBACK_FAILED` | [§4.12 Q103](#412-infrastructure-as-code) |
| 21 | CI/CD to AWS with **no long-lived keys** (GitHub OIDC) | [§4.13 Q110](#413-cicd-on-aws) |
| 22 | Event loop: phases, `nextTick` vs microtasks, `setImmediate` vs `setTimeout(0)` | [§6.1](#61-event-loop-internals) |
| 23 | CPU-bound work in Node — and specifically inside Lambda | [§6.2](#62-cpu-bound-work) |
| 24 | Design: connected-machine telemetry ingestion + live fleet dashboard | [§5.2](#52-design-1--connected-machine-telemetry--fleet-dashboard) |
| 25 | STAR: a difficult coworker / a team challenge / working with diverse teams | [§12.3](#123-twelve-questions-with-full-answers) |

---

## 1. Role decoder

> **Why this matters:** a staff-aug JD is two documents glued together — a real one-line client requirement and a generic recruiter expansion. Answering the generic half as if it were the real half is how you spend your prep on C# and lose the round on Kinesis. **Est. study time: 20 minutes, once.**

### 1.1 JD line → what's actually tested → your evidence

| JD line | What they'll actually test | Your evidence | Fit | Prep action |
|---|---|---|---|---|
| "Strong knowledge on **Node JS and AWS**" *(the real requirement)* | Production depth, not syntax: event loop, async failure modes, Lambda/SQS/DynamoDB mechanics, what you monitor | UTEC (6M users), Vkonnect EC2→Lambda, data-sync tooling | ✅ | §4 + §6 — 60% of your time |
| "High-performance backend services and APIs using Node.js" | REST design, validation, pagination, idempotency, GraphQL basics | UTEC APIs, P&G Shopify **GraphQL** migration | ✅ | §6.7 |
| "**Asynchronous programming, event-driven architecture**" | Event loop internals + SQS/SNS/EventBridge/Streams patterns | UTEC notification engine, OpenSearch CDC Lambda | ✅ | §6.1 (weak — drill), §4.4 |
| "Architect, configure and manage cloud infra on AWS" | Can you *own* infra, not just consume it: IaC, IAM, networking, cost | Nested CloudFormation on UTEC — **your differentiator** | ✅ | §4.12 — go deep, it's rare |
| "Lambda, **ECS/EKS**, S3, RDS, DynamoDB, API Gateway, IAM, CloudWatch" | Breadth across the named eight. ECS/EKS and RDS are your soft spots | Lambda/S3/DynamoDB/API GW/IAM/CW ✅; ECS/EKS ❌; RDS ⚠️ (MySQL yes, RDS ops no) | ⚠️ | §4.7, §4.8, lab (a) and (c) in §4.17 |
| "Databases (SQL/NoSQL)" | Indexing, EXPLAIN, isolation, plus DynamoDB modelling | MySQL + MongoDB + DynamoDB + OpenSearch | ✅ | §8 |
| "**CI/CD pipelines**" | Real pipelines with gates, not "we had Jenkins" | Reapmind (CodeCommit + Amplify), iProgrammer (**post-deploy Postman gate**) | ✅ | §4.13 — the Postman story is a differentiator |
| "Version control (Git)" | Branching model, PR hygiene, rollback | Daily | ✅ | Mention trunk-based vs GitFlow once |
| "**Mentor junior developers**, code reviews" | Seniority signal — they're hiring at 5+ for a reason | Mentoring story in [10-Interview-Prep](../../10-Interview-Prep/01-stories-behavioral.md) | ✅ | §12.3 Q9, Q10 |
| "Optimize for speed, **security**, scalability" | Concrete optimisation + a security posture | OpenSearch 2s→200ms, **VAPT hardening** | ✅ | §4.1 + §6.9 |
| "Modern frontend technologies" / "React.js" *(desirable)* | Hooks, effects, state choice — one or two questions, not a round | UTEC + Vkonnect React | ✅ | §7 — cap at 2 hours |
| "Java or C# enterprise backend" *(desirable)* | **Deere panels have reportedly asked core Java** (e.g. `Object` methods) | None | ❌ | §10 — 1 hour, floor only, be honest |
| "Docker / Kubernetes" *(desirable)* | Dockerfile quality, probes, why EKS | Containers used, not operated | ⚠️ | §9 — Dockerfile + 10 K8s answers |
| "**Terraform or AWS CDK**" *(desirable)* | State, plan/apply, modules — or CDK constructs | CloudFormation deep, CDK/TF light | ⚠️ | §4.12 — "CFN deep, CDK is CFN with types" |

**Fit summary you can say out loud:** *"Eight of the ten named AWS services I've run in production. The two I haven't — ECS/EKS and RDS as a managed service — I've bridged deliberately, and I'll tell you exactly where the line is."* That sentence buys you enormous credibility. Say it early.

### 1.2 What "AWS-focused" means here — depth ranked

Ranked by `P(asked) × depth_expected`, using the named-service list plus the verified fact that Deere's public AWS testimonial names **DynamoDB, Kinesis, OpenSearch Service and S3**.

| Rank | Area | Why it ranks here |
|---|---|---|
| 1 | **Lambda + event-driven glue (SQS/SNS/EventBridge)** | The JD's "event-driven architecture" + your own stack. Guaranteed. |
| 2 | **DynamoDB modelling** | Named in the JD *and* in Deere's public AWS usage. Expect a live modelling exercise. |
| 3 | **API Gateway** (+ auth, throttling, timeouts) | Named. Pairs with Lambda in every question. |
| 4 | **IAM** (roles, policy evaluation, least privilege) | Named. The single most common "does he actually operate AWS" filter. |
| 5 | **CloudWatch / observability** | Named. "What would you look at first" is the senior test. |
| 6 | **S3** (+ presigned, events, lifecycle) | Named + public Deere usage. Large field files → §5.3. |
| 7 | **Kinesis / streaming** | 🎯 **Public Deere usage, your biggest single gap.** Highest ROI study item in this file. |
| 8 | **OpenSearch** | Public Deere usage **and your strongest story**. Exploit hard. |
| 9 | **ECS/Fargate** | Named. Bridge from Lambda; lab (a). |
| 10 | **RDS/Aurora + connection management** | Named. The Lambda→RDS connection question is near-certain. |
| 11 | **IaC** (CFN → CDK/Terraform) | Desirable-listed; your CFN depth is above the bar for this level. |
| 12 | **VPC/networking** | Rarely asked head-on, always asked *inside* a troubleshooting question. |
| 13 | **EKS/Kubernetes** | Desirable. Floor only. |

**The one-sentence strategy:** *lean on the DynamoDB + S3 + OpenSearch overlap with Deere's published stack, and close Kinesis this week.*

### 1.3 Self-rating grid — pre-filled, adjust before you study

Rate 1–5 (1 = read about it, 3 = shipped it once, 5 = I've debugged it at 2 a.m.). Pre-filled from your profile; **adjust** honestly — the grid drives §17.

| Skill | Pre-filled | Adjust | Target for this role | Gap action |
|---|---|---|---|---|
| Node.js (app level) | 5 | | 5 | — |
| Node.js event-loop internals | 3 ⚠️ | | 4 | §6.1 + 12 puzzles |
| TypeScript | 4 | | 4 | §6.11 skim |
| AWS Lambda | 5 | | 5 | — |
| API Gateway | 4 | | 5 | §4.3 timeouts/authorizers |
| DynamoDB | 4 | | 5 | §4.5 + §8.3 exercise |
| S3 | 4 | | 5 | §4.6 security defaults |
| SQS / SNS / EventBridge | 4 | | 5 | §4.4 |
| **Kinesis** | **1 ❌** | | **3** | §4.4 + lab (b) — **do this first** |
| OpenSearch | 4 | | 5 | §4.9 — your story |
| CloudFormation | 4 | | 4 | §4.12 — already above bar |
| CDK | 2 ⚠️ | | 3 | §4.12 snippet + lab (d) |
| Terraform | 1 ❌ | | 2 | §4.12 table + lab (d) |
| IAM / security | 4 | | 5 | §4.1 |
| CloudWatch / X-Ray | 3 | | 4 | §4.11 + 5 Insights queries |
| VPC / networking | 3 | | 4 | §4.10 |
| **ECS / Fargate** | **1 ❌** | | **3** | §4.8 + lab (a) |
| **EKS / Kubernetes** | **1 ❌** | | **2** | §9 floor |
| **RDS / Aurora** | **2 ⚠️** | | **3** | §4.7 + lab (c) |
| SQL | 4 | | 4 | §8.1 |
| MongoDB | 4 | | 4 | — |
| React | 4 | | 4 | §7 skim |
| Docker | 2 ⚠️ | | 3 | §9.1 |
| System design | 3 ⚠️ | | 4 | §5 — **weak area** |
| STAR / behavioral | 3 ⚠️ | | 5 | §12 — **weak area, cheapest points in the loop** |
| Java / C# | 1 ❌ | | 2 | §10 floor |

**Read the grid this way:** three ❌ at 1 (Kinesis, ECS, Terraform/EKS) and four ⚠️. You cannot close all of them. Close **Kinesis** (public Deere usage) and **ECS/Fargate** (named in the JD) to a 3, take the rest to an honest, well-scripted 2, and spend the saved hours on **system design** and **STAR**, which are worth more marks per hour at this level.

---

## 2. Company & client context

> **Why this matters:** in a vendor→client loop you are interviewed twice, by people who want completely different things. Giving the client answer to the vendor wastes a round; giving the vendor answer to the client loses one. **Est. study time: 45 minutes.**
>
> ⚠️ **Accuracy rule for this section:** everything here comes from the verified public sources listed in §18.1. **Nothing** about Deere's internal architecture is stated as fact. The scenarios in §5 are *inspired by* their public product ecosystem — if asked, say so.

### 2.1 PruTech vs John Deere — who cares about what

| | **PruTech Solutions** (vendor) | **John Deere** (client) |
|---|---|---|
| Who they are | US IT services + staffing firm, founded **1998**, HQ **Iselin, New Jersey**, offices including India (Hyderabad) | Founded **1837**, HQ **Moline, Illinois**. Agriculture, construction and forestry equipment + a large connected-machine software business |
| Their incentive | Place a candidate who will **clear the client bar and stay**. A candidate who drops out mid-contract costs them the account | Get an engineer who is **productive without hand-holding** and fits the team |
| What they screen for | Availability, notice period, location/work mode, **US time-zone overlap**, communication clarity, rate expectation, stability (no job-hopping), realistic self-assessment | Technical depth, ownership, debugging instinct, code quality, collaboration, culture fit |
| Failure modes | Sounding uncertain about joining date or rate; overselling skills the client will test | Shallow answers ("we used Lambda") with no trade-off or failure-mode reasoning |
| Your play | Be crisp, decisive, low-friction. Immediate joiner is a **strong asset** — lead with it | Depth + honesty. Name your gaps before they find them, with a bridge |

**The framing that works in the vendor screen:** *"I'm an immediate joiner in Pune, comfortable overlapping into US Central for the first half of Deere's day, and my last three years have been Node plus AWS serverless in production. Happy to go straight to technical depth whenever the client is ready."*

### 2.2 John Deere primer

**The company in one paragraph you can speak:** *John Deere has been building agricultural and construction equipment since 1837, but the interesting part for an engineer is that it now runs a large connected-machine software business. Machines in the field stream telemetry over cellular, and that data lands in a cloud platform farmers and dealers use to plan work, watch it happen in near real time, and analyse the results afterwards. That's a high-volume, intermittently-connected, time-series ingestion problem with a serious analytics and search layer on top — which is why their public AWS story names DynamoDB, Kinesis, OpenSearch Service and S3.*

**Digital ecosystem (public facts only):**

- **Operations Center** — Deere's cloud-based farm-management platform. Publicly described as: set up the farm, plan work, monitor fieldwork in **near real time**, analyse results afterwards.
- **JDLink** — the wireless connection that streams machine data into Operations Center.
- **Connected machines** report location, activity and service needs over **cellular**.
- **Developer APIs** — Deere publishes APIs for machine data, so third parties and partners integrate against it.

**Why the AWS services they name fit that shape — this is the paragraph that makes you sound like you belong there:**

| Service | Why it fits connected-machine data | Your overlap |
|---|---|---|
| **Kinesis** | High-volume, ordered-per-machine telemetry arriving continuously; multiple independent consumers (hot store, archive, alerting) off one stream; replay when a consumer has a bug | ❌ **gap — close it** |
| **DynamoDB** | Per-machine "latest state" and time-series reads by machine ID; predictable single-digit-ms at any scale; key design maps naturally to `MACHINE#id` | ✅ direct |
| **OpenSearch Service** | Operators search and filter fleets across many dimensions; dashboards need aggregations MySQL can't do fast | ✅ **strongest story** |
| **S3** | Raw telemetry archive + large field-data files (yield maps, as-applied maps, imagery); the data-lake floor under analytics | ✅ direct |

**Domain glossary — 15 terms.** You will not be quizzed on these, but using two or three correctly signals you did homework. Do **not** over-use them; one or two per answer maximum.

| Term | What it means (public/industry usage) |
|---|---|
| **Telematics** | Machine data (location, engine hours, fuel, fault codes) transmitted from equipment to a remote system |
| **Operations Center** | Deere's cloud farm-management platform |
| **JDLink** | The connectivity layer streaming machine data to Operations Center |
| **Fleet** | The set of machines an organisation owns/operates |
| **Dealer** | The independent dealership that sells and services the equipment — a first-class user of the software, not just the farmer |
| **Work order / service ticket** | A unit of maintenance or repair work, typically dealer-side |
| **Yield map** | A field map of harvested crop volume per location, produced by the combine during harvest |
| **As-applied map** | A record of what was actually applied (seed, fertiliser, chemical) where — the counterpart to the plan |
| **Prescription (Rx)** | A variable-rate plan telling the machine how much to apply at each location in a field |
| **Guidance line** | The reference line a machine's auto-steer follows (A-B lines, curves) for consistent passes |
| **Section control** | Automatically shutting off sections of an implement to avoid double-applying on overlaps |
| **Field / boundary** | A named, geo-fenced area of a farm; most data is organised under it |
| **Agronomic data** | Crop/soil/field data used for growing decisions, as opposed to machine-health data |
| **Uptime** | The metric that matters to a customer whose harvest window is two weeks long — drives predictive-maintenance features |
| **Precision ag** | The umbrella term: using location + data to apply inputs exactly where needed |

**⚠️ Discipline:** never say *"I know Deere's architecture does X."* Say *"given what's public about Operations Center and their AWS usage, I'd expect something shaped like…"* Getting caught asserting an internal design you invented is worse than not knowing.

### 2.3 The five core values → one of your stories each

Per Deere's investor site the values are **integrity, quality, humanity, commitment, innovation** (older sources list four; use five). Map one story to each and you can answer any values-based behavioural question without scrambling.

| Value | Your story | The one line that lands it |
|---|---|---|
| **Integrity** | **UTEC VAPT hardening** | *"I'd rather delay a release than ship an endpoint I know is exploitable — and I've made that call."* |
| **Quality** | **iProgrammer CI/CD Postman gate** | *"Every deploy ran the full Postman collection and emailed the report to the client. Quality wasn't a promise, it was an artifact."* |
| **Humanity** | **Mentoring the junior dev through async/event-loop confusion** | *"They weren't bad at JavaScript — nobody had explained the event loop to them. I pair-programmed twice and wrote them a reference."* |
| **Commitment** | **Vkonnect EC2 → Lambda migration** | *"A phased, endpoint-by-endpoint migration is slower and less glamorous than a rewrite, but it's the one that doesn't break users."* |
| **Innovation** | **EY Risk.ai agentic platform** | *"We got an agent to ~90% of human-analyst accuracy on risk reports — but the part I'm proud of is the eval harness and audit log that made it trustworthy."* |

**Extra credit — "how you deal with diversity" is a reported Deere question.** Your real answer is strong and doesn't need embellishment: you've delivered for **US, UK and enterprise Indian clients** across time zones, in teams where the reviewer, the PM and the QA were in three countries. Lead with *"the practical skill is writing things down"* — async-first written communication is genuinely the answer, and it's also what a US-client engagement needs.

### 2.4 Likely interview loop

⚠️ **Unconfirmed** — the exact loop wasn't verified. This is the shape reported for Deere software roles (Glassdoor) plus the standard vendor pattern. Prepare for all of it; ask PruTech to confirm (§14).

```mermaid
flowchart LR
  A["PruTech screen<br/>30 min · recruiter"] --> B["PruTech technical<br/>optional · 45 min"]
  B --> C["Deere technical 1<br/>Node + AWS + coding"]
  C --> D["Deere technical 2<br/>system design / project deep dive"]
  D --> E["Behavioral panel<br/>often 2 interviewers · STAR"]
  E --> F["Manager / fit<br/>+ rate & start date via PruTech"]
```

| Round | Who | What it tests | Your prep |
|---|---|---|---|
| **Vendor screen** | PruTech recruiter | Availability, rate, location, communication, resume walk | §13 — 30 min, one pass |
| **Vendor technical** *(may not happen)* | PruTech senior engineer | Keyword validation, not depth. Don't be lulled — answer at full depth anyway | §16 cheat sheets |
| **Client technical 1** | Deere engineer(s) | **Node + AWS hands-on, a coding exercise** (reported: DSA/problem solving + hands-on coding) | §4 P0, §6, §11 |
| **Client technical 2** | Senior engineer / architect | **Project deep dive** (reported) and/or system design | §3 project scripts, §5 |
| **Behavioral** | Often **a pair of interviewers**, culture lens (reported) | STAR, values, collaboration, difficult-coworker/diversity questions | §12 |
| **Manager / close** | Hiring manager + PruTech | Fit, start date, expectations | §13, §14 |

**Reported specifics to take seriously:**
- **STAR format is explicitly used** — they will structure the behavioural round around it. §12 is therefore not optional padding; it's a scored round.
- **Pairs of interviewers** — address both. Answer to the asker, then sweep eye contact to the other. On video, this means *saying* "to the second part of that…" rather than relying on body language.
- **Some candidates got core-Java questions** (e.g. the methods of `Object`). §10 exists for exactly this. Fifteen minutes of §10.4 converts a potential stumble into a composed "not my primary language, but —" answer.

### 2.5 Working with US teams (Moline is US Central)

Pune is **UTC+5:30**; US Central is **UTC−5 (CDT)** in summer, **UTC−6 (CST)** in winter — roughly a **10.5–11.5 hour** difference. 📌 Verify the current offset on the day; the US moves off DST in early November.

**The practical overlap:** your **6:30–9:30 p.m. IST** ≈ their **8–11 a.m. CDT**. That's a genuine 3-hour window covering their morning stand-up and the start of their day.

**What to say (and mean):**

- *"I'll take a hard overlap through the start of their day — that's evening for me and I'm fine with it. Beyond that I'd rather be async than pretend to be online."*
- *"I write a written end-of-day update: what moved, what's blocked, what I need a decision on. That way their morning starts with answers instead of questions."* ← **This is the single most effective thing you can say about distributed work.** It's concrete, it's a behaviour not a promise, and it's what actually makes an offshore engineer valuable.
- On PR reviews: *"I try to open PRs before my end of day so they land in their morning — it turns a 24-hour round trip into a same-day one."*
- Honest boundary: don't promise full US-hours availability. Promising it and then degrading is worse than scoping it now.

---

## 3. My positioning

> **Why this matters:** the first 90 seconds of every round sets the frame the interviewer tests against. An AWS-first opening makes the rest of the hour an AWS conversation — which is the conversation you want. **Est. study time: 60 minutes, then rehearse aloud until it's boring.**

### 3.1 "Tell me about yourself"

**Rule:** present → past → why here. AWS in the first sentence. No chronology from college. No listing every employer.

#### 60-second version (default — use this unless they ask for more)

> *"I'm Onkar — a senior software engineer with about six years building backend systems in Node.js and TypeScript on AWS, mostly serverless.*
>
> *Most of my recent work has been event-driven: Lambda behind API Gateway, SQS and EventBridge for decoupling, DynamoDB and MySQL for storage, and OpenSearch when the read patterns outgrow the database. On a construction SaaS platform called UTEC — roughly 6 million users — I built the search layer and the change-data-capture pipeline that keeps OpenSearch in sync with the source of truth, and took a search path from about two seconds down to around 200 milliseconds. I also own the infrastructure side: nested CloudFormation stacks, the CI/CD pipelines, and a VAPT security-hardening pass across the API surface.*
>
> *Before that I led a migration of a telemedicine platform from EC2-hosted Express to Lambda, endpoint by endpoint, with no downtime.*
>
> *What draws me to this role is that it's the same shape of problem at a bigger scale — high-volume machine data, DynamoDB and OpenSearch and S3 — and it's an AWS-first team, which is where I do my best work."*

**Timing:** ~55 seconds spoken at a calm pace. If you're finishing in 40, you're rushing.

#### 2-minute version (use when they say "walk me through your background")

> *"I'm Onkar, a senior engineer based in Pune, about six years in, working almost entirely in Node.js and TypeScript on AWS.*
>
> ***What I do day to day:*** *I build backend services and the infrastructure under them. Concretely that's Lambda and API Gateway for the API tier, SQS, SNS and EventBridge for anything asynchronous, DynamoDB and MySQL for persistence, S3 for objects, OpenSearch for search and aggregations, and CloudFormation for all of it. I'm as comfortable writing the stack template as the handler.*
>
> ***The project I'd point at first*** *is UTEC, a construction-industry SaaS with around 6 million users. Two pieces are mine. First, search: the platform was doing everything through MySQL, and the queries that mattered were too slow and couldn't do fuzzy matching. I designed the OpenSearch index mappings and analyzers, built the CDC pipeline — changes flow out of MySQL through a queue into a Lambda that indexes into OpenSearch — and wrote the operational tooling around it: a full migration script, an incremental sync, and a targeted re-index by user or order ID for when something drifts. That last one matters more than it sounds; a sync pipeline you can't repair by hand is a liability. Search went from about two seconds to around 200 milliseconds. Second, I ran a VAPT hardening pass across the API surface — parameterised queries, a validation layer on every endpoint, security headers, rate limiting, dependency scanning in CI — and we cleared the audit with no critical or high findings, which unblocked an enterprise customer onboarding.*
>
> ***Before UTEC,*** *at Vkonnect Health I led the migration of a MERN telemedicine backend from EC2 to Lambda. Phased, endpoint by endpoint, because a big-bang rewrite of a system people depend on is a bad trade. And on the P&G Olay account I did a BigCommerce-to-Shopify migration where the whole data layer moved to GraphQL.*
>
> ***One thing I'll flag as a bonus rather than a headline:*** *I've also built agentic AI systems — an LLM-based risk-assessment platform at EY with tool-calling, RAG and an evaluation harness. I mention it because it's where the industry is going, but it isn't what I'm selling for this role.*
>
> ***Why this role:*** *the JD is Node plus AWS with real depth expected on both, and what's public about Deere's stack — DynamoDB, Kinesis, OpenSearch, S3 — overlaps with three of the four things I've actually run in production. The fourth, Kinesis, is the one I'm deliberately closing, and I'd rather tell you that up front than have you find it."*

**Coaching notes:**

- That last sentence is a **power move**. Naming your own gap before they probe it converts a weakness into a credibility signal. Only do it once per loop.
- Never open with *"I have 6 years of experience in IT industry and I have worked on various technologies."* That sentence tells the interviewer nothing and costs you your best 8 seconds.
- Do not list Reapmind and iProgrammer by name in the opener. Employers are context; projects are evidence.

### 3.2 Why PruTech · why John Deere · why a contract role

**Why PruTech** *(vendor screen)*
> *"Honestly, the client and the work decide it for me — and this one is a strong match. What I look for in the vendor is that the engagement is clearly defined and that I'm talking to the client's engineers early rather than sitting behind a wall of screening. PruTech has been placing engineers since 1998 and has an India presence, so the working model is established. If the engagement is what it looks like, I'm ready to start immediately."*

**Why John Deere** *(client rounds — this one has to be genuine)*
> *"Two reasons, one technical and one not.*
>
> *Technical: this is a connected-device data problem at real scale. Hundreds of thousands of machines on cellular links that drop, streaming telemetry that has to land, be queryable in near real time, and still be there a year later for analysis. That's the interesting version of the systems I've been building — I've done the search-and-sync layer and the event-driven ingestion, just not at that volume, and the public AWS stack overlaps with mine on DynamoDB, OpenSearch and S3.*
>
> *Non-technical: the software has a consequence attached. If a combine goes down mid-harvest, that isn't a degraded user experience, it's someone's season. I've worked on SaaS where the worst case was an annoyed user. I'd rather work where uptime means something."*

**Why a contract / staff-augmentation role** *(be ready — they will ask)*
> *"I've delivered through a services model for most of my career, so it's familiar ground — I'm used to being the engineer embedded in a client team and being judged on output. What I care about is scope and ownership: I want to own components end to end, not pick up tickets at the edge. If the engagement is that, contract-versus-payroll isn't the thing that decides it for me."*
>
> Then ask: *"Is there a conversion path, and what's typical here?"* — ask it **once**, in the vendor round, not in the client round.

⚠️ **Do not** say *"I'm looking for stability"* in a contract conversation, and do not volunteer concerns about contract length. Ask the factual question (§14.1) and move on.

### 3.3 Differentiators — the seven things that separate you

Rank them; lead with 1–3 unless the conversation opens a door to the others.

| # | Differentiator | The 15-second version | Where it pays off |
|---|---|---|---|
| 1 | **Event-driven serverless at real scale** | *"6M-user platform, Lambda + SQS + EventBridge, and I've had to debug it — duplicate processing, visibility-timeout misses, throttles."* | §4.2, §4.4, every design |
| 2 | **OpenSearch sync pipelines** | *"Full migrate, incremental sync, targeted re-index, plus a change-watching Lambda. I've run the operational side, not just the query DSL."* | 🎯 **direct overlap with Deere's public stack** |
| 3 | **Deep CloudFormation ownership** | *"Nested stacks, drift, rollback recovery. Most people at my level consume infra; I write it."* | §4.12 — genuinely rare at 5–6 yrs |
| 4 | **CI/CD with an automated post-deploy gate** | *"Our pipeline ran the full Postman collection after every deploy and emailed the report to the client and the team. It was the deploy sign-off."* | §4.13 — memorable and unusual |
| 5 | **A completed EC2 → Lambda migration** | *"Phased, endpoint by endpoint, zero downtime. I know what breaks: connections, cold starts, timeouts, and the limits you hit at the edge."* | §4.2, §5.5 strangler fig |
| 6 | **Security hardening under audit (VAPT)** | *"I've had an external pentest team try to break my APIs and had to close every finding."* | §4.1, §6.9 |
| 7 | **GraphQL migration** (P&G Olay) | *"Whole data layer moved to Shopify's GraphQL API — including the N+1 and over-fetching problems that come with it."* | §6.7 — and the JD names GraphQL |
| 8 | **Agentic AI** *(bonus — never the lead)* | *"I've shipped an LLM platform with tool-calling, RAG and evals."* | §4.18 — deploy only if they open the door |

**Rule for #8:** mention it **once**, late, framed as *"a bonus, not what I'm selling for this role."* Leading with AI on an AWS-infrastructure interview reads as someone who'd rather be doing something else.

### 3.4 Honest gap bridges

**The three-line formula:** (1) what I *do* know, (2) the adjacent thing I've actually operated, (3) the concrete step I'm taking. Never four lines. Never an apology. Never "but it's easy to pick up" — that's the phrase that fails you.

---

**Gap: Kinesis** — 🎯 highest priority; Deere's public AWS story names it.

> *"I haven't run Kinesis in production. What I do know is the model: shards, a partition key that determines ordering, consumers reading per shard with a checkpoint, and the failure mode being iterator age climbing when a consumer can't keep up. The adjacent thing I have run is DynamoDB Streams into Lambda, which is the same shard-and-checkpoint model with the same poison-record problem — a bad record blocking a shard until it ages out or you bisect the batch. I'm closing the gap by building a Kinesis → Lambda → DynamoDB pipeline this week, including deliberately creating a hot shard to watch what it does to iterator age."*

`[Fill in after lab (b): what you actually observed — iterator age curve, what the hot shard did.]` One real observation here beats the whole script.

---

**Gap: ECS / EKS / Fargate**

> *"My production work is Lambda-first, so I've architected around containers rather than operating them. I understand the ECS model — task definition, service, the split between the task role your code uses and the execution role the agent uses to pull the image and write logs, awsvpc networking, ALB target groups with health checks — and I know the decision boundary: I reach for Fargate when a workload is long-running, needs more than the Lambda timeout, has a heavy runtime, or is a container I don't want to rewrite. What I haven't done is tune an ECS service's autoscaling under real load or run an EKS cluster. I'm building a Dockerised Express API on Fargate behind an ALB via CDK to have the hands-on version."*

---

**Gap: RDS / Aurora specifics**

> *"I've written a lot of MySQL — schema design, indexing, reading EXPLAIN, fixing the slow query — but as a managed service I've consumed RDS rather than operated it. I haven't run an Aurora failover or tuned a parameter group. The part I do know cold is the part that bites Node teams: connection management from Lambda. Every warm execution environment holds its own connection, concurrency multiplies them, and you hit max_connections long before you hit any Lambda limit. I've hit the related bug — pooled connections timing out server-side and coming back as stale reads — and fixed it with a health check before reuse. The managed answer is RDS Proxy, and that's the lab I'm running."*

---

**Gap: Terraform / CDK**

> *"My IaC depth is CloudFormation — nested stacks, change sets, drift detection, and recovering a stack stuck in UPDATE_ROLLBACK_FAILED, which is a bad afternoon you only have once. CDK I've used lightly; the mental model is straightforward since it synthesises to the CloudFormation I already know, and the real difference is L2 constructs giving you sane defaults and least-privilege IAM you'd otherwise hand-write. Terraform I've read but not run — I know it keeps state as a file and that the state backend and locking are the operational crux, unlike CloudFormation where AWS holds state for you. If the team is on Terraform I'd expect to be slow for about two weeks, specifically around state and module layout, not the language."*

**Coaching note:** *"I'd expect to be slow for about two weeks"* is a senior sentence. It shows calibrated self-assessment. Most candidates claim zero ramp-up and are believed by nobody.

---

**Gap: Docker / Kubernetes**

> *"I build and run containers — multi-stage Dockerfiles, non-root user, compose for local dev with Postgres and LocalStack — but I've not operated Kubernetes in production. I can read a Deployment and a Service, I know the difference between liveness, readiness and startup probes and why getting readiness wrong takes traffic to a pod that isn't ready, and I know requests versus limits and what OOMKilled means. Operating a cluster is a different job and I won't claim it."*

---

**Gap: Java / C#**

> *"Neither is my language. I read Java well enough to work in a codebase that has it, and I understand the runtime model differences that actually matter — the JVM giving you real threads and a shared mutable heap where Node gives you one loop and structured concurrency, and what that changes about how you design for CPU-bound work. If the team has Java services I'd be productive reading and making small changes early, and I'd not pretend to be the person who should own a new Spring Boot service in month one."*

⚠️ If they push into core Java (reported at Deere), go to §10.4 — know `Object`'s methods, the equals/hashCode contract, and String immutability. Three correct answers plus honest framing beats bluffing one.

---

**Gap: scale beyond what you've handled** *(if they say "we do X00,000 machines")*

> *"The largest system I've worked on is around 6 million users, and the honest difference at your volume isn't the code — it's that at that rate everything becomes a partitioning and backpressure question, and the failure modes get less forgiving. What I'd bring is that I've already been on the wrong side of the small versions: hot keys, a consumer falling behind, duplicate processing after a retry. Those don't change shape at scale, they just stop being survivable by luck."*

### 3.5 Project deep-dive scripts (reported round: "project deep dive")

Have these four ready in **two depths**: a 90-second summary, and a 5-minute version with a diagram you can draw. The interviewer picks.

| Project | The 90-second hook | The deep-dive spine (what to draw) | Where they'll probe |
|---|---|---|---|
| **UTEC — OpenSearch + CDC** | *"MySQL-only search, too slow and no fuzzy matching, on a 6M-user platform. I designed the index and the sync pipeline; ~2s → ~200ms."* | MySQL → change capture → SQS → Lambda → OpenSearch, plus alias-based reindex and the manual repair tools | "What if the Lambda fails?" · "How do you reindex without downtime?" · "Dual-write vs CDC?" → §4.9 |
| **Vkonnect — EC2 → Lambda** | *"Phased migration of a MERN telemedicine backend, endpoint by endpoint, zero downtime."* | ALB/API GW routing split, Express routes → handlers, JWT authorizer, connection handling, SAM pipeline, CW alarms | "How did you route traffic during the migration?" · "What broke?" (answer: connections + cold starts) → §5.5 |
| **UTEC — VAPT hardening** | *"External pentest before an enterprise onboarding. I triaged and closed the findings; cleared with 0 critical / 0 high."* | The finding classes: injection, missing validation, headers, rate limiting, dependencies | "Which finding was hardest?" · "How do you stop regressions?" (answer: CI gates) → §6.9 |
| **P&G Olay — Shopify GraphQL** | *"BigCommerce to Shopify; the whole data layer moved to GraphQL."* | Schema/query layer, pagination via cursors, rate limits, the N+1 trap | "Why is GraphQL harder to cache?" · "How do you stop an expensive query?" → §6.7 |

**Deep-dive discipline (this is the round where seniors separate from mids):**

1. **Start with the constraint, not the technology.** *"The problem was X, under constraint Y"* — never *"we used OpenSearch."*
2. **Name a trade-off you made and the thing you gave up.** Every real decision cost something. If you can't name the cost, it sounds like you didn't make the decision.
3. **Name something that went wrong and what you changed.** Interviewers trust the engineer who has a scar more than the one with a flawless story.
4. **End on what you'd do differently now.** That's the reflection signal §12's STAR-R is built on.

---

## 4. AWS deep dive — the core

> **Why this matters:** this is the requirement. The vendor's one-line brief is "strong Node.js and AWS", and the JD names eight services. This section covers those eight plus the four that Deere's own public AWS testimonial names. **Est. study time: 12 hours. It is worth every one of them.**
>
> **How to work through it:** each block opens with a *mental model* (read it aloud once — it's the frame you'll reason from under pressure), then Q&A with P0 first, then scenario/troubleshooting, then gotchas and old-vs-current facts, then a code or IaC snippet, then "My hook".
>
> **Answer discipline at 5+ years:** never stop at the definition. Every answer must reach *why, the trade-off, the failure mode, the limit, and what I'd monitor.* An interviewer at this level is listening for the second half of your answer.
>
> 📌 **Before the interview:** every number tagged 📌 must be re-checked against AWS docs. AWS changes quotas and default behaviour, and quoting a stale number confidently is worse than saying "that's a soft limit, I'd check the current value."

### 4.1 IAM, KMS & security

**Mental model**

- IAM answers one question: *"is this principal allowed to do this action on this resource under these conditions?"* Everything else is plumbing.
- **Two sides of a policy:** *identity-based* (attached to a user/role: "what can this principal do") and *resource-based* (attached to a bucket/queue/key: "who can touch this resource"). Same-account, either one can grant. **Cross-account, you need both.**
- **Evaluation order: explicit `Deny` → explicit `Allow` → implicit deny.** An explicit `Deny` anywhere in the chain is final. If nothing allows, it's denied.
- **Guardrails narrow, they never grant:** SCPs, permission boundaries and session policies all define the *maximum* possible permission. The effective permission is the **intersection** of every applicable layer.
- **Roles are the unit of work, not users.** Lambda, ECS tasks, EC2, EKS pods and CI pipelines should all assume roles. A long-lived access key in a system is a finding, not a design.
- **Encryption is a key-policy problem as often as an IAM problem.** "AccessDenied on an encrypted object" is usually the KMS key policy, not the S3 policy.

---

**Q1 🔴 Walk me through IAM policy evaluation. Who wins?**
<details><summary>Answer</summary>

- **30-sec answer:** Everything starts as an implicit deny. AWS gathers every applicable policy — identity-based, resource-based, permission boundaries, SCPs, session policies — and if *any* of them has an explicit `Deny` that matches, the request is denied, full stop. If there's no explicit deny, the request needs an explicit `Allow` from somewhere that applies. Guardrail policies like SCPs and boundaries don't grant anything; they cap what an allow can reach. So: **explicit deny beats explicit allow, and explicit allow beats the default deny.**
- **Deep dive:** The layers, in the order I think about them: (1) **SCP** — if the organisation's service control policy doesn't permit the action, nothing below matters, and this applies to every principal in the account including the root user. (2) **Permission boundary** — if the role has one, the effective permission is the intersection of the boundary and the identity policy. (3) **Identity policy** on the role. (4) **Resource policy** on the target. (5) **Session policy** if the credentials came from `AssumeRole` with an inline policy — again an intersection. The special case worth knowing is **same-account resource access: an allow in *either* the identity policy or the resource policy is enough** (with exceptions — KMS in particular requires the key policy to permit it). **Cross-account always needs both sides**: the resource policy must allow the external principal, *and* that principal's identity policy must allow the action.
- **Likely follow-ups:**
  - *"What's a permission boundary actually for?"* — Delegating role creation safely: a team can create roles, but no role they create can exceed the boundary you set.
  - *"Does an SCP grant permissions?"* — No. It only filters. An SCP with a full `Allow` grants nothing on its own.
  - *"How do you get to least privilege in practice?"* — Ship broad in dev, then use **IAM Access Analyzer** to generate a policy from CloudTrail activity and tighten to the actions actually used. I'd also set `Condition` keys rather than widening resources.
- **Trap / red flag:** Saying "allow overrides deny if it's more specific." IAM has no specificity ranking like a firewall or CSS. Deny is absolute. The other common miss is claiming cross-account works with just a resource policy.
- **My hook:** UTEC — least-privilege execution roles per Lambda in the CloudFormation templates rather than one shared role, which is the thing that actually makes an incident containable.

</details>

**Q2 🔴 Identity-based vs resource-based policies — when do you reach for each?**
<details><summary>Answer</summary>

- **30-sec answer:** Identity-based when I'm describing what a *workload* may do — that's the default and it's where 90% of my policies live. Resource-based when the resource must be reachable by a principal I don't control: another account, a service principal like `s3.amazonaws.com` or `events.amazonaws.com`, or the public. S3 bucket policies, SQS queue policies, SNS topic policies, Lambda resource policies and KMS key policies are the ones I deal with.
- **Deep dive:** Resource-based policies have a `Principal` element; identity-based ones don't, because the principal is whoever the policy is attached to. Two practical consequences: first, resource-based policies enable cross-account access **without** `AssumeRole`, which keeps the caller's own identity in CloudTrail instead of a role-session identity — sometimes that's exactly what you want for audit. Second, several integrations are *only* expressible as resource policies: S3 letting EventBridge publish, an SQS queue letting an SNS topic write to it, Lambda letting API Gateway invoke it (which `AddPermission` creates for you — that's why a manually-wired API Gateway → Lambda integration 403s until you add it).
- **Likely follow-ups:**
  - *"Which one do you use for cross-account S3?"* — Both. Bucket policy allowing the other account's role, plus that role's identity policy allowing `s3:GetObject` on the bucket. And if the bucket is SSE-KMS, the **key policy** too — that's the third one people forget.
  - *"Why does my Lambda get 403 from API Gateway?"* — Missing `lambda:InvokeFunction` resource permission for `apigateway.amazonaws.com`, usually after wiring by hand.
- **Trap / red flag:** Putting `"Principal": "*"` in a bucket policy "temporarily". With Block Public Access on it may not even take effect, and if BPA is off you've just made the bucket public.
- **My hook:** UTEC — S3 buckets with Block Public Access on and access strictly through bucket policies scoped to the service roles, with presigned URLs for user-facing downloads.

</details>

**Q3 🔴 Explain roles and `sts:AssumeRole`. What's in a trust policy?**
<details><summary>Answer</summary>

- **30-sec answer:** A role is a set of permissions with no permanent credentials. To use it you call `sts:AssumeRole` and get back temporary credentials — access key, secret and a session token — that expire. A role has **two** policies: the *permissions* policy saying what it can do, and the *trust* policy saying who's allowed to assume it. The trust policy is a resource-based policy whose `Principal` is the assumer.
- **Deep dive:** Trust policy principals I use in practice: an **AWS service** (`lambda.amazonaws.com`, `ecs-tasks.amazonaws.com`) for workload roles; an **account or role ARN** for cross-account; and a **federated identity provider** for OIDC — which is how GitHub Actions gets into AWS with no stored keys, trusting `token.actions.githubusercontent.com` with a condition on the `sub` claim pinning the repo and branch. Session duration is 1 hour by default, up to the role's max (12 h ceiling for `AssumeRole`; 📌 verify — role chaining is capped at 1 hour regardless). For third-party cross-account access you add an **`sts:ExternalId` condition** to defeat the confused-deputy problem: the third party must present a secret you chose, so another of their customers can't trick them into assuming your role.
- **Likely follow-ups:**
  - *"Why are temporary credentials better?"* — Blast radius. A leaked session token expires; a leaked access key works until someone notices.
  - *"How does a Lambda get credentials?"* — The service assumes the execution role and injects credentials as environment variables; the SDK picks them up from the default provider chain and refreshes them. You never write `accessKeyId` in Lambda code.
- **Trap / red flag:** Shipping IAM user access keys in environment variables or `.env` files. At a senior interview this single answer can sink you.
- **My hook:** Reapmind CI/CD — `[fill in: whether the pipeline used a role or keys]`. If it used keys, say so honestly and say what you'd change: OIDC federation, which is §4.13.

</details>

**Q4 🔴 Lambda execution role vs ECS task role vs task execution role.**
<details><summary>Answer</summary>

- **30-sec answer:** The **Lambda execution role** is what my function code runs as — it needs whatever the code calls, plus CloudWatch Logs permissions. On ECS there are two and people mix them up: the **task role** is what my application code inside the container runs as, and the **task execution role** is what the ECS agent uses *on my behalf* to pull the image from ECR, fetch secrets, and create log streams. Different purposes, different blast radius.
- **Deep dive:** The distinction matters because the execution role is infrastructure-level and identical across most services (ECR pull, `logs:CreateLogStream`, `logs:PutLogEvents`, plus `secretsmanager:GetSecretValue` / `ssm:GetParameters` if you inject secrets via the task definition), while the task role is application-specific and should be least-privilege per service. If you merge them, every container can pull every image and read every secret. On **EKS** the equivalent is **IRSA** — a service account annotated with a role ARN, where the pod gets a projected OIDC token it exchanges for credentials — or the newer **EKS Pod Identity**, which drops the per-cluster OIDC provider setup and uses an EKS agent plus a simpler `pods.eks.amazonaws.com` trust policy. 📌 Verify current Pod Identity support matrix.
- **Likely follow-ups:**
  - *"My container can't pull its image."* — Task **execution** role missing ECR permissions, or no route to ECR (no NAT and no VPC endpoints).
  - *"My code gets AccessDenied calling DynamoDB."* — Task role, not execution role.
  - *"Why not give the EC2 instance role the permissions?"* — On EC2 launch type every task on that instance would inherit them. `awsvpc` + task roles is the isolation boundary.
- **Trap / red flag:** Saying "ECS uses the instance profile" — true only for the EC2 launch type and it's the thing you're trying to avoid; Fargate has no instance to attach to.
- **My hook:** No direct ECS story → bridge: *"I've run the Lambda equivalent — one execution role per function, scoped to just that function's tables and queues. The ECS split is the same principle with the infrastructure half pulled into its own role."*

</details>

**Q5 🟠 Secrets Manager vs SSM Parameter Store — which, and how do you use it from Lambda?**
<details><summary>Answer</summary>

- **30-sec answer:** Parameter Store for configuration and for secrets where I don't need rotation — standard parameters are free and `SecureString` is KMS-encrypted. Secrets Manager when I need **managed rotation** (especially RDS credentials, where it has built-in rotation Lambdas), cross-region replication or a secret shared cross-account. Secrets Manager costs per secret per month plus API calls; Parameter Store standard tier doesn't. 📌 Verify current pricing.
- **Deep dive:** The thing that matters operationally is **caching**. Fetching a secret on every invocation adds latency and can throttle you at scale. I fetch it in the init phase outside the handler so it's reused across warm invocations, with a TTL so rotation eventually takes effect. The clean way is the **AWS Parameters and Secrets Lambda Extension**, which runs a local HTTP cache in the execution environment — your handler does a localhost GET instead of an API call. Powertools for AWS Lambda (TypeScript) also ships a parameters utility with TTL caching. The rotation-aware pattern: catch an auth failure, force a cache refresh, retry once. Without that, rotation causes a wave of errors until every environment recycles.
- **Likely follow-ups:**
  - *"Where do you not put secrets?"* — Lambda environment variables in plaintext. They're visible to anyone with `GetFunctionConfiguration` and they show up in CloudFormation templates and in the console. Store a *reference*, not the value.
  - *"Parameter Store throughput?"* — Default is low; there's a higher-throughput setting that costs money. 📌 Verify the current default TPS.
- **Trap / red flag:** "I put it in an env var, it's encrypted at rest." Encrypted at rest ≠ hidden from the console or from your IaC diff.
- **My hook:** UTEC VAPT — part of the hardening was getting credentials out of code and config and behind a managed store with scoped read permissions.

</details>

**Q6 🟠 KMS: customer-managed vs AWS-managed keys, and what is envelope encryption?**
<details><summary>Answer</summary>

- **30-sec answer:** An AWS-managed key (`aws/s3`, `aws/dynamodb`) is free, created for you, and you can't edit its key policy or use it cross-account. A **customer-managed key** costs a monthly fee plus request charges, but you control the key policy, rotation, grants, and you can share it cross-account — and critically, you can *deny* access with it, which makes it a real isolation boundary. I default to AWS-managed and move to CMK when I need cross-account access, per-tenant isolation, or an auditable key policy.
- **Deep dive:** **Envelope encryption** is why KMS scales: KMS doesn't encrypt your 5 GB object. It generates a **data key**, returns it to you in plaintext *and* encrypted under the CMK; you encrypt the data locally with the plaintext data key, throw the plaintext away, and store the encrypted data key next to the ciphertext. To decrypt, you send the encrypted data key back to KMS. So KMS handles small, constant-size operations regardless of payload size. On S3 this shows up as the **S3 Bucket Key** feature — without it, SSE-KMS makes a KMS call per object, which on a high-request-rate bucket both costs real money and can hit KMS request quotas; a bucket key derives a short-lived bucket-level key and cuts KMS calls dramatically. **Grants** are the fine-grained, temporary alternative to editing the key policy — AWS services use them internally.
- **Likely follow-ups:**
  - *"Key rotation?"* — Annual automatic rotation for CMKs keeps old key material so old ciphertext still decrypts; it rotates the backing material, not the key ID. 📌 Verify current rotation options (on-demand rotation and configurable periods were added).
  - *"Cross-account encrypted S3 read fails. Why?"* — The key policy doesn't allow the other account's role to `kms:Decrypt`. Bucket policy alone isn't enough.
- **Trap / red flag:** Thinking KMS encrypts the data itself. It doesn't, for anything of size.
- **My hook:** No deep KMS story → bridge: *"On UTEC I worked with SSE at the bucket level and IAM-scoped access; I understand envelope encryption and the bucket-key cost problem, but I haven't run a per-tenant CMK design."*

</details>

**Q7 🟠 Cognito user pools vs identity pools, and how do you validate a JWT?**
<details><summary>Answer</summary>

- **30-sec answer:** A **user pool** is the directory and the identity provider — it authenticates users and issues ID, access and refresh tokens. An **identity pool** (federated identities) exchanges a token from *some* provider for **temporary AWS credentials**, so a browser or mobile app can call AWS services directly. Different jobs: one authenticates people, the other hands out IAM credentials. Most APIs need only the user pool.
- **Deep dive:** Validation, in order: fetch the pool's **JWKS** from `https://cognito-idp.{region}.amazonaws.com/{userPoolId}/.well-known/jwks.json` and cache it; verify the RS256 signature against the `kid` in the header; then check `iss` matches your pool, `exp` isn't past, `token_use` is `access` (or `id`, depending on what you're doing — don't accept either interchangeably), and `client_id`/`aud` matches your app client. In practice I use `aws-jwt-verify` rather than hand-rolling. Architecturally, API Gateway can do this for you: a **Cognito authorizer** on REST APIs or a **JWT authorizer** on HTTP APIs validates the token before your Lambda is invoked, so you never pay for an invocation on an unauthenticated request. When authorization is more than "is this token valid" — tenant checks, role lookups — I use a **Lambda authorizer** with result caching keyed on the token.
- **Likely follow-ups:**
  - *"ID token or access token for an API?"* — Access token. The ID token is about *who the user is*, for the client; the access token carries scopes and is the one meant to be sent to a resource server.
  - *"Where do you store the token in a browser?"* — §6.9 and §7.4: `localStorage` is XSS-exposed; an httpOnly, Secure, SameSite cookie moves the risk to CSRF, which you then handle. There's no free option.
- **Trap / red flag:** Decoding the JWT without verifying the signature. `jwt.decode` is not `jwt.verify` — that's a critical finding in any pentest.
- **My hook:** Vkonnect — API Gateway with **custom authorizers for JWT validation** on the migrated endpoints; UTEC VAPT covered auth and session handling.

</details>

**Q8 🟢 Map the OWASP API Top 10 to AWS controls.**
<details><summary>Answer</summary>

- **30-sec answer:** Most of the list is application logic — AWS can't fix broken object-level authorization for you — but several map cleanly onto platform controls, and the senior answer is knowing which ones *don't*.

| OWASP API risk | AWS / platform control | What's still on me |
|---|---|---|
| Broken object-level authz (BOLA) | — | **Entirely mine.** Every handler checks the resource belongs to the caller's tenant. §5.5 |
| Broken authentication | Cognito + API GW authorizer, short token TTLs | Refresh/rotation logic, logout |
| Broken object property authz | Request validation models, zod on input, explicit DTOs on output | Never returning the raw DB row |
| Unrestricted resource consumption | API GW throttling + usage plans, Lambda reserved concurrency, WAF rate rules | Pagination caps, query-complexity limits (GraphQL) |
| Broken function-level authz | Separate authorizers/roles per route group | Role checks in code |
| Unrestricted access to business flows | WAF bot control, rate limits per identity | Business-level abuse detection |
| SSRF | Egress restricted via SG/NACL, no broad NAT egress, IMDSv2 enforced | URL allow-listing before any outbound fetch |
| Security misconfiguration | Block Public Access, Config rules, Security Hub, `cdk-nag`/`cfn-guard` in CI | Headers, CORS, verbose error bodies |
| Improper inventory management | API GW stages + custom domains, WAF logging | Killing old versions; documenting them |
| Unsafe consumption of third-party APIs | Timeouts, circuit breakers, response validation | Treating partner responses as untrusted input |

- **Deep dive:** WAF sits in front of CloudFront, ALB or API Gateway with managed rule groups plus rate-based rules. Shield Standard is automatic; Shield Advanced is for organisations with a real DDoS threat model and a budget. I treat WAF as depth, not as the control — it buys you time during an attack, it doesn't make an endpoint correct.
- **Likely follow-ups:** *"Which of these have you actually fixed?"* — Answer honestly from the VAPT list: injection, missing input validation, headers, rate limiting, dependency vulnerabilities.
- **Trap / red flag:** Claiming WAF prevents SQL injection. It filters known patterns; parameterised queries prevent it.
- **My hook:** **UTEC VAPT** — this is your strongest security story. Parameterised queries, a Joi/zod validation layer on every endpoint, CSP and security headers via Helmet, CORS tightened, rate limiting, `npm audit` in CI. Cleared with 0 critical / 0 high on the second audit and unblocked an enterprise onboarding.

</details>

**Snippet — a least-privilege Lambda execution role in CDK (note what `grant*` generates for you):**

```ts
import { Stack, StackProps } from 'aws-cdk-lib';
import { Table, AttributeType, BillingMode } from 'aws-cdk-lib/aws-dynamodb';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Runtime } from 'aws-cdk-lib/aws-lambda';
import { Construct } from 'constructs';

export class TelemetryStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const table = new Table(this, 'Machines', {
      partitionKey: { name: 'pk', type: AttributeType.STRING },
      sortKey: { name: 'sk', type: AttributeType.STRING },
      billingMode: BillingMode.PAY_PER_REQUEST,
    });

    const fn = new NodejsFunction(this, 'IngestFn', {
      runtime: Runtime.NODEJS_22_X, // 📌 verify current supported runtimes
      entry: 'src/handlers/ingest.ts',
      environment: { TABLE_NAME: table.tableName },
    });

    // Generates exactly dynamodb:PutItem/UpdateItem/BatchWriteItem/... on THIS table ARN.
    // Hand-writing this is where "dynamodb:*" on "*" creeps in.
    table.grantWriteData(fn);
  }
}
```

**Old answer → current answer (security defaults)**

| Interviewers still say | Current reality |
|---|---|
| "Make the bucket private with an ACL" | **ACLs are disabled by default** for buckets created since April 2023 (Object Ownership = Bucket owner enforced). Use policies. 📌 Verify |
| "Remember to turn on Block Public Access" | **On by default** for new buckets since April 2023. 📌 Verify |
| "Enable default encryption on the bucket" | **SSE-S3 applies to all new objects by default** since January 2023. 📌 Verify |
| "Use an IAM user for CI" | Use **OIDC federation** — no stored keys. §4.13 |
| "IMDS gives you instance credentials" | **IMDSv2** (session-token-required) is the default on new launches and should be *enforced* — IMDSv1 is the classic SSRF-to-credentials path. 📌 Verify |

---

### 4.2 Lambda

**Mental model**

- Lambda gives you an **execution environment**, not a container you own. Its life is `INIT → INVOKE → (freeze) → INVOKE → … → SHUTDOWN`. Everything about cold starts, connection reuse and background work follows from that one sentence.
- **Between invocations the environment is frozen, not running.** A `setTimeout` or an un-awaited promise doesn't progress after you return — it may resume on the next invocation, in the wrong request's context, or never.
- **Concurrency is the unit of scale, not requests.** `concurrency ≈ requests/sec × avg duration`. Every capacity and cost conversation starts there.
- **Memory is the only performance dial** — CPU (and network) scale with it. A 256 MB function is often *more expensive* than a 1024 MB one because it runs four times as long.
- **Three invocation models, three failure behaviours:** synchronous (caller handles the error), asynchronous (Lambda retries twice, then DLQ/destination), and event source mappings (the poller owns retries and ordering).

---

**Q9 🔴 Walk me through a cold start, and four ways you'd cut it.**
<details><summary>Answer</summary>

- **30-sec answer:** A cold start happens when there's no warm execution environment to take the request, so Lambda has to create one: download the code, start the runtime, and run my module-level initialisation — imports, SDK client construction, config fetches — before the handler is called. That init code is the part I actually control. The four levers I use are: bundle smaller with esbuild, only import what I need and lazy-load the rest, do init once outside the handler, and where latency really matters, provisioned concurrency.
- **Deep dive:** Breaking it down: there's AWS-side time (fetching and unpacking code, starting the runtime), which I influence mainly through package size, and there's my **INIT phase**, which is usually the dominant term in a badly-built Node function. The big wins in Node specifically: **bundle with esbuild** so you ship one minified file instead of a `node_modules` tree — this is often the single biggest improvement; **import granularly** — `@aws-sdk/client-dynamodb` not `aws-sdk`, and only the commands you use, since SDK v3's modular clients exist precisely for this; **lazy-require** heavy dependencies that only some code paths need; and **construct SDK clients at module scope** so they're reused across warm invocations. Beyond code: **arm64/Graviton** typically gives better price-performance, and **provisioned concurrency** keeps N environments initialised and warm, which eliminates the init cost for those N — at a price, since you're paying for idle. For traffic with a known shape, I'd put Application Auto Scaling on provisioned concurrency rather than a flat number. **SnapStart** takes a snapshot of an initialised environment and restores from it — 📌 **Verify runtime support before quoting this; it launched for Java and later added Python and .NET; do not claim Node.js support unless you've checked.**
- **Likely follow-ups:**
  - *"When is provisioned concurrency the wrong answer?"* — When cold starts are rare or the workload is asynchronous. You're paying continuously to fix a p99 on an event pipeline nobody is waiting on.
  - *"Does a VPC still make cold starts terrible?"* — That was the **old** answer. Hyperplane ENIs (2019) moved ENI setup out of the per-invocation path; VPC cold-start overhead is now small. Saying "VPC adds 10 seconds" dates you.
  - *"How do you measure it?"* — CloudWatch Logs Insights on `@initDuration` (§4.11), and the `Init Duration` line in the REPORT record.
- **Trap / red flag:** "I use a CloudWatch Events rule to ping the function every 5 minutes." Warming pings are a stale hack — they don't scale past one environment, they cost invocations, and provisioned concurrency is the supported answer. Mention it only to dismiss it.
- **My hook:** Vkonnect EC2 → Lambda — cold starts were one of the two things that actually bit during the migration (the other was connections). `[Fill in: what you did — bundling? memory bump? what the p95 went to.]`

</details>

**Q10 🔴 Reserved vs provisioned concurrency — and what happens when you're throttled?**
<details><summary>Answer</summary>

- **30-sec answer:** They sound similar and do opposite things. **Reserved concurrency** is a *cap and a guarantee*: it carves out N of the account's concurrency for this function, so the function can never exceed N and nothing else can steal those N from it. **Provisioned concurrency** is *pre-warmed capacity*: N environments already initialised, so requests up to N don't pay a cold start. Reserved is about protecting the blast radius; provisioned is about latency.
- **Deep dive:** The account has a regional concurrent-execution quota — **1,000 by default**, raisable on request. Unreserved concurrency is shared, so one runaway function can starve every other function in the account; reserved concurrency is how I stop that. I also use it as a deliberate throttle — for example capping the concurrency of a function that writes to RDS so I don't exhaust database connections (§4.7), or setting it to **zero** as a kill switch to stop a misbehaving consumer without deleting anything. When you exceed available concurrency: **synchronous** invocations get a `429 TooManyRequestsException` and the caller sees it (API Gateway surfaces 500/502 unless you handle it); **asynchronous** invocations are retried internally with backoff for up to about 6 hours before going to the DLQ/destination; **SQS event source mappings** just leave the messages on the queue and the poller backs off, which is why SQS in front of Lambda is such a good shock absorber. The metrics are `Throttles`, `ConcurrentExecutions` and `ClaimedAccountConcurrency`. 📌 Verify current metric names and the default quota.
- **Likely follow-ups:**
  - *"How fast does Lambda scale up?"* — Each function scales independently now, in steps of 1,000 concurrent executions per 10 seconds, up to the account limit. This **replaced** the older account-wide burst-limit model (500–3000 initial burst plus 500/minute). 📌 Verify — this is the most commonly out-of-date Lambda fact in interviews.
  - *"Reserved concurrency of 0?"* — Kill switch.
- **Trap / red flag:** Saying reserved concurrency pre-warms anything. It doesn't; it's purely an allocation.
- **My hook:** UTEC — reserved concurrency on the OpenSearch indexing consumer so a burst of changes couldn't overwhelm the cluster with `429`s (§4.9).

</details>

**Q11 🔴 How does Lambda handle a partially failed SQS batch?**
<details><summary>Answer</summary>

- **30-sec answer:** By default, if the handler throws, the **entire batch** goes back on the queue and every message is retried — including the ones that already succeeded, which is how you get duplicate side effects. The fix is **partial batch response**: set `ReportBatchItemFailures` on the event source mapping and return `{ batchItemFailures: [{ itemIdentifier: messageId }] }` listing only the ones that failed. Lambda deletes the rest and only those are redelivered.
- **Deep dive:** Three things have to be true for this to work. (1) The function must return that shape **and not throw** — if it throws, the whole batch is retried regardless of what you were about to return. (2) The **visibility timeout** on the queue must be comfortably larger than the function timeout — the usual guidance is at least six times, because the poller may be holding messages while the function runs, and a too-short visibility timeout means messages reappear while you're still processing them, which is a duplicate-processing generator. (3) You still need a **DLQ with a `maxReceiveCount` redrive policy** so a permanently-bad message leaves the queue instead of cycling forever. For **FIFO** queues the semantics differ: failures stop processing for that **message group** to preserve order, and returning partial failures means everything after the failed message in that group is retried too — which is correct, but it means a poison message blocks its group (§4.16 D11). I also set **maximum concurrency** on the event source mapping when the downstream is the bottleneck — it limits concurrent invocations from that queue without reserving account concurrency.
- **Likely follow-ups:**
  - *"So messages can still be processed twice?"* — Yes. SQS standard is **at-least-once**. Partial batch response reduces duplicates; it doesn't eliminate them. Consumers must be idempotent (Q40).
  - *"Batch size vs latency?"* — Bigger batches are more efficient but increase the blast radius of a failure and the time-to-first-processing. A batching window trades latency for fewer invocations.
  - *"What if processing legitimately takes longer than the visibility timeout?"* — Extend it per-message with `ChangeMessageVisibility`, or redesign so the unit of work is smaller.
- **Trap / red flag:** Saying "SQS guarantees exactly-once." Only FIFO queues offer deduplication, and only within a 5-minute dedup window — that is not the same as exactly-once processing.
- **My hook:** UTEC OpenSearch CDC — MySQL → SQS → Lambda → OpenSearch. Indexing is naturally idempotent because I index by document ID, so a replay overwrites rather than duplicates. That's a design choice worth stating out loud: **I made the consumer idempotent by using a deterministic document ID instead of trying to make delivery exactly-once.**

</details>

**Q12 🔴 Compare SQS, Kinesis and DynamoDB Streams as Lambda event sources.**
<details><summary>Answer</summary>

- **30-sec answer:** SQS is a **queue**: messages are consumed and deleted, there's no ordering in standard queues, and scale comes from more consumers. Kinesis and DynamoDB Streams are **logs**: records stay for a retention period, ordering is guaranteed *per shard*, consumers checkpoint a position, and multiple independent consumers can read the same data. The practical consequence is the failure mode — a bad message in SQS affects one message; a bad record in a shard blocks that shard until you handle it.

| | SQS | Kinesis Data Streams | DynamoDB Streams |
|---|---|---|---|
| Model | Queue, delete on ack | Log with retention | Log with retention (change capture) |
| Ordering | None (standard) / per group (FIFO) | Per shard, by partition key | Per partition key |
| Replay | No — gone once deleted | Yes, within retention | Within 24 h 📌 |
| Multiple consumers | Each message to one consumer | Many, independently | Limited 📌 |
| Scaling knob | More concurrency | Shard count (or on-demand) | Managed |
| Poison record | Affects one message → DLQ | **Blocks the shard** until bisect/retry limits | Same |
| Retention | Up to 14 days | Up to 365 days 📌 | 24 h 📌 |

- **Deep dive:** For stream sources the event source mapping options that matter are: **`BisectBatchOnFunctionError`** — on failure, split the batch in half and retry each half, binary-searching down to the single bad record; **`MaximumRetryAttempts`** and **`MaximumRecordAgeInSeconds`** so a poison record eventually gets discarded rather than blocking forever; **`DestinationConfig` / on-failure destination** so the discarded record lands somewhere you can inspect (an SQS DLQ gets the *metadata*, not the record body, which surprises people — you use it to find and replay from the stream); and **`ParallelizationFactor`**, which lets up to 10 concurrent invocations process a single shard while preserving per-partition-key order. Without those, the default behaviour is retry-until-it-expires, and `IteratorAge` climbing is your first symptom.
- **Likely follow-ups:**
  - *"Why would you pick Kinesis over SQS?"* — Ordering per key, replay, and fan-out to several independent consumers. Telemetry is the canonical case: one stream feeding a hot store, an archiver and an alerting consumer, each with its own position.
  - *"Why SQS over Kinesis?"* — Simplicity, per-message failure isolation, no shard management, and scaling that doesn't require capacity planning.
- **Trap / red flag:** Saying "Kinesis scales automatically" without qualifying — provisioned mode does not; on-demand does, within limits. 📌 Verify current on-demand scaling behaviour.
- **My hook:** ✅ SQS and DynamoDB Streams — UTEC CDC pipeline. ❌ Kinesis is the named gap; use the bridge in §3.4 and the lab in §4.17(b).

</details>

**Q13 🔴 A Lambda writes to DynamoDB and sends an email. It's invoked twice for the same event. What do you do?**
<details><summary>Answer</summary>

- **30-sec answer:** Assume it *will* be invoked twice — every AWS event source is at-least-once — and make the handler idempotent. For the DynamoDB write, use a **conditional write** so the second attempt is a no-op. For the email, which is a non-idempotent external side effect, I need an idempotency record: derive a key from the event, claim it with a conditional `PutItem`, and if the claim fails because a record already exists, skip the send.
- **Deep dive:** The pattern I'd write: a DynamoDB table with the idempotency key as the partition key, a status field, the response payload and a TTL. On entry, `PutItem` with `ConditionExpression: 'attribute_not_exists(pk)'`. If that succeeds I'm the first — do the work, then update the record to `COMPLETED` with the result. If it fails with `ConditionalCheckFailedException`, I read the existing record: if it's `COMPLETED` I return the stored response; if it's `IN_PROGRESS` I either throw so the message is retried later or wait, depending on whether the caller is synchronous. The TTL stops the table growing forever. **Powertools for AWS Lambda (TypeScript)** implements exactly this as the `idempotent` decorator/wrapper over a DynamoDB persistence store, and I'd use it rather than hand-roll — it handles the in-progress race, the expiry and the payload hash. The key choice matters: for SQS use a business key (order ID, machine ID + timestamp), **not** the SQS `messageId`, because a genuine retry of the same business event may arrive with a new message ID.
- **Likely follow-ups:**
  - *"Where do the duplicates come from?"* — SQS at-least-once redelivery, async Lambda retries, a visibility timeout that fired mid-processing, or the producer retrying after a timeout where the request actually succeeded.
  - *"Can't you use a FIFO queue's deduplication?"* — Only within a 5-minute window and only for identical bodies. Useful, not sufficient.
  - *"What about ordering guarantees plus idempotency?"* — Different problems. Idempotency handles repeats; ordering needs a FIFO group or a stream partition key.
- **Trap / red flag:** "I'll check if the row exists first, then insert." That's a read-then-write race. Use a conditional write; that's what they're for.
- **My hook:** UTEC — indexing by deterministic document ID made the OpenSearch consumer naturally idempotent. For the notification engine, `[fill in: how you avoided sending duplicate notifications — dedupe key? state flag?]`.

</details>

**Q14 🔴 How do you pick a Lambda's memory setting?**
<details><summary>Answer</summary>

- **30-sec answer:** I don't guess — I measure. Memory and CPU are coupled: more memory means proportionally more CPU and network, so for anything CPU-bound raising memory often *reduces* cost because duration falls faster than the per-ms price rises. I run **AWS Lambda Power Tuning** (a Step Functions state machine that invokes the function across memory settings and plots cost against duration) and pick from the curve.
- **Deep dive:** Memory ranges from **128 MB to 10,240 MB**, and you're billed for GB-seconds plus a per-request charge. 📌 Verify the current vCPU crossover point — roughly, you get one full vCPU somewhere near 1.8 GB, and more than one above that, which matters because a single-threaded Node handler can't use the second core for its own JavaScript, but *can* benefit for garbage collection and for anything in the libuv thread pool (§6.1). The counter-intuitive case: a function doing JSON parsing and crypto at 128 MB may cost more than at 1024 MB. The case where more memory doesn't help: a function that spends 900 ms waiting on a database — you're paying for idle wall-clock time, and the fix is the database or concurrency, not memory. Also consider **arm64/Graviton**, which is typically cheaper per GB-second and often faster for Node workloads — the migration is usually just a runtime-architecture flag plus rebuilding any native dependencies. 📌 Verify current pricing delta.
- **Likely follow-ups:**
  - *"Where does that leave the timeout?"* — Set it to slightly above realistic p99, not the 15-minute maximum. A too-generous timeout turns a hung downstream call into 15 minutes of billing per invocation and delays your alarm.
  - *"What would you monitor?"* — `Duration` p95/p99, `MaxMemoryUsed` from the REPORT line, and cost per invocation.
- **Trap / red flag:** "I set everything to 128 MB to save money." It's the single most common Lambda cost mistake.
- **My hook:** No direct story → bridge: *"On Vkonnect I sized by trial during the migration; the disciplined version is Power Tuning, which I'd run on any function with real volume."*

</details>

**Q15 🔴 Sync vs async invocation — how do errors and retries differ?**
<details><summary>Answer</summary>

- **30-sec answer:** **Synchronous** (API Gateway, ALB, SDK `Invoke`): the caller waits, gets the response or the error, and **Lambda does not retry** — retrying is the caller's decision. **Asynchronous** (S3 events, SNS, EventBridge, `Invoke` with `Event`): Lambda takes the event into an internal queue, returns `202` immediately, and on failure **retries twice** with delays, then sends the event to a **dead-letter queue or an on-failure destination**. **Event source mappings** (SQS, Kinesis, DynamoDB Streams) are a third model where a Lambda-managed poller reads the source and the source's semantics govern retries.
- **Deep dive:** For async I strongly prefer **destinations** over the older DLQ: `OnFailure` *and* `OnSuccess` destinations can be SQS, SNS, EventBridge or another Lambda, and the payload includes the original event plus the response/error context — a DLQ only gets the event, so you lose the reason. You can also tune `MaximumRetryAttempts` (0–2) and `MaximumEventAge` on the async config. The subtle one: if the function is **throttled** rather than erroring, async invocations are retried for up to ~6 hours, so a throttled async workload looks like silence followed by a flood, not like errors. 📌 Verify the current retry window.
- **Likely follow-ups:**
  - *"Where does SNS → Lambda fit?"* — Async invocation, so Lambda's own retry policy applies; but SNS *also* has its own delivery retry policy before that. Two retry layers stacked.
  - *"Why is a DLQ not enough?"* — You get the event but not the error. Destinations give you both.
- **Trap / red flag:** Saying "Lambda always retries three times." Only async does, and it's two retries (three attempts).
- **My hook:** UTEC notification engine — `[fill in: async invocation? DLQ or destination? what you did with the failures]`.

</details>

**Q16 🟠 Lambda in a VPC — when, and what does it cost you?**
<details><summary>Answer</summary>

- **30-sec answer:** Put a Lambda in a VPC only when it must reach something private — RDS, ElastiCache, an internal ALB, a VPC-only OpenSearch domain. It is **not** a security upgrade by itself; a Lambda outside a VPC still runs in an AWS-managed isolated environment and still needs IAM to reach anything. The cost is that a VPC Lambda has **no route to the internet by default**, so calls to public AWS APIs or third parties fail with a timeout, not an error, until you add a NAT Gateway or VPC endpoints.
- **Deep dive:** Since 2019 Lambda uses **Hyperplane ENIs**: ENIs are created and shared per unique subnet + security group combination rather than per concurrent execution, which removed both the ENI-exhaustion problem and most of the VPC cold-start penalty. The two things that still bite: (1) **egress** — you need a NAT Gateway in each AZ (which costs an hourly charge plus per-GB processing and becomes a real bill at telemetry volumes), or **VPC endpoints**: a *gateway* endpoint for S3 and DynamoDB, which is free, and *interface* endpoints (PrivateLink) for everything else, which cost per hour per AZ plus per GB but keep traffic off NAT. For a Lambda that only talks to DynamoDB and S3, gateway endpoints mean **no NAT at all** — that's the design I'd push. (2) **Subnet IP space** — use private subnets across at least two AZs with enough addresses.
- **Likely follow-ups:**
  - *"The function times out calling an external API. First check?"* — §4.16 D7: is it in a VPC, is it in a private subnet, is there a NAT, is there a route, is the security group's egress open, does the NACL allow return traffic.
  - *"Gateway vs interface endpoint?"* — Gateway: S3 and DynamoDB only, route-table based, free. Interface: an ENI in your subnet with a private DNS name, costs money, works for most services.
- **Trap / red flag:** "I put my Lambdas in a VPC for security." Unless they need private resources, you've added failure modes and cost for nothing.
- **My hook:** UTEC — OpenSearch and MySQL access patterns. `[Fill in: were the Lambdas VPC-attached? NAT or endpoints? This is a great detail to have ready.]`

</details>

**Q17 🟠 Versions, aliases and safe deployment.**
<details><summary>Answer</summary>

- **30-sec answer:** `$LATEST` is mutable and shouldn't be what production points at. Publishing a **version** freezes the code and configuration immutably. An **alias** is a named pointer to a version — `prod`, `staging` — and it's what triggers and API Gateway integrations should reference, so a deploy is just moving the pointer. Aliases support **weighted routing**, so I can send 10% of traffic to the new version and the rest to the old one.
- **Deep dive:** The production pattern is alias weighting driven by **CodeDeploy**, which supports canary (`Canary10Percent5Minutes`) and linear (`Linear10PercentEvery1Minute`) strategies with **automatic rollback on a CloudWatch alarm**. That's the part that matters: a canary with no alarm attached is just a slower way to break production. I'd wire the alarm to the function's `Errors` metric and to a business-level metric if there is one. SAM and CDK both generate this. The gotcha is that **provisioned concurrency is configured per version or alias**, so a new version starts cold unless you provision it before shifting traffic, and weighted aliases with provisioned concurrency need the provisioning on both sides during the shift.
- **Likely follow-ups:**
  - *"How do you roll back?"* — Point the alias at the previous version. Seconds, no rebuild.
  - *"What about the database?"* — Code rollback is easy; schema rollback isn't. Expand/contract migrations (§4.7) so old and new code both work against the intermediate schema.
- **Trap / red flag:** Wiring API Gateway directly to `$LATEST` and then deploying during business hours.
- **My hook:** Vkonnect — zero-downtime deploys were an explicit goal of the Lambda migration. `[Fill in: aliases? CodeDeploy canaries? or just SAM deploys?]`

</details>

**Q18 🟠 Layers vs bundling vs container images.**
<details><summary>Answer</summary>

- **30-sec answer:** For Node/TypeScript I **bundle with esbuild** by default — one small artifact, fastest cold start, dependencies versioned with the code, reproducible. **Layers** I use for genuinely shared, rarely-changing things — an extension like the Parameters and Secrets extension, or a native binary — not as a way to share application code, because a layer becomes a hidden coupling nobody can see in the function's repo. **Container images** when the artifact is genuinely large (up to 10 GB, versus the 250 MB unzipped limit for zip deployments 📌) or the team's tooling is container-first and consistency with ECS matters more than cold start.
- **Deep dive:** The layer anti-pattern is real: a "common" layer shared by 40 functions means bumping it redeploys nothing, but changes behaviour everywhere at once with no per-function test. Version pinning helps but you've reinvented a package registry, worse. If you want shared code, publish an internal npm package. On image-based functions, cold start is generally competitive because Lambda caches and lazily loads image layers, but the build/push loop is slower and you own base-image patching. 📌 Verify current size limits.
- **Likely follow-ups:** *"ESM or CommonJS?"* — §6.6; ESM works on modern runtimes and enables top-level await for init, but check bundling and any CJS-only dependency.
- **Trap / red flag:** Shipping the whole `node_modules` in a zip and then complaining about cold starts.
- **My hook:** `[Fill in: how the 245+ Vkonnect Lambdas were packaged — SAM with per-function zips? A shared layer? This is a good concrete detail.]`

</details>

**Q19 🟠 Anti-patterns: what would you refuse to build with Lambda?**
<details><summary>Answer</summary>

- **30-sec answer:** Three things. **Synchronous Lambda-to-Lambda chains** — you pay twice for the same wall-clock time, you inherit the sum of the timeouts, and you've built a distributed monolith with no backpressure; put a queue or Step Functions between them. **Recursive invocation** — a function writing to the bucket or queue that triggers it, which is an unbounded bill (Lambda now detects and stops some recursive loops 📌, but don't rely on it). And **long-running or steadily-high-throughput compute** — past the 15-minute limit, or at a duty cycle where Fargate is simply cheaper.
- **Deep dive:** The fourth I'd add is **Lambda in front of a relational database at high concurrency** without RDS Proxy (§4.7). On the "Lambda-lith vs function-per-route" debate: a single function handling all routes via an embedded Express/Fastify app is easier to develop, test locally and share code in, and has fewer cold starts because traffic keeps one pool of environments warm — but you lose per-route IAM scoping, per-route concurrency limits and per-route metrics, and the bundle is bigger so the cold start that does happen is worse. Function-per-route gives least privilege and surgical scaling at the cost of operational sprawl. My honest position: **function-per-route for anything with distinct permissions or distinct scaling behaviour, a shared function for a cluster of trivial CRUD routes on the same table.** Absolutism in either direction is the wrong answer.
- **Likely follow-ups:** *"You mentioned 245+ Lambdas — isn't that sprawl?"* — Answer honestly: it's the cost of the per-function model, and it's paid in IaC discipline, consistent naming, shared tooling and dashboards. §4.12.
- **Trap / red flag:** "Serverless is always cheaper." At sustained high utilisation it isn't, and saying so shows you've only read the marketing.
- **My hook:** Vkonnect — the 245+ Lambda estate is a genuine talking point *and* a genuine trade-off. Own both halves.

</details>

**Q20 🟠 Node.js specifics inside Lambda — what survives between invocations?**
<details><summary>Answer</summary>

- **30-sec answer:** Everything at module scope survives: SDK clients, database connection pools, cached config, and — importantly — any global mutable state, which is a bug waiting to happen. What does *not* reliably survive is anything still in flight when you return: the environment is **frozen**, so an un-awaited promise or a pending `setTimeout` is paused and may resume during a *later, unrelated* invocation.
- **Deep dive:** Practical rules I follow: construct SDK clients **once at module scope** — creating a `DynamoDBClient` per invocation re-does credential resolution and TLS handshakes. Cache config and secrets at module scope **with a TTL**. Never store per-request state in a module-level variable — under concurrency you're fine (each environment is single-request), but across invocations in the same environment you'll leak one user's data into another's response, which is the worst class of bug. Always `await` everything you start, or explicitly fire-and-forget with a written comment explaining why. On **keep-alive**: TCP connection reuse to AWS endpoints is a real latency win, and AWS SDK v3's Node HTTP handler enables keep-alive by default — the old `AWS_NODEJS_CONNECTION_REUSE_ENABLED=1` environment variable was a v2-era fix. 📌 Verify for the SDK version you're on.
- **Likely follow-ups:**
  - *"What's `context.callbackWaitsForEmptyEventLoop`?"* — A callback-style-handler flag; setting it `false` lets the function return without waiting for the event loop to drain. With `async` handlers the promise resolution ends the invocation. Knowing this is a good signal you've actually dealt with hanging Lambdas.
  - *"Why did my function return but the work didn't happen?"* — Un-awaited promise, frozen environment.
- **Trap / red flag:** Opening a new database connection inside the handler on every invocation.
- **My hook:** UTEC — the **stale-connection bug**: Lambda reused a pooled MySQL connection that the server had already timed out, producing intermittent errors. Fixed with a health check before reuse and handling the "server has gone away" error with reconnect. That's a genuinely good story — it proves you understand the frozen-environment model from the wrong side of an incident.

</details>

**Q21 🟢 What does Powertools for AWS Lambda give you that you'd otherwise hand-roll?**
<details><summary>Answer</summary>

- **30-sec answer:** Three things I'd otherwise build badly: a **Logger** that emits structured JSON with the request ID and cold-start flag injected automatically, a **Tracer** that wraps the handler and SDK clients for X-Ray without manual segments, and **Metrics** using CloudWatch **Embedded Metric Format**, so metrics are emitted as part of the log line instead of a blocking `PutMetricData` API call. Plus **idempotency** (Q13), **parameters** with TTL caching (Q5), and **batch processing** helpers that implement partial batch response correctly.
- **Deep dive:** EMF is the non-obvious win: `PutMetricData` is a network call in your request path with its own throttling limits; EMF writes a specially-structured log line and CloudWatch extracts the metric asynchronously, so custom metrics cost you nothing in latency and come with the dimensions you choose. The batch-processing utility matters because hand-written partial batch response is easy to get subtly wrong — particularly the "don't throw" rule from Q11.
- **Likely follow-ups:** *"What do you log?"* — §4.11: structured JSON, a correlation ID propagated end to end, never PII or tokens.
- **Trap / red flag:** `console.log` of whole event objects. At telemetry volume that's a CloudWatch Logs bill that will get noticed, and it's where PII leaks into logs.
- **My hook:** No direct Powertools story → bridge: *"I've built the pieces by hand — structured logging and request IDs on UTEC — and Powertools is the version I'd adopt rather than re-implement."*

</details>

**Q22 🟢 Explain the Lambda execution environment lifecycle, including extensions.**
<details><summary>Answer</summary>

- **30-sec answer:** Three phases. **INIT**: the runtime starts, extensions register, and my module-level code runs — this is the cold-start cost and it gets a CPU boost. **INVOKE**: the handler runs, once per event, and between events the environment is **frozen** — clocks stop for your code, background work pauses. **SHUTDOWN**: when the environment is reclaimed, the runtime gets a signal and extensions get a short window to flush. Your handler is not called during shutdown, which is why you can't rely on a shutdown hook to flush application buffers.
- **Deep dive:** Extensions run as separate processes in the same environment and hook the lifecycle — that's how the Parameters and Secrets extension keeps a local cache, and how log-forwarding extensions ship logs to a third party via the Telemetry API without the function doing it. The freeze/thaw behaviour is also why **background flushing is dangerous**: a metrics buffer flushed on a timer may sit frozen for minutes and then flush stale data, or never flush if the environment is reclaimed. Emit synchronously (EMF via stdout) or flush before returning.
- **Likely follow-ups:** *"How long does a warm environment live?"* — Not documented and not guaranteed; treat it as "minutes, maybe". Never build correctness on it.
- **Trap / red flag:** Treating warm state as a cache with guaranteed lifetime. It's a best-effort optimisation.
- **My hook:** Ties to the UTEC stale-connection bug (Q20) — the freeze/thaw model made a connection look alive when it wasn't.

</details>

**Snippet — a correct SQS partial-batch handler in TypeScript (SDK v3):**

```ts
import type { SQSEvent, SQSBatchResponse, SQSBatchItemFailure } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

// Module scope: created once per execution environment, reused across warm invokes.
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true },
});
const TABLE = process.env.TABLE_NAME!;

interface Reading { machineId: string; recordedAt: string; fuelPct: number; }

export const handler = async (event: SQSEvent): Promise<SQSBatchResponse> => {
  const batchItemFailures: SQSBatchItemFailure[] = [];

  // Sequential is fine for small batches; use a concurrency limiter (§11.2) for large ones.
  for (const record of event.Records) {
    try {
      const reading = JSON.parse(record.body) as Reading;
      await ddb.send(new PutCommand({
        TableName: TABLE,
        Item: {
          pk: `MACHINE#${reading.machineId}`,
          sk: `READING#${reading.recordedAt}`,
          ...reading,
        },
        // Idempotent: a redelivered record cannot create a second item.
        ConditionExpression: 'attribute_not_exists(pk) AND attribute_not_exists(sk)',
      }));
    } catch (err: unknown) {
      if ((err as { name?: string }).name === 'ConditionalCheckFailedException') {
        continue; // already processed — success, not a failure
      }
      console.error(JSON.stringify({ msg: 'record failed', messageId: record.messageId, err: String(err) }));
      batchItemFailures.push({ itemIdentifier: record.messageId });
    }
  }

  // CRITICAL: return, never throw. Throwing retries the WHOLE batch.
  return { batchItemFailures };
};
```

**Gotchas & old-vs-current — Lambda**

| Interviewers still say | Current reality |
|---|---|
| "VPC Lambdas have 10-second cold starts" | Fixed in 2019 by Hyperplane ENIs. VPC overhead is now small. 📌 |
| "Burst is 500–3000, then 500/minute" | Replaced: **each function** scales +1,000 concurrency per 10 seconds, independent of others. 📌 **Verify — most-often-stale Lambda fact** |
| "Set `AWS_NODEJS_CONNECTION_REUSE_ENABLED=1`" | An SDK **v2** fix. v3's Node handler keeps connections alive by default. 📌 |
| "Use a warmer to ping every 5 minutes" | Provisioned concurrency is the supported answer |
| "Lambda payload limit is 6 MB" | 6 MB **synchronous** (request *and* response), **256 KB asynchronous**. Response streaming raises the response ceiling for streaming-enabled functions. 📌 |
| "Lambda can't do more than 15 minutes" | Still true — and still the right reason to reach for Fargate or Step Functions |
| "SnapStart fixes Node cold starts" | 📌 **Do not claim this.** Verify runtime support before mentioning it |

---

### 4.3 API Gateway (+ ALB, AppSync)

**Mental model**

- API Gateway is a **managed front door**: auth, throttling, validation, transformation and routing, so your compute doesn't do any of that.
- **Three flavours.** REST API = the full feature set, highest price. HTTP API = a cheaper, faster subset built later, missing some REST features. WebSocket API = bidirectional, for push.
- The **integration timeout is the hard wall** that shapes your architecture. Anything slower than it becomes an async pattern — you don't get to argue with it.
- **Authorizers run before your Lambda**, so an unauthenticated request never costs you an invocation. Cache them.
- **Throttling is layered**: account → stage → method → usage plan. The one that rejects first is the one that matters.

---

**Q23 🔴 REST API vs HTTP API — how do you choose?**
<details><summary>Answer</summary>

- **30-sec answer:** HTTP API by default for a new Lambda-backed JSON API: it's substantially cheaper, lower latency, and has native JWT authorizers and simpler CORS. I move to REST API when I need something it doesn't have — request/response mapping templates, request validation models, API keys with usage plans, WAF integration, caching, private APIs via VPC endpoints, or direct AWS service integrations beyond the basics.

| | REST API | HTTP API |
|---|---|---|
| Cost | Higher | Roughly 60–70% cheaper 📌 |
| Latency overhead | Higher | Lower |
| Authorizers | Lambda (token/request), Cognito, IAM | **JWT (native)**, Lambda, IAM |
| Request validation | ✅ models + validators | ❌ do it in code |
| Mapping templates (VTL) | ✅ | ❌ |
| API keys / usage plans | ✅ | ❌ 📌 |
| WAF | ✅ | ❌ 📌 |
| Caching | ✅ | ❌ |
| Private (VPC endpoint) | ✅ | ❌ 📌 |
| Direct service integrations | ✅ (many) | ✅ (subset) |
| Timeout | 29 s default, **raisable** 📌 | 30 s max 📌 |

- **Deep dive:** The decision usually turns on **WAF and API keys**, which is the pair that most often forces REST. If you're building a public partner-facing API where you meter per-customer usage — a plausible shape for a machine-data developer API — you want usage plans, and that means REST. If it's an internal service behind Cognito, HTTP API. The cost difference is real at volume: at telemetry rates it is not a rounding error.
- **Likely follow-ups:**
  - *"When would you use an ALB instead?"* — Q29.
  - *"Can you migrate between them?"* — Not in place. They're different resources with different config models, so treat the choice as semi-permanent.
- **Trap / red flag:** Saying "HTTP API is just the new version of REST API." It's a different product with a deliberately smaller feature set; the naming is unfortunate.
- **My hook:** Vkonnect — API Gateway with custom JWT authorizers in front of migrated Express routes.

</details>

**Q24 🔴 What's the API Gateway timeout, and what do you do when work takes longer?**
<details><summary>Answer</summary>

- **30-sec answer:** Classically **29 seconds** for REST and HTTP APIs, and for a long time it was a hard ceiling. 📌 **Verify:** AWS later allowed the REST API integration timeout to be *raised* beyond 29 s for regional APIs via a quota increase; HTTP APIs remain capped at 30 s. Either way, I don't design synchronous request/response around slow work — I treat anything over a couple of seconds as a candidate for an async pattern.
- **Deep dive:** The pattern I use is **accept-and-poll**: the API validates the request, writes a job record with status `PENDING`, puts a message on a queue or starts a Step Functions execution, and returns **`202 Accepted`** with a `Location` header pointing at a status resource. The client polls `GET /jobs/{id}` — or, if the UX needs push, I use a **WebSocket API** or AppSync subscriptions to notify on completion. A refinement worth mentioning is **storage-first**: have API Gateway write directly to SQS or DynamoDB via a service integration with no Lambda in the path, so an ingestion endpoint can't lose data to a Lambda throttle or a code bug — the request is durable before any of my code runs. For a telemetry ingest endpoint that's the design I'd argue for.
- **Likely follow-ups:**
  - *"What does the client see if the backend exceeds the timeout?"* — **504 Gateway Timeout**. Compare with 502, which means the integration returned something malformed (§4.16 D4).
  - *"How does the client know the job finished?"* — Polling with a sensible interval and a cap, or WebSocket/AppSync push, or a webhook.
  - *"What about Lambda's 15 minutes?"* — Different limit, same conclusion: past it, use Step Functions or Fargate.
- **Trap / red flag:** Quoting "29 seconds, it's a hard limit, nothing can be done" as though it were still 2020 — and equally, claiming you can raise it without flagging that it's regional-REST-only and quota-gated. 📌
- **My hook:** UTEC data-sync tooling — a full re-index is minutes-to-hours of work; it has to be a job you kick off and track, never a synchronous request.

</details>

**Q25 🔴 Compare the authorizer options.**
<details><summary>Answer</summary>

- **30-sec answer:** Four. **IAM/SigV4** — the caller signs with AWS credentials; ideal for service-to-service and internal tooling, no token handling at all. **Cognito authorizer** (REST) / **JWT authorizer** (HTTP API) — API Gateway validates the JWT signature, issuer, expiry and scopes for me, zero code. **Lambda authorizer** — my own function returns an IAM policy; use it when authorization needs a lookup (tenant membership, feature flags, a non-Cognito IdP). **None** — public endpoints, which then need throttling and WAF to stay safe.
- **Deep dive:** Lambda authorizers come in two shapes: **token** (just the `Authorization` header, cacheable by token value) and **request** (headers, query string, path, context — cacheable by whichever of those you nominate). Caching is the thing people miss: without it you invoke the authorizer on *every* request, doubling invocations and adding latency; with a TTL of a few minutes you cut that enormously. The trade-off is revocation latency — a user removed from a tenant stays authorized until the cache expires. My rule: **cache the authorizer, keep the TTL short (5 minutes or less), and never cache a policy that's scoped so broadly it would matter.** Also: the policy your authorizer returns is cached against the resource ARN, so returning a wildcard resource ARN caches one decision across all methods — convenient, and occasionally exactly the bug you didn't want.
- **Likely follow-ups:**
  - *"Where do you do tenant authorization?"* — Coarse checks in the authorizer (is this token valid, which tenant), fine-grained object-level checks in the handler. BOLA cannot be delegated to the front door.
  - *"How do you pass user info to the Lambda?"* — The authorizer's `context` object arrives in the request event; that's where I put the tenant ID and role so the handler doesn't re-parse the token.
- **Trap / red flag:** Doing JWT validation inside every handler when the platform will do it for free — you pay for the invocation and you'll implement it inconsistently across 40 functions.
- **My hook:** Vkonnect — custom authorizers for JWT validation, exactly this pattern.

</details>

**Q26 🟠 How does throttling work, and how would you protect a downstream system?**
<details><summary>Answer</summary>

- **30-sec answer:** API Gateway throttles with a **token bucket** — a steady rate plus a burst allowance — applied at several levels: an account-level default per region, per-stage, per-method, and per-client through **usage plans and API keys**. When the bucket is empty the caller gets **`429 Too Many Requests`**. Behind it, I also use **reserved concurrency** on the Lambda so a flood can't consume the whole account's concurrency, and for anything write-heavy I put **SQS between the API and the work** so a spike becomes a queue depth instead of a wave of failures.
- **Deep dive:** The layered picture is worth drawing: API Gateway throttle → Lambda concurrency → downstream (DynamoDB capacity, RDS connections, OpenSearch bulk queue). Each layer needs a limit, or the layer with the least headroom becomes the failure point and it's usually the database. Usage plans are how you do per-partner quotas — a daily quota plus a rate — which is exactly what a public developer API needs. For genuinely abusive traffic, WAF rate-based rules act earlier and cheaper than API Gateway throttling because they reject before the request enters the API.
- **Likely follow-ups:**
  - *"429 vs 503?"* — 429 says "you're over your limit, back off"; include `Retry-After`. 503 says the service is unavailable. Returning the right one changes client behaviour.
  - *"How does a good client respond to 429?"* — Exponential backoff with jitter (§4.14), not an immediate retry loop.
- **Trap / red flag:** Only throttling at the edge and leaving the database unprotected. The edge limit is sized for your API; the database limit is sized for the database.
- **My hook:** UTEC — throttling and rate limiting were part of the VAPT remediation, and reserved concurrency protected the OpenSearch cluster from indexing bursts.

</details>

**Q27 🟠 Request validation and direct service integrations — why bother?**
<details><summary>Answer</summary>

- **30-sec answer:** Both remove Lambda from paths where it adds nothing. **Request validation** on a REST API rejects a malformed body against a JSON Schema model before any invocation — you don't pay for it and you don't write the same validation in 40 handlers. **Direct service integrations** let API Gateway write straight to SQS, DynamoDB, Kinesis or Step Functions with no Lambda at all — less latency, less cost, fewer failure modes.
- **Deep dive:** The strongest case is a high-volume ingest endpoint: `POST /telemetry` → API Gateway → SQS, with a mapping template building the `SendMessage` request. No cold start, no Lambda concurrency limit, no code to fail. The request is durable the moment API Gateway accepts it, and every bit of processing is downstream where it can be retried. The costs: VTL mapping templates are awkward to write and worse to test, and error handling is less expressive. So I use direct integrations for **simple, high-volume, well-specified** paths and Lambda for anything with real logic. I'd still keep schema validation at the edge and do business validation in the consumer.
- **Likely follow-ups:**
  - *"How do you test a mapping template?"* — API Gateway's test invoke, plus contract tests against a deployed stage. It's genuinely harder to test than code — that's the honest trade-off.
  - *"Validation at the edge *and* in the handler?"* — Yes. The edge stops garbage cheaply; the handler owns correctness and can't assume it's only ever called through the gateway.
- **Trap / red flag:** Claiming edge validation replaces application validation. It doesn't — never trust the front door as your only check.
- **My hook:** No direct story → bridge: *"My APIs validate with zod in the handler. For a high-volume ingest endpoint I'd push the schema check to the gateway and go storage-first into SQS."*

</details>

**Q28 🟠 CORS keeps failing. Walk me through it.**
<details><summary>Answer</summary>

- **30-sec answer:** CORS is a *browser* rule, not a server one — it's enforced by the browser based on response headers. The two things that go wrong: the **preflight `OPTIONS`** request isn't handled or doesn't return the right `Access-Control-Allow-*` headers, and **error responses** (4xx/5xx from the gateway itself, before your integration) don't carry CORS headers, so the browser reports a CORS error when the real problem is a 500.
- **Deep dive:** On HTTP APIs CORS is a config block and it's reliable. On REST APIs, "Enable CORS" generates a mock `OPTIONS` integration plus response headers, but **gateway responses** — `DEFAULT_4XX`, `DEFAULT_5XX`, `UNAUTHORIZED` — need CORS headers configured separately, or every auth failure looks like a CORS failure to the frontend team. The other classic: using `Access-Control-Allow-Origin: *` together with credentials, which the browser refuses — with credentials you must echo a specific origin, and then you must validate that origin against an allow-list server-side rather than reflecting whatever was sent.
- **Likely follow-ups:**
  - *"Why did it work in Postman?"* — Postman isn't a browser and doesn't enforce CORS. That question is a filter for whether you understand *where* the rule lives.
  - *"What triggers a preflight?"* — Non-simple methods or headers — e.g. `Authorization`, a JSON content type with a custom header. Cache it with `Access-Control-Max-Age`.
- **Trap / red flag:** "I fixed CORS by allowing `*`." On an authenticated API that's a security finding, and with credentials it doesn't even work.
- **My hook:** UTEC VAPT — CORS configuration was explicitly part of the hardening: tightened from permissive to an allow-list.

</details>

**Q29 🟠 API Gateway vs ALB vs Lambda function URLs — and where does AppSync fit?**
<details><summary>Answer</summary>

- **30-sec answer:** **API Gateway** when I want the managed front-door features — auth, throttling, usage plans, validation, stages. **ALB** when I'm already running containers, want per-request pricing that's cheaper at very high volume, or need path/host routing across a mix of ECS services and Lambdas; it gives you almost none of the API-management features. **Lambda function URLs** for a single function with a simple HTTPS endpoint — internal tooling, a webhook receiver — where I don't want an API product in front of it; note they support **response streaming**, which API Gateway doesn't. **AppSync** when the client wants GraphQL and especially when it wants **subscriptions** — managed WebSocket push without me running a connection registry.

| | API Gateway | ALB | Function URL | AppSync |
|---|---|---|---|---|
| Auth built in | ✅ rich | ⚠️ OIDC/Cognito only | ⚠️ IAM or none | ✅ Cognito/IAM/OIDC/Lambda |
| Throttling / quotas | ✅ | ❌ | ❌ (reserved concurrency only) | ✅ |
| Cost shape | Per request, higher | Hourly + LCU, cheaper at scale | Cheapest (just Lambda) | Per request + per subscription-minute |
| Streaming response | ❌ 📌 | ✅ | ✅ | n/a |
| Best for | Public/partner APIs | Container fleets, very high volume | Internal/simple | GraphQL + realtime |

- **Deep dive:** For a fleet dashboard needing live updates, the two real options are API Gateway **WebSocket** APIs (you manage connection IDs in DynamoDB and push with `PostToConnection`) or **AppSync subscriptions** (managed, and the subscription filters live in the schema). AppSync is less code; WebSocket APIs give more control and you're not adopting GraphQL just for push. §5.2 uses this decision.
- **Likely follow-ups:** *"Why is ALB cheaper at high volume?"* — LCU-based pricing amortises better than per-million-request pricing once you're at sustained high throughput. 📌 Verify with the calculator before quoting a crossover.
- **Trap / red flag:** Recommending function URLs for a public API. No throttling, no usage plans, no WAF (📌 verify) — it's not an API front door.
- **My hook:** P&G Olay — Shopify's GraphQL API, so you have real GraphQL client-side experience to reference when AppSync comes up (§6.7).

</details>

**Q30 🟢 Stages, canary releases and custom domains — how do you ship an API change safely?**
<details><summary>Answer</summary>

- **30-sec answer:** A **stage** is a deployment of the API (`dev`, `prod`) with its own variables, throttling and logging. A **custom domain** with base-path mappings decouples the URL clients use from the stage, so I can re-point without clients changing anything. For a risky change I use a **canary deployment on the stage**: a percentage of traffic goes to the new deployment with its own stage variables and its own CloudWatch metrics, and I promote or roll back based on those metrics.
- **Deep dive:** Canary at the API Gateway layer and weighted aliases at the Lambda layer (Q17) solve the same problem at different levels; I'd pick one, because running both makes attribution of a bad metric ambiguous. For breaking changes I prefer **versioning in the path** (`/v1`, `/v2`) with both live and a deprecation window, over trying to make one endpoint serve both shapes. Stage variables can point an integration at a Lambda alias, which is a neat way to tie the two together.
- **Likely follow-ups:** *"How do you deprecate a version?"* — Announce, instrument per-version usage so you know who's left, throttle it down, then remove. OWASP calls the failure here "improper inventory management" — old versions that nobody owns.
- **Trap / red flag:** Having no plan for old clients. A public machine-data API has integrators who will not migrate on your schedule.
- **My hook:** iProgrammer CI/CD — the post-deploy Postman collection is effectively an automated contract check across the API surface after every deploy, which is the gate that makes canaries meaningful.

</details>

**Snippet — API Gateway (HTTP API) + Lambda + DynamoDB + SQS with DLQ, in CDK:**

```ts
import { Duration, Stack, StackProps, RemovalPolicy } from 'aws-cdk-lib';
import { HttpApi, HttpMethod } from 'aws-cdk-lib/aws-apigatewayv2';
import { HttpLambdaIntegration } from 'aws-cdk-lib/aws-apigatewayv2-integrations';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Runtime, Architecture } from 'aws-cdk-lib/aws-lambda';
import { SqsEventSource } from 'aws-cdk-lib/aws-lambda-event-sources';
import { Queue } from 'aws-cdk-lib/aws-sqs';
import { Table, AttributeType, BillingMode } from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class IngestStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const table = new Table(this, 'Readings', {
      partitionKey: { name: 'pk', type: AttributeType.STRING },
      sortKey: { name: 'sk', type: AttributeType.STRING },
      billingMode: BillingMode.PAY_PER_REQUEST,
      pointInTimeRecovery: true,
      removalPolicy: RemovalPolicy.RETAIN, // never let a stack delete take the data
    });

    const dlq = new Queue(this, 'IngestDlq', { retentionPeriod: Duration.days(14) });

    const queue = new Queue(this, 'IngestQueue', {
      // Rule of thumb: visibility timeout >= 6x the consumer's timeout.
      visibilityTimeout: Duration.seconds(180),
      deadLetterQueue: { queue: dlq, maxReceiveCount: 5 },
    });

    const common = {
      runtime: Runtime.NODEJS_22_X,        // 📌 verify current runtimes
      architecture: Architecture.ARM_64,   // Graviton: better price/perf for Node
      bundling: { minify: true, sourceMap: true },
      timeout: Duration.seconds(30),
    };

    const api = new HttpApi(this, 'TelemetryApi');

    const enqueue = new NodejsFunction(this, 'EnqueueFn', {
      ...common,
      entry: 'src/handlers/enqueue.ts',
      environment: { QUEUE_URL: queue.queueUrl },
    });
    queue.grantSendMessages(enqueue);

    api.addRoutes({
      path: '/telemetry',
      methods: [HttpMethod.POST],
      integration: new HttpLambdaIntegration('EnqueueIntegration', enqueue),
    });

    const consumer = new NodejsFunction(this, 'ConsumerFn', {
      ...common,
      entry: 'src/handlers/consume.ts',
      environment: { TABLE_NAME: table.tableName },
      reservedConcurrentExecutions: 50, // protect the downstream, not just the account
    });
    table.grantWriteData(consumer);

    consumer.addEventSource(new SqsEventSource(queue, {
      batchSize: 10,
      maxBatchingWindow: Duration.seconds(5),
      reportBatchItemFailures: true, // pairs with the handler in §4.2
    }));
  }
}
```

**Gotchas & old-vs-current — API Gateway**

| Interviewers still say | Current reality |
|---|---|
| "29 seconds is a hard limit" | 📌 **Verify** — raisable for **regional REST** APIs via quota increase; HTTP APIs still capped ~30 s |
| "Use REST APIs, they're the standard" | HTTP APIs are cheaper and faster for most Lambda-backed JSON APIs; choose on features, not familiarity |
| "Enable CORS and you're done" | Gateway responses (4xx/5xx) need CORS headers configured separately on REST APIs |
| "API Gateway has a 10 MB payload limit" | REST API payload ~10 MB 📌; for anything larger use **presigned S3 URLs**, never the API |

---

### 4.4 Messaging & events

**Mental model**

- Four different jobs, four different services, and the interview is almost always about telling them apart: **SQS = work distribution** (one consumer per message, buffer, retries). **SNS = fan-out** (push to many subscribers, now). **EventBridge = routing** (content-based rules, decoupled producers and consumers, cross-account, replay). **Kinesis = ordered stream** (replayable log, per-shard ordering, many independent readers).
- **Everything is at-least-once.** Design consumers to be idempotent and stop trying to buy exactly-once.
- **Ordering costs throughput.** FIFO queues and stream shards both serialise per key, which is exactly why they can guarantee order.
- **A queue is a shock absorber.** It converts "we fell over during a spike" into "the queue got deeper for ten minutes".
- **Step Functions is for workflows, not messaging** — when you need state, branching, retries per step, and compensation.

---

**Q31 🔴 SQS standard vs FIFO — and when do you actually need FIFO?**
<details><summary>Answer</summary>

- **30-sec answer:** Standard queues give effectively unlimited throughput, **at-least-once** delivery and **best-effort ordering** — messages can arrive out of order and more than once. FIFO queues give strict ordering **within a message group** and deduplication within a 5-minute window, at much lower throughput. My default is standard plus an idempotent consumer, because most workloads don't actually need global ordering — they need *per-entity* ordering, which you get from the message group ID.
- **Deep dive:** The FIFO knobs: **`MessageGroupId`** is the ordering key — messages in the same group are delivered in order and only one in-flight at a time per group, while different groups process in parallel. So throughput is really "number of active groups × per-group rate", and choosing `machineId` as the group gives you per-machine ordering with fleet-wide parallelism. **`MessageDeduplicationId`** (explicit, or a content hash) suppresses duplicates for 5 minutes. Throughput: roughly **300 messages/sec per API action, 3,000 with batching**, and **high-throughput FIFO** raises that substantially. 📌 Verify current numbers — they've been raised more than once. The failure mode to name: a poison message **blocks its entire group** until it's removed (§4.16 D11), which is the price of ordering.
- **Likely follow-ups:**
  - *"Does FIFO give exactly-once?"* — Exactly-once *processing* only in the sense that dedup suppresses identical sends within 5 minutes. Across longer windows or after a consumer crash mid-work, no. Still be idempotent.
  - *"When have you genuinely needed ordering?"* — State transitions where the last write wins incorrectly if reordered — e.g. `ENGINE_ON` then `ENGINE_OFF` arriving backwards leaves the machine wrongly showing as running.
- **Trap / red flag:** Defaulting to FIFO "to be safe". You've capped throughput and introduced group-blocking to solve a problem you may not have.
- **My hook:** UTEC CDC — standard queue with idempotent indexing. If asked why not FIFO: *"OpenSearch indexing by document ID is last-write-wins, and out-of-order updates were handled with a version field rather than by serialising the whole pipeline."* `[Verify this matches what you actually did — if you didn't use a version field, say the simpler truth.]`

</details>

**Q32 🔴 How do you size a visibility timeout, and what goes wrong if you get it wrong?**
<details><summary>Answer</summary>

- **30-sec answer:** The visibility timeout is how long a message is hidden after a consumer receives it. It must be **longer than the worst-case processing time** — with Lambda the guidance is at least **six times the function timeout**, because the poller may hold a batch and retry internally. Too short and the message becomes visible again while you're still working on it, so a second consumer picks it up: duplicate processing. Too long and a genuinely failed message sits invisible for ages before anyone retries it.
- **Deep dive:** Maximum is **12 hours**. For variable-length work, call `ChangeMessageVisibility` to extend the lease as you go — a heartbeat — rather than setting a huge blanket timeout. If processing routinely approaches the timeout, that's a design smell: break the unit of work up, or move it to Step Functions where each step is separately bounded. Related settings: **message retention** (default 4 days, max 14) determines how long you have to fix a consumer outage before data is lost — I raise it to 14 days on anything important — and **long polling** (`ReceiveMessageWaitTimeSeconds` up to 20 s) which cuts empty receives and cost, and is on by default for Lambda event source mappings.
- **Likely follow-ups:**
  - *"Duplicates in the logs — first thing you check?"* — Visibility timeout versus actual p99 processing duration. It's the single most common cause. §4.16 D2.
  - *"Max message size?"* — **256 KB** 📌 verify; for larger payloads use the **extended client** pattern: store the body in S3 and send a pointer. Same pattern as the DynamoDB 400 KB limit.
- **Trap / red flag:** Leaving the default 30 seconds with a 60-second Lambda. Guaranteed duplicates.
- **My hook:** No incident story here → bridge honestly: *"I've set these from the start rather than debugging them after the fact — visibility at 6× and a DLQ with maxReceiveCount from day one."*

</details>

**Q33 🔴 Explain DLQs and redrive. What do you do with a dead letter?**
<details><summary>Answer</summary>

- **30-sec answer:** A DLQ is a second queue that messages land in after failing `maxReceiveCount` times — that's the **redrive policy** on the source queue. It stops a poison message from cycling forever and, just as importantly, turns "silent repeated failure" into a visible, alarmable number. Then I treat the DLQ as an **inbox**: alarm on `ApproximateNumberOfMessagesVisible > 0`, inspect, fix the bug, and use **redrive** to move the messages back to the source queue.
- **Deep dive:** Redrive (DLQ redrive, available in console and API) is the bit people don't know — you don't have to write a script to move messages back. What matters operationally: the DLQ's **retention should be the maximum 14 days**, because a DLQ with 4-day retention silently deletes your evidence over a long weekend. I also alarm on **queue age** (`ApproximateAgeOfOldestMessage`) rather than just depth — depth can look fine while one stuck message ages. And I'd never auto-redrive without fixing the cause first; you just re-poison the queue.
- **Likely follow-ups:**
  - *"Lambda async DLQ vs destinations?"* — Destinations carry the error context; prefer them (Q15).
  - *"DLQ for a Kinesis consumer?"* — The on-failure destination gets record *metadata*, not the body; you replay from the stream using it.
- **Trap / red flag:** Having a DLQ with no alarm on it. That's a queue nobody looks at, which is worse than no queue because it creates false confidence.
- **My hook:** `[Fill in: did the UTEC CDC pipeline have a DLQ + alarm? If yes, say so — it's a strong operational-maturity signal.]`

</details>

**Q34 🔴 SNS vs EventBridge — they both fan out. Why two?**
<details><summary>Answer</summary>

- **30-sec answer:** SNS is **pub/sub for throughput**: a topic, subscribers, very high fan-out, low latency, cheap, and message filtering on attributes. EventBridge is **an event router**: rules match on the *content* of the event, it has a schema registry, input transformers, cross-account and SaaS integrations, and — the differentiator — **archive and replay**. I use SNS when I want to notify many subscribers fast, and EventBridge when I want producers and consumers that don't know about each other, routed by content, with the ability to replay history.

| | SNS | EventBridge |
|---|---|---|
| Routing | Topic + attribute filter policies | Rules matching on the **event body** |
| Targets | SQS, Lambda, HTTP, email, SMS, Firehose | 20+ AWS services, API destinations, cross-account buses |
| Replay | ❌ | ✅ archive + replay |
| Latency | Lower | Slightly higher 📌 |
| Throughput | Very high | Lower per-bus quotas 📌 |
| Ordering | FIFO topics available | ❌ |
| Best for | Fan-out notification | Decoupled event-driven architecture |

- **Deep dive:** The classic **fan-out** pattern is SNS → multiple SQS queues, one per consumer: each consumer gets its own buffer, its own retry behaviour and its own DLQ, so a slow consumer can't affect the others. That pattern is still the right answer for a lot of systems. EventBridge's extras that earn it a place: **Pipes** (point-to-point source→enrichment→target without writing glue Lambdas), **Scheduler** (a much better cron than CloudWatch Events rules, with one-time schedules and huge scale), **input transformers** (reshape an event for a target without code), and **archive/replay** (re-run last Tuesday's events after fixing a consumer bug — worth a lot in an incident).
- **Likely follow-ups:**
  - *"SNS filtering vs EventBridge rules?"* — SNS filters on message *attributes* the publisher sets (and there's a payload-based option 📌); EventBridge matches on the event JSON itself, which means consumers can filter on data producers never thought to attribute.
  - *"Which for an internal domain-event bus?"* — EventBridge, for the routing flexibility and replay.
- **Trap / red flag:** "EventBridge is just the new CloudWatch Events." It grew from it, but the routing, buses and replay are the product now.
- **My hook:** UTEC notification engine — `[fill in: SNS topics? EventBridge rules? both?]` This is your natural fan-out story; get the detail straight.

</details>

**Q35 🔴 Kinesis Data Streams: explain shards, partition keys and ordering.**
<details><summary>Answer</summary>

- **30-sec answer:** A stream is split into **shards**, and each shard is an ordered log. The **partition key** on each record is hashed to choose the shard, so **ordering is guaranteed per shard**, which in practice means per partition key. Throughput is per shard: roughly **1 MB/s or 1,000 records/s in**, and **2 MB/s out shared across standard consumers** 📌. So capacity planning is "how many shards", and the partition key choice decides both ordering *and* whether the load spreads evenly.
- **Deep dive:** For machine telemetry the natural key is `machineId` — it gives per-machine ordering, which is what you actually need, and with many machines it distributes well. The failure is a **hot shard**: a key that gets far more traffic than the others (one very chatty machine, or worse, a constant like `"default"` or a low-cardinality key like region). Symptoms are write throttling (`ProvisionedThroughputExceededException`) on one shard while the stream looks under-utilised overall, and rising `IteratorAge` on that shard. Fixes: pick a higher-cardinality key; add a suffix to split a hot key across shards (giving up strict ordering for that key); or use **on-demand mode** which scales shards automatically — though it doesn't fix a single key that's hot, because one key still maps to one shard. **Enhanced fan-out** gives each consumer its own dedicated 2 MB/s per shard over a push model instead of sharing the 2 MB/s, at extra cost — the answer when a third and fourth consumer start starving the first two. Retention defaults to 24 hours and can go to 365 days 📌.
- **Likely follow-ups:**
  - *"Kinesis vs SQS for telemetry?"* — Kinesis: ordering per machine, replay when a consumer has a bug, and multiple consumers off one stream. SQS: simpler, but consumed-and-gone and no ordering.
  - *"Firehose vs Data Streams?"* — Firehose is managed **delivery** to S3/Redshift/OpenSearch with buffering and format conversion and no code; Data Streams is a stream you write consumers against. Common design: Data Streams for real-time consumers **and** a Firehose consumer archiving to S3.
  - *"What about MSK?"* — Managed Kafka: pick it when you need Kafka's ecosystem, long retention with compaction, or you're migrating existing Kafka. More operational surface than Kinesis.
- **Trap / red flag:** Saying "Kinesis guarantees ordering" without the per-shard qualifier. Global ordering across a stream does not exist.
- **My hook:** ❌ **The gap.** Bridge via DynamoDB Streams (same shard/checkpoint/poison-record model) and do lab (b) in §4.17 — then replace this line with what you observed.

</details>

**Q36 🔴 Which do you pick: queue, pub/sub, event bus, stream or workflow?**
<details><summary>Answer</summary>

- **30-sec answer:** I ask four questions. *Does one consumer own each message, or many?* One → SQS; many → SNS or EventBridge. *Do I need to replay?* Yes → EventBridge archive or Kinesis. *Do I need ordering per entity?* Yes → FIFO groups or stream partition keys. *Is there multi-step state with branching and compensation?* Yes → Step Functions.

| Need | Choose | Why | Avoid when |
|---|---|---|---|
| Buffer work, one consumer, retries | **SQS** | Simplest, per-message isolation, DLQ | You need replay or many consumers |
| Notify many subscribers immediately | **SNS** | High fan-out, cheap, filter policies | You need content routing or replay |
| Decouple producers/consumers by content, cross-account, replay | **EventBridge** | Rules on the event body, archive/replay, Pipes/Scheduler | Extreme throughput or strict ordering |
| Ordered, replayable, multi-consumer feed | **Kinesis** | Per-key order, retention, independent consumers | You don't want shard capacity planning |
| Ordered, with per-message ack semantics | **SQS FIFO** | Per-group ordering + dedup | Throughput-critical |
| Multi-step process with state, retries, compensation | **Step Functions** | Visual state, per-step retry/catch, saga | Simple one-hop processing |
| Managed delivery to a data store | **Firehose** | No code, buffering, format conversion | You need custom per-record logic |

- **Deep dive:** Real systems combine these, and saying so is the senior answer. For §5.2 I'd use **Kinesis** for ingest (ordering + replay + multiple consumers), **EventBridge** for derived domain events like `MachineFaultDetected` (so alerting, dealer notification and analytics can subscribe independently without the ingest pipeline knowing about them), **SNS → SQS** for the notification fan-out, and **Step Functions** for the escalation workflow that has waits and human callbacks.
- **Likely follow-ups:** *"Why not just put everything on one stream?"* — Coupling. Every consumer inherits the stream's shard model, and a change in one consumer's needs becomes a capacity conversation for everyone.
- **Trap / red flag:** Picking Kafka/MSK reflexively for everything. Ask what it buys you that Kinesis doesn't here.
- **My hook:** UTEC CDC + notification engine — you've built the SQS and fan-out halves; be clear that Kinesis is reasoned, not run.

</details>

**Q37 🔴 What does "at-least-once" force you to do, and how do you build backpressure?**
<details><summary>Answer</summary>

- **30-sec answer:** At-least-once forces **idempotent consumers** — a conditional write, a dedup table with a TTL, or a naturally idempotent operation like indexing by document ID (Q13). Backpressure means the system degrades by queueing rather than by failing: a queue between the fast producer and the slow consumer, a concurrency cap on the consumer so it can't overwhelm the database, and alarms on queue **age** so you find out while it's recoverable.
- **Deep dive:** The layered picture: producer → queue (absorbs the spike) → consumer with bounded concurrency (protects the store) → store with its own capacity limits. Where there's no queue, you need explicit shedding: reject early with `429` rather than accepting work you can't finish, because accepting it just moves the failure somewhere with less context. The metric that tells you the truth is **backlog age, not backlog depth** — depth tells you volume, age tells you how far behind you are, and age is what the user feels. For ECS I'd scale on **backlog per task** (queue depth ÷ running tasks) rather than CPU, because CPU on a consumer waiting for I/O tells you nothing.
- **Likely follow-ups:**
  - *"Poison messages?"* — DLQ with `maxReceiveCount` (Q33); for streams, bisect-on-error plus a max record age (Q12).
  - *"How do you know you're behind?"* — `ApproximateAgeOfOldestMessage` for SQS, `IteratorAge` for Kinesis/DynamoDB Streams. Alarm on both.
- **Trap / red flag:** "We'll just scale the consumer." Fine until the database is the bottleneck, at which point scaling the consumer accelerates the outage.
- **My hook:** UTEC — reserved concurrency on the indexing consumer existed precisely so a burst of MySQL changes couldn't push OpenSearch into 429 rejections.

</details>

**Q38 🟠 Step Functions Standard vs Express, and what's the Map state for?**
<details><summary>Answer</summary>

- **30-sec answer:** **Standard** workflows run up to a year, are exactly-once in execution semantics, keep full execution history and are priced per state transition — for long-running business processes. **Express** workflows run up to 5 minutes, are at-least-once, are priced by duration and memory, and handle very high volume — for short, high-throughput orchestration. **Map** runs the same steps over a collection; **Distributed Map** takes that to huge scale — it can read millions of objects from S3 and fan out to thousands of parallel child executions.
- **Deep dive:** What makes Step Functions worth the indirection: **per-state retry and catch** with backoff configured declaratively rather than written in every handler; **`waitForTaskToken`** callbacks so a workflow can pause for a human approval or an external system and resume when someone posts the token back; and **saga/compensation** — model the undo steps as explicit catch branches so a half-completed multi-service operation can roll itself back. The honest trade-off: Amazon States Language is verbose, local testing is awkward, and per-transition cost adds up on chatty workflows, which is why you don't orchestrate a two-step process with it.
- **Likely follow-ups:**
  - *"When not to use it?"* — A single Lambda that does three things in sequence with no branching and no need for visibility. You've added cost and JSON for nothing.
  - *"Distributed Map vs SQS + Lambda?"* — Distributed Map when you want a bounded, observable batch job with a completion state and per-item failure tolerance; SQS when it's a continuous stream of work.
- **Trap / red flag:** Claiming Step Functions is "exactly-once" end to end. Standard guarantees the *execution* semantics; your Lambda task can still be retried, so the task must be idempotent.
- **My hook:** No production Step Functions story → bridge: *"I've orchestrated multi-step work with queues and state flags in DynamoDB, which is Step Functions hand-rolled and with worse observability. For the §5.3 file-processing pipeline I'd use the real thing."*

</details>

**Q39 🟠 How would you design an event schema that doesn't break consumers?**
<details><summary>Answer</summary>

- **30-sec answer:** Treat the event as a published contract. Give it a **type and a version** (`machine.fault.detected.v1`), a stable **event ID** for idempotency, a **source**, an **occurred-at** timestamp separate from the ingestion timestamp, and a payload that carries **IDs plus the minimum facts**, not a dump of the producer's internal model. Then evolve **additively only** — new optional fields are fine, removing or retyping a field is a new version.
- **Deep dive:** Two more things I'd insist on. First, **occurred-at vs received-at** — for telemetry from intermittently-connected machines these differ by hours, and if you only record one you can't tell late data from new data (§5.2). Second, the **thin vs fat event** trade-off: a thin event (IDs only) keeps the contract small but forces every consumer to call back for details, which is a load amplifier; a fat event is self-contained but couples consumers to the producer's shape and risks carrying PII into places it shouldn't be. My default is thin-plus-essentials: the IDs, the fact, and the two or three fields most consumers need. EventBridge's **schema registry** can discover and generate types from events, which helps TypeScript consumers stay honest.
- **Likely follow-ups:** *"How do you deprecate v1?"* — Publish both for a window, instrument consumption per version so you know who's still reading v1, then stop.
- **Trap / red flag:** Publishing your database row as the event. Now every consumer depends on your schema and you can't refactor.
- **My hook:** UTEC CDC — the change events flowing from MySQL to the indexer are exactly this problem; the index mapping is a contract too (§4.9).

</details>

**Q40 🟠 Walk me through making a payment-like operation idempotent end to end.**
<details><summary>Answer</summary>

- **30-sec answer:** The client generates an **idempotency key** and sends it as a header. The API stores it with a conditional write before doing anything: if the key is new, proceed and record the result; if it exists and is complete, return the **stored response** with the same status; if it exists and is in progress, return `409` so the client retries. The key is business-scoped, has a TTL, and the whole thing is one small DynamoDB table.
- **Deep dive:** The subtleties: (1) **hash the request body** and store it with the key, so the same key with a *different* body is rejected rather than silently returning the wrong cached answer. (2) Record the **response**, not just "done", or a retried client gets a 200 with no body. (3) Choose the TTL for the client's realistic retry window — 24 hours is a common choice. (4) The claim must be a **conditional write**, not a read-then-write. This is the same machinery as Q13; the difference is the key comes from the client rather than being derived from an event.
- **Likely follow-ups:** *"What if the work succeeds but writing the completion record fails?"* — You're back to at-least-once; either make the underlying operation itself conditional, or accept the retry and let the conditional write on the *business* record be the real guard. Naming that honestly is the senior answer — there is no perfect solution without a transaction spanning both systems.
- **Trap / red flag:** Using a random UUID generated *server-side* as the idempotency key. It has to come from the client, or every retry is a new key.
- **My hook:** No payments story → bridge: *"The notification engine had the same shape — don't send the same alert twice — and the fix is a dedup record, not a cleverer delivery guarantee."*

</details>

**Q41 🟢 EventBridge Pipes, Scheduler and archive/replay — when have they earned their place?**
<details><summary>Answer</summary>

- **30-sec answer:** **Pipes** when I'd otherwise write a Lambda whose entire job is "read from X, maybe enrich, write to Y" — DynamoDB Streams to EventBridge, SQS to Step Functions. It removes code I'd have to test and monitor. **Scheduler** for anything cron-like: it scales to huge numbers of schedules, supports one-off future schedules and time zones, and doesn't clutter the default event bus. **Archive/replay** for the incident where a consumer had a bug for six hours and you need those events again.
- **Deep dive:** Replay is worth understanding precisely: you archive events on a bus with a retention period and an optional filter, then replay a time range to specific rules. Consumers see the events again — which is exactly why idempotency is not optional. The Pipes trade-off is that logic hidden in a Pipe's enrichment/filter config is less visible than logic in a repo; I'd use Pipes for genuinely trivial glue and keep anything with business meaning in code.
- **Likely follow-ups:** *"Replay vs Kinesis replay?"* — EventBridge replays *routed events* to rules; Kinesis replays raw records from a shard position. Different granularity, different use case.
- **Trap / red flag:** Enabling replay without idempotent consumers, then replaying into production.
- **My hook:** UTEC data-sync tooling — your **manual re-index by userId/orderId** is a hand-built replay mechanism. Saying *"I built the replay tool because I needed it during an incident"* is stronger than knowing the feature exists.

</details>

**Q42 🟢 SQS message size limits and the large-payload pattern.**
<details><summary>Answer</summary>

- **30-sec answer:** SQS caps a message at **256 KB** 📌 (and SNS similarly 📌). For anything larger the pattern is the same everywhere in AWS: **put the payload in S3 and send a pointer**. The Amazon SQS Extended Client does this transparently for Java; in Node I implement it directly — upload to S3 with a deterministic key, send `{ s3Bucket, s3Key, contentLength }`, and the consumer fetches and then deletes.
- **Deep dive:** Details that matter: set an **S3 lifecycle rule** to expire the payload bucket so orphaned objects from failed consumers don't accumulate; make the S3 key **deterministic** from the business key so a retry overwrites rather than duplicating; and remember the consumer now has *two* failure modes (message received but object missing) so handle the 404 explicitly rather than crashing the batch. The same pattern applies to DynamoDB's 400 KB item limit and to API Gateway's payload limit — the general principle is **"large binary never travels through the control path."**
- **Likely follow-ups:** *"Lambda payload limits interact here?"* — Yes: 6 MB synchronous, 256 KB asynchronous 📌, which is another reason large objects go via S3.
- **Trap / red flag:** Base64-encoding a 5 MB file into a queue message. It won't fit, and if it did, it would be the wrong design.
- **My hook:** §5.3 uses exactly this for large field-data file uploads — presigned multipart to S3, event carries the key.

</details>

**Mermaid — the fan-out shape I'd draw on the whiteboard:**

```mermaid
flowchart LR
  P["Producer<br/>(API GW → SQS, storage-first)"] --> K["Kinesis Data Stream<br/>partition key = machineId"]
  K --> C1["Lambda: hot store"]
  K --> C2["Firehose: S3 archive"]
  K --> C3["Lambda: fault detection"]
  C1 --> D[("DynamoDB<br/>latest + recent readings")]
  C2 --> S3[("S3 data lake<br/>partitioned by date")]
  C3 --> EB{{"EventBridge bus<br/>machine.fault.detected.v1"}}
  EB --> N1["SNS → SQS → Lambda<br/>dealer notification"]
  EB --> N2["Step Functions<br/>escalation workflow"]
  EB --> N3["Lambda → OpenSearch<br/>searchable fault history"]
  N1 -.failures.-> DLQ[("DLQ<br/>alarm on age > 0")]
```

**Gotchas & old-vs-current — messaging**

| Interviewers still say | Current reality |
|---|---|
| "SQS FIFO is limited to 300 TPS" | High-throughput FIFO raised this substantially; 3,000/s with batching on the classic mode. 📌 **Verify** |
| "Use CloudWatch Events for cron" | **EventBridge Scheduler** — better scale, time zones, one-off schedules |
| "SNS can't filter on the message body" | Payload-based filtering exists now. 📌 Verify |
| "You need a Lambda to move data between AWS services" | **EventBridge Pipes** removes a lot of that glue |
| "Kinesis needs you to manage shards" | On-demand mode exists; provisioned still needs planning. 📌 |
| "SQS max retention is 4 days" | 4 days is the **default**; the max is **14 days**, and DLQs should use it |

---

### 4.5 DynamoDB

**Mental model**

- DynamoDB is not a database you query — it's a **distributed hash table with sorted buckets**. The partition key picks a bucket; the sort key orders items inside it. Everything else follows.
- **You model the access patterns, not the entities.** List the queries first; the key schema falls out. If you design the table before you know the queries, you'll be doing Scans forever.
- **A Query is cheap and a Scan is not.** Query reads a contiguous slice of one partition; Scan reads the whole table and *then* filters.
- **Filter expressions don't save money** — they're applied *after* the read, so you pay for everything examined.
- **Uniform key distribution is the performance model.** Hot keys are the one way to make DynamoDB slow.
- **400 KB per item, 1 MB per query page.** Both push you to S3 pointers and pagination.

---

**Q43 🔴 Design a DynamoDB table for machine telemetry. Here are the access patterns.**
<details><summary>Answer</summary>

Given patterns like: (1) latest state for a machine; (2) readings for a machine in a time range; (3) all machines for an organisation; (4) open faults for an organisation, newest first; (5) machines assigned to a dealer.

- **30-sec answer:** I'd start with a single table keyed `pk`/`sk`. `MACHINE#<id>` as the partition key with `META` for the latest state and `READING#<iso8601>` for the time series gives me patterns 1 and 2 directly — pattern 2 is a `Query` with a `between` on the sort key, which is exactly what a sorted sort key is for. Patterns 3, 4 and 5 are different access paths to the same items, so they become GSIs: an org index keyed on `ORG#<id>` and a dealer index keyed on `DEALER#<id>`.
- **Deep dive:**

| Pattern | Key condition | Index |
|---|---|---|
| 1. Latest machine state | `pk = MACHINE#123 AND sk = META` | base (GetItem) |
| 2. Readings in a range | `pk = MACHINE#123 AND sk BETWEEN READING#2026-09-01 AND READING#2026-09-07` | base (Query, `ScanIndexForward: false` for newest first) |
| 3. Machines in an org | `gsi1pk = ORG#77 AND begins_with(gsi1sk, 'MACHINE#')` | GSI1 |
| 4. Open faults for an org, newest first | `gsi1pk = ORG#77 AND begins_with(gsi1sk, 'FAULT#OPEN#')` | GSI1 (overloaded + **sparse**) |
| 5. Machines for a dealer | `gsi2pk = DEALER#9` | GSI2 |

  Two techniques are doing the work here. **Index overloading**: `gsi1pk`/`gsi1sk` are generic names holding different values per item type, so one GSI serves several patterns. **Sparse indexes**: only items that *have* the indexed attribute appear in the GSI, so if I only write `gsi1sk = FAULT#OPEN#<ts>` while a fault is open and remove it on close, the index contains only open faults — the index is the filter, and it costs nothing to read closed faults because they aren't there. That's the single most elegant DynamoDB trick and it's worth saying out loud.
  I'd also say what I'd **not** put here: the raw readings at full telemetry volume shouldn't all live in DynamoDB forever. I'd keep a hot window (say 7–30 days) with a **TTL** and archive everything to S3 for analytics (§5.2).
- **Likely follow-ups:**
  - *"What if a machine produces a reading every second?"* — That's ~86k items/day for one machine in one partition; the partition key is fine for lookups but the item count and cost aren't. Aggregate at write time (1-minute rollups), or shard the key by day: `pk = MACHINE#123#2026-09-19`.
  - *"How do you get 'all readings across all machines for a day'?"* — That's an analytics query, not an operational one. Don't force it into DynamoDB; that's what the S3 + Athena path is for.
- **Trap / red flag:** Designing entity-per-table like a relational schema and then doing client-side joins. That's the most common DynamoDB failure and it shows up as N+1 round trips.
- **My hook:** UTEC — the OpenSearch work was exactly this lesson from the other direction: MySQL couldn't serve the read patterns, so we moved the read model to a store shaped for them. **Model the reads.**

</details>

**Q44 🔴 Query vs Scan, and why doesn't a filter expression reduce my bill?**
<details><summary>Answer</summary>

- **30-sec answer:** `Query` requires an equality condition on the partition key, so DynamoDB goes to exactly one partition and reads a contiguous, sorted range — cost is proportional to what you retrieve. `Scan` reads **every item in the table** and then applies the filter. A **filter expression is applied after the read**, on the DynamoDB side, so you are charged for every item examined, not every item returned. A Scan that returns 10 items out of 10 million costs you 10 million items' worth of read capacity.
- **Deep dive:** Consequences: a filter is useful for *trimming a page* (you still pay, but you save network and client CPU), never for *finding* things. If you need to find items by a non-key attribute, the answer is a GSI, not a filter. `Scan` has legitimate uses — a one-off backfill, a small config table, a migration — and for those use **parallel scan** with `Segment`/`TotalSegments`, plus a rate limit, because an unthrottled parallel scan will consume all your provisioned capacity and take production down with it. Pagination applies to both: results are capped at **1 MB per page**, and you follow `LastEvaluatedKey` until it's absent — that's the cursor you expose to clients (§6.7, and it's why keyset pagination is the right API design).
- **Likely follow-ups:**
  - *"How do you know it's scanning?"* — `ReturnConsumedCapacity: 'TOTAL'` and compare consumed capacity to item count; `ScannedCount` vs `Count` in the response is the direct tell.
  - *"1 MB page and I asked for `Limit: 100`?"* — `Limit` is evaluated *before* the filter, so you can get a page of 3 items with a `LastEvaluatedKey` set. Client code must loop until the key is gone, not until it has fewer than `Limit` items. This bug is everywhere.
- **Trap / red flag:** "I added a filter expression to make it faster." It reduces what comes back, not what you pay or how long it takes.
- **My hook:** UTEC — same class of insight: the query that looks cheap because it returns little can be the one reading everything. That's what `EXPLAIN` showed on the MySQL side and it's what pushed the search path to OpenSearch.

</details>

**Q45 🔴 What's a hot partition, and how do you fix one?**
<details><summary>Answer</summary>

- **30-sec answer:** A hot partition is when one partition key takes a disproportionate share of traffic. DynamoDB spreads data across physical partitions by key hash, and each partition has its own throughput ceiling, so a single very busy key can throttle while the table overall looks idle. The fixes in order: **choose a higher-cardinality key**; **write-shard** by appending a suffix (`ORG#77#3`) and fanning reads across the shards; or **cache** the hot item in DAX or ElastiCache if it's read-hot rather than write-hot.
- **Deep dive:** **Adaptive capacity** mitigates this automatically — DynamoDB shifts capacity toward busy partitions and can isolate a frequently-accessed item onto its own partition — so many mild imbalances never surface. It doesn't save you from a genuinely pathological key (everything written under `pk = "GLOBAL"`, or a status key like `pk = "PENDING"`). Classic bad keys: a boolean-ish status, a low-cardinality category, a timestamp truncated to the day (which makes *today's* partition hot for every write — the "hot latest partition" problem). If you must write-shard, remember the read side: N shards means N queries and a client-side merge, so keep N small and derived deterministically (e.g. `hash(machineId) % 10`) if you need to target a specific shard on read.
- **Likely follow-ups:**
  - *"How do you detect it?"* — CloudWatch `ThrottledRequests` / `WriteThrottleEvents` with overall consumed capacity well below provisioned, plus **CloudWatch Contributor Insights for DynamoDB**, which shows you the most-accessed keys directly. That's the specific answer that shows you've done it.
  - *"Does on-demand fix it?"* — No. On-demand removes *table-level* capacity planning; per-partition limits still apply.
- **Trap / red flag:** "On-demand mode means no throttling." Wrong, and it's a common one.
- **My hook:** No DynamoDB hot-key incident → bridge: *"I've hit the analogous problem in OpenSearch — an unbalanced shard taking the write load — and the reasoning is the same: the distribution key is the performance design."*

</details>

**Q46 🔴 GSI vs LSI — and what surprises people about GSIs?**
<details><summary>Answer</summary>

- **30-sec answer:** A **GSI** has a completely different partition and sort key, can be created and deleted any time, has **its own capacity**, and is **eventually consistent** — always. An **LSI** shares the table's partition key with a different sort key, must be created **at table creation and never after**, supports strongly consistent reads, and constrains the item collection for a partition key to **10 GB total** 📌. In practice I almost always use GSIs, because the "create at table creation only" restriction on LSIs is an unacceptable design lock-in.
- **Deep dive:** The GSI surprises worth naming: (1) **Eventually consistent, no exceptions** — you cannot request a strongly consistent read from a GSI, so read-your-own-write through a GSI is not guaranteed and code that writes then immediately queries the index will intermittently miss. (2) **Writes cost twice** — every write that touches an indexed attribute writes to the index too, and if you project everything you pay for the whole item again. (3) **Throttling on the index throttles the table's writes** — under provisioned mode, if the GSI can't keep up, back-pressure reaches the base table. (4) **Projection choice matters**: `KEYS_ONLY` is cheapest but forces a second lookup, `INCLUDE` with a few attributes is usually the sweet spot, `ALL` is convenient and expensive.
- **Likely follow-ups:**
  - *"How many GSIs can you have?"* — 20 by default, raisable 📌. If you need more, your access patterns probably want a different store (OpenSearch) rather than more indexes.
  - *"Sparse index?"* — Q43: only items with the indexed attribute are in the index; a fantastic way to index "the small interesting subset".
- **Trap / red flag:** Saying GSIs can be strongly consistent. They cannot, and this is a favourite check.
- **My hook:** Bridge to search: *"When the number of index permutations starts growing, that's my signal the workload wants OpenSearch rather than another GSI — which is exactly the decision we made at UTEC."*

</details>

**Q47 🔴 On-demand vs provisioned capacity — how do you choose?**
<details><summary>Answer</summary>

- **30-sec answer:** **On-demand** for unpredictable, spiky or new workloads, and for anything where I'd rather not think about capacity — you pay per request, there's nothing to tune, and it absorbs spikes. **Provisioned with auto scaling** for steady, predictable traffic, where it's meaningfully cheaper per request, and where a Reserved Capacity purchase can cut it further. The crossover is roughly "is my utilisation high and flat" — if I'd be provisioning for peak and running at 20% average, on-demand usually wins.
- **Deep dive:** Numbers: 1 WCU = one 1 KB write/second; 1 RCU = one **strongly consistent** 4 KB read/second, or two eventually consistent. So a 3.5 KB item read eventually consistent costs 0.5 RCU; the same item written costs 4 WCUs. Being able to do that arithmetic out loud is a strong signal. Provisioned auto scaling reacts on a **minutes** timescale, so it does not save you from a sudden spike — that's what on-demand or a queue in front is for. On-demand does have a scaling ramp too: it handles up to double your previous peak instantly, and beyond that ramps. 📌 Verify current behaviour — AWS has improved both the pricing and the ramp. You can switch modes, with a cooldown between switches 📌.
- **Likely follow-ups:**
  - *"How would you cost the §5.2 design?"* — Show the arithmetic: machines × readings/minute × item size ÷ 1 KB = WCUs, then × the per-WCU price, and note that a GSI doubles the write cost.
  - *"Cheapest way to store 2 years of telemetry?"* — Not DynamoDB. TTL the hot window, archive to S3, query with Athena.
- **Trap / red flag:** Quoting capacity-mode prices from memory. Say the *shape* of the cost and offer to check the number.
- **My hook:** No DynamoDB cost-tuning story → bridge to the EC2→Lambda cost work at Vkonnect (35% infra cost reduction): *"same instinct — pay for what's used rather than provisioning for peak."*

</details>

**Q48 🟠 Conditional writes, optimistic locking and transactions.**
<details><summary>Answer</summary>

- **30-sec answer:** A **conditional write** makes the write happen only if a condition on the current item holds — `attribute_not_exists(pk)` for create-if-absent, or `version = :expected` for optimistic locking. It fails with `ConditionalCheckFailedException`, which is a normal control-flow outcome, not an error to log at ERROR level. **Transactions** (`TransactWriteItems` / `TransactGetItems`) give ACID across up to **100 items** 📌 in one or more tables, all-or-nothing.
- **Deep dive:** Optimistic locking in practice: every item carries a `version` number; the update sets `version = version + 1` with a condition that `version = :expected`; a conflict means someone else wrote first, so the caller re-reads and retries. That's how you get safe concurrent updates without any locking. **Atomic counters** (`SET counter = counter + :n`) are the other primitive — no read needed, no lost updates, but also no way to reject the update based on the result, so a counter that must not go below zero needs a condition too. Transactions cost **twice the capacity** of the equivalent non-transactional operations, can't span regions, and fail the whole set on any single conditional failure or conflicting concurrent transaction — so I use them where correctness genuinely spans items (create a machine and its org-membership record together) and avoid them as a default.
- **Likely follow-ups:**
  - *"What do you do on a conditional failure?"* — Depends: for idempotency it *is* the success path (Q13); for optimistic locking, re-read and retry with backoff, bounded.
  - *"DynamoDB Transactions vs a saga?"* — Transactions for multiple items in DynamoDB; a saga (Step Functions with compensation) when the operation spans services.
- **Trap / red flag:** Read-modify-write with no condition. Under any concurrency you will lose updates, and it's invisible until it matters.
- **My hook:** Ties back to Q13 — the conditional-write idempotency pattern is the same primitive.

</details>

**Q49 🟠 DynamoDB Streams → OpenSearch. How do you keep them in sync?**
<details><summary>Answer</summary>

- **30-sec answer:** Enable the stream with `NEW_AND_OLD_IMAGES`, attach a Lambda event source mapping, and have the Lambda translate each change into an index or delete on OpenSearch, batching with the bulk API. That's CDC — a single source of truth in DynamoDB, with OpenSearch as a derived read model. 📌 There's now also a **zero-ETL integration from DynamoDB to OpenSearch Service** that does this without a Lambda — verify its current availability and constraints before proposing it.
- **Deep dive:** The operational realities, which is where this becomes a real answer: (1) **Idempotency** — index using the item's key as the OpenSearch document ID so replays overwrite rather than duplicate. (2) **Ordering** — stream records are ordered per partition key, so per-item updates arrive in order; but if you retry out of band you can apply a stale update, which is why I'd carry a version or timestamp and use OpenSearch's external versioning to reject older writes. (3) **Poison records** — bisect on error, a max record age, and an on-failure destination, or one bad document blocks the shard (Q12). (4) **Backfill and reindex** — a stream only carries changes from the moment it's enabled, so the initial load is a separate scan-and-bulk-index job, and schema changes need a **reindex behind an alias** (§4.9). (5) **Monitoring** — `IteratorAge` on the stream consumer is the single metric that tells you whether search results are fresh.
- **Likely follow-ups:**
  - *"Dual writes instead?"* — No. Writing to both stores from application code means a partial failure leaves them permanently divergent with no repair path. CDC has one source of truth and is replayable.
  - *"What's the lag?"* — Stream propagation plus Lambda plus OpenSearch's refresh interval (1 second by default). So "near real time" means roughly seconds — say that explicitly rather than implying instant.
- **Trap / red flag:** Promising the two stores are always consistent. They're eventually consistent by construction; the honest answer names the lag and the repair tooling.
- **My hook:** 🎯 **This is your single strongest answer in the whole file.** UTEC: MySQL → SQS → Lambda → OpenSearch, plus the operational tooling — full migrate, incremental sync, targeted re-index by `userId`/`orderId`, and a change-watching Lambda. Search went from ~2 s to ~200 ms. And it maps directly onto Deere's published use of DynamoDB + OpenSearch. Lead with it.

</details>

**Q50 🟠 TTL, backups and point-in-time recovery.**
<details><summary>Answer</summary>

- **30-sec answer:** **TTL** deletes items after an epoch-seconds timestamp you set — it's free, but it's **best-effort and can lag by hours**, so it's a retention mechanism, never a correctness mechanism. **PITR** gives continuous backups with restore to any second in the last 35 days 📌, restoring into a *new* table. **On-demand backups** are point-in-time snapshots you keep indefinitely.
- **Deep dive:** Two things people miss. First, **TTL deletions appear in the stream** (as `REMOVE` with a `userIdentity` marking it as a TTL delete), which is how you archive expiring items to S3 automatically — a very clean hot/cold pattern for telemetry. Second, **PITR restores to a new table**, so recovery is not "undo"; it's restore-then-switch, which means your application needs a way to point at a different table name and you should have rehearsed it. I'd also enable `RemovalPolicy.RETAIN` in IaC on any production table so a stack delete can't take the data with it — a lesson people usually learn the hard way.
- **Likely follow-ups:** *"How do you delete a user's data for a compliance request?"* — TTL is too vague; you need a targeted delete across the item collection plus the derived stores (OpenSearch, S3 archive), which is why you keep a repair/reindex tool.
- **Trap / red flag:** "TTL deletes at exactly that time." It doesn't; if the item must be invisible at a hard deadline, filter it out on read as well.
- **My hook:** UTEC data-sync tooling — the targeted re-index by ID is exactly the "repair one entity across stores" capability this question is probing.

</details>

**Q51 🟢 Global tables and the 400 KB item limit.**
<details><summary>Answer</summary>

- **30-sec answer:** **Global tables** replicate a table across regions with multi-active writes, resolved **last-writer-wins** on a timestamp — so they buy you regional availability and local read latency, but they do not give you cross-region transactional correctness, and an application that can write the same item in two regions needs to be comfortable losing one of those writes. 📌 Verify current consistency options — AWS added a strongly-consistent multi-region mode; check before claiming it. The **400 KB item limit** is a hard cap; over it, store the payload in S3 and keep a pointer, same as Q42.
- **Deep dive:** The conflict-resolution point is the one that matters. Last-writer-wins on an item is fine for "latest machine state" and wrong for "increment this counter", because two concurrent increments in two regions produce one increment. If you need that, you either pin writes for an entity to a home region or you model it as an append-only log and aggregate. On the 400 KB limit: watch item *growth*, not just initial size — an item with a list you keep appending to will hit the wall in production, and the fix (splitting into multiple items under the same partition key) is a migration.
- **Likely follow-ups:** *"Cost of global tables?"* — Replicated write capacity in every region plus cross-region data transfer. It roughly multiplies your write cost by the number of regions.
- **Trap / red flag:** Proposing global tables as a DR strategy without mentioning the write-conflict semantics.
- **My hook:** No multi-region story → bridge: *"Single-region with cross-region backups is what I've run; I'd want a concrete RPO/RTO requirement before arguing for active-active, because it changes the data model, not just the infrastructure."* (§4.14)

</details>

**Q52 🟢 DAX, and when caching in front of DynamoDB is the wrong answer.**
<details><summary>Answer</summary>

- **30-sec answer:** **DAX** is a DynamoDB-specific in-memory cache with a DynamoDB-compatible API — microsecond reads, write-through, no application changes beyond swapping the client. It's the right answer for a **read-heavy, hot-key-heavy** workload where the same items are fetched constantly. It's the wrong answer when the access pattern has poor locality (you'd cache-miss constantly and pay for the cluster), when you need strong consistency (DAX serves eventually-consistent reads from cache), or when the real problem is a bad key design — caching a hot partition is treating the symptom.
- **Deep dive:** DAX runs in your VPC as a cluster of nodes, which means it's a thing you operate and pay for hourly, unlike DynamoDB itself. For Lambda, that also means VPC attachment (Q16) with all its consequences. Before reaching for DAX I'd ask whether the item is genuinely hot enough that adaptive capacity isn't handling it, and whether ElastiCache in front of the *application logic* (caching a computed response rather than a raw item) would deliver more.
- **Likely follow-ups:** *"Cache invalidation?"* — DAX is write-through for writes that go through DAX; writes that bypass it go stale until the item TTL. Mixed write paths are how DAX bugs happen.
- **Trap / red flag:** Adding a cache before understanding the access pattern. §4.7 covers cache-aside, write-through and stampede protection properly.
- **My hook:** Redis is on your stack — bridge: *"I've used Redis for cache-aside with TTLs; DAX is the same idea with the invalidation problem partly solved for you because it speaks the DynamoDB API."*

</details>

**Snippet — SDK v3 DocumentClient: a range query with pagination and consumed-capacity reporting:**

```ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, QueryCommand, type QueryCommandOutput } from '@aws-sdk/lib-dynamodb';

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export interface Page<T> { items: T[]; cursor?: string; }

export async function readingsForMachine(
  machineId: string,
  fromIso: string,
  toIso: string,
  limit = 100,
  cursor?: string,
): Promise<Page<Record<string, unknown>>> {
  const res: QueryCommandOutput = await ddb.send(new QueryCommand({
    TableName: process.env.TABLE_NAME!,
    KeyConditionExpression: 'pk = :pk AND sk BETWEEN :from AND :to',
    ExpressionAttributeValues: {
      ':pk': `MACHINE#${machineId}`,
      ':from': `READING#${fromIso}`,
      ':to': `READING#${toIso}`,
    },
    ScanIndexForward: false,        // newest first
    Limit: limit,
    // Opaque cursor: never expose raw keys to clients.
    ExclusiveStartKey: cursor ? JSON.parse(Buffer.from(cursor, 'base64url').toString()) : undefined,
    ReturnConsumedCapacity: 'TOTAL', // log this — it is how you catch an accidental scan
  }));

  return {
    items: res.Items ?? [],
    // NOTE: presence of LastEvaluatedKey is the ONLY signal there is more.
    // items.length < limit does NOT mean you are done.
    cursor: res.LastEvaluatedKey
      ? Buffer.from(JSON.stringify(res.LastEvaluatedKey)).toString('base64url')
      : undefined,
  };
}
```

**Gotchas & old-vs-current — DynamoDB**

| Interviewers still say | Current reality |
|---|---|
| "Filter expressions reduce read cost" | **No.** Applied after the read; you pay for everything examined |
| "On-demand means never throttled" | Table-level planning goes away; **per-partition limits remain** |
| "GSIs can be strongly consistent" | **Never.** Only base-table reads can be |
| "Single-table design is always right" | It's right when access patterns are known and stable. Multi-table is fine for genuinely independent entities with independent lifecycles — and much easier for a team to reason about |
| "You need a Lambda to get data into OpenSearch" | 📌 **Verify** the DynamoDB → OpenSearch **zero-ETL** integration before proposing it |
| "Use `Limit` to page" | `Limit` applies before filtering; page on **`LastEvaluatedKey`** |
| "DynamoDB on-demand doubled its price / halved it" | 📌 Pricing has changed more than once — never quote from memory |

---

### 4.6 S3 & CloudFront

**Mental model**

- S3 is an **object store with a flat namespace**. "Folders" are a console illusion over key prefixes — which matters for request-rate scaling and for lifecycle rules.
- **Durability is not availability, and neither is backup.** Eleven nines of durability doesn't protect you from a delete; **versioning plus MFA delete or Object Lock** does.
- **Security is four independent switches:** Block Public Access, the bucket policy, the object's encryption/KMS key policy, and (legacy) ACLs. An `AccessDenied` can come from any of them.
- **Big files never go through your API.** Presigned URLs and multipart uploads put the bytes on the client↔S3 path.
- **CloudFront is the read path** for anything public or latency-sensitive, and **Origin Access Control** is how the bucket stays private behind it.

---

**Q53 🔴 Someone gets `AccessDenied` on an S3 object even though their IAM policy allows `s3:GetObject`. Name the causes.**
<details><summary>Answer</summary>

- **30-sec answer:** Five candidates, and I check them in this order: (1) the **bucket policy** has an explicit deny or simply doesn't allow that principal (required cross-account); (2) the object is **SSE-KMS** encrypted and the caller lacks `kms:Decrypt` on the **key policy**; (3) **Block Public Access** is blocking a policy that would otherwise grant public/anonymous access; (4) an **SCP** or **permission boundary** is capping the principal; (5) the object is owned by a **different account** — the classic cross-account-upload problem where the uploader's account owns the object and the bucket owner can't read it.
- **Deep dive:** Cause (2) is the one that catches most people, and it's the reason "the S3 policy looks right" is never the end of the investigation — the KMS key policy is a separate resource-based policy with its own principal list. Cause (5) used to be endemic; **Object Ownership = Bucket owner enforced** (the default for buckets created since April 2023 📌) fixes it by disabling ACLs and making the bucket owner own everything written to it. To debug systematically: CloudTrail data events for S3 show the exact API call and the denial, and the error context often names which policy type denied. I'd also use the **IAM policy simulator** for the identity side.
- **Likely follow-ups:**
  - *"How would you find it fastest?"* — CloudTrail data events (they have to be enabled — the management events you get by default don't include `GetObject`), then check the KMS key policy, then the bucket policy.
  - *"Presigned URL returns AccessDenied."* — The URL inherits the *signer's* permissions; if the signing role can't read the object, neither can the URL. Also check expiry and clock skew.
- **Trap / red flag:** Only checking the IAM policy. This question exists specifically to see whether you know there are four other places to look.
- **My hook:** UTEC — S3 with Block Public Access on, access via bucket policies scoped to service roles, presigned URLs for user downloads. Says "I've operated this" without over-claiming.

</details>

**Q54 🔴 How do you handle a 2 GB file upload from a browser?**
<details><summary>Answer</summary>

- **30-sec answer:** Never through my API. The client asks my API for a **presigned URL**, and uploads directly to S3 — so the bytes never touch API Gateway or Lambda, and I'm not paying for or limited by them. At 2 GB it must be a **multipart upload**: the API creates the multipart upload and hands back presigned URLs per part, the client uploads parts in parallel (retrying individual parts on failure), then completes the upload. S3 then emits an event that starts processing.
- **Deep dive:** Numbers: a single `PUT` maxes at **5 GB** and multipart is required above that, but I'd use multipart well below it — parts are **5 MB minimum** (except the last), **5 GB maximum**, up to **10,000 parts**, giving the 5 TB object ceiling. 📌 Verify. Multipart's real value is resumability and parallelism on a flaky connection — a failed part is retried, not the whole file, which matters for field uploads over cellular. Operational details: set an **abort-incomplete-multipart-upload lifecycle rule**, because abandoned parts are stored and billed invisibly, and that's a line item people discover in an audit. **Presigned POST** is the alternative when you want to *constrain* the upload — it takes a policy document that can limit content-type, key prefix and size, which a presigned PUT URL can't. For untrusted uploads I'd land them in a quarantine bucket, scan, then copy to the real bucket (§5.3).
- **Likely follow-ups:**
  - *"How do you know when it's done?"* — S3 event notification on `s3:ObjectCreated:CompleteMultipartUpload`, into EventBridge or SQS.
  - *"How do you stop someone uploading a 50 GB file?"* — Presigned POST with a content-length-range condition; a presigned PUT can't enforce size.
  - *"Expiry?"* — Short, and remember the URL's lifetime is also capped by the signing credentials' lifetime — a role session expiring invalidates a longer-lived presigned URL, which is a genuinely confusing bug.
- **Trap / red flag:** Proxying the upload through Lambda. The 6 MB payload limit makes it impossible anyway, and suggesting it signals you haven't done this.
- **My hook:** `[Fill in: did UTEC handle document/photo uploads? If yes — presigned URLs? — that's a direct hit for §5.3.]`

</details>

**Q55 🔴 S3 consistency: what's the old answer and what's the current one?**
<details><summary>Answer</summary>

- **30-sec answer:** **Old answer (pre-December 2020):** read-after-write consistency for new object PUTs, but *eventual* consistency for overwrites and deletes — so after updating an object you might read the old version, and people built around it with unique keys per version. **Current answer:** S3 provides **strong read-after-write consistency for all operations** — PUTs of new objects, overwrites and deletes — at no extra cost and with no performance penalty. A successful write is immediately visible to any subsequent read.
- **Deep dive:** Two caveats worth adding, because they're the part that separates a memorised fact from understanding. First, the strong consistency applies to the object data and to the **list** operations; what is *not* transactional is anything spanning multiple objects — there's no atomic multi-object write. Second, **caching layers are still eventually consistent**: a CloudFront edge or any client cache will happily serve the old object until the TTL expires or you invalidate, so "S3 is strongly consistent" doesn't mean your users see the new file. Cross-region replication is also asynchronous by nature (S3 Replication Time Control gives an SLA on it 📌).
- **Likely follow-ups:**
  - *"Why did people use unique keys before?"* — To avoid overwrites entirely, since new-object PUTs were the only strongly consistent case. It's still a good pattern for immutability and cache-friendliness.
  - *"Is bucket listing consistent?"* — Yes now; previously list-after-write could lag, which broke a lot of ETL.
- **Trap / red flag:** Giving the pre-2020 answer confidently. It's one of the most common stale AWS facts in interviews and it dates you by five years.
- **My hook:** No story needed. Just be right.

</details>

**Q56 🟠 Storage classes and lifecycle — how would you store two years of telemetry?**
<details><summary>Answer</summary>

- **30-sec answer:** Hot data in **S3 Standard**, then a **lifecycle rule** moving it down as it ages: Standard → Standard-IA after 30 days → Glacier Instant Retrieval or Flexible Retrieval after 90 → Deep Archive for the long tail. If access patterns are genuinely unpredictable, **Intelligent-Tiering** does the same automatically for a small per-object monitoring fee, which is the safer default when I don't have access data yet.
- **Deep dive:** The traps: Standard-IA and One Zone-IA have a **minimum billable object size (128 KB) and a minimum storage duration (30 days)** 📌, so transitioning millions of tiny telemetry files to IA can cost *more* than leaving them in Standard — the fix is to compact small files into larger partitioned objects (Parquet, hourly or daily) before they age out, which also makes Athena dramatically cheaper. Retrieval cost is the other half: IA and Glacier charge per GB retrieved, so a class that looks cheap to store can be expensive if someone runs a full-history analysis quarterly. And Glacier Flexible/Deep Archive have retrieval *latency* measured in minutes to hours, which must match the business requirement, not just the budget.
- **Likely follow-ups:**
  - *"Intelligent-Tiering vs explicit rules?"* — IT when access is unpredictable and objects are large enough that the monitoring fee is noise; explicit rules when you know the pattern, because they're free.
  - *"How would you partition the lake?"* — `s3://bucket/telemetry/dt=2026-09-19/hour=14/` so Athena prunes by partition. That single choice is often a 10–100× cost difference on queries.
- **Trap / red flag:** Recommending Glacier for anything a user might need in seconds.
- **My hook:** No data-lake story → bridge: *"I've done the operational half — moving data between stores and re-indexing — but the lake tiering is something I'd design from the access pattern and the retrieval SLA, not the storage price alone."*

</details>

**Q57 🟠 S3 event notifications — what are the delivery caveats?**
<details><summary>Answer</summary>

- **30-sec answer:** S3 can notify Lambda, SQS, SNS, or **EventBridge**. The caveats: notifications are delivered **at least once**, so consumers must be idempotent; delivery is typically seconds but **not guaranteed to be instant**; and with the *legacy* notification configuration you could only have one destination per event-type-and-prefix combination, which forced awkward fan-out. Sending to **EventBridge** solves that — many rules can match the same event — and it's my default now.
- **Deep dive:** The failure mode that surprises people: if the destination is unavailable (a Lambda throttled beyond its retry window, a queue you deleted), **events can be lost**, because S3's notification is not a durable log you can replay. If the event is business-critical, the resilient pattern is S3 → SQS (durable buffer) → consumer, or S3 → EventBridge with an archive. For reconciliation, S3 **Inventory** gives you a daily manifest of the bucket you can diff against what you processed — that's the backstop for "did we miss any files?", and proposing it is a strong senior signal.
- **Likely follow-ups:**
  - *"Event on a multipart upload?"* — `s3:ObjectCreated:CompleteMultipartUpload`, which is distinct from `:Put`. If you only subscribe to `:Put` you'll silently miss every large file.
  - *"Ordering?"* — None. Two rapid writes to the same key can notify out of order; carry the version ID and check.
- **Trap / red flag:** Assuming S3 events are guaranteed and ordered. Neither is true.
- **My hook:** UTEC data-sync — the reconciliation instinct is exactly why you built the manual re-index tool. Same principle: *never trust the pipeline to be complete; build the way to check.*

</details>

**Q58 🟠 CloudFront in front of S3 — how do you keep the bucket private?**
<details><summary>Answer</summary>

- **30-sec answer:** **Origin Access Control (OAC)**. CloudFront signs its requests to S3 with SigV4 using a service principal, and the bucket policy allows only that distribution — so the bucket stays fully private with Block Public Access on, and the only way in is through CloudFront where WAF, logging and caching apply. OAC replaced **Origin Access Identity (OAI)**, which is legacy and doesn't support SSE-KMS properly.
- **Deep dive:** Beyond access: **cache policies** control what's in the cache key (which headers, cookies and query strings) — the classic mistake is including everything, which drops your hit rate to zero and turns CloudFront into an expensive proxy. **Invalidations** cost money beyond a free tier and are slow; the better pattern is **versioned object keys** (`app.a1b2c3.js`) with a long `max-age`, so you never invalidate, you just publish a new key. For private content, **signed URLs** (one file) or **signed cookies** (a whole path, e.g. a user's set of field files) let you serve protected media through the CDN. For a React SPA (§7.5) you also need the SPA fallback: a custom error response mapping 403/404 to `/index.html` with a 200.
- **Likely follow-ups:**
  - *"CloudFront in front of API Gateway?"* — Sometimes: for WAF at the edge, custom domain consolidation, or caching GETs. Mostly unnecessary since API Gateway's edge-optimised endpoints already use the CloudFront network.
  - *"How do you cache a personalised response?"* — Usually don't; or use `Vary` carefully and keep TTLs short. Getting this wrong serves one user's data to another — the worst CDN bug there is.
- **Trap / red flag:** Recommending OAI. It's the old answer.
- **My hook:** Reapmind — **AWS Amplify for frontend deploys**, which is CloudFront + S3 with the wiring done for you. Good bridge: *"Amplify gave me the managed version; the explicit version is S3 + CloudFront with OAC, which I'd use when I need control over cache policies and WAF."*

</details>

**Q59 🟢 S3 request-rate scaling and prefixes.**
<details><summary>Answer</summary>

- **30-sec answer:** S3 scales to at least **3,500 PUT/COPY/POST/DELETE and 5,500 GET/HEAD requests per second per partitioned prefix** 📌, and it partitions automatically as load grows. So a single prefix has a ceiling, and spreading keys across prefixes multiplies it. The **old** advice — put a random hash at the *front* of the key — is obsolete; S3 handles sequential prefixes far better now, but a genuinely extreme workload still benefits from spreading across prefixes.
- **Deep dive:** For a telemetry lake the prefix design is driven by two forces that pull in opposite directions: **query pruning** wants date partitions (`dt=2026-09-19/`), while **write throughput** doesn't want every machine writing under today's single prefix. The usual resolution is `dt=…/hour=…/machine_bucket=NN/`, which keeps partitions prunable while spreading writes. Also worth knowing: S3 scaling adapts over **minutes**, so a cold prefix hit by a sudden burst can throttle (`503 SlowDown`) before it scales — the client should retry with backoff, which the SDK does by default.
- **Likely follow-ups:** *"Does this apply to CloudFront-cached reads?"* — No; cache hits never reach S3, which is another reason to put a CDN in front of a read-heavy bucket.
- **Trap / red flag:** Giving the "random prefix hash" advice as current best practice.
- **My hook:** No direct story → bridge honestly and reason from the shape.

</details>

**Q60 🟢 S3 + Athena + Glue — the data-lake floor.**
<details><summary>Answer</summary>

- **30-sec answer:** **S3** holds the data, **Glue Data Catalog** holds the schema and partitions, **Athena** runs standard SQL over it, billed per TB scanned. The three things that decide whether it's cheap or ruinous: **columnar format** (Parquet, so a query touching 3 of 40 columns reads 3), **partitioning** (so a date-filtered query prunes to one day's prefix), and **file size** (a few hundred MB per file, because millions of tiny files destroy query performance).
- **Deep dive:** The natural pipeline is Kinesis → **Firehose** → S3 with Parquet conversion and dynamic partitioning, with a Glue crawler or explicit partition projection maintaining the catalog. Partition *projection* is the better option at scale because it avoids crawler runs and partition-metadata bloat entirely. The honest boundary: Athena is for analytical, batch-ish queries — it is not a low-latency API backend. If an operator-facing screen needs sub-second filtering across a fleet, that's OpenSearch or DynamoDB, not Athena.
- **Likely follow-ups:** *"Athena vs Redshift?"* — Athena for ad-hoc over a lake with no cluster to run; Redshift when you need sustained, complex, high-concurrency warehouse workloads and are prepared to operate one.
- **Trap / red flag:** Putting Athena behind a user-facing API and calling it real-time.
- **My hook:** No Athena story → bridge: *"My analytics experience is OpenSearch aggregations rather than a lake, and I'd be clear about the boundary: OpenSearch for operator-facing search and dashboards, S3+Athena for historical analysis."*

</details>

**Gotchas & old-vs-current — S3**

| Interviewers still say | Current reality |
|---|---|
| "S3 is eventually consistent for overwrites" | **Strong read-after-write for all operations** since Dec 2020 |
| "Randomise the key prefix for performance" | Obsolete. S3 auto-partitions; 3,500 writes / 5,500 reads per second **per prefix** 📌 |
| "Use an OAI with CloudFront" | **Origin Access Control (OAC)** — OAI is legacy |
| "Set the bucket to private with an ACL" | **ACLs disabled by default** since April 2023; use policies 📌 |
| "Remember to enable default encryption" | **SSE-S3 by default** on all new objects since Jan 2023 📌 |
| "Block Public Access is opt-in" | **On by default** for new buckets since April 2023 📌 |
| "Multipart is only for files over 5 GB" | Required over 5 GB; **worth it from ~100 MB** for resumability and parallelism |

---

### 4.7 RDS / Aurora (+ RDS Proxy, ElastiCache)

**Mental model**

- A relational database is a **stateful, connection-limited** resource in a world of stateless, infinitely-scaling compute. Every problem in this block comes from that mismatch.
- **Multi-AZ is availability, read replicas are throughput.** They are not the same feature and mixing them up is an instant tell.
- **Aurora separates compute from storage** — a shared, replicated storage layer that all instances read, which is why replicas are fast to add and lag is small.
- **Failover is a DNS change.** Your client must re-resolve, and a cached DNS entry is how a 60-second failover becomes a 15-minute outage.
- **Cache to remove load, not to hide a bad query.** Fix the index first.

---

**Q61 🔴 Multi-AZ vs read replicas vs Aurora replicas.**
<details><summary>Answer</summary>

- **30-sec answer:** **Multi-AZ** is a standby in another AZ kept in sync synchronously; you can't read from it (in the classic single-standby configuration) and its only job is automatic failover. **Read replicas** are asynchronous copies you *can* read from, used to scale reads — and they can lag. **Aurora replicas** are both: they serve reads *and* are failover targets, and because Aurora's storage is shared, replica lag is typically milliseconds rather than seconds.
- **Deep dive:** The distinction matters because people reach for a read replica to get availability and end up with data loss on failover (async replication means unreplicated writes are lost), or reach for Multi-AZ to get read scaling and find they can't connect. RDS also offers **Multi-AZ DB cluster** deployments (two readable standbys, faster failover) which blurs the line 📌 — verify the current options. On Aurora, the cluster gives you two endpoints that matter: the **writer endpoint** and the **reader endpoint**, which load-balances across replicas. Your application must actually use them correctly — sending writes to the reader endpoint fails, and sending all reads to the writer wastes the replicas.
- **Likely follow-ups:**
  - *"Read-after-write on a replica?"* — Not guaranteed. Either route reads-after-writes to the writer for that user's session, or accept staleness and design the UI for it. This is a real bug source and naming it is a seniority signal.
  - *"How much does Multi-AZ cost?"* — Roughly double the instance cost, because you're running a standby. That's the price of an RPO near zero.
- **Trap / red flag:** "We used a read replica for high availability." It's the wrong tool and it implies you haven't run one.
- **My hook:** ⚠️ Honest gap. Bridge (§3.4): deep MySQL as a developer, RDS as a consumer. Say it plainly.

</details>

**Q62 🔴 A Lambda function calls RDS and you start seeing "too many connections". Explain and fix.**
<details><summary>Answer</summary>

- **30-sec answer:** Each warm Lambda execution environment holds its own connection — there's no shared pool across environments, because they're separate processes on separate hosts. So connections scale with **concurrency**, not with traffic smoothness: 500 concurrent invocations means up to 500 connections, and a `db.t3.medium` has a `max_connections` in the low hundreds. The database hits its limit long before Lambda hits any of its own. The fixes, in order of preference: **RDS Proxy**, **reserved concurrency** as a hard cap, and making sure each environment holds **one** connection rather than a pool of ten.
- **Deep dive:** **RDS Proxy** sits between Lambda and the database, maintains a warm pool of database connections, and multiplexes many client connections onto few database connections. It also handles failover faster — it holds the client connection while the backend fails over — and integrates with Secrets Manager and IAM auth. The catch is **pinning**: if a session does something that makes it non-shareable (session variables, temporary tables, prepared statements in some drivers, an open transaction), the proxy pins that client connection to a database connection for its lifetime and you lose the multiplexing benefit. You monitor `DatabaseConnectionsCurrentlySessionPinned` to catch this. The second fix, reserved concurrency, is crude but effective and free: if the database can take 200 connections, cap the function at, say, 100. Third, in Node, don't use a pool of size 10 inside a Lambda — one connection per environment is the correct configuration, since each environment serves one request at a time.
- **Likely follow-ups:**
  - *"Why not just increase max_connections?"* — Each connection costs memory on the instance; raising it trades one failure (rejected connections) for a worse one (the instance swapping or OOMing).
  - *"What's the alternative architecture?"* — Aurora Serverless v2 with the Data API (HTTP, no connections at all) 📌 verify current support, or putting SQS between the API and the database writer so concurrency is bounded by design.
  - *"What about stale connections?"* — Q20's bug: a pooled connection the server already closed. Health-check before reuse and handle the reconnect.
- **Trap / red flag:** "Lambda pools connections for you." It does not.
- **My hook:** ✅ **You have this story.** UTEC — implemented connection pooling with keep-alive checks for MySQL from Lambda, and the intermittent-stale-data bug that came from reusing timed-out connections. Reduced intermittent errors from ~5% to near zero. Tell it as a debugging story; it's better than the textbook answer.

</details>

**Q63 🟠 Aurora's storage architecture, and Serverless v2.**
<details><summary>Answer</summary>

- **30-sec answer:** Aurora decouples compute from storage. The storage layer is a distributed, self-healing volume spread across **three AZs with six copies of the data**, and the database instances write log records to it rather than pushing full pages. Because storage is shared, adding a read replica doesn't copy data, replica lag is typically milliseconds, and failover is fast. **Aurora Serverless v2** scales the *compute* in fine-grained increments (ACUs) in seconds, in place, without dropping connections — unlike v1, which scaled by swapping instances at "scaling points" and could pause entirely.
- **Deep dive:** The write path is the interesting part: Aurora sends redo log records, not dirty pages, and the storage nodes materialise pages themselves, which cuts write amplification dramatically versus classic MySQL replication. The practical consequences you'd use in an interview: replicas are cheap to add, storage auto-grows, backups are continuous and don't hit the instance, and restore/clone is fast (copy-on-write clones for test environments are genuinely useful). Serverless v2 fits spiky or unpredictable workloads and dev environments; for steady high load, provisioned instances with reserved pricing are cheaper. 📌 Verify current minimum ACU (it was lowered, and zero-scaling was added for some configurations).
- **Likely follow-ups:** *"Aurora vs RDS MySQL?"* — Aurora for performance, fast replicas and managed storage; RDS MySQL when you want exact MySQL compatibility including version and plugin support, or lower cost at small scale.
- **Trap / red flag:** Claiming Aurora is "just RDS with more replicas." The storage layer is the whole product.
- **My hook:** ⚠️ Gap. Bridge and move on — don't dwell.

</details>

**Q64 🟠 How do you do a zero-downtime schema change?**
<details><summary>Answer</summary>

- **30-sec answer:** **Expand/contract**, in three deploys. *Expand:* add the new column as nullable with a default, and deploy code that writes to both old and new but still reads the old. *Migrate:* backfill in batches, throttled, while both are being written. *Contract:* deploy code that reads the new column, verify, then drop the old one in a later release. At no point does a running version of the code depend on a schema shape that doesn't exist.
- **Deep dive:** The reason this matters more with Lambda than with a monolith: during a deploy you have **both versions running simultaneously** — old warm environments and new ones — so "deploy the schema change and the code together" is never actually atomic. Details: backfill in bounded batches with a sleep, not one `UPDATE` over 50 million rows, which will lock or blow up replication lag; watch replica lag while you do it; and for MySQL specifically, know which DDL operations are online and which rebuild the table (`pt-online-schema-change` or `gh-ost` exist precisely because some aren't). Renaming a column is never a single step; it's add + dual-write + backfill + switch reads + drop.
- **Likely follow-ups:**
  - *"Where do migrations run in a pipeline?"* — §4.13: a separate, gated step before the application deploy, idempotent and forward-only, never inside application startup where 50 concurrent containers race each other.
  - *"How do you roll back?"* — You don't roll back the schema; you roll forward. That's why every step is backwards-compatible.
- **Trap / red flag:** "We take a maintenance window." Sometimes legitimate, but say it as a considered choice, not as the only tool you have.
- **My hook:** Vkonnect — the phased EC2→Lambda migration is the same discipline applied to code: both versions live at once, so every intermediate state must be valid.

</details>

**Q65 🟠 Caching: cache-aside vs write-through, TTLs and stampedes.**
<details><summary>Answer</summary>

- **30-sec answer:** **Cache-aside** (lazy loading) is my default: on read, check the cache, on miss read the database and populate. It's simple, only caches what's actually used, and tolerates a cache failure gracefully. **Write-through** writes to cache and database together, so reads are always warm but you cache things nobody reads and every write pays cache latency. The failure mode to plan for is a **stampede**: a popular key expires and a thousand concurrent requests all miss and hit the database at once.
- **Deep dive:** Stampede protection, in increasing order of effort: **jittered TTLs** so a thousand keys don't expire in the same second; a **per-key lock** (a Redis `SET NX` with a short TTL) so only one request recomputes while the others wait or serve stale; and **stale-while-revalidate**, where you keep the old value past its logical expiry and refresh in the background. Invalidation strategy matters as much as population: TTL-only is the simplest correct thing; explicit invalidation on write is more accurate and much easier to get wrong (miss one write path and you serve stale forever). My rule is **short TTLs plus explicit invalidation on the paths you control** — belt and braces, because the TTL bounds the damage of a missed invalidation. On AWS this is **ElastiCache** (Redis OSS / Valkey), and from Lambda that means VPC attachment (Q16).
- **Likely follow-ups:**
  - *"What do you cache?"* — Expensive, frequently-read, tolerably-stale data. Not user-specific auth decisions with long TTLs, and never anything where staleness is a correctness bug.
  - *"Cache key design?"* — Include everything that varies the result, including the tenant, or you'll leak one tenant's data to another. That's the single scariest cache bug.
- **Trap / red flag:** Adding a cache to fix a slow query without looking at the query plan first. §8.1.
- **My hook:** Redis is on your stack. `[Fill in: what you cached at UTEC and the TTL/invalidation strategy — this is worth 60 seconds of specifics.]`

</details>

**Q66 🟠 RDS vs DynamoDB — how do you actually decide?**
<details><summary>Answer</summary>

- **30-sec answer:** I decide on **access patterns and query flexibility**, not on scale. If the queries are known, entity-keyed and high-volume — "latest state for machine X", "readings for machine X between two times" — DynamoDB is better: predictable latency, no connection management, no capacity ceiling to plan. If the queries are *unknown* or ad-hoc, or the data is genuinely relational with joins and aggregations across entities, a relational database is better and trying to force it into DynamoDB produces a worse system with more code.

| Choose | When | Because |
|---|---|---|
| **DynamoDB** | Known access patterns, entity-keyed, very high throughput, serverless compute | Predictable p99, no connections, scales without planning |
| **RDS/Aurora** | Ad-hoc queries, joins, aggregations, transactions across many entities, reporting | SQL, referential integrity, mature tooling |
| **Both** | Operational reads in DynamoDB, analytics in a warehouse/lake | Right tool per access pattern |

- **Deep dive:** The honest framing: the strongest argument for a relational database is **the queries you haven't thought of yet**. DynamoDB makes you commit to your access patterns up front, and changing them later means a new GSI or a migration. For a product still discovering its shape, that's a real cost. The strongest argument for DynamoDB is that **it doesn't degrade** — a relational database at 100× load needs a plan; DynamoDB at 100× load needs a bigger bill. And the "both" row is usually the real answer in a system of any size.
- **Likely follow-ups:** *"What about MongoDB?"* — Document model with richer querying than DynamoDB and no connection-free serverless story; you've used it (Vkonnect MERN), so answer from experience rather than theory.
- **Trap / red flag:** "NoSQL scales, SQL doesn't." Both scale; they make different things hard.
- **My hook:** You've shipped MySQL, MongoDB, DynamoDB and OpenSearch. That breadth *is* the answer — say you've chosen wrong before and what it cost.

</details>

**Q67 🟢 Performance Insights, slow query logs and parameter groups.**
<details><summary>Answer</summary>

- **30-sec answer:** **Performance Insights** is the first place I'd look: it shows database load broken down by wait event, SQL statement, user and host, so you see *what the database is waiting on* rather than just CPU. The **slow query log** (with `long_query_time` tuned down) catches individual offenders. **Parameter groups** are where you change engine settings — and they're per-cluster/instance, with some parameters requiring a reboot, which is the gotcha in a production change.
- **Deep dive:** The flow I'd describe: Performance Insights shows the top SQL by load → `EXPLAIN ANALYZE` on it (§8.1) → fix with an index or a rewrite → verify the load drops. Wait events are the diagnostic: `io/table/sql/handler` points at missing indexes or too much data scanned; lock waits point at long transactions; CPU-bound points at sorts, temporary tables or genuinely expensive queries. IAM database authentication plus Secrets Manager rotation is the credentials answer (Q5) — IAM auth issues short-lived tokens so there's no password to rotate for application access, with a connection-rate limit to be aware of 📌.
- **Likely follow-ups:** *"What would you alarm on?"* — CPU, freeable memory, `DatabaseConnections` against max, read/write latency, replica lag, and `DiskQueueDepth`.
- **Trap / red flag:** Diagnosing database problems from application logs only.
- **My hook:** You've done the query-level half on MySQL (indexing, EXPLAIN, slow queries at UTEC). Be explicit that Performance Insights is the tool you'd use, not one you've lived in.

</details>

**Snippet — one connection per execution environment, with a health check (the UTEC bug, fixed):**

```ts
import mysql, { type Connection } from 'mysql2/promise';

let conn: Connection | undefined; // module scope → survives warm invocations

async function getConnection(): Promise<Connection> {
  if (conn) {
    try {
      await conn.ping();          // the fix: the server may have closed it while we were frozen
      return conn;
    } catch {
      try { await conn.end(); } catch { /* already gone */ }
      conn = undefined;
    }
  }
  conn = await mysql.createConnection({
    host: process.env.DB_HOST,     // → RDS Proxy endpoint, not the instance
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD, // → from Secrets Manager, cached with a TTL
    database: process.env.DB_NAME,
    connectTimeout: 5_000,
    // NOT a pool: one execution environment serves one request at a time.
  });
  return conn;
}

export const handler = async (event: { machineId: string }) => {
  const c = await getConnection();
  const [rows] = await c.execute(
    'SELECT id, status FROM machines WHERE id = ? LIMIT 1',
    [event.machineId],           // parameterised — the VAPT lesson, always
  );
  return rows;
};
```

**Gotchas & old-vs-current — RDS**

| Interviewers still say | Current reality |
|---|---|
| "Use a read replica for HA" | Read replicas = read scaling, async, data loss on promotion. **Multi-AZ** = availability |
| "Lambda can't work with RDS" | It can — **RDS Proxy** plus bounded concurrency. It's a design problem, not a prohibition |
| "Aurora Serverless pauses and takes 30 s to wake" | That was **v1**. **v2** scales in place in seconds without dropping connections 📌 |
| "Open a connection pool of 10 in your Lambda" | One connection per environment. The pool belongs in the proxy |

---

### 4.8 Containers on AWS

**Mental model**

- **ECS is AWS's own orchestrator**: a control plane you don't run, with a small vocabulary — cluster, task definition, task, service. **EKS is managed Kubernetes**: much more power, much more to operate.
- **Fargate vs EC2 is about who owns the host.** Fargate: no instances, pay per task's vCPU/memory, no patching. EC2 launch type: you own capacity, you get cheaper compute and GPU/special instance types.
- **`awsvpc` networking gives every task its own ENI and security group** — that's the isolation model, and it's also what limits task density on EC2.
- **Two roles, always** (Q4): task role for your code, execution role for the agent.
- **Scale on the right signal.** For a queue consumer, that's backlog per task, not CPU.

---

**Q68 🔴 When do you choose Fargate over Lambda?**
<details><summary>Answer</summary>

- **30-sec answer:** When the workload breaks one of Lambda's assumptions. Specifically: it runs **longer than 15 minutes**; it needs **sustained high utilisation** where per-request pricing stops being cheap; it's a **long-lived process** (a WebSocket server, a consumer that holds state); it has a **heavy runtime or large dependencies** that make cold starts unacceptable; or it's an **existing container** and rewriting it as handlers isn't worth the effort. Otherwise I default to Lambda, because there's less to operate.
- **Deep dive:** The cost crossover is the interesting part: Lambda is priced per GB-second with no idle charge, so it's cheapest for spiky, low-duty-cycle work and gets progressively worse as utilisation approaches 100%. Fargate charges for the task whether it's busy or not, so it wins for steady load. There's no single crossover number to quote — it depends on memory, duration and traffic shape — and saying *"I'd model it with the actual traffic curve"* is the right answer. The non-cost factors often decide it anyway: Lambda's 15-minute ceiling, the 10 GB memory ceiling, and the fact that a container gives you a normal process with a normal lifecycle, which is much easier for things like a streaming transform that wants to keep a buffer.
- **Likely follow-ups:**
  - *"Fargate vs EC2 launch type?"* — Fargate unless you need specific instance types, GPUs, very high task density, or Spot economics at scale beyond what Fargate Spot gives you.
  - *"Fargate Spot?"* — Up to ~70% cheaper 📌 but tasks can be reclaimed with a 2-minute warning, so use it for interruptible work with graceful shutdown handling (Q72).
- **Trap / red flag:** "Fargate is serverless so it's the same as Lambda." You still own the container, the scaling policy, health checks and graceful shutdown.
- **My hook:** ❌ Gap — use the §3.4 bridge and mention lab (a). The *reasoning* here is fully defensible even without the hands-on.

</details>

**Q69 🔴 Walk me through deploying a Node API on ECS Fargate.**
<details><summary>Answer</summary>

- **30-sec answer:** Build a multi-stage image and push it to **ECR** with an immutable tag. Write a **task definition**: the image, CPU/memory, the **task role** and **execution role**, port mappings, log configuration, environment variables, and secrets injected from Secrets Manager or SSM by ARN. Create a **service** in the cluster with a desired count, `awsvpc` networking in private subnets, and registration with an **ALB target group**. The ALB health check decides whether a task gets traffic; the service's deployment configuration decides how a new version rolls out.
- **Deep dive:** The details that separate a working deploy from a reliable one: (1) **Health checks** — the ALB target group health check must hit a real endpoint that reflects readiness (dependencies reachable), and the grace period must be longer than your app's startup or the service will kill tasks it just started, in a loop (§4.16 D6). (2) **Deployment circuit breaker** — enable it, so a rollout that can't get tasks healthy rolls back automatically instead of churning. (3) **Secrets** — reference them in the task definition's `secrets` block so they're injected as environment variables at start; the *execution* role needs the read permission. (4) **Logging** — `awslogs` driver to CloudWatch by default, or FireLens/Fluent Bit when you need to route elsewhere or filter. (5) **Service Connect** (or Cloud Map) for service-to-service discovery instead of hard-coding internal ALBs.
- **Likely follow-ups:**
  - *"Rolling vs blue/green?"* — Rolling (with `minimumHealthyPercent`/`maximumPercent`) is built in and fine for most services. **Blue/green via CodeDeploy** gives you a full parallel target group, a test listener and instant rollback — worth it for high-risk or customer-facing services.
  - *"How do you scale it?"* — Q70.
- **Trap / red flag:** Putting secrets in the task definition's plain `environment` block. They're then visible in the task definition JSON to anyone with `ecs:DescribeTaskDefinition`.
- **My hook:** ❌ Gap — bridge, and lab (a) in §4.17 turns this from a recitation into an experience.

</details>

**Q70 🟠 How do you auto-scale an ECS service?**
<details><summary>Answer</summary>

- **30-sec answer:** Application Auto Scaling with a **target-tracking** policy is the default: pick a metric, pick a target value, and it adjusts the desired count to hold the metric there. For a web service that's usually `ECSServiceAverageCPUUtilization` or the ALB's `RequestCountPerTarget`. For a **queue consumer**, CPU is the wrong signal — a task waiting on I/O looks idle — so I use **backlog per task**: a custom metric of `ApproximateNumberOfMessagesVisible ÷ runningTaskCount`, with a target of however many messages one task should have outstanding.
- **Deep dive:** `RequestCountPerTarget` is often better than CPU even for web services, because it scales on the thing the user experiences rather than on a proxy for it. Details that matter: **scale-out fast, scale-in slow** (asymmetric cooldowns), because the cost of being slow to scale out is an outage and the cost of being slow to scale in is a few cents; set a **minimum capacity above 1** and spread across AZs; and remember Fargate task startup is tens of seconds to a minute, so target tracking cannot absorb an instantaneous spike — that's what a queue is for. **Scheduled scaling** on top of target tracking handles known patterns (a fleet that wakes up at dawn).
- **Likely follow-ups:** *"Why not just over-provision?"* — Cost, and it doesn't actually help with an unexpected spike; you've just moved the cliff.
- **Trap / red flag:** Scaling a queue consumer on CPU. It's the standard wrong answer.
- **My hook:** Conceptual bridge from Lambda: *"Lambda gave me this for free — concurrency scales with the queue. On ECS you have to say out loud what Lambda decides implicitly, and backlog-per-task is that statement."* That's a genuinely good framing and it turns a gap into insight.

</details>

**Q71 🟠 Task role vs execution role, and how do secrets get in?**
<details><summary>Answer</summary>

- **30-sec answer:** Covered in Q4 and it's worth being crisp: the **task role** is the application's identity — the SDK inside your container picks it up from the container credentials endpoint, and it should have only the permissions your code needs. The **task execution role** is the ECS agent's identity for setup work: pull the image from ECR, fetch the values referenced in the `secrets` block, and create the log stream. Secrets are injected by the agent at task start using the execution role, so they appear as ordinary environment variables to your process without ever being in the task definition in plaintext.
- **Deep dive:** The implication for secret rotation: injected secrets are read **once at task start**, so a rotated secret doesn't reach running tasks — you either restart the service or read the secret at runtime with the task role instead. That trade-off (simple injection vs rotation-aware runtime fetch) is worth naming. Also: the **container credentials endpoint** is `169.254.170.2/…` with a relative URI in an environment variable — knowing that is how you debug "the SDK can't find credentials in my container", and it's also why you should block that address from anything that proxies user-supplied URLs (SSRF).
- **Likely follow-ups:** *"Why is EC2's instance profile not enough?"* — Everything on the instance shares it; task roles give per-task least privilege.
- **Trap / red flag:** Granting the execution role your application's DynamoDB permissions "to make it work". Now the agent can read your data.
- **My hook:** Lambda parallel — one execution role per function at UTEC is the same least-privilege instinct.

</details>

**Q72 🟠 Graceful shutdown in a Node container — why does it matter and how do you do it?**
<details><summary>Answer</summary>

- **30-sec answer:** When ECS stops a task — a deploy, a scale-in, a Spot reclaim — it sends **SIGTERM**, waits `stopTimeout` (30 s by default, up to 120 📌), then **SIGKILL**. If my process ignores SIGTERM, in-flight requests are cut mid-response. The correct behaviour: stop accepting new connections, finish in-flight work, close database and queue connections, then exit. In parallel the ALB deregisters the target and waits for **connection draining** (deregistration delay) so no new requests arrive.
- **Deep dive:** Two Node-specific traps. First, **PID 1**: if your Dockerfile uses shell form (`CMD npm start`), your process runs under a shell that may not forward signals, so SIGTERM never reaches Node — use exec form (`CMD ["node", "dist/server.js"]`) and/or `--init` / tini. This is the single most common reason "my graceful shutdown handler never runs". Second, **ordering**: the readiness signal must fail *before* the server stops accepting, so the load balancer stops sending traffic while you can still serve what's in flight; otherwise you get a window of connection resets. For a **queue consumer** the equivalent is: stop polling for new messages, finish the current batch, and let the visibility timeout return anything you didn't finish.
- **Likely follow-ups:** *"How long should the drain be?"* — Longer than your p99 request duration, shorter than your patience during a deploy. And the ALB deregistration delay and the ECS `stopTimeout` need to be consistent with each other.
- **Trap / red flag:** `process.on('SIGTERM', () => process.exit(0))`. That's not graceful, that's just polite.
- **My hook:** Node depth transfers directly here — §6.5 covers the same handler. This is a question where your Node strength can cover a containers gap.

</details>

**Q73 🟠 ECR: what makes an image pipeline production-grade?**
<details><summary>Answer</summary>

- **30-sec answer:** **Immutable tags** so a tag can never be re-pointed at different bytes — this is what makes "deploy the same artifact to every environment" actually true. **Scan on push** (basic or enhanced, which uses Inspector) with a pipeline gate on critical findings. **Lifecycle policies** to expire untagged and old images, because an ECR repo left alone becomes a surprising storage bill. And a **VPC endpoint** for ECR if tasks run in private subnets without NAT — remembering you need the ECR API endpoint, the ECR DKR endpoint *and* S3 (gateway), since layers come from S3.
- **Deep dive:** That last point is a great one to offer unprompted — it's the reason "my Fargate task can't pull its image" in a private subnet, and knowing it requires having actually hit it or read carefully. On tagging: tag with the **git SHA**, not `latest`; `latest` in a task definition means you can't tell what's running and rollbacks are ambiguous.
- **Likely follow-ups:** *"How do you handle base image CVEs?"* — Rebuild on a schedule, not just on code change, so base-image patches land; enhanced scanning gives you continuous re-scanning of already-pushed images.
- **Trap / red flag:** Deploying `:latest`.
- **My hook:** iProgrammer/Reapmind CI/CD — you can speak credibly about pipeline gates even without ECR specifically.

</details>

**Q74 🟢 When does EKS beat ECS?**
<details><summary>Answer</summary>

- **30-sec answer:** When you need the Kubernetes **ecosystem** or **portability**: Helm charts and operators for off-the-shelf software, a service mesh, GitOps with Argo/Flux, a team that already knows Kubernetes, or a genuine multi-cloud/on-prem requirement. ECS wins when the workload is straightforward AWS-native services and you'd rather not own a control plane's worth of complexity — it has fewer concepts, deeper native IAM integration, and no cluster upgrades to plan.
- **Deep dive:** The cost that people under-weight with EKS is **operational**: version upgrades on a cadence, add-on compatibility (CNI, CoreDNS, kube-proxy), node group lifecycle, and the fact that you now need someone who knows Kubernetes on call. Against that: **Karpenter** for fast, cost-aware node provisioning, **IRSA/Pod Identity** for pod-level IAM, and the **AWS Load Balancer Controller** for ALB/NLB from Ingress resources are genuinely excellent. My honest position for a team of this shape: **ECS Fargate unless there's a specific Kubernetes reason** — and "the industry uses Kubernetes" is not a specific reason.
- **Likely follow-ups:** *"Have you run EKS?"* — No. Say so, then show you know what operating it involves; that's more credible than a half-remembered `kubectl` anecdote.
- **Trap / red flag:** Recommending EKS by default. At a senior level, choosing the simpler thing *and being able to justify it* is the stronger signal.
- **My hook:** ❌ Gap — §9.2 gets you to a defensible floor on the Kubernetes concepts themselves.

</details>

**Q75 🟢 Blue/green and canary on ECS.**
<details><summary>Answer</summary>

- **30-sec answer:** **Rolling** is the default: ECS replaces tasks gradually within `minimumHealthyPercent`/`maximumPercent` bounds, and with the **deployment circuit breaker** enabled it auto-rolls-back if tasks won't stabilise. **Blue/green via CodeDeploy** runs the new version in a second target group with its own test listener, lets you run validation hooks against it before shifting production traffic, then shifts all-at-once, linearly or as a canary — with instant rollback by moving the listener back.
- **Deep dive:** The thing that makes either meaningful is the **rollback trigger**: a CloudWatch alarm on error rate or latency wired into the deployment, so the decision is automatic and fast rather than a human noticing. Without it you have a slower deploy, not a safer one. CodeDeploy's lifecycle hooks (`BeforeAllowTraffic`, `AfterAllowTraffic`) are where smoke tests go — which is precisely your iProgrammer Postman story, mechanised (§4.13).
- **Likely follow-ups:** *"Database changes during blue/green?"* — Both versions are live simultaneously, so expand/contract (Q64) is mandatory.
- **Trap / red flag:** Blue/green with a breaking schema change.
- **My hook:** iProgrammer — post-deploy Postman collection emailed as sign-off. Say explicitly: *"that was a manual-ish gate; the AWS-native version is a CodeDeploy lifecycle hook with an alarm-driven rollback."*

</details>

---

### 4.9 OpenSearch Service

> 🎯 **This block is your strongest AWS territory and it overlaps directly with Deere's published stack. Spend real time here and make sure you can tell the UTEC story in 90 seconds and in 5 minutes.**

**Mental model**

- OpenSearch is an **inverted index**, not a database. It's a *derived* read model — fast, flexible, and never the source of truth.
- An index is split into **shards**; a shard is a Lucene index and it's the unit of parallelism, recovery and imbalance. Shard sizing is the single biggest operational decision.
- **Near real time means ~1 second**, because documents become searchable at the next **refresh**, not at write.
- **Mappings are a schema and they're mostly immutable.** You change them by **reindexing behind an alias**.
- **Bulk everything.** Per-document indexing is how you melt a cluster.

---

**Q76 🔴 How do you keep OpenSearch in sync with the source of truth?**
<details><summary>Answer</summary>

- **30-sec answer:** **Change data capture**, never dual writes. The database is the source of truth; every change emits an event — DynamoDB Streams, or in my case a change feed out of MySQL — and a consumer translates it into a bulk index or delete operation keyed by the entity's ID. Because the document ID is deterministic, the pipeline is idempotent: a replay overwrites rather than duplicating. And because it's a pipeline rather than a synchronous dual write, a temporary OpenSearch outage means a backlog, not permanent divergence.
- **Deep dive:** The three options and why CDC wins:

| Approach | How | Why not / why yes |
|---|---|---|
| **Dual writes** | App writes DB and OpenSearch in the same request | ❌ A partial failure diverges permanently with no repair path, and it couples request latency to the cluster's health |
| **Periodic full reindex** | Cron job rebuilds the index | ⚠️ Simple and a good *backstop*, but stale between runs and expensive at scale |
| **CDC** | Stream of changes → consumer → bulk index | ✅ One source of truth, replayable, backpressure-tolerant |

  What makes it production-grade is the tooling around it — and this is the part I actually built: a **full migration** job for the initial load, an **incremental sync** for normal operation, and a **targeted re-index by entity ID** for when one record drifts and you need to repair it without rebuilding everything. That last one is what you want at 2 a.m. Plus **versioning**: carry the source record's version or updated-at and use OpenSearch's external version type so an out-of-order retry can't overwrite newer data with older.
- **Likely follow-ups:**
  - *"What's the lag?"* — Change capture + queue + consumer + the 1-second refresh. Seconds in normal operation. Say the number honestly; "real time" is a claim you'll be asked to defend.
  - *"How do you know it's in sync?"* — Compare counts and checksums per partition on a schedule, and alarm on divergence. Plus `IteratorAge`/queue age for freshness.
  - *"What if a document fails to index?"* — The bulk API returns **per-item** errors and a `200` overall; you must inspect `response.errors` and each item's status. Not doing this is the classic silent data-loss bug.
- **Trap / red flag:** Treating a `200` from the bulk API as success. Partial failures are the normal case.
- **My hook:** 🎯 **UTEC.** MySQL → SQS → Lambda → OpenSearch, with custom analyzers, multi-field search with boosting, faceted filtering, edge n-gram autocomplete and cursor pagination. ~2 s → ~200 ms (and ~5 s → ~50 ms on the search path per your own notes — `[reconcile which number you quote and use one consistently]`). Plus the migrate/sync/re-index tooling and the change-watching Lambda.

</details>

**Q77 🔴 How do you reindex with zero downtime?**
<details><summary>Answer</summary>

- **30-sec answer:** **Aliases.** The application never talks to a concrete index; it talks to an alias like `machines`. To change a mapping I create `machines_v2` with the new mapping, run the **Reindex API** from v1 to v2 (or replay from the source), catch up the changes that happened during the reindex, then **atomically swap the alias** in a single request that removes v1 and adds v2. Rollback is the same operation in reverse, and v1 stays around until I'm confident.
- **Deep dive:** The subtlety is the **catch-up window**: reindexing a large index takes time, and writes continue during it. Two ways to handle it — keep the CDC consumer dual-writing to both indices during the migration (the alias for writes points at both, or the consumer writes to both explicitly), or record a watermark and replay changes since that point after the bulk reindex finishes. Either way, the deterministic document ID makes the replay safe. Other details: turn `refresh_interval` to `-1` and `number_of_replicas` to `0` during a bulk load then restore them (much faster), and use the reindex API's `slices` for parallelism.
- **Likely follow-ups:**
  - *"Why can't you just change the mapping?"* — Most field mappings are immutable once data is indexed; you can add new fields, but not change a field's type or analyzer. That's the whole reason this dance exists.
  - *"How do you test the new mapping?"* — Point a read alias at v2 in a staging environment, or query v2 directly and diff results against v1 before swapping.
- **Trap / red flag:** Having the application reference index names directly. Then every mapping change is a deploy and there's no clean rollback.
- **My hook:** ✅ Direct — this is exactly the operational layer you built at UTEC. `[Confirm you used aliases; if you didn't, say what you did and that aliases are what you'd do now — that's still a strong answer.]`

</details>

**Q78 🟠 Shards and replicas — how do you size them?**
<details><summary>Answer</summary>

- **30-sec answer:** Target shards in the **10–50 GB** range, with a bias toward the smaller end for search-heavy workloads 📌. Primary shard count is fixed at index creation (you change it by reindexing), so estimate total index size at your retention horizon and divide. Replicas are changeable any time and each one is a full copy: one replica doubles storage and gives you read throughput plus the ability to survive a node loss. Zero replicas on a production index means data loss when a node dies.
- **Deep dive:** The two failure modes at the extremes. **Too many small shards** ("oversharding") is the more common one: every shard has fixed memory and file-handle overhead on the cluster, and a query fans out to every shard, so thousands of tiny shards makes the cluster slow and the master node unhappy. **Too few huge shards** means poor parallelism, painful recovery times and an inability to rebalance. For time-series data the answer is **time-based indices** (`telemetry-2026-09`) with **Index State Management** rolling them over by size or age and moving old ones to warm/cold storage or deleting them — so shard count stays bounded and deleting old data is dropping an index rather than a mass delete-by-query, which is enormously cheaper.
- **Likely follow-ups:**
  - *"Cluster is yellow — what does that mean?"* — Replicas unassigned (primaries all fine). Red means a primary is unassigned: data is unavailable. Yellow on a single-node cluster is normal and expected.
  - *"How many data nodes?"* — Driven by storage and by heap; dedicated master nodes (3, for quorum) once the cluster is non-trivial.
- **Trap / red flag:** "We'll just add shards later." Primary shard count is fixed at creation.
- **My hook:** ✅ You've sized an index in production. `[Fill in: index size, shard count, node type at UTEC — concrete numbers here are very persuasive.]`

</details>

**Q79 🟠 Mappings, analyzers and the queries you actually used.**
<details><summary>Answer</summary>

- **30-sec answer:** A **mapping** is the schema: field types plus how text is analysed. The key distinction is **`text` vs `keyword`** — `text` is analysed into tokens for full-text search and can't be used for exact matching, sorting or aggregation; `keyword` is stored whole and is what you aggregate, sort and filter on. Most real fields want **both**, via a multi-field mapping. An **analyzer** is the tokenisation pipeline: character filters, a tokenizer, then token filters like lowercase, stop words, stemming or synonyms.
- **Deep dive:** What I built at UTEC and why: **custom analyzers** for domain terminology, because the standard analyzer mangles compound domain terms; **multi-field search with field boosting** (title weighted higher than body) via a `multi_match` query, because relevance is a product decision, not a default; **faceted filtering** with aggregations on `keyword` sub-fields for severity, date range and category; **edge n-gram** tokenisation for autocomplete, which pre-computes prefixes at index time so the query is a cheap term lookup rather than a wildcard (a leading-wildcard query is the thing to avoid — it can't use the index); and **cursor-style pagination** rather than deep `from`/`size` offsets, because deep paging forces every shard to return `from + size` documents to the coordinating node and falls over. The right tools there are `search_after` with a tiebreaker sort, or the PIT/scroll APIs for exports.
- **Likely follow-ups:**
  - *"Query vs filter context?"* — Query context scores; filter context doesn't and is **cacheable**. Anything that's a yes/no predicate (status, date range, tenant) belongs in `filter`, which is both faster and cacheable. This is the single highest-leverage OpenSearch optimisation and it's a great answer to volunteer.
  - *"Mapping explosion?"* — Dynamic mapping on user-supplied keys creates a field per key and eventually kills the cluster. Disable dynamic mapping or use `flattened` for arbitrary key-value data.
- **Trap / red flag:** Aggregating on a `text` field, or using `from: 10000`.
- **My hook:** ✅ Direct and detailed. This is the answer where you sound like you've operated the thing, because you have.

</details>

**Q80 🟠 Managed domains vs OpenSearch Serverless, and how do you secure it?**
<details><summary>Answer</summary>

- **30-sec answer:** A **managed domain** is a cluster you size — instance types, node counts, storage — with full control over shards, plugins and versions. **Serverless** removes capacity planning and separates indexing from search compute, billed in OCUs; it's good for spiky or unpredictable workloads and for vector search, but it doesn't support everything a managed domain does 📌 and the cost model is different enough that you must model it. Security: put the domain **inside a VPC** (so it has no public endpoint at all), use **fine-grained access control** for index- and document-level permissions mapped to IAM roles, enforce HTTPS and node-to-node encryption, and never — ever — attach an open access policy.
- **Deep dive:** The historical horror story is worth knowing: publicly-accessible Elasticsearch/OpenSearch domains with open access policies have been one of the most common sources of mass data exposure. VPC-only plus IAM-signed requests (SigV4) is the baseline. Fine-grained access control also gives you **document-level security**, which is one way to do multi-tenancy — though I'd generally prefer per-tenant filtering enforced in a query-building layer the client can't bypass, because a filter you forget is a leak and a role mapping you forget is also a leak; at least the query layer is testable.
- **Likely follow-ups:** *"How does a Lambda sign a request to OpenSearch?"* — SigV4-signed HTTP; with the SDK/`@opensearch-project/opensearch` client's AWS connection plugin, using the execution role's credentials. And if the domain is VPC-only, the Lambda must be VPC-attached (Q16).
- **Trap / red flag:** A public domain with an IP-based access policy. That's a finding, not a design.
- **My hook:** ✅ UTEC — and this connects to the VAPT story: security posture on the search layer was part of the hardening.

</details>

**Q81 🟢 Common OpenSearch failures and what you check first.**
<details><summary>Answer</summary>

| Symptom | Likely cause | First check | Fix |
|---|---|---|---|
| **429 / bulk rejections** | Write queue full — indexing faster than the cluster can absorb | `ThreadpoolWriteRejected`, bulk queue depth | Smaller bulk batches, back off and retry with jitter, cap consumer concurrency, scale data nodes |
| **Cluster yellow** | Replicas unassigned | `_cluster/health`, `_cat/shards` | Add a node, or accept it on a single-node dev cluster |
| **Cluster red** | A primary shard unassigned — data unavailable | `_cluster/allocation/explain` | Restore from snapshot; investigate node loss/disk |
| **Disk watermark hit** | Storage full → index blocked read-only | `ClusterIndexWritesBlocked` alarm | Delete/roll over old indices, expand storage, then clear the read-only block |
| **Mapping explosion** | Dynamic mapping on arbitrary keys | Field count per index | `flattened` type or disable dynamic mapping; reindex |
| **Slow queries** | Leading wildcards, deep pagination, aggregations on `text`, no filter context | Slow log, `_search` profile API | Move predicates to filter context, `search_after`, fix mappings |
| **Search results stale** | CDC consumer lagging | Queue age / `IteratorAge` | Scale the consumer; check for a poison document |

- **Deep dive:** The metric I'd alarm on first for a search-backed product is **consumer lag**, because stale results are a silent failure — the system looks healthy and gives wrong answers. Second is `ClusterIndexWritesBlocked`, because a disk watermark turns the index read-only and everything downstream fails in confusing ways.
- **My hook:** ✅ UTEC — reserved concurrency on the indexer existed to prevent exactly the 429 row in that table.

</details>

---

### 4.10 Networking

**Mental model**

- A VPC is a private IP range you slice into **subnets per AZ**. A subnet is "public" only because its route table sends `0.0.0.0/0` to an **Internet Gateway** — there is no other difference.
- **Security groups are stateful and allow-only** (return traffic is automatic). **NACLs are stateless** and have allow *and* deny rules — which means you must allow the return traffic explicitly, and that's where NACL bugs come from.
- **Private subnets reach out through NAT; nothing reaches in.** NAT costs money per hour *and* per GB.
- **VPC endpoints are the way to talk to AWS services without the internet** — gateway (S3, DynamoDB, free) and interface/PrivateLink (most others, paid).
- Almost every AWS networking interview question is really one of two questions: *"why can't this thing reach that thing"* or *"why is this thing reachable when it shouldn't be."*

---

**Q82 🔴 Design a VPC for a three-tier application.**
<details><summary>Answer</summary>

- **30-sec answer:** One VPC with a `/16`, three availability zones, and three subnet tiers per AZ: **public** subnets holding just the ALB and NAT gateways; **private application** subnets for ECS tasks or VPC-attached Lambdas; and **private data** subnets for RDS and ElastiCache with no route to the internet at all. Security groups reference each other rather than CIDRs: the ALB's SG allows 443 from the internet, the app SG allows traffic **from the ALB's SG**, and the database SG allows 5432 **from the app SG**. That chain is the security model.
- **Deep dive:** Sizing: a `/16` gives plenty of room; I'd use `/20` or `/24` per subnet depending on expected task/ENI count, and **leave gaps** because you cannot resize a subnet later. Three AZs rather than two, because during an AZ outage two AZs means you've lost half your capacity while everyone else is also scaling. NAT gateways: one **per AZ**, because a single NAT in one AZ is both a single point of failure and a source of cross-AZ data transfer charges — and NAT is expensive enough that for a Lambda-only workload talking to S3 and DynamoDB I'd use **gateway endpoints and no NAT at all**. Route tables: public subnets → IGW; private subnets → NAT in the same AZ; data subnets → no `0.0.0.0/0` route whatsoever.
- **Likely follow-ups:**
  - *"Where does TLS terminate?"* — Usually at the ALB with an ACM certificate, then re-encrypt to the backend if the data warrants it. For end-to-end encryption requirements, terminate at the task instead, or use an NLB passing TCP through.
  - *"How do developers reach the database?"* — Not via a bastion with a public IP and an SSH key. **SSM Session Manager** port forwarding — no inbound ports, no keys, and every session logged in CloudTrail.
- **Trap / red flag:** Putting RDS in a public subnet "with a security group to protect it". One misconfigured rule and it's on the internet.
- **My hook:** UTEC nested CloudFormation — the VPC and its subnets were almost certainly one of the nested stacks. `[Fill in: did you write the networking stack? If so this is a strong, differentiated answer.]`

</details>

**Q83 🔴 Security groups vs NACLs.**
<details><summary>Answer</summary>

- **30-sec answer:** Security groups are **stateful** and attach to an ENI: you allow inbound 443 and the response goes out automatically, and there are **no deny rules** — anything not allowed is denied. NACLs are **stateless** and attach to a subnet: they evaluate rules in numbered order, they have explicit allows *and* denies, and because they're stateless you must allow the **ephemeral port range** for return traffic or connections hang. I use security groups for essentially all access control, and NACLs only as a coarse subnet-level guardrail — typically to block a CIDR outright.
- **Deep dive:** The most valuable security-group feature is **referencing another security group as a source**, which means rules describe *roles* ("the app tier") instead of IP ranges that change as you scale. That's what keeps a security model intact through auto-scaling. The classic NACL bug: someone adds a deny rule with a low number and a matching allow with a higher number — first match wins in NACLs, unlike security groups where all rules are evaluated as a union.
- **Likely follow-ups:**
  - *"Connection hangs (not refused) — what does that tell you?"* — A hang means packets are being dropped silently: security group or NACL. A refusal means something answered: nothing listening, or the app rejected it. That distinction is a genuinely useful debugging heuristic and worth saying.
  - *"Which applies first for inbound?"* — NACL at the subnet boundary, then the security group at the ENI.
- **Trap / red flag:** "I added a deny rule to the security group." They don't exist.
- **My hook:** UTEC VAPT — network-level hardening was part of the scope.

</details>

**Q84 🟠 VPC endpoints — gateway vs interface, and why do you care?**
<details><summary>Answer</summary>

- **30-sec answer:** A **gateway endpoint** exists for S3 and DynamoDB only: it's a route-table entry, it's **free**, and traffic to those services stays on the AWS network instead of going through NAT. An **interface endpoint** (PrivateLink) puts an ENI with a private DNS name in your subnet for most other services; it costs per hour per AZ plus per GB, but it works for things like Secrets Manager, KMS, ECR, SQS and CloudWatch Logs.
- **Deep dive:** The reason this matters in practice is **money and blast radius**. A Lambda in a private subnet writing to S3 through a NAT gateway pays NAT data processing per GB on top of the hourly charge — at telemetry volume that's a meaningful line item, and a gateway endpoint makes it zero. On blast radius: with endpoints you can run private subnets with **no internet route at all**, which removes an entire class of exfiltration and SSRF risk. Endpoint policies let you go further and restrict *which* buckets are reachable through the endpoint — so even a compromised task can't upload your data to an attacker's bucket. That's a strong answer to volunteer.
- **Likely follow-ups:**
  - *"My Fargate task in a private subnet can't start."* — It needs ECR API, ECR DKR **and** the S3 gateway endpoint (layers live in S3), plus CloudWatch Logs. Missing any one of those gives a confusing failure (Q73).
  - *"Interface endpoint DNS?"* — Enable private DNS and the normal service hostname resolves to the endpoint's private IP, so no code changes.
- **Trap / red flag:** Assuming a private subnet automatically has private AWS service access. It doesn't; without NAT or endpoints it has nothing.
- **My hook:** Bridge: *"For a Lambda that only needs DynamoDB and S3, I'd argue for gateway endpoints and no NAT — it's cheaper and strictly safer."* That's a cost-and-security answer in one sentence, which is exactly the senior register.

</details>

**Q85 🟠 ALB vs NLB, and Route 53 routing policies.**
<details><summary>Answer</summary>

- **30-sec answer:** **ALB** is layer 7: path- and host-based routing, HTTP health checks, TLS termination, WAF integration, and targets that can be IPs, instances or Lambdas — it's the default for HTTP services. **NLB** is layer 4: extremely high throughput, ultra-low latency, static IPs per AZ, and it can preserve the client's source IP — use it for TCP/UDP protocols, for extreme performance, or when a client needs a fixed IP to allow-list. **Route 53** then decides which endpoint a name resolves to: simple, weighted (canaries, blue/green at DNS level), latency-based, failover (with health checks), geolocation, and multi-value.
- **Deep dive:** The DNS caveat that matters operationally: Route 53 failover depends on clients honouring TTL, and many don't — the JVM historically cached DNS forever, and Node's resolver plus the OS both cache. So a DNS-level failover is not a fast failover; for seconds-level recovery you want the load balancer doing it inside a region. Health checks are the other half: a health check that only tests "does the port answer" will happily route traffic to an instance whose database connection is dead, so the health endpoint should reflect the dependencies the request actually needs — while not being so deep that a transient dependency blip takes the whole fleet out of service. That balance is a genuinely good thing to discuss.
- **Likely follow-ups:** *"ALB to Lambda?"* — Supported, and cheaper than API Gateway at high volume, but you lose the API-management features (Q29).
- **Trap / red flag:** Using DNS-based failover as your only regional HA mechanism and calling the RTO "seconds".
- **My hook:** No deep story → reason from first principles; that's acceptable for this one.

</details>

**Q86 🟢 Peering vs Transit Gateway.**
<details><summary>Answer</summary>

- **30-sec answer:** **VPC peering** is a one-to-one, non-transitive connection: cheap, simple, no bandwidth bottleneck, but the number of connections grows as n² and A-peered-to-B-peered-to-C does not let A reach C. **Transit Gateway** is a hub: every VPC attaches once, routing is centralised with route tables per attachment, and it supports transitive routing, on-prem via VPN/Direct Connect, and cross-region peering. Peering for two or three VPCs; Transit Gateway once you're managing a mesh or connecting on-prem.
- **Deep dive:** Transit Gateway costs per attachment per hour plus per GB processed, so it's not free convenience — at small scale peering is genuinely better. The other constraint that decides it early: **overlapping CIDRs can't be peered or routed**, so a company that let every team pick `10.0.0.0/16` has a problem no gateway solves. That's the argument for central IP address management (and IPAM) before you need it.
- **Likely follow-ups:** *"How does on-prem connect?"* — Site-to-Site VPN over the internet (cheap, encrypted, variable latency) or **Direct Connect** (dedicated, predictable, expensive, with a lead time). For a company with factories and dealers, both appear.
- **Trap / red flag:** Claiming peering is transitive.
- **My hook:** ❌ No story. Be brief and correct; this is a P2 for good reason.

</details>

---

### 4.11 Observability

**Mental model**

- **Three questions, three tools.** *Is it broken?* → metrics and alarms. *Why is it broken?* → logs. *Where in the chain is it broken?* → traces.
- **A correlation ID is the cheapest observability investment you will ever make** — and the one most often missing.
- **Alarm on symptoms users feel** (error rate, latency, backlog age), not on causes (CPU). Cause metrics are for diagnosis, not paging.
- **Logs cost real money at volume.** Ingestion and retention are both billed, and `console.log(event)` at telemetry scale is a bill with a person's name on it.
- **CloudTrail ≠ CloudWatch ≠ Config.** Who did what to the *infrastructure*, versus how the *application* is behaving, versus what the configuration *is* and was.

---

**Q87 🔴 Something is slow in production. Walk me through what you look at.**
<details><summary>Answer</summary>

- **30-sec answer:** First, scope it: is it *everything* or one endpoint, and did it start at a deploy? I look at the API's p99 latency and error rate by route, then at the Lambda `Duration` p95/p99 and `Throttles` for the function behind it, then at the downstream: DynamoDB `SuccessfulRequestLatency` and `ThrottledRequests`, queue age, database CPU and connections. If there's an X-Ray trace, I go straight to the service map and find which segment grew. In parallel, I check the deployment timeline — the correlation with a deploy is the single most useful piece of evidence.
- **Deep dive:** The discipline is to narrow by *layer*, not to guess. The specific sequence I'd narrate: (1) **Is it the whole system or one path?** CloudWatch dashboard with per-route latency. (2) **Did it change, or has it always been like this?** Compare to the same hour last week — a lot of "sudden" slowness is a threshold being crossed, not a regression. (3) **Which layer?** X-Ray/ADOT trace, or per-layer metrics if there's no tracing. (4) **What changed?** Deploys, config changes (CloudTrail), traffic shape, data volume growth. (5) **Then** form a hypothesis and test it with a specific query. And the meta-point: if I can't answer these because the instrumentation isn't there, the first fix is the instrumentation, because otherwise the next incident is the same conversation.
- **Likely follow-ups:**
  - *"You have no tracing. Now what?"* — Timestamps and a correlation ID through structured logs get you most of the way: log the duration of each outbound call with the correlation ID and you can reconstruct a trace with a Logs Insights query.
  - *"p99 jumped but p50 didn't — what does that suggest?"* — A subset of requests: cold starts, one hot partition, a specific tenant's data volume, or a retry path. Averages hide this, which is why I never alarm on averages.
- **Trap / red flag:** "I'd check the logs" with no structure to it. Everyone checks the logs; the answer is *which query, on which metric, to test which hypothesis*.
- **My hook:** UTEC — the OpenSearch migration started from exactly this: measuring where the ~2 s was actually going rather than assuming.

</details>

**Q88 🔴 Give me five CloudWatch Logs Insights queries you actually use.**
<details><summary>Answer</summary>

- **30-sec answer:** These five cover most incidents. I keep them saved in the account so they're one click during an incident rather than something I'm writing under pressure.

**1 — Error count by error type (find the dominant failure):**
```
fields @timestamp, @message
| filter level = "error"
| stats count(*) as errors by errorName
| sort errors desc
| limit 20
```

**2 — p50 / p95 / p99 duration from the Lambda REPORT line:**
```
filter @type = "REPORT"
| stats count(*) as invocations,
        pct(@duration, 50) as p50,
        pct(@duration, 95) as p95,
        pct(@duration, 99) as p99,
        max(@duration) as max
        by bin(5m)
```

**3 — Cold starts: how many, and how expensive:**
```
filter @type = "REPORT" and ispresent(@initDuration)
| stats count(*) as coldStarts,
        avg(@initDuration) as avgInit,
        pct(@initDuration, 99) as p99Init
        by bin(15m)
```

**4 — Slowest endpoints (from structured application logs):**
```
fields @timestamp, route, durationMs, correlationId
| filter ispresent(durationMs)
| stats count(*) as n, pct(durationMs, 99) as p99 by route
| sort p99 desc
| limit 20
```

**5 — Follow one request end to end across services:**
```
fields @timestamp, @log, service, msg, durationMs
| filter correlationId = "REPLACE-WITH-ID"
| sort @timestamp asc
```

- **Deep dive:** Two notes. Query **2 and 3 rely on the REPORT line**, which Lambda emits for free — so even a function with no instrumentation at all gives you duration, billed duration, memory used and init duration. `@memorySize` vs `@maxMemoryUsed` is how you right-size memory without Power Tuning. Query **5 only works if you emit a correlation ID**, which is the point of Q89. For a throttle check, `Throttles` is a metric rather than a log, so that one lives on the dashboard.
- **Likely follow-ups:** *"Logs Insights is slow/expensive over a month of data."* — True; it scans. Use a narrow time window, and for recurring questions turn the query into a **metric filter** so it becomes a cheap metric instead of a repeated scan.
- **Trap / red flag:** Not knowing that `@initDuration` exists. It's the direct measurement of the cold-start question everyone asks.
- **My hook:** `[Fill in: what you actually had on the UTEC dashboards — this is a good "here's how we operated it" detail.]`

</details>

**Q89 🔴 How do you trace a request across API Gateway → Lambda → SQS → Lambda?**
<details><summary>Answer</summary>

- **30-sec answer:** Two mechanisms, and I'd use both. **X-Ray** (or ADOT/OpenTelemetry): enable active tracing on API Gateway and the functions, instrument the SDK clients, and the trace header propagates automatically for most hops — though **across SQS you must pass the trace context in message attributes** or the trace breaks at the queue. And independently of tracing, I generate a **correlation ID** at the edge, put it in every structured log line, and propagate it in message attributes and outbound headers, so I can reconstruct a request from logs alone.
- **Deep dive:** Why both: X-Ray gives you the service map and the latency breakdown, which is what you want for "where is the time going". The correlation ID gives you the full log narrative, which is what you want for "what actually happened to this specific machine's reading". X-Ray also **samples** — by default it does not trace every request — so the one failing request you care about may not have a trace, while the logs have everything. On the SQS hop specifically: Lambda will link traces for SQS if the trace header is passed through 📌 (behaviour has improved over time — verify), but propagating your own ID is unconditional and free. I'd use **ADOT** over the X-Ray SDK for new work, because OpenTelemetry is vendor-neutral and the team may not stay on X-Ray.
- **Likely follow-ups:**
  - *"Where does the ID come from?"* — Accept a client-provided `x-correlation-id` if present (so a client can correlate its own retries), else generate one. Powertools' Logger does this with a configurable key.
  - *"Sampling strategy?"* — Sample a low percentage of successes and 100% of errors, which is where the information is.
- **Trap / red flag:** Assuming tracing "just works" across asynchronous boundaries. Queues and streams break the chain unless you carry the context.
- **My hook:** UTEC CDC — a change flowing MySQL → SQS → Lambda → OpenSearch is exactly this multi-hop problem, and *"can you prove this specific record made it?"* is the operational question the re-index tool existed to answer.

</details>

**Q90 🟠 What would you alarm on for a serverless API, and what wakes someone up?**
<details><summary>Answer</summary>

- **30-sec answer:** I separate **paging** alarms from **ticketing** alarms. Page on user-visible symptoms: API 5xx rate above a threshold over a few minutes, p99 latency above the SLO, DLQ message count above zero, queue age climbing past the point where it's recoverable. Ticket (don't page) on leading indicators: throttle counts, error-rate increases that aren't yet user-visible, cost anomalies, certificate expiry. If an alarm fires and nobody can do anything at 3 a.m., it shouldn't page.
- **Deep dive:** Alarm types: **static thresholds** where you know the number; **anomaly detection** where the normal value is seasonal (telemetry volume varies by time of day and by season — a fixed threshold either misses or cries wolf); and **composite alarms** to combine conditions and suppress noise, e.g. "error rate high AND deployment in progress" routed differently from a spontaneous spike. I also insist on the **M-out-of-N** evaluation setting so a single bad datapoint doesn't page, and on `treatMissingData` being set deliberately — the default behaviour on missing data is a classic source of both false alarms and silent ones when a function stops being invoked entirely. That last one is worth calling out: **"no data" can be the most serious state**, because it means the pipeline stopped.
- **Likely follow-ups:**
  - *"SLOs and error budgets?"* — Define an SLI (proportion of requests under X ms with a non-5xx status), set an SLO, and the error budget is the allowed failure. It converts "should we ship or stabilise?" from an argument into arithmetic.
  - *"RED and USE?"* — RED for request-driven services: **R**ate, **E**rrors, **D**uration. USE for resources: **U**tilisation, **S**aturation, **E**rrors. Lambda and API Gateway → RED; a database or a queue → USE.
- **Trap / red flag:** Alarming on CPU for Lambda (there is no CPU metric you control) or paging on every error.
- **My hook:** Vkonnect — "added CloudWatch alarms for error rate and latency monitoring" during the Lambda migration. Build the answer out from there.

</details>

**Q91 🟠 CloudTrail vs CloudWatch vs Config — when do you reach for each?**
<details><summary>Answer</summary>

- **30-sec answer:** **CloudTrail** answers *who called which API, when, from where* — it's the audit log of actions against AWS itself, and it's how you answer "who deleted the table" or "when did this security group change". **CloudWatch** is telemetry about how things are *behaving* — metrics, logs, alarms. **AWS Config** records the *state* of resources over time and evaluates them against rules, so it answers "which buckets currently have versioning off" and "what did this security group look like last Tuesday".
- **Deep dive:** The practical gaps: CloudTrail records **management events** by default; **data events** (S3 object-level `GetObject`, DynamoDB item-level operations, Lambda invocations) are opt-in and separately billed — which is why "check CloudTrail" fails for an S3 AccessDenied investigation unless someone enabled them in advance (Q53). Config is how you get continuous compliance (with conformance packs, and Security Hub aggregating findings across accounts), and its configuration timeline is genuinely useful during an incident. For a multi-account setup, an organisation trail into a locked-down central S3 bucket with Object Lock is the pattern — so the audit log survives someone with admin in a member account.
- **Likely follow-ups:** *"How long do you keep CloudTrail?"* — Event history is 90 days in the console; a trail to S3 with lifecycle rules is how you keep years.
- **Trap / red flag:** Expecting `GetObject` calls in CloudTrail by default.
- **My hook:** UTEC VAPT — audit trails and logging were part of the compliance conversation; EY Risk.ai had an explicit audit-log requirement for regulatory compliance. Use the EY one, it's stronger.

</details>

**Q92 🟢 Embedded Metric Format and custom metrics — why not just `PutMetricData`?**
<details><summary>Answer</summary>

- **30-sec answer:** `PutMetricData` is a synchronous API call inside your request path: it adds latency, it can throttle, it costs per call, and if it fails you have to decide whether to fail the request. **EMF** writes a specially-structured JSON log line to stdout and CloudWatch extracts the metrics from it asynchronously — so emitting a custom metric costs you a `console.log`, and you get the metric *and* the full log context together with the dimensions you chose.
- **Deep dive:** The dimension discipline matters more than the mechanism: every unique combination of dimension values is a separate custom metric, billed separately, so putting a high-cardinality value like `machineId` or `userId` in a dimension produces an enormous bill and an unusable graph. High-cardinality values go in the log **properties** (searchable in Logs Insights), low-cardinality values like `route`, `tenantTier` or `outcome` go in **dimensions**. That distinction is the whole skill.
- **Likely follow-ups:** *"What business metrics would you emit?"* — For a telemetry pipeline: readings ingested, readings rejected by reason, end-to-end lag from `occurredAt` to indexed, faults detected. Those are the numbers a product owner asks about, and having them is what makes you useful beyond the infrastructure.
- **Trap / red flag:** `machineId` as a metric dimension.
- **My hook:** Bridge: *"I've built structured logging by hand; EMF is the version where the metrics come for free from the same line."*

</details>

---

### 4.12 Infrastructure as Code

> 💪 **This is your differentiator.** Most engineers at 5–6 years consume infrastructure someone else wrote. You've written nested CloudFormation stacks for a 6M-user platform. Go deep here — it's one of the few places you can be *more* experienced than the interviewer expects.

**Mental model**

- IaC's real value isn't automation, it's **reviewability and reproducibility**: the infrastructure change goes through the same PR, the same review and the same history as the code.
- **CloudFormation is a state machine AWS runs for you**; **Terraform is a state file you run.** That one difference explains most of the operational differences between them.
- **CDK is not a competitor to CloudFormation** — it synthesises to it. Everything you know about CFN still applies underneath.
- **Drift is the enemy.** Every console change makes the template a lie.
- **Stateful resources need `RETAIN`.** A stack delete should never be able to take a database with it.

---

**Q93 🔴 Nested stacks vs cross-stack exports — what's the trap?**
<details><summary>Answer</summary>

- **30-sec answer:** **Nested stacks** are child stacks created by a parent, with values passed as parameters and returned as outputs — the whole tree deploys and rolls back as one unit. **Cross-stack references** use `Export`/`ImportValue` between independent stacks. The trap with exports is that **an exported value cannot be changed or deleted while another stack imports it** — so a "shared infrastructure" stack exporting a VPC ID, subnet IDs and security groups becomes permanently frozen: any update that would modify an exported resource is rejected, and you can't delete the stack at all. Untangling it later is genuinely painful.
- **Deep dive:** What I'd do instead: for values that *must* be shared, publish them to **SSM Parameter Store** and have consuming stacks read them at deploy time — you get the sharing without the hard dependency, at the cost of losing CloudFormation's dependency enforcement (a change can now break a consumer without CloudFormation stopping you, so you need a pipeline that redeploys consumers). Nested stacks avoid the export problem but have their own costs: the whole tree is one deployment unit, so a failure in one child rolls back everything, and the parent's change set doesn't always show you what will actually change deep in the tree. My rule: **nested stacks for things that genuinely share a lifecycle** (an API and its functions and its tables), **separate stacks with SSM lookups across lifecycle boundaries** (network vs application), and **exports almost never**.
- **Likely follow-ups:**
  - *"How do you split a monolithic stack?"* — Carefully. Resources can't move between stacks without being recreated, unless you use **resource import** — remove them from the old stack with `DeletionPolicy: Retain`, then import them into the new one. Rehearse it in a non-production account first.
  - *"What's a change set?"* — A preview of what an update will do, including **replacements**, which is the thing that matters: a property change that forces replacement on an RDS instance is a data-loss event you want to see before you approve it.
- **Trap / red flag:** Not knowing that exports lock. It's the single most expensive CloudFormation lesson and having learned it is a credibility marker.
- **My hook:** 🎯 **Your territory.** UTEC nested CloudFormation stacks. `[Fill in: how you split them — network / data / API / workers? — and one thing that went wrong.]` The "one thing that went wrong" is what makes this answer land.

</details>

**Q94 🔴 A stack is stuck in `UPDATE_ROLLBACK_FAILED`. What do you do?**
<details><summary>Answer</summary>

- **30-sec answer:** That state means the update failed *and* the rollback also failed — usually because a resource was changed or deleted outside CloudFormation, or a resource can't return to its previous state (an S3 bucket that isn't empty, a security group still referenced, a Lambda whose code artifact is gone). The recovery is **`ContinueUpdateRollback`**, and if specific resources keep failing you pass `ResourcesToSkip` for them — CloudFormation then marks those as `UPDATE_COMPLETE` without touching them, which gets the stack back to a usable state at the cost of the template no longer matching reality for those resources. You then reconcile them deliberately.
- **Deep dive:** The important follow-through is the reconciliation: after skipping resources, run **drift detection** to see exactly where the template and reality disagree, then fix each one — either by manually restoring the resource to the template's state or by updating the template to match. Skipping and walking away leaves a landmine for the next deploy. Prevention is the real answer: no console changes in production (enforce with IAM — deny mutating actions to humans in the production account and make the pipeline role the only thing that can change infrastructure), **stack policies** to protect critical resources from replacement, and `DeletionPolicy: Retain` plus `UpdateReplacePolicy: Retain` on anything stateful.
- **Likely follow-ups:**
  - *"What if `ContinueUpdateRollback` won't work at all?"* — Worst case you delete and recreate the stack, which is why `Retain` on stateful resources is what makes that survivable. It's a bad day, not a catastrophe, *if* you planned for it.
  - *"How did it happen?"* — CloudTrail will tell you who changed what outside the pipeline.
- **Trap / red flag:** Having only read about this. If you've done it, say so with the detail — it's an unmistakable "has operated production" signal.
- **My hook:** 🎯 Your §3.4 bridge already says *"a bad afternoon you only have once."* `[Fill in the actual incident if you had one.]`

</details>

**Q95 🔴 CDK vs CloudFormation vs Terraform vs SAM — which would you pick here and why?**
<details><summary>Answer</summary>

- **30-sec answer:** My honest answer is **whatever the team already uses**, because IaC consistency is worth more than my preference — a second tool means two state models, two review processes and two ways to be surprised. If it's greenfield and the team is TypeScript-first, I'd pick **CDK**: the same language as the application, real types and IDE support, L2 constructs that generate sane defaults and least-privilege IAM, and it synthesises to CloudFormation so everything I know about stacks, change sets and drift still applies.

| | CloudFormation | CDK | Terraform | SAM |
|---|---|---|---|---|
| Language | YAML/JSON | TypeScript/Python/… | HCL | YAML (CFN superset) |
| State | Managed by AWS | Managed by AWS (it *is* CFN) | **Your state file + locking** | Managed by AWS |
| Multi-cloud | ❌ | ❌ (mostly) | ✅ | ❌ |
| Abstraction | Low | **High** (L2/L3 constructs) | Modules | Serverless-specific |
| Preview | Change sets | `cdk diff` | `terraform plan` | Change sets |
| Testing | `cfn-lint`, `cfn-guard` | **Unit tests + assertions** | `terratest`, `tflint` | Same as CFN |
| Best for | Explicit control, AWS-only | AWS-only teams who write code | Multi-cloud, existing TF estate | Pure serverless, fast local dev |

- **Deep dive:** The CDK trade-offs I'd name unprompted, because pretending it's free is the junior answer: (1) **The abstraction hides things** — an L2 construct may create resources you didn't ask for (log groups, roles, custom resources), and you need `cdk diff` and occasionally the synthesised template to know what you're actually deploying. (2) **Version churn** — CDK upgrades can produce surprising diffs. (3) **It's still CloudFormation underneath**, so all the CFN limits apply (resource counts, the same `UPDATE_ROLLBACK_FAILED` states). Against that, **`cdk diff` plus assertion tests plus `cdk-nag`** for security rules in CI is a genuinely better workflow than reviewing 900 lines of YAML.
- **Likely follow-ups:**
  - *"Terraform's state — what's the operational crux?"* — The **remote backend and locking**. State in S3; historically you needed a DynamoDB table for locking, but **Terraform 1.10+ supports native S3 state locking via `use_lockfile`** 📌 (verify the version and current guidance). Without locking, two concurrent applies corrupt state. And state contains secrets in plaintext, so the bucket must be encrypted and tightly controlled.
  - *"Workspaces vs separate state per environment?"* — Separate state files (and ideally separate accounts) per environment. Workspaces share a backend and a configuration and make it too easy to apply to the wrong environment.
- **Trap / red flag:** "Terraform is better than CloudFormation" as a blanket statement. They make different trade-offs and the team's existing estate usually decides it.
- **My hook:** ✅ CFN depth is real. Be precise about the CDK/Terraform boundary per §3.4 — the calibrated answer beats the confident one.

</details>

**Q96 🟠 What does `cdk bootstrap` do, and what are L1/L2/L3 constructs?**
<details><summary>Answer</summary>

- **30-sec answer:** **Bootstrap** provisions the resources CDK needs in an account/region before it can deploy: an S3 bucket and ECR repository for assets (bundled Lambda code, Docker images), plus a set of IAM roles the CLI assumes to do the deployment. It's a one-time per account/region step and it's why a fresh account fails on the first `cdk deploy`. **Constructs** come in three levels: **L1** (`Cfn*`) is a one-to-one mapping to a CloudFormation resource, auto-generated, no defaults. **L2** is the curated AWS-authored abstraction with sensible defaults and `grant*` methods. **L3** ("patterns") composes several resources into a solution, e.g. an ALB-fronted Fargate service in a few lines.
- **Deep dive:** The practical guidance: use L2 by default; drop to L1 via the **escape hatch** (`node.defaultChild as CfnBucket`) when you need a property the L2 doesn't expose — which happens whenever a new AWS feature ships ahead of the construct library. Be cautious with L3: they're excellent for getting started and opaque when you need to change one thing. The bootstrap roles are also a security consideration — they're powerful, and in a multi-account setup you scope which accounts may deploy into which via the trust policy.
- **Likely follow-ups:** *"How do you test CDK?"* — `assertions` module: synth the stack and assert on the template (`Template.fromStack(stack).hasResourceProperties(...)`), plus snapshot tests to catch unintended diffs. That's a real advantage over YAML.
- **Trap / red flag:** Not knowing bootstrap exists — it's the first thing anyone hits.
- **My hook:** ⚠️ Light experience. The CDK snippets in §4.1 and §4.3 are yours to walk through; do so and be honest about depth.

</details>

**Q97 🟠 How do you manage multiple environments and accounts?**
<details><summary>Answer</summary>

- **30-sec answer:** **Separate AWS accounts per environment** — dev, staging, production — as the primary isolation boundary, under AWS Organizations with SCPs as guardrails. Accounts give you hard blast-radius separation, independent quotas, and clean cost attribution in a way that tags and prefixes within one account never do. Then one pipeline promotes the **same artifact** through the accounts, with configuration supplied per environment rather than rebuilt.
- **Deep dive:** Configuration per environment should be data, not divergent code: CDK context or a config module keyed by environment, and runtime config in SSM Parameter Store per account. The rule I'd insist on: **no `if (env === 'prod')` branches in infrastructure code** beyond sizing parameters, because then production is the least-tested configuration you own. For CloudFormation across accounts, **StackSets** deploy a template to many accounts/regions from a management account — right for organisation-wide baselines (logging, guardrails, IAM roles), overkill for application stacks. **CDK Pipelines** is the CDK-native version: a self-mutating pipeline that updates itself when you change the pipeline definition, then deploys to each stage.
- **Likely follow-ups:** *"How do you stop someone deploying to prod manually?"* — IAM: humans get read-only in production; only the pipeline role can mutate. Break-glass access exists, is alarmed, and is reviewed.
- **Trap / red flag:** One account with `dev-` and `prod-` prefixes. One typo away from an incident, and quota exhaustion in dev throttles production.
- **My hook:** `[Fill in: how many accounts did UTEC use? If it was one account with prefixes, say so honestly and say what you'd change — that's a fine answer.]`

</details>

**Q98 🟢 Drift detection, custom resources and deletion policies.**
<details><summary>Answer</summary>

- **30-sec answer:** **Drift detection** compares the live resources against the template and reports differences — I'd run it on a schedule and alarm on drift, because drift silently turns your template into fiction and the next deploy is where you find out. **Custom resources** (a Lambda backing a CloudFormation resource type, or the newer CloudFormation Registry resource types) are the escape hatch for things CloudFormation can't do natively — seeding a table, creating an OpenSearch index and its mapping at deploy time, calling a third-party API. **`DeletionPolicy: Retain`** and **`UpdateReplacePolicy: Retain`** on stateful resources are non-negotiable.
- **Deep dive:** Custom resources are powerful and are also the most common source of stacks that get stuck: if the Lambda fails to send its response signal to the pre-signed S3 URL, CloudFormation waits for the full timeout (up to an hour) and then fails. Rules: always respond, including from your error handler; make the handler idempotent because it can be invoked more than once; and handle `Delete` properly — a `Delete` handler that throws will block stack deletion forever. `cfn-response` exists to get this right; use it rather than hand-rolling the HTTP PUT.
- **Likely follow-ups:** *"What does `UpdateReplacePolicy` protect against?"* — A property change that forces resource replacement (renaming a DynamoDB table, changing an RDS engine in certain ways). Without it, the old resource — and its data — is deleted.
- **Trap / red flag:** Not knowing that replacement is a thing. A change set that says "Replacement: True" on a database is the most important line in any CloudFormation review.
- **My hook:** ✅ CFN depth again. If you've written a custom resource, lead with it — it's an unusual thing to have done at this level.

</details>

**Q99 🟢 How do you review an infrastructure PR?**
<details><summary>Answer</summary>

- **30-sec answer:** Same rigour as an application PR plus three infrastructure-specific checks. First, **what gets replaced** — I read the change set or `cdk diff` for replacements on stateful resources before I read anything else. Second, **IAM** — does any policy have `*` on actions or resources, and could it be scoped to a resource ARN. Third, **deletion and retention** — do stateful resources have `Retain`, are log groups created with an explicit retention (an implicitly-created log group defaults to never expire, which is a slow-growing bill).
- **Deep dive:** Automate what you can so review is about judgement rather than checklist: **`cfn-lint`** and **`cfn-guard`** or **`cdk-nag`** in CI to enforce rules (no open security groups, encryption on, no public buckets), a **plan/diff posted as a PR comment** so reviewers see the actual effect rather than the source diff, and **snapshot tests** so unintended changes to shared constructs surface immediately. The cultural point: infrastructure PRs get *less* review than code PRs in most teams, and the blast radius is larger. Saying that out loud is a good senior signal.
- **Likely follow-ups:** *"Who approves a production apply?"* — A manual approval gate in the pipeline, with the diff attached.
- **Trap / red flag:** Approving infra PRs by reading only the source diff.
- **My hook:** Code review is explicitly in the JD ("participate in code reviews to ensure high code quality"). This answer shows you review infrastructure with the same seriousness — that's the mentoring/quality signal they're asking for.

</details>

**Gotchas & old-vs-current — IaC**

| Interviewers still say | Current reality |
|---|---|
| "Terraform needs a DynamoDB table for state locking" | 📌 **Verify** — S3 **native state locking** (`use_lockfile`) landed in Terraform 1.10+; the DynamoDB table is no longer required |
| "CDK is a different tool from CloudFormation" | CDK **synthesises to** CloudFormation. Every CFN behaviour and limit still applies |
| "Use `Export`/`ImportValue` to share values" | Exports **lock** the exporting stack. Prefer SSM Parameter Store across lifecycle boundaries |
| "Stacks are fine, just delete and recreate" | Only with `DeletionPolicy: Retain` on stateful resources — otherwise that's a data-loss event |
| "cfn-nag" | Still exists; **`cdk-nag`** and **`cfn-guard`** are the current AWS-supported paths 📌 |

---

### 4.13 CI/CD on AWS

**Mental model**

- **Build once, promote the same artifact.** If staging and production build separately, you tested a different binary than you shipped.
- **No long-lived credentials in CI.** OIDC federation to an IAM role is the current answer, and "we store an access key as a secret" is the answer that dates you.
- **A pipeline is a series of gates, not a series of steps.** Each gate should be able to stop the release.
- **A deploy that can't roll back automatically isn't a safe deploy** — the canary needs an alarm wired to it.
- **Database migrations are the hard part**, because they're the one step that isn't reversible by redeploying.

---

**Q100 🔴 How do you authenticate GitHub Actions to AWS without storing keys?**
<details><summary>Answer</summary>

- **30-sec answer:** **OIDC federation.** I register GitHub's OIDC provider (`token.actions.githubusercontent.com`) as an identity provider in the account, then create an IAM role whose trust policy accepts tokens from that provider **with a condition on the `sub` claim** pinning the specific repository and branch or environment. The workflow requests an OIDC token with `permissions: id-token: write` and exchanges it for short-lived AWS credentials. No secrets stored, nothing to rotate, nothing to leak.
- **Deep dive:** The condition is the whole security model, and it's the part people get wrong. A trust policy that only checks the audience (`sts.amazonaws.com`) and not the `sub` claim will accept a token from **anyone's** GitHub repository — that's a complete account compromise waiting to happen. The `sub` should pin `repo:org/repo:ref:refs/heads/main` or, better, `repo:org/repo:environment:production` combined with GitHub environment protection rules, so only a reviewed deployment to that environment can assume the production role. I'd also have **separate roles per environment** with different permissions — the dev role can't touch production — and keep the deployment role's permissions scoped to the stacks it manages rather than `AdministratorAccess`, which is what most pipelines quietly end up with.
- **Likely follow-ups:**
  - *"CodePipeline instead?"* — CodePipeline/CodeBuild/CodeDeploy is the AWS-native path: no federation needed (it's already IAM), tight CodeDeploy integration for Lambda and ECS deployments, and it stays inside your VPC/account boundary. The trade-off is a less pleasant developer experience and less ecosystem than GitHub Actions. If the team is on GitHub, I'd use Actions for build/test and CodeDeploy for the traffic-shifting deploy.
  - *"What about the artifact?"* — Built once, pushed to ECR or an S3 artifact bucket with an immutable identifier (git SHA), and every environment deploys *that*.
- **Trap / red flag:** "We store `AWS_ACCESS_KEY_ID` in GitHub secrets." It works, and it's the thing a senior engineer is expected to have moved past.
- **My hook:** Reapmind CI/CD (CodeCommit + Amplify + a backend pipeline) — AWS-native, so credentials weren't the problem; say that, and say OIDC is what you'd use for GitHub-hosted repos. `[Verify what Reapmind actually used before claiming specifics.]`

</details>

**Q101 🔴 What gates would you put in a pipeline for a serverless API?**
<details><summary>Answer</summary>

- **30-sec answer:** In order: **lint and type-check** (fast, catches most of it), **unit tests** with a coverage floor, **build once** and record the artifact, **IaC checks** (`cdk diff` posted to the PR, `cdk-nag`/`cfn-guard` rules), **integration tests** against real or emulated AWS (LocalStack or a deployed ephemeral stack), **deploy to staging**, **post-deploy smoke tests** against the deployed stage, then a **manual approval** for production, a **canary deploy** with an alarm-driven automatic rollback, and **post-deploy smoke tests again** in production.
- **Deep dive:** The smoke-test-after-deploy gate is the one most pipelines skip and it's the one that catches the failures unit tests never will — a wrong environment variable, a missing IAM permission, a resource that exists in staging and not production. That's exactly the gate I've run in production: **the pipeline executed the full Postman collection after each deploy and emailed the report to the client and the team, and that report was the deploy sign-off.** The modern version of that is a Newman run in the pipeline failing the stage on a non-2xx, plus a CodeDeploy `AfterAllowTraffic` hook so the canary rolls back on failure rather than a human reading an email. Other gates worth naming: **contract tests** if other teams consume the API, **dependency and secret scanning** (`npm audit`, Dependabot, a secret scanner so a committed key never reaches a build log), and **database migrations as an explicit gated step** before the application deploy.
- **Likely follow-ups:**
  - *"Where do migrations run?"* — A dedicated step: forward-only, idempotent, run once (not from application startup where N containers race), and expand/contract so the old code still works (§4.7 Q64).
  - *"How long should the pipeline take?"* — Fast enough that people don't batch changes to avoid it. If it's 40 minutes, developers merge big risky changes; if it's 8, they merge small safe ones. That's a culture argument, not just an engineering one.
- **Trap / red flag:** Tests that only run pre-merge. The deployed artifact in the real environment is a different thing from the code on your laptop.
- **My hook:** 🎯 **iProgrammer — the Postman post-deploy gate emailed as sign-off.** This is your most distinctive CI/CD story. Lead with it, then say what you'd modernise.

</details>

**Q102 🟠 Canary deploys with automatic rollback — how do you actually wire it?**
<details><summary>Answer</summary>

- **30-sec answer:** For Lambda: publish a version, and have **CodeDeploy** shift traffic on the alias (canary 10% for 5 minutes, then the rest) with **CloudWatch alarms** attached to the deployment group. If an alarm goes into ALARM during the bake, CodeDeploy shifts everything back to the previous version automatically. For ECS: blue/green with CodeDeploy, the same alarm wiring, and the listener swaps back on failure. SAM and CDK both generate this configuration.
- **Deep dive:** The design questions are which alarms and how long to bake. Alarms should include at least the function's `Errors` rate and p99 `Duration`, and ideally a **business metric** — "readings successfully indexed per minute" catches a class of failure that technical error rates don't (the function returns 200 and does the wrong thing). Bake time has to be long enough for the canary to accumulate statistically meaningful traffic: on a low-traffic endpoint, 5 minutes at 10% may be three requests, so the canary proves nothing and you're better off with a longer linear rollout or a synthetic canary generating traffic. That trade-off — **canaries need traffic to be meaningful** — is a good thing to raise unprompted.
- **Likely follow-ups:**
  - *"What can a canary not catch?"* — Anything that needs time or volume: a slow memory leak, a schema change that only breaks month-end processing, or a failure mode that only appears at full load.
  - *"Provisioned concurrency during a shift?"* — Must be provisioned on the new version too, or the canary traffic eats cold starts and your latency alarm fires for the wrong reason (Q17).
- **Trap / red flag:** A canary with no alarms attached. Common, and it's theatre.
- **My hook:** Vkonnect — zero-downtime deploys. Be precise about what you actually had (§3.5).

</details>

**Q103 🟠 Feature flags and configuration — where does AppConfig fit?**
<details><summary>Answer</summary>

- **30-sec answer:** Feature flags decouple *deploy* from *release*: ship the code dark, turn it on for a subset, turn it off instantly if it misbehaves — without a rollback. **AWS AppConfig** is the managed version: configuration profiles with validators, gradual deployment strategies (roll the flag out over N minutes), and automatic rollback if a CloudWatch alarm fires — the same safety model as a canary, applied to configuration. From Lambda you read it via the AppConfig extension, which caches locally so you're not making an API call per invocation.
- **Deep dive:** The discipline flags need: every flag has an **owner and an expiry**, because a codebase with 200 stale flags has 2^200 untested configurations and nobody knows which branches are live. I'd also distinguish **release flags** (short-lived, delete after rollout) from **operational flags** (long-lived kill switches for expensive features — which are genuinely valuable to keep). The AppConfig validator feature is underrated: a bad configuration push can take a system down exactly like a bad deploy, and a JSON Schema or Lambda validator stops it at the door.
- **Likely follow-ups:** *"Flags vs environment variables?"* — Environment variables need a deploy to change; flags change at runtime. Use variables for things that are properties of the environment, flags for things you want to change without shipping.
- **Trap / red flag:** Treating flags as free. They're conditional complexity with a maintenance cost.
- **My hook:** No AppConfig story → bridge: *"I've done the same thing with config in a database or parameter store; AppConfig adds the validation and the gradual rollout with rollback, which is the part I'd have had to build."*

</details>

**Q104 🟢 Trunk-based vs GitFlow, and what does that mean for the pipeline?**
<details><summary>Answer</summary>

- **30-sec answer:** **Trunk-based** — short-lived branches, merged to main daily, main always deployable, releases cut from main — is what I'd argue for, because it keeps merges small and makes continuous deployment possible. **GitFlow** (develop, release branches, hotfix branches) makes sense when you ship versioned software to customers who upgrade on their own schedule, and it's overhead when you deploy a service you control several times a week.
- **Deep dive:** The connection to everything else in this section: trunk-based only works if the pipeline is fast and trustworthy and if you have **feature flags** for anything that spans more than a day's work. Without flags, trunk-based means either long branches (back to GitFlow) or half-built features in production. So the branching model isn't an isolated preference — it's a consequence of your testing and flagging maturity. With a vendor/client setup there's often also a client-driven release calendar, which pushes toward release branches; I'd adapt rather than evangelise.
- **Likely follow-ups:** *"How do you handle a hotfix?"* — On trunk-based: fix on main, deploy through the same pipeline with the same gates. If the pipeline is too slow to hotfix through, that's a pipeline problem, not a reason for a separate process.
- **Trap / red flag:** Arguing dogmatically for either. The right answer is about team size, release cadence and test confidence.
- **My hook:** `[Fill in: what UTEC/Reapmind actually used. Either answer is fine; having a reasoned opinion about it is the point.]`

</details>

**Snippet — GitHub Actions deploying CDK with OIDC (no stored keys):**

```yaml
name: deploy
on:
  push:
    branches: [main]

permissions:
  id-token: write   # required to request the OIDC token
  contents: read

jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test -- --coverage
      - run: npm audit --audit-level=high

  deploy-staging:
    needs: build-test
    runs-on: ubuntu-latest
    environment: staging          # GitHub environment protection rules apply here
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          # The trust policy on this role MUST pin the sub claim to this repo+environment.
          role-to-assume: arn:aws:iam::111122223333:role/gha-deploy-staging
          aws-region: us-east-1
      - run: npx cdk deploy --require-approval never --all
      # The gate that catches what unit tests cannot: hit the deployed stage.
      - run: npx newman run postman/smoke.json --env-var baseUrl=$STAGING_URL
        env:
          STAGING_URL: ${{ vars.STAGING_URL }}

  deploy-prod:
    needs: deploy-staging
    runs-on: ubuntu-latest
    environment: production       # manual approval configured on the GitHub environment
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::444455556666:role/gha-deploy-prod
          aws-region: us-east-1
      - run: npx cdk deploy --require-approval never --all
      - run: npx newman run postman/smoke.json --env-var baseUrl=$PROD_URL
        env:
          PROD_URL: ${{ vars.PROD_URL }}
```

---

### 4.14 Well-Architected, resilience & cost

**Mental model**

- **Six pillars:** Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability. You don't need to recite them; you need one real trade-off per pillar.
- **Everything fails.** Design for the failure, then decide how much it's worth spending to reduce its probability.
- **Retries are dangerous.** An unbounded retry storm turns a brownout into an outage. Backoff, jitter, and a budget.
- **RPO and RTO are business numbers**, not engineering preferences. Ask for them before designing DR.
- **The biggest cost lever is usually architectural**, not a discount: what you store, how long, and how much data moves between AZs and out of AWS.

---

**Q105 🔴 Explain retries with exponential backoff and jitter. Why jitter?**
<details><summary>Answer</summary>

- **30-sec answer:** Exponential backoff means each retry waits longer than the last — 100 ms, 200 ms, 400 ms — so a struggling downstream gets breathing room instead of the same load again immediately. **Jitter** randomises that delay. Without it, every client that failed at the same instant retries at the same instant, so you get synchronised waves that hit the recovering service harder than the original spike. With **full jitter** — sleep a random duration between zero and the backoff ceiling — the retries spread out and the service actually recovers.
- **Deep dive:** The full-jitter formula from the AWS Builders' Library: `sleep = random(0, min(cap, base * 2^attempt))`. Just as important as the algorithm: (1) **only retry idempotent or idempotency-keyed operations**, because retrying a non-idempotent write is how you create duplicates; (2) **only retry retryable errors** — a 500, a throttle, a timeout — never a 400, which will fail identically every time; (3) **cap total attempts and total elapsed time**, so a retry loop can't outlive the caller's own timeout; and (4) **don't stack retries at every layer** — if the SDK retries 3 times, your code retries 3 times, and the queue redelivers 5 times, one logical request becomes 45 attempts. AWS SDK v3 has configurable retry modes (`standard`, `adaptive`) with built-in backoff, and `adaptive` adds client-side rate limiting that backs off the whole client when it sees throttling. I'd set `maxAttempts` explicitly rather than inherit the default.
- **Likely follow-ups:**
  - *"What's a retry budget?"* — Cap retries as a percentage of total requests, so retries can never become a majority of your traffic. Prevents the retry storm structurally rather than per-call.
  - *"Circuit breaker?"* — After N consecutive failures, stop calling entirely for a cooling period and fail fast, then let a trial request through to test recovery. It protects *you* from a slow dependency consuming all your concurrency, which is the failure that cascades.
- **Trap / red flag:** "I retry three times with a 1-second delay." No jitter, no exponential growth, and usually no check on whether the error is retryable.
- **My hook:** Bridge: *"The Lambda + SQS pattern gives you a lot of this for free — the queue's redelivery is the retry, with the visibility timeout as the backoff — which is one reason I default to it over in-process retry loops."*

</details>

**Q106 🔴 Our AWS bill doubled last month. Walk me through it.**
<details><summary>Answer</summary>

- **30-sec answer:** First **find it, don't guess it**: Cost Explorer grouped by service, comparing month over month, then drill into the service that grew — by usage type, by linked account, by tag. Then separate the two possible causes: **more usage** (traffic grew, or a loop is generating work) versus **same usage, worse configuration** (someone turned on a feature, changed a storage class, added a NAT gateway). Cost Anomaly Detection should have flagged it already, and if it isn't enabled, enabling it is the first remediation.
- **Deep dive:** The suspects I'd check in order, because they're the usual culprits in a serverless estate:

| Suspect | Why it doubles | Where to look |
|---|---|---|
| **CloudWatch Logs ingestion** | Someone added `console.log(event)`, or debug logging left on | Logs usage type, log group size |
| **NAT Gateway data processing** | Traffic that should use VPC endpoints going out via NAT | NAT `BytesOutToDestination` |
| **Data transfer** | Cross-AZ chatter, or egress to the internet | Usage type `DataTransfer-*` |
| **DynamoDB** | On-demand with a traffic spike, or a new GSI doubling write cost, or a runaway Scan | Consumed capacity by table/index |
| **Lambda** | A recursive loop, a retry storm, or a memory bump across the estate | Invocations and GB-seconds by function |
| **S3** | Storage growth without lifecycle, or **incomplete multipart uploads** accumulating invisibly | Storage Lens, S3 Inventory |
| **Idle resources** | A forgotten dev cluster, an unattached EBS volume, an idle NAT or ALB | Trusted Advisor, Compute Optimizer |

  Then the levers: **Graviton/arm64** for Lambda and Fargate; **Savings Plans** for steady compute; **right-sizing** via Compute Optimizer and Lambda Power Tuning; **S3 lifecycle** and Intelligent-Tiering; **log retention** set explicitly on every log group (the default of never-expire is a compounding cost); **VPC endpoints** to kill NAT charges; and **DynamoDB capacity mode** matched to the traffic shape. Structurally: **tagging and account separation** so the next time this happens the answer takes ten minutes instead of a day.
- **Likely follow-ups:**
  - *"What's the first thing you'd do differently?"* — Budgets with alerts and Cost Anomaly Detection, so you find out in days rather than on the invoice.
  - *"How do you make cost a team habit?"* — Put cost per environment on the same dashboard as latency. Invisible costs grow.
- **Trap / red flag:** Jumping to Reserved Instances. Discounts on waste are still waste — fix the architecture first, then buy commitments for what's left.
- **My hook:** ✅ Vkonnect — **35% infrastructure cost reduction** from EC2 → Lambda, i.e. pay-per-use instead of always-on. That's a real cost story with a real number. `[Confirm the 35% figure before quoting it — it's from your own notes.]`

</details>

**Q107 🔴 What are the DR strategies and how do you choose?**
<details><summary>Answer</summary>

- **30-sec answer:** Four, in increasing cost and decreasing recovery time. **Backup and restore** — backups in another region, restore when needed; RPO/RTO in hours, cheapest. **Pilot light** — data replicated continuously and a minimal core running, scale up on failover; RTO in tens of minutes. **Warm standby** — a scaled-down but fully functional copy running; RTO in minutes. **Multi-site active/active** — full capacity in both regions serving traffic; RTO near zero and the highest cost and complexity. The choice comes from the **business's RPO and RTO**, not from engineering ambition.

| Strategy | RPO | RTO | Cost | Complexity |
|---|---|---|---|---|
| Backup & restore | Hours | Hours+ | $ | Low |
| Pilot light | Minutes | 10s of min | $$ | Medium |
| Warm standby | Seconds–min | Minutes | $$$ | Medium-high |
| Active/active | ~0 | ~0 | $$$$ | High |

- **Deep dive:** The questions I'd ask before picking: *how much data can we lose* (RPO) and *how long can we be down* (RTO), **in money**. For a fleet-management platform the answer probably differs by component: losing 15 minutes of telemetry might be survivable because machines buffer and resend, while losing the work-order system for four hours during harvest season might not. That per-component reasoning is the senior answer — a single DR tier for the whole system is usually over-spending on some parts and under-spending on others. Then the mechanics: cross-region backups for DynamoDB and RDS, S3 cross-region replication, IaC in every region so infrastructure can be recreated, and — the part everyone skips — **actually testing the failover**, because an untested DR plan is a document, not a capability.
- **Likely follow-ups:**
  - *"Active/active with DynamoDB global tables?"* — Possible, but last-writer-wins conflict resolution changes your data model (Q51). Don't propose it casually.
  - *"What's often forgotten?"* — DNS and TTLs, quota limits in the secondary region (your account limits aren't automatically the same), and the secrets/keys the secondary region needs.
- **Trap / red flag:** Proposing multi-region active/active without being asked for an RTO. It's expensive, and it makes every correctness problem harder.
- **My hook:** No multi-region story → bridge honestly and reason from the requirement.

</details>

**Q108 🟠 Timeouts, circuit breakers and bulkheads — why all three?**
<details><summary>Answer</summary>

- **30-sec answer:** They solve three different failure modes. **Timeouts** stop a slow dependency from consuming your capacity indefinitely — every outbound call gets one, and it should be tighter than your own caller's timeout so you can return a useful error rather than being cut off. **Circuit breakers** stop you from hammering a dependency that's already failing, and let you fail fast instead of queueing. **Bulkheads** partition your resources so one dependency's failure can't consume all of them — separate connection pools, separate concurrency limits, separate queues per tenant or per workload.
- **Deep dive:** The failure this prevents is the classic cascade: a downstream service slows from 50 ms to 5 s; your requests pile up; every worker is blocked waiting; your service stops responding to *everything*, including the endpoints that don't touch that dependency. Timeouts bound the damage, circuit breakers stop adding to it, and bulkheads confine it to the affected feature. In a serverless world the bulkhead is often **reserved concurrency per function** — the function that calls the flaky partner API can't consume all the account's concurrency and starve the ingest path. **Load shedding** is the fourth: when you're over capacity, reject early with a 429 rather than accepting work you'll fail at anyway, and prioritise — shed the analytics query before the safety alert.
- **Likely follow-ups:**
  - *"Timeout values?"* — Derived from the dependency's p99 plus headroom, not a round number someone liked. And the SDK's default timeouts are often far longer than you want.
  - *"Where would you set a circuit breaker in Lambda?"* — In-process state doesn't survive across environments, so the state has to be shared — a flag in DynamoDB or ElastiCache — or you accept per-environment breakers, which still helps.
- **Trap / red flag:** No timeout on outbound HTTP calls. Node's default for many clients is effectively none, which is how one slow partner API takes down a service.
- **My hook:** UTEC — reserved concurrency as a bulkhead protecting OpenSearch. That's the pattern, and you've used it.

</details>

**Q109 🟠 One probing question per Well-Architected pillar.**
<details><summary>Answer</summary>

- **30-sec answer:** Rather than reciting the pillars, here's the question I'd expect from each and the answer I'd give.

| Pillar | The probing question | My answer, in one line |
|---|---|---|
| **Operational Excellence** | "How do you know a deploy made things worse?" | Alarms wired to the canary, post-deploy smoke tests, and dashboards comparing to the same hour last week |
| **Security** | "How does least privilege survive contact with a deadline?" | It has to be generated, not hand-written — `grant*` in CDK, Access Analyzer to tighten, `cdk-nag` in CI to stop regressions |
| **Reliability** | "What happens when an AZ goes away?" | Three AZs, NAT per AZ, Multi-AZ data tier, and capacity headroom so losing a third doesn't cascade |
| **Performance Efficiency** | "How do you know your Lambda memory is right?" | Power Tuning and `@maxMemoryUsed`, not a guess |
| **Cost Optimization** | "What's your biggest cost line and why?" | If I can't answer that in 30 seconds, tagging and Cost Explorer discipline is the first fix |
| **Sustainability** | "Does efficiency work matter beyond the bill?" | Graviton, right-sizing and deleting idle resources reduce energy as well as cost — same actions, second justification |

- **Deep dive:** The framework's real value is as a **review ritual** — running a Well-Architected Review on a workload forces the questions nobody raises voluntarily, and it produces a prioritised risk list rather than a vague sense of unease. I'd propose it at a design review, not as a certification exercise.
- **Trap / red flag:** Reciting the six pillars as a list with no opinion attached.
- **My hook:** Security and cost are your two genuinely strong pillars (VAPT; the 35% reduction). Reliability is the one to reinforce this week.

</details>

**Q110 🟢 What's your idempotency and consistency story across a whole system?**
<details><summary>Answer</summary>

- **30-sec answer:** I'd describe it as three layers. At the **edge**, client-supplied idempotency keys on mutating requests (Q40). In the **pipeline**, idempotent consumers using conditional writes or deterministic document IDs (Q13, Q76). At the **data layer**, an explicit decision about which reads are allowed to be stale and for how long — GSIs are eventually consistent, replicas lag, search indexes lag, caches lag, and pretending otherwise is where bugs live.
- **Deep dive:** The part worth saying out loud: **consistency is a product decision as much as a technical one.** "Your machine's fuel level may be up to 30 seconds old" is fine; "your work order may or may not have been created" is not. So I'd map each read path to a freshness requirement and then choose the store, rather than choosing the store and discovering the freshness afterwards. Where strong consistency is genuinely required — a transactional write across two items — DynamoDB transactions or a relational database, and accept the cost.
- **Likely follow-ups:** *"How do you communicate staleness to users?"* — Show the timestamp. "Last updated 14:32" turns a bug report into an understood behaviour.
- **Trap / red flag:** Claiming a distributed system is "consistent" without qualifying which reads and which paths.
- **My hook:** UTEC — search results lag the database by seconds, and that was a stated, accepted property, with the re-index tooling as the repair path.

</details>

**Q111 🟢 What's the cost shape of the §5.2 telemetry design, roughly?**
<details><summary>Answer</summary>

- **30-sec answer:** I'd rather show the method than quote prices. Take `N` machines × `R` readings/minute × `B` bytes. That gives records/second (Kinesis shard count), write units (DynamoDB), GB/day (S3 and data transfer) and log volume. Then the four lines that dominate: **DynamoDB write capacity**, **S3 storage growth**, **CloudWatch Logs ingestion**, and **Kinesis shard-hours or on-demand throughput**. Lambda invocation cost is usually *not* the biggest line, which surprises people.
- **Deep dive:** Worked shape for 100,000 machines reporting once a minute: ~1.67M readings/minute ≈ **28,000 records/second**. At 1 KB each that's ~28 MB/s, so roughly **28+ Kinesis shards** at 1 MB/s each (plus headroom, so more like 40). DynamoDB at 1 KB/write = **28,000 WCU sustained**, and a GSI on the same items doubles it. S3 at 28 MB/s ≈ **2.4 TB/day raw**, which is the number that forces compaction to Parquet and lifecycle tiering immediately. 📌 All of this is arithmetic, not quoted pricing — do the multiplication live in the interview and say "I'd check the current per-unit prices."
  The **levers** that follow from those numbers: batch and aggregate at the edge or in the first consumer (one 60-reading payload per machine per hour instead of 60 separate writes changes the WCU line by an order of magnitude), compress and columnarise the archive, TTL the hot store aggressively, and set log retention to days not forever.
- **Likely follow-ups:** *"Which line would you attack first?"* — DynamoDB writes, via aggregation. It's the biggest and the most reducible by design rather than by discount.
- **Trap / red flag:** Quoting dollar figures from memory. Do the arithmetic, flag the prices.
- **My hook:** Vkonnect cost reduction shows you think this way already.

</details>

---

### 4.15 Service-selection decision tables

> Print these. They're what you reach for when an interviewer says "why would you use X instead of Y" and you have four seconds to structure an answer.

**Compute**

| | Best for | Avoid when | Cost shape | Scaling limit | Ops burden |
|---|---|---|---|---|---|
| **Lambda** | Event-driven, spiky, short tasks, glue | >15 min, sustained high utilisation, long-lived connections | Per GB-second + per request; **zero idle** | Account concurrency (default 1,000, raisable) 📌 | Lowest |
| **Fargate** | Long-running services, existing containers, heavy runtimes | Very spiky low-duty-cycle work (you pay for idle) | Per vCPU/GB-hour per task | Task count × per-account limits | Low-medium |
| **ECS on EC2** | Cost at sustained scale, GPUs, special instance types, high task density | You don't want to patch hosts | Instance-hours (+ Spot savings) | Cluster capacity you manage | Medium |
| **EKS** | Kubernetes ecosystem, portability, existing K8s skills | Small teams, AWS-only, no K8s reason | Control-plane hour + nodes | Node/pod limits you manage | **Highest** |

**Messaging & orchestration**

| | Best for | Avoid when | Cost shape | Scaling limit | Ops burden |
|---|---|---|---|---|---|
| **SQS** | Buffering work, one consumer per message, retries + DLQ | Need replay, ordering across everything, or multi-consumer | Per request (batching cuts it) | Effectively unlimited (standard) | Lowest |
| **SNS** | Immediate fan-out to many subscribers | Need content routing or replay | Per publish + per delivery | Very high | Lowest |
| **EventBridge** | Decoupled routing on event content, cross-account, replay | Extreme throughput, strict ordering | Per event published | Per-bus quotas 📌 | Low |
| **Kinesis** | Ordered, replayable, multi-consumer streams | You don't want shard planning | Shard-hours (or on-demand) + PUT units | 1 MB/s in, 2 MB/s out **per shard** 📌 | Medium |
| **Step Functions** | Multi-step state, retries per step, human callbacks, saga | Simple one-hop processing | Per state transition (Standard) / duration (Express) | Express: 5 min; Standard: 1 yr | Low |

**Data**

| | Best for | Avoid when | Cost shape | Scaling limit | Ops burden |
|---|---|---|---|---|---|
| **DynamoDB** | Known access patterns, entity-keyed, huge throughput | Ad-hoc queries, joins, reporting | Per request (on-demand) or capacity | Per-partition limits; 400 KB/item | Lowest |
| **Aurora / RDS** | Relational integrity, ad-hoc SQL, joins, transactions | Serverless compute at high concurrency without a proxy | Instance-hours + storage + I/O | Connections, instance size | Medium |
| **OpenSearch** | Full-text search, faceting, aggregations, operator dashboards | As a system of record | Instance-hours + storage (or OCUs) | Shard/heap sizing | **Medium-high** |
| **S3 + Athena** | Historical analytics, cheap long retention | Low-latency user-facing queries | Storage/GB + per TB scanned | Query concurrency | Low |
| **ElastiCache** | Hot reads, sessions, rate limiting, locks | Durable storage | Node-hours | Memory, cluster shape | Medium |
| **Timestream** | Purpose-built time series | 📌 **Verify current availability/positioning before proposing it** | — | — | — |

**API front door**

| | Best for | Avoid when | Cost shape |
|---|---|---|---|
| **API GW REST** | Public/partner APIs needing keys, usage plans, WAF, caching, private endpoints | Cost-sensitive internal APIs | Per million requests (higher) |
| **API GW HTTP** | Lambda-backed JSON APIs with JWT auth | You need usage plans/WAF/caching 📌 | Per million (much lower) |
| **ALB** | Container fleets, very high volume, mixed targets | You need API management | Hourly + LCU |
| **AppSync** | GraphQL with managed subscriptions | You don't want GraphQL | Per request + subscription minutes |
| **Function URL** | Internal tools, webhooks, response streaming | Anything public needing throttling | Just Lambda |

**IaC**

| | Best for | Avoid when | Notes |
|---|---|---|---|
| **CloudFormation** | Explicit control, AWS-only, no extra tooling | Large repetitive templates | State managed by AWS |
| **CDK** | TypeScript teams, AWS-only, testable infra | Team unfamiliar with the abstraction | Synths to CFN |
| **Terraform** | Multi-cloud, existing TF estate, large module libraries | Team has no TF ops experience | **You own state + locking** 📌 |
| **SAM** | Pure serverless, fast local testing (`sam local`) | Non-serverless resources | CFN superset |

---

### 4.16 Production troubleshooting drills

> **How to use these:** cover the answer, read the symptom, and say your **first three checks out loud** before reading on. That habit — naming specific metrics and queries rather than "I'd investigate" — is the single biggest differentiator in an AWS interview at this level.

---

**D1 🔴 Lambda throttling during a traffic spike**

| | |
|---|---|
| **Symptoms** | `Throttles` metric spikes; API returns 500/502; some events processed late or not at all |
| **First three checks** | 1. `Throttles` + `ConcurrentExecutions` for this function vs the **account** concurrency quota. 2. Is another function hogging unreserved concurrency? 3. Is the invocation sync, async or an event source mapping — because the *consequence* differs |
| **Likely root causes** | Account quota reached; another function consuming shared concurrency; this function's own reserved concurrency set too low; duration grew (so concurrency = rate × duration grew) without traffic growing |
| **Fix** | Short term: raise the account quota (it's a support request, so not instant — do it *before* you need it), or set reserved concurrency to protect this function. Medium: reduce duration (the fastest way to reduce concurrency), add SQS in front so spikes queue instead of fail |
| **Prevention** | Reserved concurrency on every important function; alarm on `Throttles > 0` and on concurrency approaching the quota; load-test to find the number before production does |
| **Senior note** | Point out that **concurrency = requests/sec × duration**, so a p99 regression looks exactly like a traffic spike. Checking whether `Duration` moved is the check most people skip |

---

**D2 🔴 The same SQS message is being processed twice**

| | |
|---|---|
| **Symptoms** | Duplicate rows, duplicate emails, `ConditionalCheckFailedException` spikes; `NumberOfMessagesReceived` higher than `NumberOfMessagesSent` |
| **First three checks** | 1. **Visibility timeout vs actual p99 processing duration** — this is the cause about 70% of the time. 2. Is the handler **throwing** instead of returning `batchItemFailures` (whole-batch retry)? 3. `ApproximateReceiveCount` on the duplicated messages |
| **Likely root causes** | Visibility timeout too short; whole-batch retry after a partial failure; the producer retried after a timeout on a request that actually succeeded; genuinely at-least-once redelivery |
| **Fix** | Raise visibility timeout to ≥6× function timeout; implement `ReportBatchItemFailures` correctly (return, never throw); make the consumer idempotent with a conditional write or a deterministic ID |
| **Prevention** | Idempotency as a design default, not a patch. Powertools idempotency utility |
| **Senior note** | Say plainly: *"SQS standard is at-least-once. The goal isn't zero duplicates, it's a consumer where duplicates don't matter."* |

---

**D3 🔴 DynamoDB throttling while the table looks under-utilised**

| | |
|---|---|
| **Symptoms** | `ThrottledRequests` / `WriteThrottleEvents` rising; consumed capacity well below provisioned; latency spikes on some keys only |
| **First three checks** | 1. **CloudWatch Contributor Insights for DynamoDB** — which partition keys are hottest. 2. Is the throttling on the **table or a GSI**? 3. `ConsumedWriteCapacity` per index vs provisioned |
| **Likely root causes** | Hot partition (low-cardinality key, a status key, a "today" key); a GSI with insufficient capacity back-pressuring the table; a large Scan consuming everything; on-demand ramping behind a sudden spike |
| **Fix** | Immediate: switch to on-demand, or raise capacity on the offending index; throttle the writer (reserved concurrency). Real fix: re-key, write-shard, or aggregate before writing |
| **Prevention** | Contributor Insights on from the start; load-test with **realistic key distribution**, not uniform synthetic data — uniform test data hides every hot-key problem you'll ever have |
| **Senior note** | "On-demand doesn't fix a hot key — the partition limit is still there." |

---

**D4 🔴 API Gateway 502 vs 504 — which is whose fault?**

| | |
|---|---|
| **Symptoms** | Clients see 502 Bad Gateway or 504 Gateway Timeout |
| **First three checks** | 1. **Which one is it** — they mean different things. 2. Lambda `Errors` and `Duration` for the integration. 3. API Gateway execution logs (enable them if they're off) |
| **502 = malformed integration response** | The Lambda threw an unhandled error, returned a shape API Gateway couldn't parse (wrong `statusCode`/`body` structure for proxy integration), returned a non-string body, or the function ran out of memory and died. **This is your bug.** |
| **504 = integration timed out** | The backend exceeded the integration timeout (~29 s 📌). Either the work is genuinely too slow, or a downstream call has no timeout and hung |
| **Fix** | 502: fix the response shape / the unhandled error; ensure every path returns `{statusCode, body: JSON.stringify(...)}`. 504: set aggressive timeouts on downstream calls so you return a controlled error, and move slow work to the async pattern (§4.3 Q24) |
| **Prevention** | A response-shaping middleware so no handler can return a malformed response; a Lambda timeout comfortably below the API Gateway timeout so *you* fail first with a useful message |
| **Senior note** | *"I want my Lambda timeout lower than the gateway's, so the error is mine and it's diagnosable."* |

---

**D5 🔴 RDS "too many connections" once Lambda traffic grows**

| | |
|---|---|
| **Symptoms** | `ER_CON_COUNT_ERROR` / connection refused; `DatabaseConnections` pinned at max; errors correlate with traffic peaks |
| **First three checks** | 1. `DatabaseConnections` vs `max_connections` (parameter group). 2. Lambda `ConcurrentExecutions` at the same moment. 3. Is the function creating a **pool** per environment rather than one connection? |
| **Likely root causes** | Connections scale with Lambda concurrency; a connection pool of N inside each environment multiplies it by N; connections not closed/reused; long-running idle transactions holding connections |
| **Fix** | **RDS Proxy** in front; **reserved concurrency** as a hard cap; one connection per execution environment at module scope; short connection timeouts |
| **Prevention** | Treat database connections as a capacity resource with a budget, and check it when concurrency changes |
| **Senior note** | ✅ **You have the adjacent story** — the UTEC stale-pooled-connection bug. Tell it: reused connections the server had already closed, fixed with a ping-before-use and reconnect handling, intermittent errors ~5% → near zero |

---

**D6 🟠 ECS tasks in a restart loop**

| | |
|---|---|
| **Symptoms** | Service never reaches steady state; tasks start, get killed, start again; deployment doesn't complete |
| **First three checks** | 1. **`stoppedReason`** on a stopped task (`aws ecs describe-tasks`) — it usually names the cause outright. 2. Container logs in CloudWatch for a crash on startup. 3. ALB target group health check: path, expected codes, and the **health check grace period** |
| **Likely root causes** | App fails the health check because it needs longer to start than the grace period; wrong health check path or expected status; a missing environment variable or secret crashing startup; **OOM** (`OutOfMemoryError: Container killed due to memory usage`); image pull failure (execution role or missing VPC endpoints); the app listening on the wrong port or on `127.0.0.1` instead of `0.0.0.0` |
| **Fix** | Match the grace period to real startup time; fix the health endpoint; raise the task memory or fix the leak; correct the role/endpoints; bind to `0.0.0.0` |
| **Prevention** | **Deployment circuit breaker** enabled so a bad rollout rolls back instead of churning; a health endpoint that's cheap and meaningful |
| **Senior note** | Binding to `127.0.0.1` in a container is a classic and it's invisible locally — good detail to mention |

---

**D7 🔴 A VPC-attached Lambda times out calling an external API**

| | |
|---|---|
| **Symptoms** | Function times out (no error from the remote host — a **timeout**, not a connection refused); works fine outside the VPC |
| **First three checks** | 1. Is it in a **private** subnet, and does that subnet's route table have `0.0.0.0/0 → NAT`? 2. Does the **NAT gateway** exist **in that AZ**, in a public subnet with an IGW route? 3. Security group **egress** — and the NACL's return path |
| **Likely root causes** | No NAT; NAT in a different AZ or in a private subnet (so it has no path out itself); missing route; egress restricted; NACL blocking ephemeral return ports; or the target is an AWS service that needs a **VPC endpoint** |
| **Fix** | Add NAT per AZ with correct routes, or — better for AWS services — add VPC endpoints (gateway for S3/DynamoDB, interface for the rest) |
| **Prevention** | Only VPC-attach a function that actually needs private resources; use **Reachability Analyzer** to prove the path before blaming the code |
| **Senior note** | *"Timeout means dropped, refused means answered."* That single heuristic tells you it's a network policy problem rather than an application one |

---

**D8 🔴 S3 `AccessDenied` despite an IAM `Allow`**

| | |
|---|---|
| **Symptoms** | `AccessDenied` on `GetObject`/`PutObject`; the identity policy clearly allows it |
| **First three checks** | 1. **Bucket policy** — explicit deny, or (cross-account) no allow at all. 2. **KMS key policy** — is the object SSE-KMS, and can this principal `kms:Decrypt`? 3. **Block Public Access** / **SCP or permission boundary** |
| **Likely root causes** | All of the above, plus object ownership from a cross-account upload (legacy ACLs), a `Condition` in some policy that isn't satisfied (source VPC endpoint, source IP, `aws:SecureTransport`), or a VPC **endpoint policy** restricting which buckets are reachable |
| **Fix** | Identify which policy denied — CloudTrail **data events** (must be enabled in advance) name the call; the IAM policy simulator covers the identity side |
| **Prevention** | Enable Object Ownership = bucket owner enforced; keep KMS grants alongside bucket policies in the same IaC module so they can't drift apart |
| **Senior note** | Listing **five** places to look, unprompted, is the answer that lands. Most candidates name one |

---

**D9 🟠 CloudFormation stuck in `UPDATE_ROLLBACK_FAILED`**

| | |
|---|---|
| **Symptoms** | Stack won't update or delete; events show a resource failing to roll back |
| **First three checks** | 1. Stack **events** — which resource, which error. 2. Was the resource changed **outside** CloudFormation (CloudTrail)? 3. Does the resource have a state that blocks rollback — non-empty bucket, in-use ENI/security group, missing Lambda code artifact? |
| **Fix** | `ContinueUpdateRollback`, with `ResourcesToSkip` for resources that can't roll back. Then **drift detection** and reconcile each skipped resource deliberately |
| **Prevention** | No console changes in production — enforce with IAM so only the pipeline role can mutate; stack policies on critical resources; `DeletionPolicy`/`UpdateReplacePolicy: Retain` on everything stateful |
| **Senior note** | §4.12 Q94. If you've actually done this, say so — it's a strong "has been on call" marker |

---

**D10 🟠 Kinesis `IteratorAge` climbing**

| | |
|---|---|
| **Symptoms** | `GetRecords.IteratorAgeMilliseconds` rising steadily; downstream data increasingly stale; possibly one shard only |
| **First three checks** | 1. Is it **all shards or one**? One shard → hot partition key. All → the consumer can't keep up. 2. Consumer Lambda `Duration` and `Errors` — a failing record retried forever blocks the shard. 3. Is the consumer being throttled by *its* downstream (DynamoDB, OpenSearch)? |
| **Likely root causes** | Poison record retried indefinitely; consumer too slow (one invocation per shard by default); hot shard; downstream throttling; not enough shards for the ingest rate |
| **Fix** | Poison record → `BisectBatchOnFunctionError` + `MaximumRetryAttempts` + `MaximumRecordAgeInSeconds` + an on-failure destination. Slow consumer → raise `ParallelizationFactor` (up to 10 per shard, preserving per-key order), increase memory, batch the downstream writes. Hot shard → re-key or shard-split |
| **Prevention** | Alarm on `IteratorAge` from day one — it's the health metric for any stream pipeline; load test with realistic key skew |
| **Senior note** | ❌ Your gap, ✅ your bridge: the DynamoDB Streams version of this is identical. Say so |

---

**D11 🟠 A poison message is blocking a FIFO message group**

| | |
|---|---|
| **Symptoms** | One customer/machine's messages stop processing entirely while everything else is fine; queue depth flat but non-zero; `ApproximateAgeOfOldestMessage` climbing |
| **First three checks** | 1. Which **message group** is stuck. 2. `ApproximateReceiveCount` on the head message. 3. The consumer's error for that message |
| **Likely root causes** | A message that always fails (malformed payload, a referenced entity deleted, a bug on one code path) — and FIFO **must** preserve order, so it can't skip it |
| **Fix** | `maxReceiveCount` + DLQ so it eventually moves aside and the group unblocks; then fix and redrive. Immediate manual unblock: receive and delete the offending message deliberately, having recorded it |
| **Prevention** | Always pair a FIFO queue with a DLQ; alarm on **per-group staleness**, not just total depth, since total depth hides a single stuck group; validate messages at the producer so malformed payloads never enter |
| **Senior note** | *"Ordering guarantees and poison messages are the same coin. If you want ordering, you're accepting head-of-line blocking, so the DLQ isn't optional."* |

---

**D12 🔴 p99 latency jumped right after a deploy**

| | |
|---|---|
| **Symptoms** | p50 unchanged, p99 up sharply; error rate normal; started within minutes of a release |
| **First three checks** | 1. **Cold starts** — Logs Insights on `@initDuration` before vs after (a bigger bundle or a new heavy dependency is the classic). 2. Did a **downstream call** get added to the hot path? X-Ray segment comparison. 3. Did **provisioned concurrency** get dropped, or did a new version start cold? |
| **Likely root causes** | Bundle grew (a new dependency imported at module scope); an N+1 introduced in a loop; a synchronous call added that used to be async; a new GSI query that's less selective; provisioned concurrency not applied to the new version |
| **Fix** | Roll back first (alias pointer — seconds), diagnose second. Then: lazy-import the heavy dependency, batch the N+1, restore provisioned concurrency on the new version |
| **Prevention** | Bundle-size check in CI with a budget; canary with a **latency** alarm, not just an error alarm; p99 on the dashboard next to p50, because p50-only monitoring is blind to exactly this |
| **Senior note** | *"p99 moving while p50 doesn't means a subset of requests — cold starts, one tenant, one key, or a retry path. That's a different investigation from 'everything got slower'."* |

---

### 4.17 Hands-on mini labs for my gaps

> **Rules:** ≤2 hours each, `us-east-1` or your nearest region, and **run the cleanup at the end of the same session**. Set an AWS Budget alert at `[your threshold]` before you start. None of these should cost more than a few dollars if cleaned up promptly — but NAT gateways, OpenSearch domains and RDS instances bill by the hour whether you're using them or not, so an un-deleted lab is the most expensive mistake here.
>
> **Order:** (b) Kinesis first — it's the Deere-relevant gap. Then (a) ECS. Then (c) and (d) if time allows.

---

**Lab (a) — Dockerised Express API on ECS Fargate behind an ALB, via CDK** *(~2 h)*

*Goal: be able to say "I've deployed a container to Fargate" and describe the failure you hit.*

1. `mkdir ecs-lab && cd ecs-lab && npx cdk init app --language typescript`
2. Write a minimal Express API in `app/` with `GET /health` returning 200 and `GET /` returning the hostname. Add the production Dockerfile from §9.1 — use it, don't write a throwaway.
3. Build and test locally: `docker build -t ecs-lab . && docker run -p 3000:3000 ecs-lab`. Confirm `curl localhost:3000/health`.
4. In the CDK stack use the L3 pattern to start:
   ```ts
   import { ApplicationLoadBalancedFargateService } from 'aws-cdk-lib/aws-ecs-patterns';
   new ApplicationLoadBalancedFargateService(this, 'Svc', {
     cpu: 256, memoryLimitMiB: 512, desiredCount: 2,
     taskImageOptions: { image: ContainerImage.fromAsset('app'), containerPort: 3000 },
     publicLoadBalancer: true,
   });
   ```
5. `cdk bootstrap` then `cdk deploy`. Hit the ALB DNS name.
6. **Now do the learning part**, which is the point of the lab:
   - `cdk synth` and read the generated template. Count the resources the one L3 construct created. **Find the task role and the execution role and note what each has.**
   - Deliberately break the health check path (point it at `/nope`) and redeploy. Watch the service fail to stabilise. Read `stoppedReason`. Enable the **deployment circuit breaker** and watch it roll back.
   - Add a `SIGTERM` handler (§6.5) and watch a deploy drain connections cleanly.
   - Add target-tracking autoscaling on `RequestCountPerTarget` and generate load.
7. **Cleanup:** `cdk destroy` — then **verify in the console** that the ALB, NAT gateway (the pattern creates a VPC with NAT by default — this is the expensive one) and ECR images are gone. `aws ecr delete-repository --repository-name <name> --force`.

**What to write down afterwards:** the two roles and what each needed, what `stoppedReason` said, and how long a task took to become healthy. Those three facts convert §4.8 from recitation to experience.

---

**Lab (b) — Kinesis → Lambda → DynamoDB, with a hot-shard experiment** 🎯 *(~2 h — do this one first)*

*Goal: close the Kinesis gap with an observation, not a definition.*

1. CDK stack: a `Stream` with **2 shards** (provisioned, so you can see shard behaviour), a DynamoDB table (`pk`, `sk`, on-demand), and a `NodejsFunction` with a `KinesisEventSource`:
   ```ts
   fn.addEventSource(new KinesisEventSource(stream, {
     startingPosition: StartingPosition.TRIM_HORIZON,
     batchSize: 100,
     bisectBatchOnError: true,
     retryAttempts: 3,
     maxRecordAge: Duration.minutes(5),
     parallelizationFactor: 1,
     onFailure: new SqsDlq(dlq),
   }));
   ```
2. Consumer: decode `record.kinesis.data` from base64, parse, and `PutCommand` into DynamoDB with `pk = MACHINE#<id>`, `sk = READING#<ts>`.
3. **Producer script** — write `producer.ts` that sends records with `PutRecords` (batched), with a `--key-mode` flag:
   - `--key-mode=spread` → `partitionKey = machineId` across 1,000 machine IDs
   - `--key-mode=hot` → `partitionKey = 'machine-1'` for 90% of records
4. **Experiment 1 (baseline):** run `spread` at a few hundred records/second for 5 minutes. Watch `GetRecords.IteratorAgeMilliseconds` **per shard** in CloudWatch. Note it stays near zero.
5. **Experiment 2 (hot shard):** run `hot` at the same total rate. Watch: one shard's `IteratorAge` climbs while the other stays flat; `WriteProvisionedThroughputExceeded` appears on the stream. **Screenshot this.** This is the observation that replaces your §3.4 bridge with a real sentence.
6. **Experiment 3 (poison record):** inject a record whose body the consumer throws on. Watch the shard stall, then watch `bisectBatchOnError` narrow it down and the DLQ receive the failure metadata (note that it's **metadata, not the record body** — verify this yourself, it's the detail interviewers probe).
7. **Cleanup:** `cdk destroy`. Confirm the stream is deleted — **provisioned shards bill per shard-hour**.

**What to write down:** iterator age numbers before/after, what the DLQ actually contained, and how long bisect took to isolate the bad record. Then rewrite your §3.4 Kinesis bridge with those facts.

---

**Lab (c) — Lambda → RDS Proxy → Aurora PostgreSQL** *(~2 h)*

*Goal: see connection exhaustion happen, then see the proxy fix it.*

⚠️ **Cost warning:** Aurora Serverless v2 bills per ACU-hour and RDS Proxy bills per vCPU-hour of the target. This is the most expensive lab here. Set a budget alarm and destroy it the same day.

1. CDK: a VPC (2 AZs, private subnets, **no NAT** — use VPC endpoints for Secrets Manager so you see that mechanism), an Aurora PostgreSQL Serverless v2 cluster with a **small `max_connections`** via a parameter group (e.g. 30 — this is what makes the experiment fast), credentials in Secrets Manager, and a VPC-attached Lambda.
2. Lambda v1: connect **directly** to the cluster endpoint with `pg`, one client at module scope, run `SELECT pg_sleep(0.5)`.
3. **Experiment 1:** drive 100 concurrent invocations (`for i in $(seq 1 100); do aws lambda invoke ... & done`). Watch `DatabaseConnections` climb and connection errors appear. **This is the D5 failure, reproduced.**
4. Add `DatabaseProxy` in CDK, point the Lambda's `DB_HOST` at the proxy endpoint, grant `rds-db:connect`, redeploy.
5. **Experiment 2:** same load. Watch `DatabaseConnections` on the cluster stay low while the proxy's client connections are high. Check `DatabaseConnectionsCurrentlySessionPinned` — then deliberately cause pinning (open a transaction and set a session variable) and watch that metric move.
6. Also try: set **reserved concurrency to 20** with no proxy, and confirm it prevents the error too — the cheap fix.
7. **Cleanup:** `cdk destroy`; verify the cluster, the proxy and any snapshots are gone.

**What to write down:** the exact error text, the connection count curve with and without the proxy, and what caused pinning.

---

**Lab (d) — The same small stack in Terraform and CDK, compared** *(~1.5 h)*

*Goal: be able to speak about Terraform's state model from experience rather than from reading.*

1. Define the same three resources both ways: an S3 bucket (versioned, encrypted, BPA on), a DynamoDB table, and a Lambda reading from the table.
2. **CDK:** `cdk diff`, `cdk deploy`, then change the table's billing mode and `cdk diff` again. Read the synthesised template.
3. **Terraform:** configure the S3 backend **with native state locking**:
   ```hcl
   terraform {
     backend "s3" {
       bucket       = "my-tf-state-<unique>"
       key          = "lab/terraform.tfstate"
       region       = "us-east-1"
       encrypt      = true
       use_lockfile = true   # 📌 Terraform 1.10+ — verify for your version
     }
   }
   ```
   Run `terraform init`, `plan`, `apply`. Then **open the state file in S3 and look at it** — note that it contains resource attributes in plaintext. That observation is worth more than any blog post.
4. **The experiment that teaches you the most:** delete the DynamoDB table in the console, then run `terraform plan` (it wants to recreate it) and `cdk diff` / a CloudFormation **drift detection** on the other stack. Compare how each tool reports drift.
5. Try `terraform import` on a resource created outside Terraform.
6. **Cleanup:** `terraform destroy`, `cdk destroy`, and delete the state bucket.

**What to write down:** one sentence each on how the two tools handle state, drift and preview. That's your §3.4 Terraform bridge, upgraded.

---

### 4.18 Bonus: GenAI on AWS

> **Deployment rule:** this is a *bonus*, not a pitch. Mention it once, late, only if they open the door — "do you have interest in AI/ML?" or a question about future direction. Leading with it on an AWS-infrastructure interview reads as someone who'd rather be doing something else. §3.3.

**The AWS map, in one pass:**

| Service | What it is | Where my work maps |
|---|---|---|
| **Bedrock** | Managed access to foundation models behind one API, in your account, no model hosting | The GPT-4 → GPT-5.1 re-architecture at EY was the same job: swapping the model under a stable application contract |
| **Knowledge Bases** | Managed RAG: chunking, embedding, storage, retrieval | I built this by hand — chunking, embeddings, vector search over regulatory documents |
| **Vector search** | OpenSearch Serverless (or a managed domain) as the vector store; also Aurora pgvector | ✅ OpenSearch overlap — I've run the retrieval side |
| **Agents / 📌 AgentCore** | Managed agent orchestration with tool use | LangGraph + MCP tool-calling at EY; same concepts, different runtime. 📌 **Verify the current product naming before using it** |
| **Guardrails** | Content filtering, denied topics, PII redaction, contextual grounding checks | The eval harness and output validation (zod schemas) I built serve the same purpose |

**The talking point — "how would you add an assistant to a fleet dashboard safely?"**

> *"The interesting part isn't the model, it's the blast radius. I'd make it read-only to start: the assistant can query, summarise and explain, but any action — creating a work order, dispatching a technician — goes through a confirmation step where a human sees the exact structured request before it executes. Technically that means tool definitions with strict schemas and validation on the output, never letting the model produce free-form queries against a database.*
>
> *Second, grounding: answers come from retrieval over the tenant's own data with the tenant filter applied **outside** the model, in the retrieval layer, not in the prompt — because a prompt instruction is not an authorization boundary. Getting that wrong means one customer's assistant can answer questions about another customer's fleet, which is the worst possible version of this failure.*
>
> *Third, evaluation and audit: a labelled test set so I can tell whether a prompt or model change made it better or worse, and an audit log of every tool call. That's what I built at EY, and the audit trail is what satisfied the compliance requirement.*
>
> *And I'd be honest about what it costs: latency, tokens, and a new operational surface. I'd want a clear job it does better than a well-designed filter before adding it."*

**Why this answer is good:** it's about safety, authorization and evaluation rather than model enthusiasm — which is exactly the register a serious engineering team wants from someone proposing AI in a production system.

---

## 5. System design — AWS-centric

> **Why this matters:** you named system design as a weak area, and a Deere loop reportedly includes a project deep dive and senior technical rounds where this is how depth gets measured. It is also the round where a 6-year engineer can *look* like an 8-year engineer or a 3-year one, depending entirely on structure. **Est. study time: 6 hours. Do design 1 twice.**
>
> ⚠️ **Framing discipline:** these scenarios are *inspired by John Deere's publicly described product ecosystem* — Operations Center, JDLink, connected machines, and their public AWS testimonial naming DynamoDB, Kinesis, OpenSearch and S3. **They are not Deere's internal architecture and you must not present them as such.** If you use one in the interview, say: *"I've thought about this shape of problem using what's public about your products — tell me where the real constraints differ."* That sentence is a strength, not a hedge.

### 5.1 The framework

**Seven phases, 45 minutes. Say the phase names out loud — it tells the interviewer you have a method.**

```mermaid
flowchart TD
  A["1. Clarify<br/>functional + non-functional<br/>~5 min"] --> B["2. Estimate<br/>back-of-envelope<br/>~5 min"]
  B --> C["3. API + data model<br/>access patterns first<br/>~7 min"]
  C --> D["4. High-level design<br/>draw the boxes<br/>~8 min"]
  D --> E["5. Deep dives ×2–3<br/>where the difficulty is<br/>~15 min"]
  E --> F["6. Failure, security,<br/>cost, observability<br/>~5 min"]
  F --> G["7. Trade-offs +<br/>what changes at 10×<br/>~5 min"]
```

**Phase 1 — Clarify (5 min).** Never start drawing. Ask:
- *Functional:* who are the users (operator? dealer? machine?), what are the top 3 things they do, what's explicitly out of scope?
- *Non-functional:* how many machines/users, what read:write ratio, what latency matters and for which path, how fresh must data be, what's the retention requirement, what's the availability target?
- *The one question most candidates skip:* **"what's the failure we're most trying to avoid?"** Losing data? Being slow? Being wrong? The answer reorders the whole design.

**Phase 2 — Estimate (5 min).** Do the arithmetic out loud and round aggressively. `100,000 machines × 1 reading/min = 1.67M/min ≈ 28k/sec`. At 1 KB that's 28 MB/s, ~2.4 TB/day. These numbers *choose your components* — 28k writes/sec rules out a single relational writer immediately, and saying that connection out loud is the point of the exercise.

**Phase 3 — API and data model (7 min).** List the access patterns before choosing a store (§4.5). Sketch 3–5 endpoints. Name the entities and their keys.

**Phase 4 — High-level design (8 min).** Boxes and arrows, left to right, ingest → process → store → serve. Keep it to 8–10 boxes. Then **walk one request through it end to end** — that narration is what makes a diagram a design.

**Phase 5 — Deep dives (15 min).** Pick the two or three genuinely hard parts and go deep. Let the interviewer steer; if they don't, choose the ones with the most interesting trade-offs. This is where the marks are.

**Phase 6 — Operational reality (5 min).** Failure modes, security, cost drivers, what you'd monitor and alarm on. Most candidates never get here, and it's the cheapest place to differentiate.

**Phase 7 — Trade-offs and 10× (5 min).** Name what you gave up and what breaks first at ten times the load.

**Phrases that signal seniority:**

| Say this | Instead of |
|---|---|
| *"Before I design, what's the failure we most want to avoid?"* | Starting to draw |
| *"I'll assume X — tell me if that's wrong, it changes the design."* | Silently assuming |
| *"The trade-off here is A versus B; I'd take A because…"* | "We'll use Kafka" |
| *"That's at-least-once, so the consumer has to be idempotent."* | Ignoring delivery semantics |
| *"What breaks first at 10× is the …"* | "It scales horizontally" |
| *"I'd alarm on backlog **age**, not depth."* | "We'd monitor it" |
| *"I haven't run X in production — here's what I know and where my confidence ends."* | Bluffing |

**Phrases to avoid:** "it just scales", "we'd use microservices", "Kafka" (without saying why not Kinesis), "we can cache that" (without saying what invalidates it), "that's a solved problem".

---

### 5.2 Design 1 — Connected-machine telemetry ingestion + near-real-time fleet dashboard

> 🎯 **Do this one first and do it twice.** It is the most likely design question in this loop, it maps directly onto the publicly-described product shape, and it exercises every AWS service in §4.

#### Requirements

**Functional:** machines stream telemetry (location, engine hours, fuel, fault codes) over cellular. Operators see a live fleet dashboard with each machine's current status and recent history, can filter and search across the fleet, and get alerted on faults. Historical data is available for analysis.

**Non-functional (my stated assumptions — state yours explicitly):**
- `[300,000]` machines, each reporting roughly once per minute while active; assume `[30%]` active at any time.
- Connectivity is **intermittent** — machines buffer offline and dump a backlog on reconnect. Events arrive **late, out of order and duplicated**.
- Dashboard freshness: **seconds**, not milliseconds. "Near real time" is the published product language and it's the right target.
- Retention: 90 days hot/queryable, **multiple years** in the archive.
- Availability: ingestion must not lose data — that's the failure we're most trying to avoid.

#### Estimates

| Quantity | Arithmetic | Result |
|---|---|---|
| Active machines | 300,000 × 30% | 90,000 |
| Ingest rate (steady) | 90,000 / 60 s | **1,500 readings/sec** |
| Ingest rate (reconnect burst) | Assume 10× for backlog dumps | **15,000/sec peak** |
| Bytes at 1 KB/reading | 1,500 × 1 KB | 1.5 MB/s steady, 15 MB/s peak |
| Kinesis shards (1 MB/s each) | peak 15 MB/s + headroom | **~20–25 shards**, or on-demand |
| DynamoDB writes | 1,500/s steady × 1 KB | **1,500 WCU**, 15,000 at peak |
| Daily archive volume | 1.5 MB/s × 86,400 | **~130 GB/day raw** |
| Yearly archive | ×365, compressed ~5:1 | **~10 TB/year in Parquet** |

**What the numbers decide:** the reconnect burst is the design driver, not the steady rate. A system sized for 1,500/sec falls over on a Monday morning when a thousand machines come back online at once. That observation — *"the burst is the requirement"* — is the best thing you can say in this design.

#### API

```
POST /v1/telemetry            # batch of readings from a machine (authenticated device)
  body: { machineId, readings: [{ eventId, occurredAt, lat, lon, engineHours, fuelPct, faultCodes[] }] }
  → 202 Accepted { accepted: n }

GET  /v1/machines/{id}                       # current state
GET  /v1/machines/{id}/readings?from=&to=&cursor=   # history, cursor-paginated
GET  /v1/orgs/{orgId}/machines?status=&q=&cursor=   # fleet list, filter + search
WSS  /v1/fleet/{orgId}                       # live updates pushed to the dashboard
```

#### Data model

| Store | What lives there | Why |
|---|---|---|
| **DynamoDB** (hot) | `pk=MACHINE#id`, `sk=META` → current state; `sk=READING#<occurredAt>` → recent readings with a **TTL of 30 days** | Single-digit-ms reads by machine; TTL keeps it bounded |
| **S3** (archive) | `telemetry/dt=2026-09-19/hour=14/part-*.parquet` via Firehose | Cheap, permanent, Athena-queryable |
| **OpenSearch** (search) | One document per machine: current state + denormalised org/dealer/model/status | Fleet-wide filtering, faceting and free-text search — what DynamoDB can't do |
| **EventBridge** | Derived domain events (`machine.fault.detected.v1`) | Decouples alerting from ingest |

#### High-level design

```mermaid
flowchart LR
  M["Machines<br/>cellular, buffered offline"] --> AG["API Gateway<br/>+ device auth<br/>request validation"]
  AG -->|"direct integration<br/>storage-first"| K["Kinesis Data Stream<br/>partitionKey = machineId<br/>~25 shards"]
  K --> L1["Lambda: hot writer<br/>batch → DynamoDB"]
  K --> FH["Firehose<br/>buffer + Parquet"]
  K --> L2["Lambda: fault detector"]
  L1 --> DDB[("DynamoDB<br/>META + READING#<br/>TTL 30d")]
  FH --> S3[("S3 data lake<br/>dt=/hour= partitions")]
  DDB -->|"DynamoDB Streams"| L3["Lambda: indexer<br/>bulk API"]
  L3 --> OS[("OpenSearch<br/>machine documents")]
  L2 --> EB{{"EventBridge<br/>machine.fault.detected.v1"}}
  EB --> ALERT["Alerting<br/>(Design 3)"]
  EB --> WS["Lambda: push<br/>PostToConnection"]
  WS --> WSAPI["API GW WebSocket<br/>connections in DynamoDB"]
  WSAPI --> UI["Fleet dashboard<br/>React"]
  UI -->|"REST reads"| AG2["API Gateway<br/>+ Cognito JWT"]
  AG2 --> QF["Lambda: query"]
  QF --> DDB
  QF --> OS
  S3 --> ATH["Athena / Glue<br/>historical analysis"]
```

**Walk one reading through it:** a machine reconnects and posts a batch of 400 buffered readings. API Gateway authenticates the device, validates the schema, and writes straight to Kinesis via a **direct service integration** — no Lambda in the ingest path, so a code bug or a concurrency limit can't lose data. Kinesis partitions by `machineId`, so all of this machine's readings land on one shard, in order. Three consumers read that shard independently: the hot writer batches them into DynamoDB (keeping `META` as the latest *by `occurredAt`*, not by arrival), Firehose buffers and writes Parquet to S3, and the fault detector inspects fault codes and publishes a domain event if it sees something. A DynamoDB Stream carries the `META` update to the indexer, which bulk-updates the machine's OpenSearch document. The dashboard either polls the REST API or receives a push over the WebSocket.

#### Deep dive 1 — late, out-of-order and duplicate events

This is the heart of the problem and the thing the interviewer most wants to probe.

- **Two timestamps, always.** `occurredAt` is set by the machine; `receivedAt` is set at ingest. Conflating them is the mistake that makes everything downstream wrong: a 6-hour-old reading arriving now is not "the machine's current state".
- **Latest state must be conditional on time, not on arrival:**
  ```
  UpdateExpression: 'SET lastReading = :r, occurredAt = :t'
  ConditionExpression: 'attribute_not_exists(occurredAt) OR occurredAt < :t'
  ```
  A `ConditionalCheckFailedException` here means "an older reading arrived late" — which is a **success**, not an error. Log it at debug, count it as a metric, move on.
- **Duplicates:** `eventId` generated by the machine, and the reading item's sort key derived from `occurredAt` — so a re-sent reading overwrites itself idempotently. Combined with a conditional write on the reading item, duplicates are free.
- **Clock skew:** machine clocks drift and can be wrong by a lot. Reject readings more than `[N]` hours in the future outright; flag and still store readings implausibly far in the past, because they're usually a real backlog, not corruption.
- **Ordering:** per-machine order is preserved by the Kinesis partition key, which is all you need — there is no meaningful global order across machines and pretending otherwise costs throughput for nothing.

#### Deep dive 2 — handling the reconnect burst

- **The shock absorber is the stream itself.** Because API Gateway writes directly to Kinesis, a burst becomes shard backpressure rather than dropped data — and if writes exceed shard capacity, the caller gets a throttle and retries with backoff (the device SDK must do this with jitter, §4.14).
- **Consumer keeps up via `ParallelizationFactor`** (up to 10 concurrent invocations per shard, preserving per-key order) and larger batch sizes. The bounded resource downstream is DynamoDB write capacity — on-demand handles it, or provisioned with auto scaling plus headroom.
- **On-demand vs provisioned shards:** on-demand removes the burst planning problem and costs more at steady state. Given the burst is 10× and unpredictable, I'd start on-demand and move to provisioned once the daily shape is known. 📌 Verify current on-demand scaling limits.
- **Watch `IteratorAge`.** It is *the* health metric. An alarm at, say, 60 seconds is the early warning that the dashboard is about to show stale data.
- **The backpressure boundary that matters:** if OpenSearch indexing falls behind, search is stale but the *source of truth* is fine, because DynamoDB is upstream of it. Designing so the degraded mode is "search is a minute behind" rather than "we lost readings" is the whole point of the ordering of these components.

#### Deep dive 3 — the live dashboard push

Two options, and I'd state the trade-off:

| | API Gateway WebSocket | AppSync subscriptions |
|---|---|---|
| Connection registry | **You manage it** (connection ID → orgId in DynamoDB, with a TTL) | Managed |
| Filtering | Your code decides who gets what | Declared in the schema |
| Auth | Authorizer on `$connect` | Cognito/IAM/OIDC built in |
| Effort | More code | Less code, but you're adopting GraphQL |
| Cost | Connection-minutes + messages | Request + subscription-minutes |

I'd choose **WebSocket + DynamoDB connection registry** here unless the team already uses GraphQL, because the fan-out logic is simple (org → connections) and I'd rather not adopt GraphQL for push alone. Mechanics: on `$connect`, the authorizer validates the JWT and the handler stores `{connectionId, orgId, ttl}`; on a fault event, the push Lambda queries by `orgId` on a GSI and calls `PostToConnection` for each; a `GoneException` means the client disconnected, so delete the record. **Don't push every reading** — at 1,500/sec you'd melt the browser; push state *changes* and faults, and let the dashboard poll a summary endpoint every `[15]` seconds for the rest. That restraint is a good thing to volunteer.

#### Failure modes

| Failure | Blast radius | Mitigation |
|---|---|---|
| Kinesis shard throttled | Ingest rejects; devices retry | On-demand or more shards; device-side buffering + backoff |
| Hot shard (one chatty machine) | One shard's consumers lag | Monitor per-shard iterator age; consider suffixing the key for known-chatty machines |
| Hot-writer Lambda failing | DynamoDB stale; **stream retains data** | Bisect on error, max record age, on-failure destination; replay from the stream after the fix |
| DynamoDB throttled | Writes fail, consumer retries | On-demand; aggregate writes; check for a hot partition |
| OpenSearch red/429 | **Search stale only** — dashboards degrade, data safe | Reserved concurrency on the indexer; alarm on indexer lag |
| AZ failure | Managed services are multi-AZ | Nothing extra needed for the serverless path |
| Poison record | One shard stalls | Bisect + max record age + DLQ (§4.16 D10) |
| Device clock wrong | Bad `occurredAt` ordering | Bounds checking + `receivedAt` as a fallback ordering key |

#### Security

- **Device authentication** is the hard part and worth raising: a machine in a field is physically accessible, so credentials can be extracted. Per-device credentials (certificates, or IoT Core's X.509 model), revocable individually, scoped so a compromised device can only write its **own** `machineId` — enforced server-side, never trusted from the payload.
- **Tenant isolation:** every read path filters by the org derived from the **token**, never from a request parameter. This is the BOLA risk in §4.1 Q8 and it's the most likely real vulnerability in a system like this.
- Encryption at rest everywhere (Kinesis, DynamoDB, S3, OpenSearch); TLS in transit; OpenSearch in a VPC with fine-grained access control.
- **PII consideration:** machine location is personal data in many jurisdictions — it reveals where a person works and when. Retention limits and access controls are a legal requirement, not just hygiene. Raising this unprompted is a strong signal.

#### Cost drivers

Ranked: **DynamoDB writes** → **S3 storage growth** → **Kinesis shard-hours** → **CloudWatch Logs ingestion** → Lambda. The levers, in order of impact: **aggregate at the edge** (one payload per machine per minute instead of per-signal), **compact to Parquet** in Firehose, **TTL the hot store** at 30 days, **lifecycle S3** to IA/Glacier, and **set log retention explicitly** on every log group.

#### Observability

- **Metrics:** ingest rate, Kinesis `IteratorAge` per consumer, DynamoDB throttles, indexer lag, end-to-end latency from `occurredAt` to visible-in-dashboard (an **EMF custom metric** — this is the number the product owner cares about).
- **Alarms:** iterator age > 60 s (page), DLQ depth > 0 (page), ingest rate dropping to zero (page — **"no data" is the most serious state**), indexer lag > 5 min (ticket).
- **Tracing:** correlation by `machineId` + `eventId` through structured logs; X-Ray on the query path.

#### What changes at 10× (3M machines, 15,000/sec steady)

1. **Aggregate before the hot store.** Writing every reading to DynamoDB stops being sensible — the first consumer computes 1-minute or 5-minute rollups and writes those, with raw data only in S3. This is the single biggest change.
2. **Shard the DynamoDB time-series key by day** (`MACHINE#123#2026-09-19`) so item collections stay bounded.
3. **Enhanced fan-out** on Kinesis, once four or five consumers are sharing 2 MB/s per shard.
4. **Time-based OpenSearch indices** with ISM rollover, and probably a separate cluster for the search workload.
5. **Consider IoT Core** at the front instead of API Gateway: it's built for device fleets — MQTT with per-device certificates, a device registry, a rules engine that routes to Kinesis/DynamoDB directly, and a shadow for last-known state. At 3M devices the per-device identity management alone justifies it. *(Raising IoT Core as the "what I'd reconsider" is a strong close — it shows you know the serverless-web toolkit isn't the only toolkit.)*

#### Interviewer follow-ups

<details><summary><strong>"Why Kinesis and not SQS?"</strong></summary>

Three reasons, in order: **replay** — if the hot writer has a bug for two hours, the data is still in the stream and I can reprocess it, whereas SQS messages are gone once consumed; **multiple independent consumers** — the hot store, the archive and the fault detector each read the same records at their own pace with their own checkpoints, which with SQS would need SNS fan-out into three queues; and **per-machine ordering**, which the partition key gives me for free. The cost is shard capacity planning and the fact that a poison record blocks a shard rather than one message.

</details>

<details><summary><strong>"Why not write straight to DynamoDB from API Gateway?"</strong></summary>

I could, and for a much simpler system I would — API Gateway has a direct DynamoDB integration. I don't here because I'd lose the archive and the fault detector: either the API writes to three places (coupling the device's request to all three being healthy) or I add a stream anyway. The stream is what lets me add a fourth consumer next year without touching ingest.

</details>

<details><summary><strong>"A machine has been offline for a week and dumps 10,000 readings. What happens?"</strong></summary>

They arrive as a batch, all with old `occurredAt` values and a current `receivedAt`. The reading items are written normally (sort key is `occurredAt`, so they slot into history correctly). The `META` update is conditional on `occurredAt` being newer, so 9,999 of them fail that condition harmlessly and only the most recent one updates current state. On the burst side, one machine's 10,000 readings all hash to one shard — so a thousand machines doing this simultaneously is the peak I sized for. If it's worse than that, the device SDK should spread the backlog upload over minutes rather than dumping it, which is a client-side fix for a server-side problem and often the right one.

</details>

<details><summary><strong>"The dashboard needs to show 'machines idle for more than 2 hours'. How?"</strong></summary>

That's a fleet-wide query on a derived attribute, so it's an OpenSearch query, not a DynamoDB one — filter on `lastOccurredAt < now - 2h` with the org filter, in **filter context** so it's cacheable. The alternative — a DynamoDB GSI keyed on org with a sort key of last-seen time — also works and is cheaper, but it only answers this one question; OpenSearch answers this and the next twenty the product team asks for. That's the actual trade-off: a GSI per question versus one search index.

</details>

<details><summary><strong>"How do you backfill OpenSearch after a mapping change?"</strong></summary>

Alias-based reindex (§4.9 Q77): create `machines_v2` with the new mapping, reindex from v1, keep the CDC indexer writing to both during the catch-up, then swap the alias atomically. If the change is bad enough that v1 is unusable, I can rebuild entirely from DynamoDB with a parallel scan, because DynamoDB is the source of truth — that's exactly why OpenSearch is a derived store and never authoritative.

</details>

<details><summary><strong>"What if we need the dashboard in Europe and the US?"</strong></summary>

Read-local, write-regional first: serve the dashboard from a CDN and put read replicas of the derived stores close to users, while ingest stays in the region nearest the machines. I'd resist multi-region active-active writes unless there's a stated RTO requiring it, because DynamoDB global tables resolve conflicts last-writer-wins and that changes the data model (§4.5 Q51). There's also a data-residency question — EU machine location data may not be allowed to leave the EU — and that's a legal constraint that would drive the architecture more than latency would.

</details>

<details><summary><strong>"We're seeing 5% of readings never appear in the dashboard. Debug it."</strong></summary>

Narrow by layer using counts at each stage: readings accepted at the API (API Gateway metrics), records into Kinesis (`IncomingRecords`), records out (consumer invocations × batch size), DynamoDB writes, indexer writes. The stage where the count drops is the answer. My prior order of suspicion: (1) the **bulk API partial failures** at the OpenSearch end — a 200 with per-item errors that nobody checks, which would produce exactly a silent percentage loss; (2) conditional-write failures being counted as errors when they're expected, or vice versa; (3) records failing schema validation at ingest and being rejected with a 4xx the device ignores; (4) a poison record in one shard. The fix regardless of cause is the same instrumentation: a counter at every stage, and reconciliation against S3 Inventory or a periodic count comparison.

</details>

---

### 5.3 Design 2 — Large field-data file upload and processing pipeline

#### Requirements

**Functional:** operators and machines upload large field-data files — as-applied maps, yield data, imagery — up to `[2 GB]`. Files are validated, scanned, parsed, and the extracted data is made available in the platform. The uploader sees progress and is notified on completion or failure.

**Non-functional:** uploads happen over unreliable connections and must be **resumable**; processing can take **minutes** (so it's not a request/response); `[500]` uploads/day with seasonal peaks of 10×; a failed file must never be silently lost; files may be malicious and must be scanned.

#### API

```
POST /v1/uploads                       # start
  body: { filename, sizeBytes, contentType, fieldId }
  → 201 { uploadId, jobId, parts: [{ partNumber, url }] }   # presigned part URLs
POST /v1/uploads/{uploadId}/complete   # { parts: [{ partNumber, eTag }] } → 202
GET  /v1/jobs/{jobId}                  # { status, progress, resultUrl?, error? }
```

#### High-level design

```mermaid
flowchart LR
  C["Client / machine"] -->|"1. request upload"| API["API Gateway + Lambda<br/>creates multipart upload<br/>writes job PENDING"]
  API --> J[("DynamoDB<br/>jobs table")]
  C -->|"2. PUT parts directly<br/>(presigned, parallel, resumable)"| RAW[("S3 quarantine bucket<br/>versioned, KMS")]
  C -->|"3. complete"| API
  RAW -->|"ObjectCreated:CompleteMultipartUpload"| EB{{"EventBridge"}}
  EB --> SF["Step Functions<br/>(Standard)"]
  SF --> V["Validate<br/>Lambda: header/format/size"]
  V --> SCAN["Malware scan<br/>Fargate task"]
  SCAN --> P["Parse + transform<br/>Fargate task (CPU/memory heavy)"]
  P --> CLEAN[("S3 processed bucket")]
  P --> DDB[("DynamoDB<br/>extracted records")]
  SF --> N["Notify<br/>SNS/SES + job status update"]
  SF -.on error.-> FAIL["Mark job FAILED<br/>+ reason, alert ops"]
  N --> J
```

#### Deep dives

**1 — Why Step Functions rather than chained Lambdas.** The pipeline has five steps with different failure characteristics, two of which exceed Lambda's 15-minute limit on large files. Step Functions gives me per-step retry with backoff declared rather than coded, a `Catch` branch that marks the job failed with a reason the user can see, and an execution history that shows exactly which step failed for any given file — which is the difference between "it failed" and a support answer. Chaining Lambdas through queues would work, but I'd be rebuilding the state machine in DynamoDB flags and losing the visibility.

**2 — Why Fargate for parse, not Lambda.** Parsing a 2 GB file is CPU- and memory-heavy and can exceed 15 minutes. Fargate gives me up to much larger CPU/memory, no time limit, and a normal process that can stream through the file. The Step Functions integration (`ecs:runTask.sync`) waits for the task and surfaces its exit status. If most files were small I'd use Lambda for those and route only the large ones to Fargate — a size-based `Choice` state — which is a nice cost optimisation to mention.

**3 — Idempotency and partial failure.** The S3 event is at-least-once, so the same file can trigger two executions. I make the **execution name deterministic** from the object key and version ID — Step Functions rejects a duplicate execution name within its retention window, which gives me idempotency for free at the orchestration layer. Within the pipeline, every write is keyed deterministically from the file so a re-run overwrites. A partial failure — 8,000 of 10,000 records parsed — is handled by making the parse step transactional at the file level: write results to a staging prefix, and only on success flip the job to `COMPLETED` and publish. Half-imported data is worse than no imported data.

**4 — Malware scanning.** The file lands in a **quarantine bucket** that nothing downstream can read, gets scanned (a Fargate task running an AV engine, or GuardDuty Malware Protection for S3 📌 — verify current capability), and only on a clean result is it copied to the processed bucket. Bucket policies enforce the boundary so a bug in the pipeline can't promote an unscanned file. This is the kind of control a large enterprise will definitely ask about.

#### Failure modes, security, cost, observability

| Concern | Answer |
|---|---|
| Client dies mid-upload | Multipart parts persist; the client resumes from the last completed part. **Lifecycle rule to abort incomplete multipart uploads after 7 days** or you pay for orphaned parts forever |
| Corrupt/invalid file | Validate step fails fast → job `FAILED` with a human-readable reason → user notified. Never a generic "processing error" |
| Processing crashes | Step Functions retries with backoff; after N attempts, `Catch` → failed state + ops alert |
| Duplicate S3 event | Deterministic execution name |
| Security | Presigned **POST** with a content-length-range and key-prefix condition so a client can't upload 50 GB or write outside its own prefix; SSE-KMS; quarantine bucket isolation; presigned URLs expire in minutes |
| Cost | S3 storage + lifecycle; Fargate per task-second (so right-size, and use Fargate Spot for retryable parsing); Step Functions per transition (Standard — fine at 500/day) |
| Observability | Job status in DynamoDB is the user-facing truth; Step Functions execution history is the engineer-facing truth; EMF metrics for files processed/failed by reason; alarm on failure rate and on the oldest `PENDING` job |

#### What changes at 10×

Batch small files (many tiny uploads → a **Distributed Map** over an S3 prefix rather than one execution each, because per-execution overhead dominates); move parsing to a pool of long-running consumers rather than a task per file; and reconsider whether Step Functions' per-transition cost still makes sense at 5,000 files/day — it probably does, but you should check rather than assume.

#### Interviewer follow-ups

<details><summary><strong>"Why not upload through your API?"</strong></summary>

API Gateway caps payloads around 10 MB and Lambda at 6 MB synchronous, so a 2 GB file physically can't go that way. Even if it could, I'd be paying for and adding latency to bytes that S3 can receive directly, and I'd lose resumability.

</details>

<details><summary><strong>"How does the client know the upload is progressing?"</strong></summary>

The client knows its own part progress locally. Server-side progress starts at `complete`, and the job resource (`GET /v1/jobs/{id}`) reports the pipeline stage. If the UX needs live push, the same WebSocket mechanism as design 1 — but polling a job status every few seconds is genuinely fine here and much less machinery.

</details>

<details><summary><strong>"A file processes successfully but the data is wrong. How would you find out?"</strong></summary>

Validation has to include *semantic* checks, not just format: record counts within expected bounds, coordinates inside the field boundary, timestamps in a plausible range. Those become metrics, and an anomaly in them alarms. And because the raw file is retained in S3 with versioning, any file can be reprocessed after a parser fix — which is the real answer: **keep the raw input immutable so every downstream mistake is recoverable.**

</details>

<details><summary><strong>"Two users upload the same file simultaneously."</strong></summary>

Content-hash the file as part of the key or as a job attribute; a duplicate hash for the same field either short-circuits to the existing job's result or is stored as a distinct version, depending on whether the product treats re-upload as "replace" or "add". That's a product question I'd ask rather than assume — and saying so is better than picking one.

</details>

<details><summary><strong>"How do you handle a parser upgrade that changes results?"</strong></summary>

Version the parser and stamp every output with the parser version. Then reprocessing is a Distributed Map over the raw archive filtered by parser version — which is only possible because the raw files were kept. Without that, a parser bug is permanent data corruption.

</details>

<details><summary><strong>"What if the scan takes 20 minutes on a big file?"</strong></summary>

Fine — it's a Fargate task inside a Standard workflow, so there's no timeout pressure, and the user sees `SCANNING` in the job status. What I would *not* do is put a scan in the synchronous upload path.

</details>

---

### 5.4 Design 3 — Machine-fault alerting and dealer notifications

#### Requirements

**Functional:** when a machine reports a fault, notify the right people — the operator, the farm's manager, and (for serious faults) the servicing dealer — via their preferred channel (push, SMS, email). Respect user preferences and quiet hours. Don't spam: one fault that recurs every 30 seconds must not send 120 messages an hour. Escalate if a critical fault isn't acknowledged.

**Non-functional:** critical alerts delivered in **seconds**; **no duplicate** alerts for the same fault occurrence; delivery must be auditable ("did the dealer get told, and when?"); channel providers (SMS, push) are third parties that fail and rate-limit.

#### High-level design

```mermaid
flowchart LR
  FD["Fault detector<br/>(from Design 1)"] --> EB{{"EventBridge<br/>machine.fault.detected.v1"}}
  EB -->|"rule: severity in (HIGH, CRITICAL)"| DEDUP["Lambda: dedupe + suppress<br/>DynamoDB suppression window"]
  EB -->|"rule: all severities"| AUDIT["Lambda → OpenSearch<br/>fault history"]
  DEDUP -->|"new occurrence"| RES["Lambda: resolve recipients<br/>org members + dealer + prefs"]
  RES --> SNS{{"SNS topic per channel"}}
  SNS --> Q1["SQS: push"] --> W1["Lambda: push worker"]
  SNS --> Q2["SQS: sms"] --> W2["Lambda: SMS worker"]
  SNS --> Q3["SQS: email"] --> W3["Lambda: SES worker"]
  W1 & W2 & W3 --> LOG[("DynamoDB<br/>delivery log")]
  W1 & W2 & W3 -.failures.-> DLQ[("DLQ per channel")]
  DEDUP -->|"CRITICAL"| SF["Step Functions<br/>escalation: wait → check ack → escalate"]
  SF --> SNS
  ACK["POST /alerts/{id}/ack"] --> SF
```

#### Deep dives

**1 — Deduplication and suppression, which is the actual problem.** Three distinct mechanisms, and confusing them is the common mistake:

| Mechanism | Prevents | How |
|---|---|---|
| **Idempotency** | The *same event* processed twice | Conditional write on `eventId` in a dedup table with TTL (§4.4 Q40) |
| **Suppression window** | The *same fault* re-firing repeatedly | Key on `machineId + faultCode`; if an alert was sent within `[15 min]`, record the recurrence but don't notify |
| **Digest / batching** | *Many different* faults at once | If >N alerts for one org in `[5 min]`, send one summary instead of N messages |

  The suppression record is a conditional `PutItem` with a TTL equal to the window — so the window enforces itself and the table stays small. The subtlety worth naming: a fault that *clears* and *re-fires* is a new occurrence and should notify, so the suppression key needs a state transition, not just a timestamp. Also: **always record the suppressed occurrences**, because "we suppressed 47 recurrences" is diagnostic information; silently dropping them means the dealer doesn't know the fault is continuous.

**2 — Preferences and quiet hours.** Resolve recipients at send time, not at fault time, from a preferences store keyed by user: channels, severity threshold per channel, quiet hours in **the user's own timezone**. Quiet hours have an override for `CRITICAL` — and the override must be explicit in the data model, not a hard-coded `if`. The failure to avoid: waking a farmer at 2 a.m. for a low-priority notice, or *not* waking them for a fire.

**3 — Fan-out and per-channel isolation.** SNS to one SQS queue per channel is the pattern (§4.4 Q34), and the reason is failure isolation: if the SMS provider is down, its queue backs up and retries while push and email are unaffected. Each worker has its own concurrency limit matched to the provider's rate limit, its own retry policy, and its own DLQ. Without the per-channel split, one failing provider stalls everything.

**4 — Escalation with `waitForTaskToken`.** For `CRITICAL`, a Step Functions Standard workflow: notify → `Wait` `[15 min]` → check acknowledgement → if unacknowledged, notify the next tier (dealer on-call) → wait → escalate again. Using `waitForTaskToken`, the acknowledgement API call resumes the workflow immediately rather than waiting out the timer, which makes acknowledgement feel instant. The audit trail is the execution history — exactly what you need when someone asks "why wasn't I told?".

#### Failure modes, security, cost, observability

| Concern | Answer |
|---|---|
| SMS provider down | Per-channel queue + DLQ; alarm on queue age; optional fallback channel for CRITICAL only |
| Duplicate alert sent | Idempotency key on `eventId` before any send; the send itself is the non-idempotent step so the claim must happen first (§4.4 Q40) |
| Alert storm (100 machines, one systemic fault) | Digest rule per org; rate limit per recipient; and an ops alarm on *alert volume itself*, because a spike usually means a bug, not 100 real faults |
| Security | Recipients resolved server-side from org membership — never from the request; phone numbers and emails are PII, so encrypted, access-logged, and never in application logs |
| Cost | SNS + SMS per message (SMS is the expensive one — a bug that duplicates SMS is a real bill); Step Functions Standard per transition |
| Observability | Delivery log in DynamoDB (who, what, which channel, when, provider response); metrics for sent/suppressed/failed by channel and severity; alarm on delivery failure rate and on **zero alerts in an hour** (silence can mean the detector died) |

#### What changes at 10×

Move recipient resolution to a precomputed org→recipients cache instead of resolving per alert; batch SNS publishes; consider **SES configuration sets with event destinations** to track bounces and complaints properly; and introduce priority queues so a CRITICAL alert never sits behind 50,000 low-priority ones — a single queue with mixed priorities is the thing that breaks first.

#### Interviewer follow-ups

<details><summary><strong>"How do you guarantee the dealer was notified?"</strong></summary>

You can't guarantee delivery to a third-party channel — you can guarantee you *attempted* it, record the provider's response, and escalate if there's no acknowledgement. That distinction is the honest answer: the delivery log plus the escalation workflow is the guarantee, not the SMS itself. For anything genuinely contractual, the acknowledgement is the event of record, not the send.

</details>

<details><summary><strong>"Why EventBridge rather than calling the notification service directly from the detector?"</strong></summary>

Because next quarter someone wants faults to also feed an analytics dashboard, a parts-ordering system, and a warranty check. With a direct call, each of those is a change to the detector. With a bus, each is a new rule and the detector never changes. That's the whole argument for event-driven architecture stated in one concrete sentence.

</details>

<details><summary><strong>"A user says they got 40 texts for one fault."</strong></summary>

Check in this order: (1) was the suppression window record written — a conditional-write failure silently treated as success would do this; (2) is the fault genuinely clearing and re-firing (in which case the product rule is wrong, not the code); (3) did the *same* event get processed 40 times — check `ApproximateReceiveCount` and whether the idempotency claim happens before or after the send. My prior is (3), because "send then record" instead of "record then send" is the classic ordering bug.

</details>

<details><summary><strong>"How do you test this without spamming real people?"</strong></summary>

A channel abstraction with a sandbox implementation in non-production; SES sandbox mode with verified addresses; and contract tests against a mock provider. Plus a kill switch (AppConfig flag, §4.13) that stops all outbound sends — the single most important operational control in a notification system.

</details>

<details><summary><strong>"Quiet hours across timezones — where does that logic live?"</strong></summary>

In the recipient resolution step, using the user's stored IANA timezone, evaluated at send time. Never store a UTC offset — offsets change with DST and a stored offset is wrong twice a year.

</details>

<details><summary><strong>"What if the fault detector has a bug and generates 10,000 false faults?"</strong></summary>

The suppression and digest rules limit the blast radius per org, the volume alarm fires, and the kill switch stops sends while we fix it. Then EventBridge's archive lets us replay the corrected events — which only works because the consumers are idempotent. That chain (limit, detect, stop, replay) is the answer, not any one of them.

</details>

---

### 5.5 Design 4 — Multi-tenant REST + GraphQL API for farm organisations and dealers

#### Requirements

**Functional:** organisations (farms) and dealers access machine, field and work-order data. A dealer can see machines for the *customers who have granted them access* — so this is not simple tenant isolation, it's a **sharing graph**. REST for the partner/developer API, GraphQL for the first-party web app.

**Non-functional:** strict tenant isolation (a leak is the worst possible outcome); per-tenant rate limits; consistent pagination; API versioning that doesn't break integrators; p99 under `[300 ms]` for typical reads.

#### Authorization model — the core of this design

```mermaid
flowchart TD
  R["Request + JWT"] --> A["API GW authorizer<br/>validate token → userId, orgIds, roles"]
  A --> H["Handler"]
  H --> P["Authorization layer<br/>1. tenant scope from TOKEN<br/>2. resource ownership check<br/>3. grant check (dealer access)"]
  P -->|allowed| D[("Data access layer<br/>tenant key injected, not optional")]
  P -->|denied| E["404, not 403"]
```

**The three rules I'd insist on:**

1. **Tenant identity comes from the token, never from the request.** No `?orgId=` that the server trusts. If the client can name the tenant, you have a BOLA vulnerability waiting for a curious user.
2. **Tenant scoping is in the data-access layer, not the handler.** A repository method that *cannot* be called without a tenant key — enforced by types, so `findMachines(tenantId, filters)` and there's no overload without it. Handler-level checks get forgotten in the 40th endpoint; a type error doesn't.
3. **Return 404, not 403, for resources in another tenant.** A 403 confirms the resource exists, which is an information leak in itself.

**Defence in depth with IAM:** for a genuinely high-isolation requirement, DynamoDB supports **leading-key conditions** — an IAM policy with `dynamodb:LeadingKeys` restricted to `${aws:PrincipalTag/tenantId}` means even a compromised or buggy service *cannot* read another tenant's items, because IAM refuses the request. That requires per-tenant credentials (assume a scoped role per request, or use identity-pool credentials), which adds latency and complexity — so I'd use it for the highest-sensitivity data and application-layer enforcement for the rest, and be explicit that it's a deliberate tiering.

```json
{
  "Effect": "Allow",
  "Action": ["dynamodb:Query", "dynamodb:GetItem"],
  "Resource": "arn:aws:dynamodb:*:*:table/Platform",
  "Condition": {
    "ForAllValues:StringEquals": {
      "dynamodb:LeadingKeys": ["ORG#${aws:PrincipalTag/orgId}"]
    }
  }
}
```

**The sharing graph:** a dealer's access isn't a tenant membership, it's a **grant** — `GRANT#<orgId>#<dealerId>` with a scope (which machines, which data types) and an expiry. Authorization for a dealer request is: is there a live grant from this org to this dealer covering this resource type? Modelled as items in the same table so the check is a single `GetItem`, cached briefly. The important design property: **the farm can revoke at any time and it takes effect within the cache TTL** — which is why that TTL must be short and why revocation should also invalidate explicitly.

#### REST vs GraphQL — why both, and what it costs

| | REST (partner API) | GraphQL (first-party app) |
|---|---|---|
| Consumers | External integrators, long-lived versions | Your own web/mobile app |
| Why | Stable contracts, cacheable, API keys + usage plans, easy to document | One round trip for a screen that needs machines + fields + open work orders |
| Front door | API Gateway **REST** (usage plans, WAF) | AppSync, or Apollo on Lambda/Fargate |
| Main risk | Over-fetching, many round trips | **N+1 resolvers** and unbounded query cost |

**Controlling GraphQL's risks** — this is what they'll probe: **DataLoader** to batch resolver calls within a request (turning N+1 into 2); **depth and complexity limits** rejecting a query before execution; **persisted queries** so the production app can only send a known allow-list of queries, which eliminates arbitrary-query abuse entirely; and **authorization in every resolver**, not just at the root — because a nested field is a separate access path and "I checked at the top" is how data leaks through a relationship.

#### Pagination, caching, versioning

- **Pagination:** cursor-based everywhere (`LastEvaluatedKey` base64-encoded, opaque to the client — §4.5 snippet). Never offset: it's O(n) on skip, it duplicates and skips rows when data changes under the client, and it doesn't map to DynamoDB at all. Cap `limit` server-side.
- **Caching:** API Gateway cache for genuinely shared responses only. Per-tenant data must have the tenant in the cache key, or it's the worst bug in the system. For the app, `ETag` + `If-None-Match` on collection endpoints gives cheap conditional requests without any shared cache risk.
- **Versioning:** `/v1` in the path for the partner API, additive changes only within a version, new version for breaking changes, both live during a deprecation window, per-version usage metrics so you know who's still on the old one. For GraphQL, deprecate fields with `@deprecated` and track field-level usage — the whole point of GraphQL is that you can retire a field once nobody selects it.
- **Per-tenant throttling:** API Gateway usage plans keyed by API key for partners; for first-party, a token-bucket in ElastiCache keyed by `orgId` (the implementation is in §11.2).

#### Failure modes, security, cost, observability

| Concern | Answer |
|---|---|
| Cross-tenant leak | Repository-level enforcement + tests that specifically attempt cross-tenant access (these should be in the test suite as first-class cases, not an afterthought) |
| Noisy tenant | Per-tenant rate limits; consider separate consumer concurrency for the largest tenants |
| Expensive GraphQL query | Complexity limits + persisted queries + a per-request budget |
| Grant revoked but cached | Short TTL + explicit cache invalidation on revoke; document the window |
| Security | JWT validated at the gateway; scopes per operation; audit log of every dealer access to customer data (this is a trust feature, not just compliance) |
| Cost | API Gateway request cost dominates; cache what's safely cacheable; HTTP API for the first-party path if usage plans aren't needed |
| Observability | Per-tenant metrics (requests, errors, p99) as **low-cardinality dimensions only for top tenants**, tenant ID in log properties for everyone else (§4.11 Q92) |

#### What changes at 10×

Shard the hottest tenants onto dedicated capacity (or even dedicated tables) — the "pool vs silo" multi-tenancy decision; introduce read replicas of derived stores per region; and consider per-tenant sub-accounts for the largest enterprise customers, which is a business decision as much as a technical one.

#### Interviewer follow-ups

<details><summary><strong>"A dealer requests a machine they don't have a grant for. What happens, exactly?"</strong></summary>

The authorizer validates their token and puts `userId` and `dealerId` into the request context. The handler calls the repository with the dealer's identity; the repository looks up the grant for `(machineOrgId, dealerId)`, finds none, and returns nothing. The handler returns **404**. Nothing in the flow ever saw the machine's data. The key point is that the grant check is *before* the read, in the data layer, not a filter applied to results afterwards — filtering after reading means the data was already in memory and one missing filter leaks it.

</details>

<details><summary><strong>"How do you test tenant isolation?"</strong></summary>

Explicit negative tests as first-class cases: for every endpoint, a test that authenticates as tenant A and requests tenant B's resource, asserting 404. I'd generate them from the route table so a new endpoint without an isolation test fails CI. That's the only approach that survives a team adding endpoints for two years.

</details>

<details><summary><strong>"Single table for all tenants, or a table per tenant?"</strong></summary>

Pooled (single table, tenant in the key) by default: far cheaper, simpler to operate, and a table per tenant hits account limits and makes schema changes a fleet operation. Siloed for a small number of customers with a contractual isolation requirement. The middle ground that's often right: pooled storage with **per-tenant IAM leading-key conditions**, which gets you enforced isolation without the operational cost of separate tables.

</details>

<details><summary><strong>"Why not just use AppSync for everything?"</strong></summary>

For the first-party app, I might. For the partner API, integrators generally want REST with stable versioned contracts, usage plans and simple documentation — and GraphQL's flexibility is a liability when you can't control the client, because any consumer can write an expensive query. Persisted queries fix that for *your* app, but they're not a model for an open developer API.

</details>

<details><summary><strong>"The p99 is 800 ms and the requirement is 300. Where do you look?"</strong></summary>

Trace first (§4.11 Q87). My priors in order: an N+1 in a resolver or a loop doing sequential awaits (§6.3); a DynamoDB query that's actually scanning because a filter is doing the work an index should; authorizer invocations not being cached; and cold starts if p50 is fine and only p99 is bad. Each has a distinct signature in the trace, which is why tracing comes before guessing.

</details>

<details><summary><strong>"How do you handle a partner who's hammering the API?"</strong></summary>

Usage plan quota and rate limit on their API key, returning 429 with `Retry-After`. If it's abuse rather than enthusiasm, a WAF rate-based rule rejects earlier and cheaper. And I'd talk to them — a partner hammering an endpoint usually means the API doesn't give them what they need efficiently, and the fix is often a bulk endpoint rather than a limit.

</details>

---

### 5.6 Four lightning designs (10-minute versions)

> **Use these as warm-ups.** Each is a paragraph, a diagram and the two trade-offs that matter. If one comes up as a full question, expand using the §5.1 framework.

#### A — Distributed rate limiter

A token bucket per key (user, tenant, API key) held in **ElastiCache/Redis**: each request atomically decrements a counter and reads the remaining allowance, with the bucket refilling based on elapsed time. The atomicity matters — a read-then-write under concurrency lets everyone through, so it has to be a Lua script or a single atomic command. Redis over DynamoDB because this is a very high-frequency, very short-lived counter and Redis is an order of magnitude cheaper per operation for that shape.

```mermaid
flowchart LR
  R["Request"] --> L["Limiter middleware"]
  L -->|"EVAL token_bucket.lua<br/>key = tenant:route"| RD[("Redis / Valkey<br/>bucket state + TTL")]
  RD -->|allowed| H["Handler"]
  RD -->|denied| E["429 + Retry-After"]
```

**Trade-offs:** (1) **Accuracy vs latency** — a strictly global limiter needs every request to touch Redis, adding a network hop; a per-instance approximate limiter is faster and lets through up to N× the limit with N instances. For billing-relevant limits, take the hop; for abuse protection, approximate is fine. (2) **Fail-open vs fail-closed** — if Redis is down, do you reject everything or allow everything? I'd fail **open** for a general API (availability beats precision) and fail **closed** for anything protecting an expensive downstream. Say which and why; there's no universally right answer. Implementation in §11.2.

#### B — Idempotent work-order API

`POST /work-orders` with an `Idempotency-Key` header. The handler claims the key with a conditional `PutItem` into a DynamoDB idempotency table (`attribute_not_exists(pk)`), storing a hash of the request body and status `IN_PROGRESS`. On success it stores the response and marks `COMPLETED`; a retry with the same key returns the stored response with the original status code; a retry with the same key but a *different* body returns **422**, because that's a client bug, not a retry. TTL of 24 hours.

```mermaid
flowchart TD
  P["POST /work-orders<br/>Idempotency-Key: abc"] --> C{"Conditional PutItem<br/>attribute_not_exists(pk)"}
  C -->|"claimed"| W["Do the work"] --> S["Store response<br/>status=COMPLETED"] --> R1["201 + body"]
  C -->|"exists, COMPLETED"| R2["Return STORED response<br/>same status code"]
  C -->|"exists, IN_PROGRESS"| R3["409 — retry shortly"]
  C -->|"exists, different body hash"| R4["422 — key reuse"]
```

**Trade-offs:** (1) the **IN_PROGRESS window** — you must decide whether a concurrent retry waits, 409s, or proceeds; 409 is simplest and correct. (2) The **key source** — client-generated is essential; a server-generated key makes every retry a new request and defeats the whole mechanism.

#### C — Audit logging

Every mutating action emits an immutable audit event: who (principal), what (action + resource), when, from where (IP, user agent), and the before/after where it matters. Events go to **EventBridge** (so consumers are decoupled), then to two places — **Firehose → S3 with Object Lock** for the immutable legal record, and **OpenSearch** for the searchable operational view with a shorter retention. The audit write must not be in the request's critical path for latency, but it *must not be lost*, so it goes to a durable buffer synchronously rather than being fire-and-forget.

```mermaid
flowchart LR
  API["Any mutating handler"] --> EB{{"EventBridge<br/>audit bus"}}
  EB --> FH["Firehose"] --> S3[("S3 + Object Lock<br/>WORM, years")]
  EB --> IDX["Lambda"] --> OS[("OpenSearch<br/>90 days, searchable")]
  S3 --> ATH["Athena<br/>investigations"]
```

**Trade-offs:** (1) **completeness vs latency** — truly synchronous audit writes add latency to every mutation; the compromise is a durable synchronous handoff (EventBridge `PutEvents`) with asynchronous indexing. (2) **What to record** — full before/after is ideal for investigations and a PII and storage problem; I'd record identifiers and changed field names always, and full values only for high-sensitivity entities. **My hook:** EY Risk.ai had an explicit regulatory audit-log requirement for every agent decision and tool call.

#### D — Strangler-fig migration of a Java monolith to Node services

Put a **façade** (ALB or API Gateway) in front of the monolith so all traffic already flows through a routing layer with the monolith as the only target. Then move one bounded capability at a time: build the Node service, route a percentage of that path's traffic to it by weight, compare results, shift to 100%, delete the old code. Data is the hard part: the new service reads from the monolith's database initially (or via an API), and only once it owns the capability does it own the data — usually via CDC replicating the relevant tables out, then flipping the write path with a dual-write or a short freeze.

```mermaid
flowchart LR
  C["Clients"] --> F["Façade<br/>ALB / API Gateway"]
  F -->|"/orders/* — 100%"| M["Java monolith"]
  F -->|"/machines/* — 10% canary"| N["Node service"]
  F -->|"/machines/* — 90%"| M
  M --- DB[("Shared DB")]
  N -.->|"reads, then CDC, then owns"| DB
  N --> NDB[("New service DB")]
```

**Trade-offs:** (1) **Shared database is the compromise that makes it possible and the debt you must pay down** — two services on one schema means neither can change it freely, so it has to be explicitly temporary with a deadline. (2) **Speed vs risk** — strangling is slower than a rewrite and it is the approach that doesn't produce a two-year parallel-development disaster. **My hook:** ✅ Vkonnect EC2 → Lambda, endpoint by endpoint, zero downtime — this is your story, and the JD's "troubleshoot, debug and upgrade existing software systems" is asking for exactly it.

---

## 6. Node.js deep dive

> **Why this matters:** "strong knowledge on Node JS" is half the actual requirement, and the JD names "asynchronous programming" explicitly. You flagged event-loop internals as a weak area — it's also the single most common depth probe in a senior Node interview, because it separates people who *use* async from people who *understand* it. **Est. study time: 5 hours, of which 2 on §6.1.**

### 6.1 Event loop internals

**The one-paragraph model you should be able to say from memory:**

> *Node runs my JavaScript on a single thread. Anything that would block — a file read, a network call, DNS, crypto — is handed to libuv, which either uses the operating system's async facilities (that's how sockets work, via epoll/kqueue/IOCP) or, for things the OS has no async API for, a small pool of background threads. When that work finishes, libuv queues a callback. The event loop is a loop over phases, each with its own queue, and between every callback it drains the microtask queues — `process.nextTick` first, then promises. So "non-blocking" doesn't mean things happen in parallel; it means my thread never waits.*

#### The phases

```mermaid
flowchart TD
  S(["Loop iteration starts"]) --> T["<b>timers</b><br/>setTimeout / setInterval<br/>callbacks whose threshold elapsed"]
  T --> P["<b>pending callbacks</b><br/>some deferred system/TCP errors"]
  P --> I["<b>idle, prepare</b><br/>internal only"]
  I --> POLL["<b>poll</b><br/>retrieve new I/O events;<br/>execute I/O callbacks;<br/><i>blocks here if nothing else to do</i>"]
  POLL --> CH["<b>check</b><br/>setImmediate callbacks"]
  CH --> CL["<b>close callbacks</b><br/>socket.on('close'), etc."]
  CL --> E{"Anything left?<br/>(handles/requests pending)"}
  E -->|yes| S
  E -->|no| X(["Process exits"])

  MT["<b>Between EVERY callback:</b><br/>1. drain process.nextTick queue (fully)<br/>2. drain microtask queue — promises (fully)<br/><i>nextTick can starve the loop if it recurses</i>"]
  style MT fill:#fff3cd,stroke:#856404,color:#000
```

**Phase notes that actually get asked:**

| Phase | What runs | The gotcha |
|---|---|---|
| **timers** | `setTimeout`/`setInterval` callbacks whose threshold has elapsed | The delay is a **minimum**, not a guarantee. A busy phase delays every timer |
| **pending callbacks** | Certain system-level callbacks deferred from the previous iteration (e.g. some TCP errors) | Rarely relevant; know it exists |
| **poll** | New I/O events and their callbacks | This is where the loop **blocks and waits** when there's nothing else to do. If there are `setImmediate` callbacks queued, it won't block |
| **check** | `setImmediate` callbacks | Runs **after** poll, which is why `setImmediate` beats `setTimeout(0)` inside an I/O callback, deterministically |
| **close** | `'close'` event handlers | Where cleanup lands |

#### `process.nextTick` vs promise microtasks

Both are **not phases** — they're queues drained *between* callbacks, and after each phase's callbacks.

- **`process.nextTick` queue drains first, completely**, before any promise microtask.
- **Then the promise microtask queue drains completely** — including microtasks queued by other microtasks.
- Only then does the loop continue.

This means **either queue can starve the event loop**: a `process.nextTick` that schedules another `process.nextTick` forever means no timer, no I/O, nothing else ever runs again, and the process pegs a core while appearing to hang. That's the real reason the Node docs recommend `setImmediate` over `nextTick` for deferring work — `setImmediate` yields to the loop, `nextTick` does not.

> **The exam answer:** *"`nextTick` is not part of the event loop — it's drained between phases, before promises, and it can starve the loop. `setImmediate` is the `check` phase and yields."*

#### `setImmediate` vs `setTimeout(fn, 0)`

```js
// In the MAIN MODULE: order is NON-DETERMINISTIC.
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
// Either order, depending on how long process startup took relative to the timer threshold.

// Inside an I/O callback: setImmediate ALWAYS wins.
require('fs').readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});
// ALWAYS: immediate, then timeout.
```

**Why:** in the main module, whether the 0 ms (clamped to 1 ms) timer threshold has already elapsed by the time the loop first reaches the timers phase depends on machine speed and startup work — it's a race. Inside an I/O callback you are already in the **poll** phase, and `check` comes immediately after poll while `timers` requires a full trip around the loop. Deterministic.

#### The libuv thread pool

- **Default size: 4 threads**, configurable via `UV_THREADPOOL_SIZE` (📌 verify the current maximum — it has been raised).
- **Uses the pool:** `fs` operations, `dns.lookup` (**not** `dns.resolve`), `zlib`, and CPU-heavy `crypto` (`pbkdf2`, `scrypt`, `randomBytes`).
- **Does NOT use the pool:** TCP/UDP sockets and HTTP — those use the OS's async I/O (epoll/kqueue/IOCP) and scale to thousands of connections without any threads.

**Why this matters in an interview:** it explains a real production symptom. If you fire 100 concurrent `crypto.pbkdf2` calls, only 4 run at a time and the rest queue — and because `dns.lookup` shares that pool, your HTTP requests' *hostname resolution* gets stuck behind the crypto work, so "my outbound API calls got slow when we added password hashing" is a genuine and non-obvious bug. Raising `UV_THREADPOOL_SIZE` or moving the work to `worker_threads` are the fixes.

#### Measuring event-loop lag

```ts
import { monitorEventLoopDelay, performance } from 'node:perf_hooks';

const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();

setInterval(() => {
  // Nanoseconds → milliseconds. p99 is the number that matters.
  console.log(JSON.stringify({
    msg: 'event_loop_delay',
    mean: h.mean / 1e6,
    p50: h.percentile(50) / 1e6,
    p99: h.percentile(99) / 1e6,
    max: h.max / 1e6,
  }));
  h.reset();
}, 10_000).unref();
```

**What the numbers mean:** a healthy service sits at single-digit milliseconds. A p99 of 200 ms means something is blocking the loop for 200 ms — every other request is waiting behind it, and your p99 latency has a floor you cannot optimise away in the handler. This is the metric that proves "we have a CPU-bound problem" instead of arguing about it. In Lambda it's less useful (one request per environment), but in a container it belongs on the dashboard.

---

#### 12 output-prediction puzzles

> **How to use these:** cover the answer, write down your prediction, *then* check. If you get one wrong, write out the queue state phase by phase — that's the exercise that actually builds the model.

**Puzzle 1 🔴 — the classic**
```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
process.nextTick(() => console.log('4'));
console.log('5');
```
<details><summary>Answer</summary>

**`1 5 4 3 2`**

Synchronous code first (`1`, `5`). Then the current operation completes and queues drain in order: **nextTick** (`4`), then **microtasks/promises** (`3`), then the loop reaches the **timers** phase (`2`).

</details>

**Puzzle 2 🔴 — nested queues**
```js
process.nextTick(() => {
  console.log('tick 1');
  process.nextTick(() => console.log('tick 2'));
});
Promise.resolve().then(() => {
  console.log('promise 1');
  Promise.resolve().then(() => console.log('promise 2'));
});
```
<details><summary>Answer</summary>

**`tick 1, tick 2, promise 1, promise 2`**

The nextTick queue is drained **to exhaustion** — including ticks queued *by* ticks — before promises get a turn at all. Then the microtask queue is likewise drained to exhaustion. This is the mechanism behind starvation.

</details>

**Puzzle 3 🟠 — main module race**
```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
```
<details><summary>Answer</summary>

**Non-deterministic.** Run it ten times and you may see both orders. The 0 ms timer is clamped to 1 ms, and whether that millisecond has elapsed when the loop first reaches the timers phase depends on process startup timing. **The correct interview answer is "it's non-deterministic, and here's why"** — saying "immediate first" confidently is wrong.

</details>

**Puzzle 4 🔴 — inside I/O**
```js
const fs = require('node:fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});
```
<details><summary>Answer</summary>

**Always `immediate, timeout`.**

The callback runs in the **poll** phase. `check` (setImmediate) is the very next phase; `timers` requires completing the loop and coming back around. Deterministic, and this is the canonical demonstration of why the phase order matters.

</details>

**Puzzle 5 🟠 — async/await is microtasks**
```js
async function a() {
  console.log('a start');
  await b();
  console.log('a end');
}
async function b() { console.log('b'); }

console.log('start');
a();
console.log('end');
```
<details><summary>Answer</summary>

**`start, a start, b, end, a end`**

`await` suspends the function and queues the continuation as a **microtask**. So `a end` runs after the synchronous code finishes. The key realisation: `async` function bodies run **synchronously up to the first `await`**.

</details>

**Puzzle 6 🟠 — await a non-promise**
```js
console.log('1');
(async () => {
  console.log('2');
  await null;             // awaiting a non-promise
  console.log('3');
})();
Promise.resolve().then(() => console.log('4'));
console.log('5');
```
<details><summary>Answer</summary>

**`1 2 5 3 4`**

`await null` still yields to the microtask queue — awaiting *anything* suspends. `3` was queued before `4` (the async function ran to its `await` before the `.then` was registered), so it runs first.

</details>

**Puzzle 7 🟠 — the loop mistake**
```js
const ids = [1, 2, 3];
async function work(id) {
  await new Promise(r => setTimeout(r, 1000));
  return id * 2;
}
(async () => {
  console.time('sequential');
  const out = [];
  for (const id of ids) out.push(await work(id));
  console.timeEnd('sequential');       // ?

  console.time('parallel');
  const out2 = await Promise.all(ids.map(work));
  console.timeEnd('parallel');         // ?
})();
```
<details><summary>Answer</summary>

**sequential ≈ 3000 ms, parallel ≈ 1000 ms.**

`await` inside a `for` loop serialises. `Promise.all` over a `map` starts all three immediately. This is **the single most common real performance bug in Node code** — and the nuance to add: unbounded `Promise.all` over 10,000 items will open 10,000 connections and fall over, which is why you need a **concurrency limiter** (§11.2), not just `Promise.all`.

</details>

**Puzzle 8 🔴 — `forEach` and async**
```js
const ids = [1, 2, 3];
async function save(id) {
  await new Promise(r => setTimeout(r, 100));
  console.log('saved', id);
}
(async () => {
  ids.forEach(async (id) => { await save(id); });
  console.log('all done');
})();
```
<details><summary>Answer</summary>

**`all done` prints FIRST**, then `saved 1/2/3` in some order.

`forEach` ignores the returned promise entirely — it does not await anything. In Lambda this is catastrophic: the handler returns, the environment **freezes** (§4.2 Q22), and the saves may never complete. Fix: `for...of` with `await`, or `await Promise.all(ids.map(save))`.

</details>

**Puzzle 9 🟠 — starvation**
```js
let n = 0;
function spin() {
  if (++n < 1e6) process.nextTick(spin);
}
setTimeout(() => console.log('timer fired'), 0);
spin();
```
<details><summary>Answer</summary>

**`timer fired` is delayed until all one million ticks complete.**

The nextTick queue drains to exhaustion before the loop advances, so the timers phase never gets a turn. Replace `process.nextTick` with `setImmediate` and the timer interleaves normally. This is the starvation demonstration — and the reason a "recursive nextTick to process a queue" pattern will hang your service.

</details>

**Puzzle 10 🟠 — the blocked loop**
```js
setTimeout(() => console.log('timer'), 100);
const end = Date.now() + 500;
while (Date.now() < end) { /* synchronous work */ }
console.log('sync done');
```
<details><summary>Answer</summary>

**`sync done` (at ~500 ms), then `timer` (immediately after).**

The timer was *ready* at 100 ms but nothing can run while the thread is busy. `setTimeout(fn, 100)` means "not before 100 ms", never "at 100 ms". In a server, that 500 ms block delays **every** concurrent request — which is precisely what event-loop lag monitoring detects.

</details>

**Puzzle 11 🔴 — unhandled rejection + finally**
```js
async function risky() { throw new Error('boom'); }

(async () => {
  try {
    await risky();
  } catch (e) {
    console.log('caught:', e.message);
  } finally {
    console.log('finally');
  }
  console.log('after');
})();

risky();   // no await, no catch
console.log('sync end');
```
<details><summary>Answer</summary>

**`sync end, caught: boom, finally, after`** — and then an **unhandled rejection** from the second `risky()` call.

On modern Node the default is to **crash the process** on an unhandled rejection (`--unhandled-rejections=throw` is the default since Node 15). The lesson: a fire-and-forget async call is a latent process crash, which in Lambda means an invocation failure with a confusing stack trace.

</details>

**Puzzle 12 🔴 — full ordering**
```js
console.log('A');

setTimeout(() => {
  console.log('B');
  process.nextTick(() => console.log('C'));
  Promise.resolve().then(() => console.log('D'));
}, 0);

setImmediate(() => {
  console.log('E');
  process.nextTick(() => console.log('F'));
});

process.nextTick(() => console.log('G'));
Promise.resolve().then(() => console.log('H'));

console.log('I');
```
<details><summary>Answer</summary>

**`A I G H B C D E F`**

Phase by phase:
1. Synchronous: `A`, `I`.
2. Current operation ends → drain nextTick: `G`. Drain microtasks: `H`.
3. **timers** phase → `B`. The callback ends → drain nextTick: `C`; drain microtasks: `D`.
4. **check** phase → `E`. Callback ends → drain nextTick: `F`.

(Steps 3 and 4 could swap in principle — the main-module `setTimeout(0)` vs `setImmediate` race from puzzle 3 — but with the synchronous work above them the timer threshold has typically elapsed, so timers usually wins. **Saying that caveat out loud is the senior answer.**)

</details>

---

### 6.2 CPU-bound work

**The problem:** one thread runs your JavaScript. A 500 ms CPU-bound operation blocks *every* concurrent request for 500 ms. Async/await does not help — it's for waiting, not for computing.

| Option | What it gives you | When to use it | Cost |
|---|---|---|---|
| **`worker_threads`** | Real threads in the same process, sharing memory via `SharedArrayBuffer`/transferable objects | CPU work inside one service: parsing, image/data transforms, crypto | Startup cost per worker (use a pool); data must be serialised or shared explicitly |
| **`child_process`** | A separate process | Running another program; isolating something that may crash | Heavier; IPC serialisation |
| **`cluster`** | N processes sharing a listening socket, one per core | Scaling a *server* across cores on one machine | Doesn't help a single slow request; state can't be shared |
| **Offload to a queue** | Work happens elsewhere entirely | Anything slow, bursty, or that shouldn't block a response | Complexity, eventual consistency |
| **Fargate/ECS task** | A whole container for the job | Minutes-long, memory-heavy processing | Orchestration (§5.3) |

**The decision:** if the work is short (tens of ms) and frequent, a **worker pool** is right. If it's long or bursty, **offload it** — 202 Accepted plus a job status (§4.3 Q24). `cluster` is about using all cores for throughput, not about making one request faster — and in containers you usually run one process per container and scale containers instead, so `cluster` matters less than it used to.

**Inside Lambda specifically — this is the question they'll ask:**

- A Lambda execution environment handles **one request at a time**, so blocking the loop doesn't hurt other requests the way it does in a container. But you're billed for the duration, so it's still money.
- `worker_threads` **do** work in Lambda, and they genuinely help **only if you have more than one vCPU** — which means **memory above roughly 1.8 GB** 📌. At 512 MB you have a fraction of a core and threads just add overhead. That nuance is the good answer.
- `cluster` is pointless in Lambda: there's no concurrency to distribute within an environment.
- For anything beyond 15 minutes or genuinely heavy, the answer is **Fargate**, not a cleverer Lambda.

```ts
// A minimal worker for CPU-bound parsing. Pool these; don't spawn per request.
// worker.ts
import { parentPort, workerData } from 'node:worker_threads';
const result = expensiveParse(workerData.payload);
parentPort!.postMessage(result);

// caller.ts
import { Worker } from 'node:worker_threads';
export function runInWorker<T>(payload: unknown): Promise<T> {
  return new Promise((resolve, reject) => {
    const w = new Worker(new URL('./worker.js', import.meta.url), { workerData: { payload } });
    w.once('message', resolve);
    w.once('error', reject);
    w.once('exit', (code) => { if (code !== 0) reject(new Error(`worker exited ${code}`)); });
  });
}
```

---

### 6.3 Async patterns

**Q🔴 What are the common async/await mistakes you look for in a code review?**
<details><summary>Answer</summary>

Five, and I look for them in this order because that's roughly their frequency:

1. **`await` inside a loop** when the iterations are independent (puzzle 7). Sequential when it should be parallel — an easy 3–10× latency win.
2. **`forEach` with an async callback** (puzzle 8). Silently doesn't wait. In Lambda, the work may never complete.
3. **A missing `await`** on a call whose result you don't use — the function returns before the work finishes, and if it rejects you get an unhandled rejection that can crash the process.
4. **Unbounded `Promise.all`** over a large array — 5,000 concurrent requests will exhaust connections, trigger throttling, or OOM. Needs a concurrency limiter.
5. **`try/catch` that swallows** — catching, logging, and continuing as if nothing happened, so a failed write becomes a silent data loss.

**The combinators, precisely:**

| | Resolves when | Rejects when | Use for |
|---|---|---|---|
| `Promise.all` | **All** fulfil | **Any** rejects (immediately) | All-or-nothing: if one fails, the result is useless |
| `Promise.allSettled` | All settle | Never | Independent work where partial success is fine — batch processing, fan-out notifications |
| `Promise.any` | **First** fulfils | All reject (`AggregateError`) | Racing redundant sources; first good answer wins |
| `Promise.race` | **First settles** (either way) | First settles as a rejection | Timeouts — though `AbortController` is better |

  The trap with `Promise.all`: a rejection means you stop *waiting*, but the other promises **keep running** — they aren't cancelled. If they have side effects, you now have work happening that nobody is tracking. That's a genuinely good detail to raise.

**Cancellation with `AbortController`** — the modern answer, and it works with `fetch`, `fs` promises, and anything that accepts a signal:

```ts
export async function fetchWithTimeout(url: string, ms = 3_000): Promise<Response> {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(new Error(`timeout after ${ms}ms`)), ms);
  try {
    return await fetch(url, { signal: ac.signal });
  } finally {
    clearTimeout(t);   // without this, the timer keeps the loop alive
  }
}
```

  Why this beats `Promise.race` with a timeout promise: `race` leaves the original request running and its socket open — you've stopped waiting but you haven't stopped the work, so under load you leak connections. `AbortController` actually cancels.

**Async iterators** are the right tool for streaming a paginated API or a queue without loading everything into memory:

```ts
async function* allReadings(machineId: string) {
  let cursor: string | undefined;
  do {
    const page = await readingsForMachine(machineId, from, to, 100, cursor);
    yield* page.items;
    cursor = page.cursor;
  } while (cursor);
}

for await (const reading of allReadings('m-123')) {
  // constant memory regardless of total size; backpressure is natural
}
```

</details>

---

### 6.4 Streams & backpressure

**Q🔴 What is backpressure and how do streams handle it?**
<details><summary>Answer</summary>

- **30-sec answer:** Backpressure is what happens when a producer is faster than a consumer. Without it, data piles up in memory until the process dies. Node streams handle it with the **`highWaterMark`** buffer and the return value of `write()`: when `writable.write()` returns `false`, the buffer is full and the producer should stop and wait for the `'drain'` event. `pipe()` and — better — `pipeline()` do this for you automatically, which is the main reason to use them rather than wiring `data` events by hand.
- **Deep dive:** Four stream types: **Readable** (source), **Writable** (sink), **Duplex** (both, e.g. a TCP socket), **Transform** (a Duplex where output is derived from input, e.g. gzip). Always use **`pipeline()`** rather than `.pipe()`: `pipe()` does **not** forward errors or clean up the other streams when one fails, so a failed pipe leaks file descriptors and sockets. `stream/promises`'s `pipeline` returns a promise, propagates errors, and destroys every stream in the chain on failure.
- **Trap / red flag:** Reading a whole file or S3 object into a Buffer with `await response.Body.transformToByteArray()` "because it's simpler". That works until someone uploads a 3 GB file and the Lambda OOMs.
- **My hook:** UTEC/Vkonnect data-sync scripts — migrating MySQL/MongoDB data into OpenSearch is exactly a bounded-memory streaming problem: read in pages, transform, bulk-write, never hold the dataset.

</details>

**Code — process a multi-GB S3 object in a Lambda with bounded memory:**

```ts
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';
import { createInterface } from 'node:readline';
import { createGunzip } from 'node:zlib';
import type { Readable } from 'node:stream';

const s3 = new S3Client({});

export const handler = async (event: { bucket: string; key: string }) => {
  const res = await s3.send(new GetObjectCommand({ Bucket: event.bucket, Key: event.key }));
  const body = res.Body as Readable;   // a Node Readable in the Node runtime

  let processed = 0;
  const batch: unknown[] = [];

  // Transform in constant memory: never materialise the whole object.
  const toRecords = new Transform({
    objectMode: true,
    async transform(line: string, _enc, cb) {
      try {
        batch.push(JSON.parse(line));
        if (batch.length >= 500) {
          await flush(batch.splice(0, batch.length));   // backpressure: we await here
        }
        processed++;
        cb();
      } catch (err) { cb(err as Error); }
    },
    async flush(cb) {
      try { if (batch.length) await flush(batch); cb(); } catch (e) { cb(e as Error); }
    },
  });

  // pipeline(): propagates errors AND destroys every stream on failure. .pipe() does neither.
  await pipeline(
    body,
    createGunzip(),
    // readline turns bytes into lines without buffering the file
    async function* (source) { for await (const line of createInterface({ input: source as any })) yield line; },
    toRecords,
    async function* (source) { for await (const _ of source) { /* sink */ } },
  );

  return { processed };
};

async function flush(records: unknown[]): Promise<void> {
  // BatchWriteItem (25/request) or an OpenSearch bulk request. Check per-item errors (§4.9).
}
```

**The two things an interviewer looks for here:** `pipeline` instead of `pipe`, and the fact that you `await` inside the transform so the upstream is actually throttled.

---

### 6.5 Errors, memory & performance

**Q🔴 Operational vs programmer errors — and what do you do with each?**
<details><summary>Answer</summary>

- **30-sec answer:** **Operational errors** are expected failures of a correctly-written program: a network timeout, a 429 from a downstream, a validation failure, a record not found. You handle them — retry, return a 4xx/5xx, fail the message to a DLQ. **Programmer errors** are bugs: reading a property of undefined, passing the wrong type. You do *not* handle them — you let the process crash and restart, because the process is in an unknown state and continuing risks corrupting data.
- **Deep dive:** The practical shape: a custom error hierarchy (`AppError` with `isOperational`, `statusCode`, `code`) so an error-handling middleware can map operational errors to responses and let everything else bubble. Then at the process level: `process.on('uncaughtException')` and `process.on('unhandledRejection')` **log and exit**, not "log and continue" — the whole point is that you can't trust the process any more. In a container, the orchestrator restarts it; in Lambda, the environment is replaced.
- **Graceful shutdown** (the §4.8 Q72 counterpart):
```ts
let shuttingDown = false;
async function shutdown(signal: string, server: import('node:http').Server) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(JSON.stringify({ msg: 'shutdown_start', signal }));
  healthy = false;                          // fail readiness FIRST so the LB stops sending traffic
  server.close(async () => {                // stop accepting, finish in-flight
    try { await Promise.all([db.end(), redis.quit()]); } finally { process.exit(0); }
  });
  // Don't hang forever if a connection won't close.
  setTimeout(() => process.exit(1), 25_000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM', server));
process.on('SIGINT',  () => shutdown('SIGINT', server));
```
- **Trap / red flag:** `process.on('uncaughtException', () => {})` to "keep the service up". That's how you get a service that's alive and silently wrong.
- **My hook:** UTEC — handling MySQL "server has gone away" is a textbook operational error: expected, retryable, handled with reconnect.

</details>

**Q🟠 How do you find a memory leak in Node?**
<details><summary>Answer</summary>

- **30-sec answer:** Confirm it's actually a leak — RSS growing monotonically across restarts-free hours, not just growing to a plateau, since V8 will happily grow the heap until GC pressure makes it collect. Then take **heap snapshots** at two points under steady load and diff them: the objects whose retained size grew are the leak, and the retainer path tells you what's holding them. `--inspect` with Chrome DevTools, or `v8.writeHeapSnapshot()` from inside the process.
- **Deep dive:** The leak patterns I look for first, because they cover most real cases: (1) **module-scope collections that only grow** — a `Map` used as a cache with no eviction, which in Lambda is especially nasty because the environment persists; (2) **event listeners added per request** and never removed (the "MaxListenersExceededWarning" is the early warning); (3) **closures capturing large objects** — a callback that closes over a whole request body and is stored in a long-lived timer or queue; (4) **un-cleared `setInterval`**; (5) **streams not destroyed** on error, holding buffers and sockets. V8 basics worth knowing: generational GC with a small **new space** (scavenger, cheap, frequent) and a large **old space** (mark-sweep-compact, expensive); objects surviving two scavenges are promoted. So a leak is really "objects being promoted to old space and never becoming unreachable".
- **Likely follow-ups:** *"Profiling CPU?"* — `node --cpu-prof` produces a `.cpuprofile` you load in DevTools; `clinic doctor`/`clinic flame` gives a guided diagnosis and a flame graph. In Lambda, the equivalent is looking at `@duration` distribution and `@maxMemoryUsed`.
- **Trap / red flag:** "We restart the pods nightly." That's a mitigation, not a diagnosis — say it as a stopgap, never as the answer.
- **My hook:** `[Fill in: any real memory issue you debugged. If none, say so and describe the method — that's honest and still demonstrates competence.]`

</details>

---

### 6.6 Node on Lambda

**The condensed version of §4.2 Q20, from the Node side:**

| Concern | Answer |
|---|---|
| **What survives** | Everything at module scope: SDK clients, connections, caches. Nothing in flight — the environment freezes |
| **SDK client reuse** | Construct once at module scope. Per-invocation construction re-does credential resolution and TLS |
| **Keep-alive** | SDK v3's Node HTTP handler keeps connections alive by default; `AWS_NODEJS_CONNECTION_REUSE_ENABLED` was the **v2** fix 📌 |
| **Bundling** | **esbuild** — one minified file. Biggest single cold-start lever for Node |
| **ESM vs CJS** | ESM works on modern runtimes and enables **top-level `await`** for init (fetching config before the first invocation, cleanly). Check that your dependencies and bundler config agree — mixed ESM/CJS is where the build breaks |
| **Top-level await** | Great for init; remember it runs during **INIT**, which gets a CPU boost but also counts toward init duration |
| **Handler style** | `async` handlers. With callback-style handlers you may need `context.callbackWaitsForEmptyEventLoop = false` to stop the invocation hanging on a pending timer |
| **Don't** | `console.log(JSON.stringify(event))` on a high-volume function — that's a CloudWatch Logs bill and a PII leak |

---

### 6.7 API design

**Q🔴 How do you design a REST API that won't embarrass you in two years?**
<details><summary>Answer</summary>

- **30-sec answer:** Resources as nouns with plural collections, HTTP verbs doing what they say, status codes used honestly, **cursor pagination** everywhere, filtering and sorting via query parameters with server-side caps, explicit versioning, **idempotency keys** on unsafe operations, `ETag`/`If-None-Match` for conditional requests, and errors in a consistent machine-readable shape — **RFC 9457 problem details** (`application/problem+json`) rather than everyone inventing their own error envelope.
- **Deep dive:**

| Decision | My answer | Why |
|---|---|---|
| Pagination | **Cursor** (opaque, base64) | Offset is O(n), duplicates/skips rows when data shifts, and doesn't map to DynamoDB at all |
| Versioning | Path (`/v1`) for partner APIs | Visible, cacheable, easy to route. Header versioning is more "correct" and harder for integrators |
| Errors | RFC 9457: `type`, `title`, `status`, `detail`, `instance` + a stable `code` | Clients can branch on `code` without parsing prose |
| Idempotency | `Idempotency-Key` header on POST | §5.6 B |
| Partial update | `PATCH` with a well-defined semantic (merge-patch), documented | "PATCH with whatever the client sends" becomes ambiguous fast |
| Bulk | A dedicated bulk endpoint returning **per-item results**, not all-or-nothing | Otherwise clients loop and you get N× the traffic |
| Status codes | 201 + `Location` on create; **202** for accepted-async; 409 for conflict; 422 for semantically invalid; **429 with `Retry-After`** | Each means something specific to a well-written client |

- **Trap / red flag:** Returning `200 {"success": false}`. It breaks every retry, alerting and caching mechanism that reads status codes.
- **My hook:** UTEC APIs + the VAPT pass — validation on every endpoint, consistent error handling, rate limiting. That's the security-and-design combination this question is really asking about.

</details>

**Q🔴 GraphQL: what's the N+1 problem and how do you protect a public GraphQL API?**
<details><summary>Answer</summary>

- **30-sec answer:** N+1 happens because resolvers run per field per object: a query for 100 machines each with their dealer fires 1 query for machines and then 100 for dealers. **DataLoader** fixes it by batching and deduplicating within a request tick — the 100 dealer resolvers become one batched lookup. Protecting a public GraphQL API needs more: **query depth limits**, **complexity/cost analysis** rejecting expensive queries before execution, **persisted queries** so only known queries are accepted, and **per-resolver authorization** because every nested field is its own access path.
- **Deep dive:** DataLoader works by collecting keys requested during the current microtask tick and calling your batch function once — which is a neat, concrete application of §6.1's microtask model, and saying that connection is a nice touch. On caching: GraphQL is harder to cache than REST because every query is a POST to one URL with a different body, so HTTP caching doesn't apply; you cache at the **resolver/data-source** level or use persisted queries with GET so the CDN can cache by query ID. On pagination, use the **cursor connection** pattern (`edges`/`node`/`pageInfo`) — it's verbose and it's the convention every GraphQL client expects.
- **Likely follow-ups:**
  - *"When would you not use GraphQL?"* — A public partner API where you can't control the client (§5.5), or a simple CRUD service where the flexibility buys nothing and costs you a resolver layer.
  - *"Errors in GraphQL?"* — A 200 with an `errors` array is the default, which fights with every HTTP-level tool you own. Either adopt it consistently or use typed error results in the schema — but decide, don't drift.
- **Trap / red flag:** Claiming GraphQL removes over-fetching without mentioning that it *adds* the ability for a client to demand something ruinously expensive.
- **My hook:** ✅ **P&G Olay** — the BigCommerce → Shopify migration moved the data layer to Shopify's GraphQL API. You've dealt with GraphQL as a *client*: pagination cursors, rate limits (Shopify's cost-based throttling is a real-world complexity limiter — a great concrete example), and over-fetching.

</details>

---

### 6.8 Frameworks & structure

**Q🟠 Express vs Fastify vs NestJS.**
<details><summary>Answer</summary>

| | Express | Fastify | NestJS |
|---|---|---|---|
| Style | Minimal, middleware chain | Minimal, plugin/encapsulation model | Opinionated, decorators, DI, modules |
| Performance | Baseline | Faster (schema-based serialisation is the big win) | Depends on the underlying adapter (Express or Fastify) |
| Validation | Bring your own | **JSON Schema built in** | class-validator / pipes |
| TypeScript | Adequate | Good | **Excellent, it's TS-first** |
| Best for | Small services, familiarity, huge ecosystem | Performance-sensitive APIs | Large codebases, multiple teams, enforced structure |

- **My position:** Express for small services and Lambda handlers where I mostly don't want a framework at all; **Fastify** for a container-hosted API where throughput matters and I value the built-in schema validation (which also generates the OpenAPI doc); **NestJS** when the team is large enough that enforced structure is worth the ceremony — and I'd be honest that its learning curve and magic are a real cost for a small team.
- **Middleware order matters and it's a common bug:** request ID → logger → security headers (helmet) → CORS → body parser → rate limiter → auth → routes → 404 → **error handler last**. Error handlers registered before routes never fire; body parsers after routes mean `req.body` is undefined.
- **Structure:** layered (routes → services → repositories) with the repository behind an interface, so tests substitute a fake and swapping DynamoDB for something else doesn't touch business logic. Config validated at startup with zod so a missing environment variable fails fast at boot rather than at 3 a.m. on an uncommon code path — that's 12-factor's "config in the environment", done properly.

</details>

---

### 6.9 Security in Node

**Q🔴 What does hardening a Node API actually involve? (the VAPT answer)**
<details><summary>Answer</summary>

- **30-sec answer:** I've been through this under an external pentest, so I'd answer from the findings rather than from a checklist. The classes that came up: **injection** (fixed with parameterised queries everywhere, no string-built SQL), **missing input validation** (a schema validation layer on every endpoint — nothing reaches a handler unvalidated), **missing security headers and loose CORS** (helmet, CSP, an origin allow-list, secure cookie flags), **no rate limiting**, and **vulnerable dependencies** (`npm audit` gated in CI). We cleared the audit with zero critical and zero high findings.
- **Deep dive — the Node-specific things beyond the OWASP list:**

| Risk | What it is | Defence |
|---|---|---|
| **JWT pitfalls** | `alg: none`, algorithm confusion (HS256 verified with an RSA public key), no expiry check, decode-vs-verify | Pin the algorithm explicitly, verify with JWKS, check `iss`/`aud`/`exp`, never `jwt.decode` for auth |
| **Prototype pollution** | `JSON.parse` of `{"__proto__": {...}}` merged into an object poisons `Object.prototype` globally | Never deep-merge untrusted input; `Object.create(null)` for maps; schema validation that strips unknown keys |
| **ReDoS** | A regex with catastrophic backtracking on attacker-supplied input hangs the **whole event loop** | Avoid nested quantifiers; bound input length; test regexes against pathological inputs |
| **SSRF** | User-supplied URL fetched server-side reaches internal services or the metadata endpoint | Allow-list destinations, resolve and check the IP (block link-local, private ranges), enforce IMDSv2, restrict egress |
| **Supply chain** | A dependency (or a transitive one) ships malicious code | Lockfiles committed, `npm ci` in CI, `npm audit`/Dependabot, minimise dependencies, review new ones |
| **Secrets in logs** | Tokens and PII in `console.log(req.body)` | A redacting logger with a deny-list of field names; never log whole request bodies |

- **OAuth2/OIDC flows, briefly:** **Authorization Code + PKCE** for anything with a user — web SPA and mobile alike; the implicit flow is deprecated. **Client credentials** for machine-to-machine. Know that the **ID token** is for the client and the **access token** is for the API (§4.1 Q7).
- **My hook:** 🎯 **UTEC VAPT.** This is your strongest security answer and it's real. Lead with the process (scan → triage by severity → fix → regression-gate in CI), not just the list.

</details>

---

### 6.10 Testing

**Q🟠 What do you actually test in a Lambda handler, and how?**
<details><summary>Answer</summary>

- **30-sec answer:** I keep the handler thin and test the logic underneath it. The handler's job is parse → validate → call a service → shape the response, so it gets a few tests for the mapping and the error cases. The business logic is tested as plain functions with no AWS in sight. AWS interactions get tested with **`aws-sdk-client-mock`** for unit tests and **LocalStack or a real deployed stack** for integration tests — because mocks prove your code calls the SDK correctly, not that the IAM policy is right.
- **Deep dive:**

| Level | Tool | What it proves | What it can't |
|---|---|---|---|
| Unit | Jest / Vitest / `node:test` | Logic correctness | Nothing about AWS |
| Handler | Above + fixture events | Parsing, validation, error mapping | That the wiring works |
| SDK interaction | **`aws-sdk-client-mock`** | The right commands with the right params | That permissions exist |
| Integration | **LocalStack** / Testcontainers / an ephemeral deployed stack | Real service behaviour, IAM | Production scale |
| Contract | Pact or a shared schema | Consumers won't break | Runtime performance |
| Smoke (post-deploy) | Newman / supertest against a stage | The **deployed** thing works | — |

```ts
import { mockClient } from 'aws-sdk-client-mock';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

const ddbMock = mockClient(DynamoDBDocumentClient);
beforeEach(() => ddbMock.reset());

it('treats a conditional check failure as already-processed, not an error', async () => {
  const err = new Error('exists'); err.name = 'ConditionalCheckFailedException';
  ddbMock.on(PutCommand).rejects(err);

  const res = await handler(sqsEventWith(['msg-1']));

  expect(res.batchItemFailures).toEqual([]);   // NOT a failure — this is the idempotency path
});
```

- **The rule I'd state:** the test pyramid still holds, but for serverless the **integration layer is thicker than usual**, because so much of the system's behaviour lives in configuration — IAM, event source mappings, timeouts — that unit tests cannot see. Which is exactly why §4.13's post-deploy smoke test exists.
- **My hook:** ✅ **iProgrammer** — the post-deploy Postman collection is the smoke-test row of that table, running in production, emailed as sign-off.

</details>

---

### 6.11 TypeScript

**Q🟠 Which TypeScript features do you actually use in backend code?**
<details><summary>Answer</summary>

- **30-sec answer:** Discriminated unions with exhaustiveness checks, `unknown` at every boundary, generics with constraints for repository interfaces, `satisfies` for config objects, and types inferred from zod schemas so validation and types cannot drift apart. `strict: true` always — `strictNullChecks` alone eliminates a whole class of production bugs.
- **Deep dive — the patterns that matter, in code:**

```ts
// 1. Discriminated union + exhaustive check. Adding a variant becomes a COMPILE error.
type Event =
  | { type: 'reading'; machineId: string; fuelPct: number }
  | { type: 'fault'; machineId: string; code: string; severity: 'LOW' | 'HIGH' }
  | { type: 'heartbeat'; machineId: string };

function handle(e: Event): string {
  switch (e.type) {
    case 'reading':   return `fuel ${e.fuelPct}`;
    case 'fault':     return `fault ${e.code}`;
    case 'heartbeat': return 'ok';
    default: {
      const _exhaustive: never = e;   // adding a new variant fails the build here
      throw new Error(`unhandled: ${JSON.stringify(_exhaustive)}`);
    }
  }
}

// 2. unknown at the boundary + a zod schema as the single source of truth.
import { z } from 'zod';
const ReadingSchema = z.object({
  machineId: z.string().min(1),
  occurredAt: z.string().datetime(),
  fuelPct: z.number().min(0).max(100),
  faultCodes: z.array(z.string()).default([]),
});
type Reading = z.infer<typeof ReadingSchema>;   // the type IS the validator

function parse(input: unknown): Reading {
  return ReadingSchema.parse(input);            // throws ZodError → 422
}

// 3. Generic repository with a constraint — swappable, testable, tenant-safe by construction.
interface Repository<T extends { id: string }> {
  get(tenantId: string, id: string): Promise<T | undefined>;
  put(tenantId: string, item: T): Promise<void>;
}
// Note: there is no overload without tenantId. That's the §5.5 rule, enforced by the compiler.

// 4. satisfies — keeps the literal types AND checks the shape.
const config = {
  region: 'us-east-1',
  retries: 3,
} satisfies { region: string; retries: number };
config.region;   // type is 'us-east-1', not string — inference preserved
```

| Feature | Why I use it |
|---|---|
| `unknown` vs `any` | `unknown` forces a check before use; `any` silently disables the compiler and spreads |
| Type guards / predicates | `function isFault(e: Event): e is Extract<Event, {type:'fault'}>` narrows cleanly |
| Utility types | `Pick`, `Omit`, `Partial`, `Readonly`, `Record` — derive DTOs from the domain type so they can't drift |
| Conditional/mapped types | Sparingly. Clever types are a maintenance cost; I use them in library code, not handlers |
| `strict` flags | `strict: true`, plus `noUncheckedIndexedAccess` — that one catches real bugs with array access |

- **Trap / red flag:** `as` casts everywhere. A cast is telling the compiler "trust me", which is exactly what you can't do at a system boundary.
- **My hook:** TypeScript is your daily language; answer from habit, not from a list.

</details>

---

## 7. React

> **Why this matters:** React is listed as *desirable*, not required, and the real requirement line doesn't mention it. Expect one or two questions in a full-stack round, or a small machine-coding task. **Est. study time: 2 hours. Do not let this eat AWS time.** Your React is already adequate for this bar; this section is a refresher plus one exercise.

### 7.1 Fifteen Q&A

**Q🔴 What are the rules of hooks and why do they exist?**
<details><summary>Answer</summary>
Call hooks only at the top level of a component or another hook, never inside conditions, loops or nested functions, and only from React functions. The reason is the implementation: hook state is stored in an ordered list per component instance and matched by **call order**, not by name. A conditional hook shifts the order between renders and React hands you the wrong state. The linter rule isn't style — it's correctness.
</details>

**Q🔴 `useEffect` dependencies — what actually goes wrong?**
<details><summary>Answer</summary>
Three failures. **Missing dependency → stale closure:** the effect captured the values from the render it ran in, so it reads an old `count` or an old `props.id` forever. **Unstable dependency → infinite loop:** an object, array or function literal is a new reference every render, so the effect re-runs every render; fix with `useMemo`/`useCallback` or by moving the value outside the component. **No cleanup → leak or race:** a subscription or fetch that isn't cancelled keeps running after unmount, and two in-flight fetches can resolve out of order so the older response overwrites the newer.
```tsx
useEffect(() => {
  const ac = new AbortController();
  fetch(`/api/machines/${id}`, { signal: ac.signal })
    .then(r => r.json())
    .then(setData)
    .catch(e => { if (e.name !== 'AbortError') setError(e); });
  return () => ac.abort();   // cancels on unmount AND on id change — fixes the race
}, [id]);
```
The rule I follow: **include everything the effect reads**, and if that causes a loop, fix the reference stability rather than lying to the dependency array.
</details>

**Q🔴 When should you *not* use `useMemo`/`useCallback`?**
<details><summary>Answer</summary>
Most of the time. They cost memory and a comparison on every render, and they only pay off when (a) the computation is genuinely expensive, or (b) the value is a dependency of a memoised child or an effect, where reference stability is the point. Wrapping every function in `useCallback` by reflex makes code noisier and slower. The honest sequence is: **measure with the Profiler, then memoise the thing that showed up.** Note that React 19's compiler changes this calculus 📌 — verify what's stable before claiming it.
</details>

**Q🟠 `useRef` — two different jobs.**
<details><summary>Answer</summary>
DOM access (`<input ref={inputRef} />`) and **mutable state that must not trigger a render** — a timer ID, a previous value, a "has this already run" flag, a WebSocket instance. The distinction from `useState`: changing `ref.current` never re-renders, so it's wrong for anything the UI displays and right for everything the UI doesn't.
</details>

**Q🟠 `useState` vs `useReducer`.**
<details><summary>Answer</summary>
`useReducer` when the next state depends on the previous one in non-trivial ways, when several values change together, or when there are enough transitions that a state machine is clearer than five setters. It also makes the update logic testable as a pure function and keeps `dispatch` reference-stable, which helps with memoised children. A fetch state (`idle | loading | success | error` with data and error) is the classic case where a reducer removes a whole family of impossible states.
</details>

**Q🟠 Context performance — what's the trap?**
<details><summary>Answer</summary>
**Every consumer re-renders when the context value changes**, and if the provider passes an object literal, the value is a new reference on every provider render — so everything re-renders always. Fixes: `useMemo` the value; **split contexts** so rapidly-changing state (a search term) isn't in the same context as stable state (the current user); or put the frequently-changing state in a dedicated store (Zustand, Redux Toolkit) that lets components subscribe to slices. Context is a dependency-injection mechanism, not a state manager.
</details>

**Q🟠 `React.memo` — when does it not help?**
<details><summary>Answer</summary>
When the props aren't referentially stable, which is most of the time unless you've also memoised the callbacks and objects being passed. A `memo` component receiving `onClick={() => ...}` re-renders every time anyway — and now you pay for a shallow comparison as well. Also unhelpful when the component is cheap: comparison costs more than the render.
</details>

**Q🔴 Keys and reconciliation — why is `key={index}` wrong?**
<details><summary>Answer</summary>
React diffs children by key. With `key={index}`, inserting or removing an item shifts every subsequent key, so React thinks the *contents* changed rather than the list — it reuses the wrong component instances, which corrupts local state (a checked checkbox or a focused input follows the wrong row) and wastes DOM work. With a stable business ID, React moves the existing nodes. Index keys are only safe for a list that is static and never reordered — at which point they buy nothing anyway.
</details>

**Q🟠 Controlled vs uncontrolled inputs.**
<details><summary>Answer</summary>
Controlled: React state is the source of truth (`value` + `onChange`) — needed for validation as you type, formatting, or cross-field logic, at the cost of a render per keystroke. Uncontrolled: the DOM holds the value and you read it via a ref or `FormData` on submit — fewer renders, simpler for large forms. For a big form I'd use an uncontrolled library (react-hook-form) precisely because it avoids re-rendering the whole form on every character.
</details>

**Q🟠 Error boundaries and Suspense.**
<details><summary>Answer</summary>
An **error boundary** is a class component with `getDerivedStateFromError`/`componentDidCatch` that catches render-phase errors in its subtree and shows a fallback instead of unmounting the whole app. It does **not** catch errors in event handlers, async code or the boundary itself — those need try/catch. **Suspense** shows a fallback while a child is "not ready", used with `React.lazy` for code splitting and with data libraries that support it. Together: Suspense for the loading state, an error boundary for the failure state, per meaningful region of the UI rather than one at the root.
</details>

**Q🟢 Transitions — what problem do they solve?**
<details><summary>Answer</summary>
They separate urgent updates (typing) from non-urgent ones (filtering a 5,000-row list). `startTransition` marks the expensive update as interruptible so typing stays responsive, and `useDeferredValue` gives you a lagging copy of a value for the expensive render. It's a scheduling answer to jank, not a performance fix — the render is still expensive, it just no longer blocks input.
</details>

**Q🟢 React 19 — what changed?** 📌
<details><summary>Answer</summary>
📌 **Verify before quoting.** The themes: the **React Compiler** auto-memoising so manual `useMemo`/`useCallback` become largely unnecessary; **Actions** and `useActionState`/`useFormStatus` for form submission with pending and error states; `use()` for reading promises and context; `ref` as a regular prop (no more `forwardRef` for most cases); and improved document metadata handling. Say "I've read about it; I haven't shipped it" if that's true — precision beats bluffing on a version question.
</details>

**Q🟠 How do you choose a state management approach?**
<details><summary>Answer</summary>

| Need | Choose |
|---|---|
| Used by one component | `useState` / `useReducer` |
| A few components in one subtree | Lift state up |
| App-wide but rarely changes (user, theme, locale) | **Context** |
| **Server data** (fetch, cache, refetch, invalidate) | **TanStack Query** — and this is most "global state" in a CRUD app |
| Complex client state, many slices, time-travel debugging | Redux Toolkit |
| Complex client state, less ceremony | Zustand |

The insight worth stating: **most apps that reach for Redux actually have a server-cache problem, not a state problem.** Once TanStack Query owns fetching, caching, background refetch and invalidation, the remaining genuinely-client state is usually small enough for Context plus local state.
</details>

**Q🟠 Profiling and long lists.**
<details><summary>Answer</summary>
React DevTools **Profiler** to find which components render and why (the "why did this render" feature), then fix the cause: an unstable prop, a context value, a missing key. For genuinely long lists, **virtualisation** (react-window / TanStack Virtual) renders only what's visible — a 10,000-row fleet table must be virtualised; no amount of memoisation makes 10,000 DOM rows fast.
</details>

**Q🟠 Accessibility and testing.**
<details><summary>Answer</summary>
Semantic HTML first — a real `<table>` with `<th scope="col">`, real `<button>`s, labels tied to inputs. Then: keyboard reachability for every interactive element, visible focus, `aria-live` for async status so a screen reader announces "12 machines found", and `aria-sort` on sortable columns. For testing: **React Testing Library** queries by role and accessible name (`getByRole('button', { name: /refresh/i })`), which means a test that passes is also evidence the thing is reachable by assistive tech. **MSW** mocks at the network layer so components are tested against realistic responses rather than mocked hooks.
</details>

**Q🔴 XSS and token storage in a React app.**
<details><summary>Answer</summary>
React escapes interpolated values by default, so the XSS risk comes from the exceptions: `dangerouslySetInnerHTML` (sanitise with DOMPurify or don't do it), `href={userInput}` allowing `javascript:` URLs, and injecting user data into a `<script>` or a style attribute. Then token storage, where there is no free option:

| | `localStorage` | httpOnly cookie | In-memory |
|---|---|---|---|
| XSS exposure | **Readable by any script** | Not readable by JS | Readable while running |
| CSRF exposure | None | **Yes — needs SameSite + CSRF token** | None |
| Survives refresh | Yes | Yes | No (needs silent refresh) |

My preference: **httpOnly, Secure, SameSite=Lax/Strict cookie** for the refresh token, access token in memory, silent refresh on load. It trades XSS exposure for CSRF, which has better standard defences. The wrong answer is claiming any option is simply "secure".
</details>

### 7.2 React on AWS

| Concern | Answer |
|---|---|
| **Hosting** | **S3 + CloudFront with OAC** (§4.6 Q58) — bucket private, SPA fallback mapping 403/404 → `/index.html` with a 200, long `max-age` on hashed assets and `no-cache` on `index.html`. Or **Amplify Hosting** for the managed version: git-connected builds, preview environments, the CDN wired for you — less control, much less setup |
| **My hook** | ✅ **Reapmind** — AWS Amplify for frontend deploys, CodeCommit repos, a separate pipeline for the backend |
| **Per-stage config** | Build-time env vars bake the API URL into the bundle, which means one build per environment — contradicting "build once, promote once" (§4.13). The fix: fetch a small `/config.json` at runtime, so one artifact works everywhere. Worth mentioning; it's a real trade-off people get wrong |
| **Auth flow** | Cognito Hosted UI or Amplify Auth → Authorization Code + PKCE → tokens → send the **access token** as `Authorization: Bearer` to API Gateway, where the JWT/Cognito authorizer validates it before your Lambda runs |
| **CORS** | Configured at API Gateway, not in the app; remember gateway responses need CORS headers too (§4.3 Q28) |

### 7.3 Machine-coding exercise — fleet status dashboard

> **The brief:** a table of machines with debounced search, a status filter, cursor pagination, 30-second polling, and proper loading/error/empty states. Accessible. 45 minutes.
>
> **Do it cold first, with a timer.** Then compare. The gap between your version and this one is your actual study list.

**The custom data hook** — this is where the marks are:

```tsx
// useMachines.ts
import { useCallback, useEffect, useRef, useState } from 'react';

export type MachineStatus = 'RUNNING' | 'IDLE' | 'FAULT' | 'OFFLINE';
export interface Machine {
  id: string; name: string; status: MachineStatus;
  lastSeenAt: string; fuelPct: number;
}
interface Page { items: Machine[]; cursor?: string }
type State =
  | { phase: 'loading' }
  | { phase: 'error'; error: string }
  | { phase: 'ready'; items: Machine[]; cursor?: string; stale: boolean };

export function useMachines(query: string, status: MachineStatus | 'ALL', pollMs = 30_000) {
  const [state, setState] = useState<State>({ phase: 'loading' });
  const [cursor, setCursor] = useState<string | undefined>();
  // Guards against out-of-order responses: only the newest request may set state.
  const requestId = useRef(0);

  const load = useCallback(async (nextCursor?: string, isPoll = false) => {
    const id = ++requestId.current;
    const ac = new AbortController();
    if (!isPoll) setState(s => (s.phase === 'ready' ? { ...s, stale: true } : { phase: 'loading' }));

    try {
      const params = new URLSearchParams({ limit: '25' });
      if (query) params.set('q', query);
      if (status !== 'ALL') params.set('status', status);
      if (nextCursor) params.set('cursor', nextCursor);

      const res = await fetch(`/api/v1/machines?${params}`, { signal: ac.signal });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const page: Page = await res.json();

      if (id !== requestId.current) return;   // a newer request superseded this one
      setState({ phase: 'ready', items: page.items, cursor: page.cursor, stale: false });
    } catch (err) {
      if ((err as Error).name === 'AbortError' || id !== requestId.current) return;
      // A failed POLL must not blow away good data already on screen.
      setState(s => (isPoll && s.phase === 'ready' ? { ...s, stale: true }
                                                   : { phase: 'error', error: (err as Error).message }));
    }
    return () => ac.abort();
  }, [query, status]);

  useEffect(() => { setCursor(undefined); void load(undefined); }, [load]);
  useEffect(() => { if (cursor !== undefined) void load(cursor); }, [cursor, load]);

  useEffect(() => {
    const t = setInterval(() => { void load(cursor, true); }, pollMs);
    return () => clearInterval(t);          // cleanup — or you get a new interval per render
  }, [load, cursor, pollMs]);

  return { state, next: () => state.phase === 'ready' && setCursor(state.cursor),
           retry: () => load(cursor) };
}

// useDebounced.ts — debounce the INPUT, not the request, so typing stays instant.
export function useDebounced<T>(value: T, ms = 300): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}
```

**The component:**

```tsx
// FleetDashboard.tsx
import { useState } from 'react';
import { useMachines, useDebounced, type MachineStatus } from './useMachines';

const STATUSES: Array<MachineStatus | 'ALL'> = ['ALL', 'RUNNING', 'IDLE', 'FAULT', 'OFFLINE'];

export function FleetDashboard() {
  const [raw, setRaw] = useState('');
  const [status, setStatus] = useState<MachineStatus | 'ALL'>('ALL');
  const q = useDebounced(raw, 300);
  const { state, next, retry } = useMachines(q, status);

  return (
    <section aria-labelledby="fleet-h">
      <h1 id="fleet-h">Fleet status</h1>

      <div role="search">
        <label htmlFor="q">Search machines</label>
        <input id="q" type="search" value={raw} onChange={e => setRaw(e.target.value)}
               placeholder="Name or ID" />

        <label htmlFor="status">Status</label>
        <select id="status" value={status}
                onChange={e => setStatus(e.target.value as MachineStatus | 'ALL')}>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Screen readers get told what happened, not just sighted users. */}
      <p aria-live="polite">
        {state.phase === 'loading' && 'Loading machines…'}
        {state.phase === 'error' && `Error: ${state.error}`}
        {state.phase === 'ready' && `${state.items.length} machines${state.stale ? ' (refreshing)' : ''}`}
      </p>

      {state.phase === 'loading' && <TableSkeleton />}

      {state.phase === 'error' && (
        <div role="alert">
          <p>Could not load machines. {state.error}</p>
          <button onClick={retry}>Retry</button>
        </div>
      )}

      {state.phase === 'ready' && state.items.length === 0 && (
        <p>No machines match “{q || 'your filters'}”. Try clearing the filters.</p>
      )}

      {state.phase === 'ready' && state.items.length > 0 && (
        <>
          <table>
            <caption className="sr-only">Machines, most recently seen first</caption>
            <thead>
              <tr>
                <th scope="col">Machine</th><th scope="col">Status</th>
                <th scope="col">Fuel</th><th scope="col">Last seen</th>
              </tr>
            </thead>
            <tbody>
              {state.items.map(m => (
                <tr key={m.id}>{/* stable business id, never the index */}
                  <th scope="row">{m.name}</th>
                  <td><StatusBadge status={m.status} /></td>
                  <td>{m.fuelPct}%</td>
                  <td><time dateTime={m.lastSeenAt}>{formatRelative(m.lastSeenAt)}</time></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={next} disabled={!state.cursor}>
            {state.cursor ? 'Load more' : 'No more results'}
          </button>
        </>
      )}
    </section>
  );
}
```

**Three RTL tests:**

```tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { FleetDashboard } from './FleetDashboard';

const server = setupServer(
  http.get('/api/v1/machines', ({ request }) => {
    const q = new URL(request.url).searchParams.get('q');
    return HttpResponse.json({
      items: q === 'zzz' ? [] : [{ id: 'm1', name: 'Combine 1', status: 'RUNNING', fuelPct: 62, lastSeenAt: new Date().toISOString() }],
      cursor: undefined,
    });
  }),
);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

it('renders machines returned by the API', async () => {
  render(<FleetDashboard />);
  expect(await screen.findByRole('row', { name: /Combine 1/ })).toBeInTheDocument();
});

it('shows an empty state when the search matches nothing', async () => {
  const user = userEvent.setup();
  render(<FleetDashboard />);
  await user.type(screen.getByRole('searchbox', { name: /search machines/i }), 'zzz');
  expect(await screen.findByText(/no machines match/i)).toBeInTheDocument();
});

it('shows an actionable error and recovers on retry', async () => {
  server.use(http.get('/api/v1/machines', () => new HttpResponse(null, { status: 500 })));
  render(<FleetDashboard />);
  expect(await screen.findByRole('alert')).toHaveTextContent(/could not load/i);

  server.use(http.get('/api/v1/machines', () => HttpResponse.json({ items: [], cursor: undefined })));
  await userEvent.click(screen.getByRole('button', { name: /retry/i }));
  await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
});
```

**"What I'd improve next" — say this at the end of the exercise; it's worth as much as the code:**

1. **Replace the hand-rolled hook with TanStack Query** — it gives caching, background refetch, request deduplication, and retry with backoff for free, and the request-ID race guard I wrote by hand is exactly the class of bug it eliminates.
2. **Virtualise the table** once it's more than a few hundred rows.
3. **Pause polling when the tab is hidden** (`document.visibilityState`) — 30-second polling in 50 background tabs is real load for no value.
4. **Switch polling to WebSocket push** for status changes (§5.2 deep dive 3), keeping polling as the fallback.
5. **URL-sync the filters** so a filtered view is shareable and survives a refresh.
6. **Optimistic UI** for any action buttons, with rollback on failure.

---

## 8. Databases

> **Why this matters:** the JD names "databases (SQL/NoSQL)", and a Deere technical round is likely to include a live SQL question. You're strong on MySQL and MongoDB; the gaps to close are **PostgreSQL-flavoured syntax** (window functions, `EXPLAIN ANALYZE`) and **DynamoDB modelling under time pressure**. **Est. study time: 2.5 hours.** The repo has a working SQL playground at [06-SQL-MySQL-MongoDB/playground/](../../06-SQL-MySQL-MongoDB/playground/README.md) — use it.

### 8.1 SQL — ten Q&A

**Q🔴 Explain the join types, and when a LEFT JOIN silently becomes an INNER JOIN.**
<details><summary>Answer</summary>
`INNER` returns matching rows from both sides. `LEFT` returns all rows from the left plus matches (NULLs where none). `RIGHT` is the mirror. `FULL OUTER` is both sides' unmatched rows. `CROSS` is the Cartesian product.

**The trap:** putting a condition on the right-hand table in the `WHERE` clause turns a LEFT JOIN into an INNER JOIN, because `NULL <op> value` is never true and those rows get filtered out after the join.
```sql
-- BROKEN: drops machines with no tickets
SELECT m.id, t.id FROM machines m
LEFT JOIN service_tickets t ON t.machine_id = m.id
WHERE t.status = 'OPEN';

-- CORRECT: the condition belongs in the join
SELECT m.id, t.id FROM machines m
LEFT JOIN service_tickets t ON t.machine_id = m.id AND t.status = 'OPEN';
```
This is one of the most common real SQL bugs and a favourite interview check.
</details>

**Q🔴 Composite index column order — why does it matter?**
<details><summary>Answer</summary>
A B-tree index on `(a, b, c)` is sorted by `a`, then `b` within equal `a`, then `c`. So it can serve predicates on `a`, on `a AND b`, and on `a AND b AND c` — the **leftmost prefix** — but not a query filtering only on `b`. The rule of thumb: **equality columns first, then the range column, then columns used for sorting.** A range predicate stops the index being usable for anything to its right, so `WHERE a = 1 AND b > 5 AND c = 3` uses `(a, b)` and then filters `c`; reordering to `(a, c, b)` would use all three.

A **covering index** includes every column the query needs (via `INCLUDE` in Postgres, or just extra key columns in MySQL), so the engine answers from the index alone — an index-only scan, no heap/table lookups. That's often the single biggest win available.
</details>

**Q🔴 How do you read `EXPLAIN ANALYZE`?**
<details><summary>Answer</summary>
Read it **inside out** — the innermost nodes run first. For each node compare **estimated rows vs actual rows**: a large discrepancy means the planner's statistics are stale (`ANALYZE`) or the predicate is something it can't estimate, and a bad estimate is why it chose a bad plan. Then look for the expensive shapes:

| See this | It means | Usually fix with |
|---|---|---|
| `Seq Scan` on a large table | No usable index, or the planner thinks a scan is cheaper | Add/fix the index; check the predicate is sargable |
| `Nested Loop` with high actual loops | N+1 inside the database | A hash join — often blocked by a bad row estimate |
| `Sort` with `external merge Disk` | Sort spilled to disk | Raise `work_mem`, or an index providing the order |
| `Rows Removed by Filter` very high | Reading a lot to return a little | An index on the filter column |
| Actual time ≫ estimated | Stale stats | `ANALYZE`, and check `n_distinct` |

**Sargable** is the word worth using: `WHERE DATE(created_at) = '2026-09-19'` wraps the column in a function so the index can't be used; `WHERE created_at >= '2026-09-19' AND created_at < '2026-09-20'` is sargable and uses the index. Same result, completely different plan.
</details>

**Q🔴 Isolation levels and the anomalies they prevent.**
<details><summary>Answer</summary>

| Level | Dirty read | Non-repeatable read | Phantom read |
|---|---|---|---|
| Read Uncommitted | possible | possible | possible |
| **Read Committed** (Postgres default) | prevented | possible | possible |
| **Repeatable Read** (MySQL InnoDB default) | prevented | prevented | possible in the standard; **prevented in InnoDB** via next-key locks |
| Serializable | prevented | prevented | prevented |

**Dirty read:** seeing another transaction's uncommitted data. **Non-repeatable read:** the same row read twice gives different values. **Phantom:** the same range query returns different *rows*. The subtlety worth knowing: **Postgres and MySQL differ at Repeatable Read** — MySQL's InnoDB uses next-key locking to prevent phantoms, Postgres uses snapshot isolation and prevents them for the snapshot but can still hit serialization anomalies, which is why Postgres has true Serializable via SSI that can *abort* transactions with a serialization failure your application must retry.
</details>

**Q🟠 MVCC, locks and deadlocks.**
<details><summary>Answer</summary>
**MVCC** means readers see a snapshot and don't block writers, and writers don't block readers — each row version is tagged with transaction visibility. The cost is garbage: old versions must be cleaned up (Postgres `VACUUM`; long-running transactions prevent it and cause table bloat, which is a real production problem).

**Deadlock:** two transactions each hold a lock the other wants. The engine detects the cycle and kills one with a deadlock error. Prevention: **acquire locks in a consistent order** across the codebase, keep transactions short, don't do network I/O inside a transaction, and use `SELECT ... FOR UPDATE` deliberately rather than accidentally. The application must be prepared to **retry** a deadlock victim — it's an expected operational error (§6.5), not a bug.
</details>

**Q🟠 Window functions vs GROUP BY.**
<details><summary>Answer</summary>
`GROUP BY` collapses rows into one per group. A **window function** computes across a set of rows *without collapsing them* — every input row stays, with an extra computed column. That's what makes "each machine's latest reading" or "each row's share of its group's total" a single query instead of a self-join.
```sql
SELECT machine_id, recorded_at, fuel_pct,
       ROW_NUMBER() OVER (PARTITION BY machine_id ORDER BY recorded_at DESC) AS rn,
       AVG(fuel_pct)  OVER (PARTITION BY machine_id) AS machine_avg,
       LAG(fuel_pct)  OVER (PARTITION BY machine_id ORDER BY recorded_at)   AS prev_fuel
FROM telemetry_readings;
```
`ROW_NUMBER` vs `RANK` vs `DENSE_RANK`: with a tie at position 2, `ROW_NUMBER` gives 1,2,3; `RANK` gives 1,2,2,4; `DENSE_RANK` gives 1,2,2,3.
</details>

**Q🟠 Keyset (cursor) pagination vs OFFSET.**
<details><summary>Answer</summary>
`OFFSET 100000 LIMIT 20` makes the database produce and discard 100,000 rows — it gets linearly slower as users page deeper. It's also **incorrect** under concurrent writes: a row inserted before your position shifts everything, so you see a duplicate; a deletion makes you skip one.

**Keyset** uses the last row's sort key as the cursor:
```sql
SELECT * FROM telemetry_readings
WHERE machine_id = $1 AND (recorded_at, id) < ($2, $3)   -- tuple comparison, and a tiebreaker
ORDER BY recorded_at DESC, id DESC
LIMIT 20;
```
Constant time at any depth, stable under writes, and it maps directly onto DynamoDB's `LastEvaluatedKey`. The trade-off: no "jump to page 500" — which almost no real UI needs. The `id` tiebreaker is essential; without it, rows sharing a timestamp are duplicated or skipped.
</details>

**Q🟠 N+1 in SQL — how do you spot and fix it?**
<details><summary>Answer</summary>
Spot it by the log: one query for the list, then one query per row, in a loop. Or by query count per request — an endpoint issuing 200 queries has an N+1 regardless of how fast each one is. Fixes: a `JOIN` to fetch it all at once; a second query with `WHERE id = ANY($1)` and an in-memory join (often better than a join when the "many" side is large, since a join multiplies rows); or an ORM's eager loading (`include`, `JOIN FETCH`). The GraphQL equivalent is DataLoader (§6.7). The prevention is a test or a middleware that asserts a query-count budget per endpoint.
</details>

**Q🟠 Normalisation vs denormalisation.**
<details><summary>Answer</summary>
Normalise to 3NF by default: each fact in one place, so updates can't create inconsistency. Denormalise deliberately when a read pattern is hot enough that the joins cost more than the duplication — a pre-computed `open_ticket_count` on a machine row, or a materialised view. The rule: **denormalisation is a cache**, so it needs an invalidation strategy (triggers, CDC, or a scheduled rebuild), and "we'll keep it in sync in application code" is where the bugs live. This is the same reasoning as the OpenSearch read model in §4.9 — a derived store with an explicit sync mechanism.
</details>

**Q🟢 ACID, concretely.**
<details><summary>Answer</summary>
**Atomicity** — all of a transaction or none, implemented with the undo log. **Consistency** — the database moves from one valid state to another, enforced by constraints (and it's the pillar most often misexplained: it's about *your* constraints, not about distributed-systems consistency). **Isolation** — concurrent transactions don't see each other's intermediate state, tuned by isolation level. **Durability** — a committed transaction survives a crash, implemented with the write-ahead log and `fsync`. Worth adding: in a distributed setup, "durable" depends on replication — an acknowledged commit that hasn't reached a replica can be lost on failover, which is exactly the async-read-replica trade-off from §4.7 Q61.
</details>

### 8.2 Five PostgreSQL exercises

**Schema** (use this for all five):

```sql
CREATE TABLE dealers (
  id SERIAL PRIMARY KEY, name TEXT NOT NULL, region TEXT NOT NULL);

CREATE TABLE farms (
  id SERIAL PRIMARY KEY, name TEXT NOT NULL, dealer_id INT REFERENCES dealers(id));

CREATE TABLE machines (
  id SERIAL PRIMARY KEY, serial_no TEXT UNIQUE NOT NULL, model TEXT NOT NULL,
  farm_id INT NOT NULL REFERENCES farms(id), commissioned_on DATE NOT NULL);

CREATE TABLE telemetry_readings (
  id BIGSERIAL PRIMARY KEY, machine_id INT NOT NULL REFERENCES machines(id),
  recorded_at TIMESTAMPTZ NOT NULL, fuel_used_l NUMERIC(10,2) NOT NULL,
  engine_hours NUMERIC(10,2) NOT NULL);
CREATE INDEX ON telemetry_readings (machine_id, recorded_at DESC);

CREATE TABLE service_tickets (
  id SERIAL PRIMARY KEY, machine_id INT NOT NULL REFERENCES machines(id),
  dealer_id INT NOT NULL REFERENCES dealers(id),
  opened_at TIMESTAMPTZ NOT NULL, closed_at TIMESTAMPTZ, severity TEXT NOT NULL);
```

---

**E1 🔴 The latest reading per machine.**
<details><summary>Solution</summary>

```sql
-- Option A: DISTINCT ON — Postgres-specific, usually the fastest
SELECT DISTINCT ON (machine_id)
       machine_id, recorded_at, fuel_used_l, engine_hours
FROM telemetry_readings
ORDER BY machine_id, recorded_at DESC;

-- Option B: window function — portable, and lets you keep rank 2, 3…
SELECT machine_id, recorded_at, fuel_used_l, engine_hours
FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY machine_id ORDER BY recorded_at DESC) rn
  FROM telemetry_readings
) t
WHERE rn = 1;

-- Option C: LATERAL — best when you have few machines and MANY readings each,
-- because the index on (machine_id, recorded_at DESC) is used once per machine.
SELECT m.id, r.recorded_at, r.fuel_used_l
FROM machines m
LEFT JOIN LATERAL (
  SELECT * FROM telemetry_readings r
  WHERE r.machine_id = m.id ORDER BY r.recorded_at DESC LIMIT 1
) r ON TRUE;
```
**What the interviewer is testing:** whether you know more than one way and can say *when* each wins. The index `(machine_id, recorded_at DESC)` is what makes A and C fast; B scans and ranks everything. Say that.
</details>

---

**E2 🔴 Machines with no service in the last 90 days (including never serviced).**
<details><summary>Solution</summary>

```sql
SELECT m.id, m.serial_no, m.model, f.name AS farm,
       MAX(t.closed_at) AS last_service
FROM machines m
JOIN farms f ON f.id = m.farm_id
LEFT JOIN service_tickets t
  ON t.machine_id = m.id AND t.closed_at IS NOT NULL
GROUP BY m.id, m.serial_no, m.model, f.name
HAVING MAX(t.closed_at) IS NULL
    OR MAX(t.closed_at) < NOW() - INTERVAL '90 days';
```
**Watch for:** the `closed_at IS NOT NULL` predicate must be in the `ON` clause, not the `WHERE` — otherwise never-serviced machines vanish (§8.1 Q1). `HAVING` is required because the condition is on an aggregate. An alternative with `NOT EXISTS` is often faster on large ticket tables because it can short-circuit:
```sql
SELECT m.* FROM machines m
WHERE NOT EXISTS (
  SELECT 1 FROM service_tickets t
  WHERE t.machine_id = m.id AND t.closed_at >= NOW() - INTERVAL '90 days');
```
</details>

---

**E3 🔴 Top 3 dealers per region by ticket count.**
<details><summary>Solution</summary>

```sql
WITH dealer_counts AS (
  SELECT d.region, d.id, d.name, COUNT(t.id) AS tickets
  FROM dealers d
  LEFT JOIN service_tickets t ON t.dealer_id = d.id
  GROUP BY d.region, d.id, d.name
), ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY region ORDER BY tickets DESC) AS rnk
  FROM dealer_counts
)
SELECT region, name, tickets, rnk
FROM ranked
WHERE rnk <= 3
ORDER BY region, rnk, name;
```
**Follow-up they'll ask:** *"What if there's a tie for third?"* — `DENSE_RANK` returns all of them (so possibly four rows); `ROW_NUMBER` returns exactly three but arbitrarily picks which. **Ask which the business wants** — that question is the point of the exercise.
</details>

---

**E4 🟠 Seven-day moving average of daily fuel use, per machine.**
<details><summary>Solution</summary>

```sql
WITH daily AS (
  SELECT machine_id,
         date_trunc('day', recorded_at)::date AS day,
         SUM(fuel_used_l) AS fuel
  FROM telemetry_readings
  WHERE recorded_at >= NOW() - INTERVAL '90 days'
  GROUP BY machine_id, date_trunc('day', recorded_at)::date
)
SELECT machine_id, day, fuel,
       ROUND(AVG(fuel) OVER (
         PARTITION BY machine_id ORDER BY day
         ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
       ), 2) AS avg_7d
FROM daily
ORDER BY machine_id, day;
```
**The subtlety worth raising:** `ROWS BETWEEN 6 PRECEDING` counts *rows*, not days — so a machine with gaps in its data averages over its last 7 *reporting* days, not the last 7 calendar days. If calendar days matter, either generate the full date series with `generate_series` and left-join, or use `RANGE BETWEEN INTERVAL '6 days' PRECEDING AND CURRENT ROW`. Spotting that is a strong answer.
</details>

---

**E5 🟠 Find duplicate readings (same machine and timestamp) and keep the newest.**
<details><summary>Solution</summary>

```sql
-- 1. Find them
SELECT machine_id, recorded_at, COUNT(*) AS copies, ARRAY_AGG(id ORDER BY id) AS ids
FROM telemetry_readings
GROUP BY machine_id, recorded_at
HAVING COUNT(*) > 1
ORDER BY copies DESC;

-- 2. Delete all but the highest id in each duplicate group
DELETE FROM telemetry_readings t
USING (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY machine_id, recorded_at ORDER BY id DESC) rn
  FROM telemetry_readings
) d
WHERE t.id = d.id AND d.rn > 1;

-- 3. Prevent recurrence
CREATE UNIQUE INDEX CONCURRENTLY idx_readings_unique
  ON telemetry_readings (machine_id, recorded_at);
```
**Say all three steps.** Finding duplicates is the junior answer; deduping is the mid answer; **adding the constraint so it can't happen again — and using `CONCURRENTLY` so it doesn't lock the table** — is the senior answer. And connect it back: duplicates at this layer come from at-least-once delivery upstream (§4.4), so the real fix may be an idempotent consumer, with this constraint as the safety net.
</details>

### 8.3 DynamoDB single-table exercise

**Access patterns** (write these down before touching the key schema — this is the discipline being tested):

| # | Pattern |
|---|---|
| 1 | Get a machine by ID |
| 2 | Get a machine's readings in a time range, newest first |
| 3 | List all machines for a farm |
| 4 | List all machines for a dealer |
| 5 | List open service tickets for a machine, newest first |
| 6 | List open service tickets for a dealer across all customers, newest first |
| 7 | Get a farm and its machines in one round trip |
| 8 | Find machines not seen in N hours (for a farm) |
| 9 | Get a dealer's details |

**Key design** — one table, `pk`/`sk`, plus two GSIs:

| Entity | `pk` | `sk` | `gsi1pk` | `gsi1sk` | `gsi2pk` | `gsi2sk` |
|---|---|---|---|---|---|---|
| Farm | `FARM#<farmId>` | `META` | `DEALER#<dealerId>` | `FARM#<farmId>` | — | — |
| Machine | `FARM#<farmId>` | `MACHINE#<machineId>` | `DEALER#<dealerId>` | `MACHINE#<machineId>` | `MACHINE#<machineId>` | `LASTSEEN#<iso>` |
| Reading | `MACHINE#<machineId>` | `READING#<iso>` | — | — | — | — |
| Ticket (open) | `MACHINE#<machineId>` | `TICKET#<ticketId>` | `DEALER#<dealerId>` | `OPENTICKET#<iso>` | — | — |
| Ticket (closed) | `MACHINE#<machineId>` | `TICKET#<ticketId>` | `DEALER#<dealerId>` | *(attribute removed)* | — | — |
| Dealer | `DEALER#<dealerId>` | `META` | — | — | — | — |

**Sample items:**

| pk | sk | gsi1pk | gsi1sk | other |
|---|---|---|---|---|
| `FARM#f1` | `META` | `DEALER#d9` | `FARM#f1` | `name: "Hill Farm"` |
| `FARM#f1` | `MACHINE#m7` | `DEALER#d9` | `MACHINE#m7` | `model, serialNo, status` |
| `MACHINE#m7` | `READING#2026-09-19T14:02:00Z` | | | `fuelPct: 62` |
| `MACHINE#m7` | `TICKET#t3` | `DEALER#d9` | `OPENTICKET#2026-09-18T09:00:00Z` | `severity: HIGH` |
| `DEALER#d9` | `META` | | | `name, region` |

**Query per pattern:**

| # | Query |
|---|---|
| 1 | `GetItem pk=FARM#f1, sk=MACHINE#m7` — *or* keep a `MACHINE#id / META` item if you don't know the farm. **Raise this trade-off out loud.** |
| 2 | `Query pk=MACHINE#m7, sk BETWEEN READING#<from> AND READING#<to>, ScanIndexForward=false` |
| 3 | `Query pk=FARM#f1, begins_with(sk, 'MACHINE#')` |
| 4 | `Query GSI1 gsi1pk=DEALER#d9, begins_with(gsi1sk, 'MACHINE#')` |
| 5 | `Query pk=MACHINE#m7, begins_with(sk, 'TICKET#')` + filter on status, or a separate open-ticket item |
| 6 | `Query GSI1 gsi1pk=DEALER#d9, begins_with(gsi1sk, 'OPENTICKET#'), ScanIndexForward=false` — **sparse**: closed tickets have no `gsi1sk`, so they aren't in the index at all |
| 7 | `Query pk=FARM#f1` — one query returns `META` **and** every machine. This is the single-table payoff |
| 8 | `Query GSI2 gsi2pk=MACHINE#... ` won't do it fleet-wide; for a farm, query pattern 3 and filter client-side, or **use OpenSearch** — which is the honest answer, and §4.5 Q46's "when the index permutations grow, switch stores" |
| 9 | `GetItem pk=DEALER#d9, sk=META` |

**Two of them in SDK v3:**

```ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb';

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME!;

// Pattern 7 — farm + all its machines in ONE round trip.
export async function getFarmWithMachines(farmId: string) {
  const res = await ddb.send(new QueryCommand({
    TableName: TABLE,
    KeyConditionExpression: 'pk = :pk',
    ExpressionAttributeValues: { ':pk': `FARM#${farmId}` },
  }));
  const items = res.Items ?? [];
  return {
    farm: items.find(i => i.sk === 'META'),
    machines: items.filter(i => typeof i.sk === 'string' && i.sk.startsWith('MACHINE#')),
  };
}

// Pattern 6 — a dealer's open tickets, newest first, via a SPARSE overloaded GSI.
export async function openTicketsForDealer(dealerId: string, limit = 25, cursor?: string) {
  const res = await ddb.send(new QueryCommand({
    TableName: TABLE,
    IndexName: 'gsi1',
    KeyConditionExpression: 'gsi1pk = :pk AND begins_with(gsi1sk, :prefix)',
    ExpressionAttributeValues: { ':pk': `DEALER#${dealerId}`, ':prefix': 'OPENTICKET#' },
    ScanIndexForward: false,
    Limit: limit,
    ExclusiveStartKey: cursor ? JSON.parse(Buffer.from(cursor, 'base64url').toString()) : undefined,
  }));
  return {
    items: res.Items ?? [],
    cursor: res.LastEvaluatedKey
      ? Buffer.from(JSON.stringify(res.LastEvaluatedKey)).toString('base64url') : undefined,
  };
}
```

**What to say while designing this in an interview:** *"Closing a ticket removes `gsi1sk`, so the index only ever contains open tickets — the index is the filter, and I never pay to read closed ones."* That sentence is the whole exercise.

### 8.4 SQL vs DynamoDB vs OpenSearch

| | SQL (Aurora/RDS) | DynamoDB | OpenSearch |
|---|---|---|---|
| **Source of truth?** | ✅ Yes | ✅ Yes | ❌ **Never** — derived |
| Query flexibility | **Highest** — any join, any predicate | Only your key schema + GSIs | Highest for search/aggregation |
| Latency at scale | Degrades; needs tuning | **Flat and predictable** | Fast, with sizing work |
| Ad-hoc / unknown queries | ✅ | ❌ | ✅ |
| Full-text, fuzzy, faceting | Poor | ❌ | ✅ **The reason it exists** |
| Transactions | ✅ Full ACID | Limited (100 items) 📌 | ❌ |
| Ops burden | Medium | **Lowest** | Medium-high |
| Cost shape | Instance-hours | Per request | Instance-hours / OCUs |

**The sentence to say:** *"In practice I use two or three of these together — a system of record, plus a derived read model shaped for the read patterns the source of truth can't serve, kept in sync by CDC. That's exactly what I built at UTEC."*

---

## 9. Docker & Kubernetes

> **Why this matters:** both are "desirable" in the JD and both are honest gaps for you. The goal here is **a defensible floor**, not expertise: a Dockerfile you can defend line by line, and ten Kubernetes answers that show you understand the model without claiming you've operated a cluster. **Est. study time: 1.5 hours.**

### 9.1 A production Dockerfile for a Node/TS API

```dockerfile
# syntax=docker/dockerfile:1

# ---- Stage 1: build (has dev dependencies and the TypeScript compiler) ----
FROM node:22-alpine AS build
WORKDIR /app
# Copy manifests FIRST so this layer is cached unless dependencies change.
COPY package.json package-lock.json ./
# `npm ci` installs exactly the lockfile — reproducible, unlike `npm install`.
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build          # → /app/dist

# ---- Stage 2: production dependencies only ----
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# ---- Stage 3: runtime (no compiler, no dev deps, no source) ----
FROM node:22-alpine AS runtime
ENV NODE_ENV=production
# tini as PID 1: reaps zombies and forwards SIGTERM/SIGINT to node.
RUN apk add --no-cache tini
WORKDIR /app

# The node image ships a non-root `node` user (uid 1000). Use it.
COPY --from=deps  --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

ENTRYPOINT ["/sbin/tini", "--"]
# EXEC form (JSON array), never shell form — shell form breaks signal delivery.
CMD ["node", "dist/server.js"]
```

**Line-by-line defence — be ready for "why did you do that":**

| Choice | Why |
|---|---|
| **Multi-stage** | The runtime image has no TypeScript compiler, no dev dependencies, no source. Smaller image, smaller attack surface, faster pulls |
| **Manifests copied before source** | Layer caching: a code change doesn't re-run `npm ci`. This is the biggest build-time win |
| **`npm ci` not `npm install`** | Installs exactly the lockfile and fails if they disagree — reproducible builds, and it refuses to silently update a transitive dependency |
| **`--omit=dev`** | Dev dependencies are a large share of image size and a real CVE surface |
| **`USER node`** | Running as root in a container means a container escape starts as root. Non-root is the single highest-value line here |
| **`--chown` on COPY** | Otherwise files are root-owned and the non-root user can't write where it needs to |
| **tini / `--init`** | PID 1 in Linux doesn't get default signal handlers and doesn't reap zombies. Without this, `SIGTERM` may never reach Node and graceful shutdown (§6.5) silently never runs |
| **Exec-form `CMD`** | Shell form wraps the process in `/bin/sh`, which doesn't forward signals — same failure as above |
| **`HEALTHCHECK`** | Docker/Compose-level health. Note ECS and Kubernetes use their **own** health checks and largely ignore this one — say that, it shows you know where the boundary is |
| **Alpine** | Small. Caveat: musl libc occasionally breaks native modules; `node:22-slim` (Debian) is the safer default if you hit that |
| **`.dockerignore`** | Essential: `node_modules`, `.git`, `.env`, `dist`, `coverage`, `*.md`. Without it the build context is enormous and **you may bake secrets into the image** |

**Image scanning:** `docker scout` or Trivy in CI, gated on critical findings; ECR scan-on-push (§4.8 Q73); rebuild on a schedule so base-image patches land even when the code doesn't change.

**`docker compose` for local development:**

```yaml
services:
  api:
    build: { context: ., target: build }
    command: npm run dev
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://dev:dev@db:5432/app
      AWS_ENDPOINT_URL: http://localstack:4566   # SDK v3 honours this for every service
      AWS_ACCESS_KEY_ID: test
      AWS_SECRET_ACCESS_KEY: test
      AWS_REGION: us-east-1
    volumes: ["./src:/app/src"]
    depends_on:
      db: { condition: service_healthy }
      localstack: { condition: service_started }

  db:
    image: postgres:16-alpine
    environment: { POSTGRES_USER: dev, POSTGRES_PASSWORD: dev, POSTGRES_DB: app }
    ports: ["5432:5432"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U dev"]
      interval: 5s
      retries: 10

  localstack:
    image: localstack/localstack
    environment: { SERVICES: "dynamodb,s3,sqs,sns" }
    ports: ["4566:4566"]
```

**The point to make:** `AWS_ENDPOINT_URL` means **zero code changes** between local and deployed — the same SDK v3 client talks to LocalStack or real AWS depending on the environment. That's what makes the integration tests in §6.10 practical.

### 9.2 Ten Kubernetes Q&A

> **Framing for every one of these:** you understand the model, you have not operated a production cluster. Say that once, early, then answer well. A candidate who knows the concepts and is honest about the gap is far more hireable than one who bluffs.

**Q🟠 Pod vs Deployment vs ReplicaSet.**
<details><summary>Answer</summary>
A **Pod** is the smallest deployable unit — one or more containers sharing a network namespace and volumes. You rarely create one directly because nothing restores it if the node dies. A **ReplicaSet** keeps N identical pods running. A **Deployment** manages ReplicaSets to give you **declarative updates**: changing the image creates a new ReplicaSet and scales it up while scaling the old one down, which is what makes rolling updates and `kubectl rollout undo` work. So: you write a Deployment, it makes ReplicaSets, they make Pods.
</details>

**Q🟠 Service types and Ingress.**
<details><summary>Answer</summary>
**ClusterIP** (default) — reachable only inside the cluster, which is what service-to-service traffic uses. **NodePort** — opens a port on every node; mostly a building block, rarely used directly. **LoadBalancer** — provisions a cloud load balancer (on EKS, an NLB or, with the AWS Load Balancer Controller, an ALB). **ExternalName** — a DNS CNAME. An **Ingress** is an HTTP(S) routing layer: host and path rules across many Services behind **one** load balancer — the reason you don't pay for a load balancer per service. On EKS the AWS Load Balancer Controller turns Ingress resources into ALBs.
</details>

**Q🔴 Liveness vs readiness vs startup probes.**
<details><summary>Answer</summary>
**Liveness** — "is this container wedged?" Failing it makes Kubernetes **restart** the container. **Readiness** — "can it serve traffic right now?" Failing it **removes the pod from the Service endpoints** but leaves it running. **Startup** — "has it finished booting?" It disables the other two until it passes, which is how you support a slow-starting app without setting a liveness timeout so generous it never detects a real hang.

**The failure people cause:** pointing liveness at a check that depends on the database. The database blips, every pod fails liveness, every pod restarts simultaneously, and you've converted a degraded dependency into a full outage. **Liveness must check only the process itself; readiness is where dependency checks belong.** That distinction is the whole answer.
</details>

**Q🟠 Requests vs limits, and OOMKilled.**
<details><summary>Answer</summary>
A **request** is what the scheduler reserves — it decides which node the pod fits on. A **limit** is the ceiling the runtime enforces. Exceeding a **CPU** limit throttles you (slow, not fatal); exceeding a **memory** limit gets the container **OOMKilled** immediately, because memory can't be throttled. Requests and limits also determine the QoS class — `Guaranteed` when they're equal, `Burstable` otherwise — which decides eviction order under node pressure.

**Node-specific point worth making:** V8 sizes its heap from what it perceives as available memory, and in older setups that meant the *node's* memory rather than the container limit, so Node would happily grow past the limit and get killed. Set `--max-old-space-size` below the container limit (or use a Node version and runtime that are container-aware) — this is a genuinely good detail that shows Node-plus-container thinking.
</details>

**Q🟠 ConfigMaps and Secrets.**
<details><summary>Answer</summary>
Both inject configuration as environment variables or mounted files. **Secrets are only base64-encoded, not encrypted, by default** — so the real controls are encryption at rest for etcd, RBAC limiting who can read them, and preferably an external store: on EKS, IRSA plus Secrets Manager, or the **Secrets Store CSI driver** mounting AWS secrets as files. Mounted secrets update when the secret changes; environment variables do not, so a rotation needs a pod restart — the same trade-off as ECS (§4.8 Q71).
</details>

**Q🟠 HPA — how does it decide?**
<details><summary>Answer</summary>
The Horizontal Pod Autoscaler compares an observed metric to a target and scales replicas: `desired = ceil(current × observed/target)`. CPU and memory come from the metrics server; custom and external metrics (via a metrics adapter, or **KEDA** for event-driven sources like SQS depth) let you scale on what actually matters. Same lesson as §4.8 Q70: **a queue consumer should scale on backlog, not CPU.** HPA changes pod count; the **Cluster Autoscaler** or **Karpenter** then adds nodes when pods can't be scheduled — two different autoscalers that people conflate.
</details>

**Q🟠 Rolling updates and rollbacks.**
<details><summary>Answer</summary>
`maxSurge` and `maxUnavailable` control how many extra pods can exist and how many can be missing during a rollout. New pods must pass readiness before old ones are removed — which is why a wrong readiness probe produces either an outage (traffic to unready pods) or a stuck rollout. `kubectl rollout status` watches it; `kubectl rollout undo` reverts to the previous ReplicaSet. A `PodDisruptionBudget` protects you during *voluntary* disruptions like a node drain, ensuring a minimum stay available.
</details>

**Q🟢 Namespaces and RBAC.**
<details><summary>Answer</summary>
**Namespaces** are a logical partition for names, quotas and policy — not a security boundary on their own (pods in different namespaces can still reach each other unless NetworkPolicies say otherwise). **RBAC** binds Roles (namespaced) or ClusterRoles (cluster-wide) to subjects via RoleBindings. The practical rule: humans get read-only plus a narrowly-scoped write role; CI gets a service account limited to the namespaces it deploys to.
</details>

**Q🟠 How does EKS tie into IAM and ALBs?**
<details><summary>Answer</summary>
**IRSA** — the cluster has an OIDC provider; a Kubernetes service account is annotated with an IAM role ARN; the pod gets a projected token it exchanges via STS for role credentials. So a pod gets AWS permissions at pod granularity rather than inheriting the node's instance profile. **EKS Pod Identity** is the newer alternative that removes the per-cluster OIDC setup 📌. For ingress, the **AWS Load Balancer Controller** watches Ingress and Service resources and provisions ALBs/NLBs, with target-type `ip` registering pod IPs directly (so traffic skips the kube-proxy hop). Those two — IRSA and the LB controller — are the two integrations that make EKS feel native on AWS.
</details>

**Q🟢 When would you pick EKS over ECS?** — See §4.8 Q74. Short version: **when you need the Kubernetes ecosystem or portability, and you have someone who can operate it.** Otherwise ECS Fargate.

**Minimal manifest — Deployment + Service + HPA:**

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: telemetry-api, labels: { app: telemetry-api } }
spec:
  replicas: 3
  selector: { matchLabels: { app: telemetry-api } }
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }   # never go below capacity
  template:
    metadata: { labels: { app: telemetry-api } }
    spec:
      serviceAccountName: telemetry-api    # annotated with an IAM role ARN (IRSA)
      terminationGracePeriodSeconds: 30    # must exceed your drain time (§6.5)
      containers:
        - name: api
          image: 111122223333.dkr.ecr.us-east-1.amazonaws.com/telemetry-api:sha-a1b2c3
          ports: [{ containerPort: 3000 }]
          env:
            - name: NODE_OPTIONS
              value: "--max-old-space-size=384"   # below the 512Mi limit, deliberately
          resources:
            requests: { cpu: "100m", memory: "256Mi" }
            limits:   { cpu: "500m", memory: "512Mi" }
          startupProbe:                      # allows a slow boot without loosening liveness
            httpGet: { path: /health, port: 3000 }
            failureThreshold: 30
            periodSeconds: 2
          livenessProbe:                     # process only — NO dependency checks
            httpGet: { path: /health, port: 3000 }
            periodSeconds: 10
          readinessProbe:                    # dependencies belong here
            httpGet: { path: /ready, port: 3000 }
            periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata: { name: telemetry-api }
spec:
  type: ClusterIP
  selector: { app: telemetry-api }
  ports: [{ port: 80, targetPort: 3000 }]
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: telemetry-api }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: telemetry-api }
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }
  behavior:
    scaleUp:   { stabilizationWindowSeconds: 0 }    # scale out fast
    scaleDown: { stabilizationWindowSeconds: 300 }  # scale in slowly
```

---

## 10. Java & C# bridge

> **Why this matters:** Java and C# are explicitly *optional* in the JD — but **Glassdoor reports say some Deere candidates got core-Java questions** (e.g. the methods of `Object`). One hour here converts a potential stumble into a composed answer. **Do not** spend more than an hour, and **do not** claim proficiency. **Est. study time: 1 hour.**

### 10.1 Rosetta table

| Concept | TypeScript | Java | C# |
|---|---|---|---|
| Type system | Structural, erased at runtime | Nominal, erased generics | Nominal, **reified** generics |
| Class | `class X {}` | `class X {}` | `class X {}` |
| Interface | Structural, compile-time only | Nominal, `implements` | Nominal, `:` |
| Generic constraint | `<T extends Base>` | `<T extends Base>` | `where T : Base` |
| Async model | **Single-threaded event loop**, promises | Threads; `CompletableFuture`; **virtual threads** (21+) | `Task`, `async/await`, thread pool |
| Errors | `throw` anything; all unchecked | **Checked + unchecked** | All unchecked |
| Collections | `Array`, `Map`, `Set` | `List`, `Map`, `Set` + implementations | `List<T>`, `Dictionary<K,V>`, LINQ |
| Null safety | `strictNullChecks`, `?.`, `??` | `Optional<T>`, `@Nullable` | Nullable reference types, `?.`, `??` |
| DI | Manual or NestJS | Spring (annotations) | Built-in `IServiceCollection` |
| Testing | Jest/Vitest | JUnit + Mockito | xUnit/NUnit + Moq |
| Build | npm/pnpm + tsc/esbuild | Maven/Gradle | dotnet CLI / MSBuild |
| Package registry | npm | Maven Central | NuGet |

### 10.2 The same endpoint, three ways

```ts
// Express + TypeScript
import express from 'express';
import { z } from 'zod';
const app = express();
app.use(express.json());

const Body = z.object({ machineId: z.string(), fuelPct: z.number().min(0).max(100) });

app.post('/v1/readings', async (req, res) => {
  const parsed = Body.safeParse(req.body);
  if (!parsed.success) return res.status(422).json({ errors: parsed.error.issues });
  const saved = await repo.save(parsed.data);
  res.status(201).location(`/v1/readings/${saved.id}`).json(saved);
});
```

```java
// Spring Boot
@RestController
@RequestMapping("/v1/readings")
public class ReadingController {
    private final ReadingRepository repo;
    public ReadingController(ReadingRepository repo) { this.repo = repo; }  // constructor injection

    @PostMapping
    public ResponseEntity<Reading> create(@Valid @RequestBody ReadingRequest body) {
        Reading saved = repo.save(body.toEntity());
        return ResponseEntity.created(URI.create("/v1/readings/" + saved.getId())).body(saved);
    }
}
```

```csharp
// ASP.NET Core minimal API
var app = WebApplication.Create(args);

app.MapPost("/v1/readings", async (ReadingRequest body, IReadingRepository repo) =>
{
    if (body.FuelPct is < 0 or > 100)
        return Results.UnprocessableEntity(new { error = "fuelPct out of range" });
    var saved = await repo.SaveAsync(body.ToEntity());
    return Results.Created($"/v1/readings/{saved.Id}", saved);
});

app.Run();
```

**What to say:** *"The shapes are the same — route, validate, delegate to a repository, return 201 with a Location. The differences are where validation lives and how dependencies arrive. I'd be productive reading and making small changes in either quickly; I wouldn't claim to be the right person to own a new Spring Boot service in month one."*

### 10.3 Concurrency models compared

| | Node.js | JVM | .NET |
|---|---|---|---|
| Model | **One event loop thread** + libuv thread pool | Many OS threads; virtual threads (21+) multiplex onto them | `Task` on a thread pool with work stealing |
| Shared mutable state | Effectively none in JS — no locks needed | **Yes** — needs `synchronized`, `volatile`, `java.util.concurrent` | Yes — `lock`, `Interlocked`, concurrent collections |
| Blocking a thread | **Catastrophic** — blocks everything | Costly but survivable | Costly but survivable |
| CPU-bound work | `worker_threads` or offload | Just use a thread | `Task.Run` |
| Scaling I/O | Excellent by default | Excellent with NIO/virtual threads | Excellent with async/await |

**The sentence that makes you sound like you understand both:** *"Node gives you concurrency without concurrency bugs, because there's no shared mutable state to race on — but the cost is that one blocking call stops everything. The JVM gives you real parallelism and hands you the locking problem in exchange. Virtual threads in Java 21 narrow the gap by making blocking cheap again, which is interesting because it arrives at Node's throughput story from the opposite direction."*

### 10.4 Core Java quick answers (the reported Deere questions)

<details><summary><strong>Methods of <code>java.lang.Object</code></strong> — the one actually reported</summary>

**Eleven** (nine if you count `wait` as one): `toString()`, `equals(Object)`, `hashCode()`, `getClass()`, `clone()`, `finalize()` (deprecated), `notify()`, `notifyAll()`, and three overloads of `wait()`.

**Memorise the grouping, not the list:** three you override (`toString`, `equals`, `hashCode`), three for threading (`wait`, `notify`, `notifyAll`), and the rest (`getClass`, `clone`, `finalize`).
</details>

<details><summary><strong>The equals/hashCode contract</strong></summary>

If two objects are `equals`, they **must** have the same `hashCode`. The converse isn't required — different objects may collide. Break it and hash-based collections silently misbehave: you put an object in a `HashMap` and can't get it back, because the lookup goes to a different bucket. Rule: **always override both together**, and only on fields that don't mutate while the object is in a collection.
</details>

<details><summary><strong>Why are Strings immutable?</strong></summary>

Security (a path or connection string can't be changed after validation), thread safety without synchronisation, hash caching (the hash is computed once — important because Strings are the most common `HashMap` key), and the **string pool**, which lets identical literals share one instance. The consequence: concatenating in a loop creates a new object each time, which is why `StringBuilder` exists.
</details>

<details><summary><strong>HashMap internals</strong></summary>

An array of buckets; the key's hash (further mixed) picks the index. Collisions form a linked list, and since Java 8 a bucket with enough entries **converts to a red-black tree**, improving worst case from O(n) to O(log n). Default capacity 16, load factor 0.75, and exceeding it **resizes and rehashes everything**. `HashMap` isn't thread-safe — use `ConcurrentHashMap`, which locks per bin rather than the whole map.
</details>

<details><summary><strong>Checked vs unchecked exceptions</strong></summary>

**Checked** (extends `Exception`) must be declared or caught — the compiler enforces it; intended for recoverable conditions like `IOException`. **Unchecked** (`RuntimeException`) needn't be — programmer errors like `NullPointerException`. The debate: checked exceptions push error handling into the type system, and in practice produce a lot of `catch (Exception e) { }`. Note the parallel to §6.5: it's the same operational-vs-programmer error distinction, with the JVM enforcing it at compile time and Node leaving it to you.
</details>

<details><summary><strong>Interface vs abstract class</strong></summary>

A class implements many interfaces but extends one abstract class. An abstract class can hold state (fields) and constructors; an interface can't hold instance state, though since Java 8 it can have `default` and `static` methods. Use an interface for a capability ("this can be serialised"), an abstract class for shared implementation among genuinely related types.
</details>

<details><summary><strong>Streams basics</strong></summary>

`list.stream().filter(...).map(...).collect(Collectors.toList())`. **Lazy** — intermediate operations do nothing until a terminal operation runs. `.parallelStream()` uses the common ForkJoinPool, which is occasionally a win and frequently a trap (it's shared process-wide, so one bad parallel stream affects everything). The map/filter/reduce shape is identical to JavaScript's array methods, which is the easiest bridge to state.
</details>

### 10.5 C# basics

| Question | Answer |
|---|---|
| **Value vs reference types** | `struct`/primitives are copied on assignment and live on the stack (or inline); `class` variables are references to heap objects. Mutating a copied struct doesn't affect the original — the source of a lot of surprise |
| **LINQ** | Query operators over `IEnumerable<T>` (in-memory) or `IQueryable<T>` (translated to SQL by EF Core). Lazy until enumerated — and `IQueryable` silently becoming `IEnumerable` is how a query starts executing in memory over the whole table |
| **async/await with `Task`** | `Task` ≈ a promise; `await` yields to the scheduler. `Task.Run` for CPU-bound work. `ConfigureAwait(false)` in library code avoids capturing a synchronisation context |
| **`IDisposable` / `using`** | Deterministic cleanup for unmanaged resources; `using var x = ...` disposes at scope exit. The nearest Node equivalent is `try/finally` — there's no GC-driven equivalent |

### 10.6 Java on Lambda, and the honest positioning script

**Java on Lambda:** cold starts are the headline problem — JVM startup plus class loading plus framework initialisation can be seconds, which is why **SnapStart** exists: it snapshots an initialised environment and restores from it, cutting cold start dramatically. It launched for Java and later added other runtimes 📌 — verify the current matrix. GraalVM native images are the other route. Frameworks matter enormously: Micronaut and Quarkus do more at build time than Spring Boot does, which is why they're common in serverless Java.

**The script — say this once, calmly, and move on:**

> *"Java and C# aren't my languages — my depth is Node and TypeScript, and I'd rather be straight with you than discover it in week two. What I do have is the adjacent understanding: I know the runtime differences that actually matter for design — real threads and a shared heap versus a single event loop, and what that changes about handling CPU-bound work. I can read Java well enough to work in a codebase that has it and make small changes early on. If the role needs someone to own new Java services from day one, I'm not that person. If it needs someone strong on Node and AWS who can work alongside Java services and grow into them, I am."*

**Why this works:** it's honest, it demonstrates real adjacent knowledge, and it reframes the question toward what the role actually needs. Attempting to bluff core Java in front of a Java engineer is the fastest way to lose a round.

---

## 11. Coding round

> **Why this matters:** Glassdoor reports for Deere software roles mention **DSA/problem solving and hands-on coding**. You're actively studying DSA in JavaScript, so this section is about *interview execution* — thinking aloud, complexity analysis, edge cases — plus the practical Node utilities that a senior backend round is far more likely to ask than a hard graph problem. **Est. study time: 5 hours.** The repo's DSA material is in [08-DSA/](../../08-DSA/) and [16-DSA-Practice/](../../16-DSA-Practice/).

### 11.1 How to think aloud

**The seven steps. Say each one out loud. Interviewers score the process, not just the output.**

1. **Clarify (60–90 s).** Restate the problem in your own words. Ask about input size, types, duplicates, negatives, empty input, whether the input is sorted, whether you can mutate it. *"Can I assume the array fits in memory?"* is a great question because it opens the door to a streaming answer.
2. **Examples.** Write one normal case and one edge case *before* coding. Walk the expected output by hand.
3. **Brute force, stated but not written.** *"The naive approach is nested loops, O(n²). Let me see if I can do better."* This proves you understand the problem and buys you thinking time.
4. **Optimise, and name the technique.** *"Since I need to find pairs, a hash map trades O(n) space for O(n) time."* Naming the technique (hashing, two pointers, sliding window, binary search on the answer) signals pattern recognition.
5. **Code.** Narrate as you go, but don't narrate every keystroke. Use real variable names. Handle the edge cases you identified in step 2 — don't leave them as a promise.
6. **Test by hand.** Walk your own code through your examples, out loud, including an edge case. **Finding your own bug is a positive signal**, not a negative one.
7. **Complexity.** Time and space, and *why*. Then: *"If the input were 10⁹ elements I'd need to stream it — does that case matter here?"*

**Things that lose points:** silence; jumping to code; hard-coding for the example; ignoring edge cases; claiming O(n) when you have a nested `includes()` (that's O(n²) hiding inside a method call); and getting defensive when given a hint. **Take every hint immediately and gratefully** — hints are the interviewer investing in you.

### 11.2 Ten DSA problems in TypeScript

---

**P1 🔴 Hashing — two sum**
> Given `nums` and `target`, return indices of two numbers adding to `target`. Exactly one solution.

<details><summary>Approach, code, complexity</summary>

**Approach:** brute force is O(n²). Instead, one pass with a map from value → index: for each element, check whether its complement has already been seen. The insight is that "have I seen X" is a hash-map question.

```ts
function twoSum(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>();      // value → index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    const j = seen.get(need);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);                      // set AFTER checking: handles target = 2*x correctly
  }
  throw new Error('no solution');
}
```
**Complexity:** O(n) time, O(n) space.
**Edge cases:** duplicate values (`[3,3]`, target 6 — works because we check before inserting); negatives; the same element used twice (prevented by the ordering).
**Follow-up:** *"What if the array is sorted?"* → two pointers, O(n) time and **O(1) space**. *"What if you need all pairs?"* → don't early-return, and handle duplicate pairs.
</details>

---

**P2 🔴 Two pointers — container with most water**
> Heights `h[i]`; pick two lines forming a container with the x-axis holding the most water.

<details><summary>Approach, code, complexity</summary>

**Approach:** brute force checks all pairs, O(n²). Two pointers from both ends: area is `min(h[l], h[r]) × (r - l)`. Moving the **taller** pointer inward can never increase the area (width shrinks and height is still capped by the shorter line), so always move the shorter one. That argument is the answer — say it.

```ts
function maxArea(h: number[]): number {
  let l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
    if (h[l] < h[r]) l++; else r--;            // move the SHORTER line
  }
  return best;
}
```
**Complexity:** O(n) time, O(1) space.
**Edge cases:** fewer than 2 elements; all equal heights; zeros.
**Follow-up:** *"Prove moving the shorter pointer is safe."* — Because width strictly decreases, any better area must come from greater height, and the shorter line caps the height, so keeping it can't help.
</details>

---

**P3 🔴 Sliding window — longest substring without repeating characters**

<details><summary>Approach, code, complexity</summary>

**Approach:** a window `[left, right]` holding only unique characters. Extend right; when a repeat appears, jump `left` past the previous occurrence — jump, don't crawl, which is what makes it O(n).

```ts
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    const prev = lastSeen.get(c);
    // Math.max matters: a stale occurrence BEFORE `left` must not drag the window backwards.
    if (prev !== undefined && prev >= left) left = prev + 1;
    lastSeen.set(c, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```
**Complexity:** O(n) time, O(min(n, alphabet)) space.
**Edge cases:** empty string; all identical; all unique; the `prev >= left` guard (drop it and `"abba"` returns the wrong answer — mention that you specifically checked it).
**Follow-up:** *"At most K distinct characters?"* — Same window with a frequency map, shrinking while `map.size > K`.
</details>

---

**P4 🟠 Stack — valid parentheses / min stack**

<details><summary>Approach, code, complexity</summary>

**Approach:** push openers, and on a closer check the top matches. A stack is the right structure because the most recent unclosed bracket is the one that must close first — LIFO by definition.

```ts
function isValid(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];
  for (const c of s) {
    if (c === '(' || c === '[' || c === '{') stack.push(c);
    else if (c in pairs) { if (stack.pop() !== pairs[c]) return false; }
  }
  return stack.length === 0;                   // unclosed openers remain → invalid
}

// The common follow-up: O(1) getMin by storing the running min alongside each value.
class MinStack {
  private items: Array<{ val: number; min: number }> = [];
  push(v: number) {
    const min = this.items.length ? Math.min(v, this.items[this.items.length - 1].min) : v;
    this.items.push({ val: v, min });
  }
  pop() { return this.items.pop()?.val; }
  top() { return this.items[this.items.length - 1]?.val; }
  getMin() { return this.items[this.items.length - 1]?.min; }
}
```
**Complexity:** O(n) time, O(n) space.
**Edge cases:** empty string (valid); a closer first; leftover openers.
</details>

---

**P5 🔴 Binary search — search in a rotated sorted array**

<details><summary>Approach, code, complexity</summary>

**Approach:** at every midpoint, **one half is always sorted**. Determine which, then check whether the target lies inside that sorted half; if yes, search it, otherwise search the other. That invariant is the whole problem.

```ts
function search(nums: number[], target: number): number {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);          // avoids overflow; a habit worth showing
    if (nums[mid] === target) return mid;

    if (nums[lo] <= nums[mid]) {                // left half sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                                    // right half sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}
```
**Complexity:** O(log n) time, O(1) space.
**Edge cases:** no rotation; single element; target absent; **duplicates** — with duplicates the worst case degrades to O(n) because you can't tell which half is sorted. Say that; it's the follow-up.
</details>

---

**P6 🔴 Intervals — merge intervals**

<details><summary>Approach, code, complexity</summary>

**Approach:** sort by start, then sweep: if the next interval starts before the current one ends, extend the end; otherwise close it out and start a new one. Sorting is what makes a single pass sufficient.

```ts
function merge(intervals: Array<[number, number]>): Array<[number, number]> {
  if (intervals.length === 0) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);   // copy: don't mutate the input
  const out: Array<[number, number]> = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = out[out.length - 1];
    const [s, e] = sorted[i];
    if (s <= last[1]) last[1] = Math.max(last[1], e);          // Math.max: the nested-interval case
    else out.push([s, e]);
  }
  return out;
}
```
**Complexity:** O(n log n) time (the sort dominates), O(n) space for the output.
**Edge cases:** touching intervals (`[1,2],[2,3]` — is that a merge? **ask**); a fully nested interval (`[1,10],[2,3]` — the `Math.max` handles it); empty input.
**Follow-up:** *"Insert one interval into an already-sorted list."* — O(n), no sort needed. *"Maximum overlapping intervals?"* — Sweep line with +1/−1 events, or a min-heap of end times.
</details>

---

**P7 🟠 Heap — top K frequent elements**

<details><summary>Approach, code, complexity</summary>

**Approach:** count with a map, then take the top K. Sorting all counts is O(n log n); a **min-heap of size K** is O(n log K), which matters when K ≪ n. For this specific problem **bucket sort by frequency is O(n)** — frequencies are bounded by n, so you can index by count.

```ts
function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);

  // Bucket sort: index = frequency. Frequency can't exceed nums.length.
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);

  const out: number[] = [];
  for (let c = buckets.length - 1; c >= 1 && out.length < k; c--) {
    for (const num of buckets[c]) {
      out.push(num);
      if (out.length === k) break;
    }
  }
  return out;
}
```
**Complexity:** O(n) time, O(n) space.
**Edge cases:** k larger than the number of distinct values; ties (which do you return? **ask**); empty input.
**Follow-up:** *"What if the data is a stream too large for memory?"* — That's the real-world version: a **count-min sketch** for approximate frequencies plus a bounded heap. Mentioning that is a strong signal for a data-heavy role.
</details>

---

**P8 🔴 Grid BFS — number of islands / shortest path**

<details><summary>Approach, code, complexity</summary>

**Approach:** scan the grid; on each unvisited land cell, run BFS (or DFS) to sink the whole island, counting one. BFS over DFS for large grids because a recursive DFS can blow the stack — mention that; it's a practical distinction.

```ts
function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;
  const rows = grid.length, cols = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let count = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== '1') continue;
      count++;
      const queue: Array<[number, number]> = [[r, c]];
      grid[r][c] = '0';                        // mark on ENQUEUE, not on dequeue — avoids duplicates
      while (queue.length) {
        const [cr, cc] = queue.shift()!;       // note: shift() is O(n); use an index pointer for big grids
        for (const [dr, dc] of dirs) {
          const nr = cr + dr, nc = cc + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
          if (grid[nr][nc] !== '1') continue;
          grid[nr][nc] = '0';
          queue.push([nr, nc]);
        }
      }
    }
  }
  return count;
}
```
**Complexity:** O(rows × cols) time; O(min(rows, cols)) space for the BFS queue in the worst case.
**Edge cases:** empty grid; all water; all land (one island); a single cell.
**Note to make:** mutating the input is a choice — if you can't, use a separate `visited` set. **Ask.**
**Follow-up:** *"Shortest path between two cells"* — BFS gives it because BFS explores in order of distance; track the level count.
</details>

---

**P9 🟠 Topological sort — course schedule / build order**

<details><summary>Approach, code, complexity</summary>

**Approach:** Kahn's algorithm — build an adjacency list and in-degree counts, start with all zero-in-degree nodes, and repeatedly remove one and decrement its neighbours. **If you can't place every node, there's a cycle.** That cycle detection is usually the actual question.

```ts
function findOrder(numCourses: number, prerequisites: Array<[number, number]>): number[] {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  const indeg = new Array<number>(numCourses).fill(0);
  for (const [course, prereq] of prerequisites) { adj[prereq].push(course); indeg[course]++; }

  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) queue.push(i);

  const order: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    order.push(node);
    for (const next of adj[node]) if (--indeg[next] === 0) queue.push(next);
  }
  return order.length === numCourses ? order : [];   // short → cycle
}
```
**Complexity:** O(V + E) time and space.
**Edge cases:** no prerequisites (any order); a self-loop (immediate cycle); disconnected components (handled — all zero-in-degree nodes seed the queue).
**Real-world hook:** this is dependency resolution — CloudFormation resolving resource dependencies, or a build system deciding task order. Saying that makes it concrete.
</details>

---

**P10 🟠 Simple DP — house robber / climbing stairs**

<details><summary>Approach, code, complexity</summary>

**Approach:** at each house, the choice is rob-it-and-skip-the-previous, or skip-it. `best[i] = max(best[i-1], best[i-2] + nums[i])`. Because only the last two values are ever needed, collapse the table to two variables — O(1) space.

```ts
function rob(nums: number[]): number {
  let prev2 = 0;   // best up to i-2
  let prev1 = 0;   // best up to i-1
  for (const n of nums) {
    const cur = Math.max(prev1, prev2 + n);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
```
**Complexity:** O(n) time, **O(1) space**.
**Edge cases:** empty array (0); one house; all negatives (if allowed, the recurrence needs care — **ask** whether values can be negative).
**How to present DP:** say the recurrence first, *then* say "and since it only looks back two steps, I don't need the table". Interviewers want the recurrence; the space optimisation is the bonus.
**Follow-up:** *"Houses in a circle"* — run it twice: excluding the first house, and excluding the last; take the max.
</details>

---

### 11.3 Eight practical Node/TS utilities

> **These are more likely than the DSA problems in a senior backend round**, because they're the code you'd actually write. Each is a plausible "implement this on a shared screen" task.

---

**U1 🔴 Promise pool / concurrency limiter** — *the single most useful one; it's the fix for §6.3's unbounded `Promise.all`.*

```ts
export async function mapWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  if (limit < 1) throw new RangeError('limit must be >= 1');
  const results = new Array<R>(items.length);
  let next = 0;

  // `limit` workers pulling from a shared cursor. No queue object needed.
  const worker = async (): Promise<void> => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await fn(items[i], i);
    }
  };

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;   // order preserved: indexed by position, not by completion
}
```
**Test:**
```ts
it('never exceeds the concurrency limit and preserves order', async () => {
  let active = 0, peak = 0;
  const out = await mapWithConcurrency([1,2,3,4,5,6,7,8], 3, async (n) => {
    active++; peak = Math.max(peak, active);
    await new Promise(r => setTimeout(r, 10));
    active--;
    return n * 2;
  });
  expect(peak).toBeLessThanOrEqual(3);
  expect(out).toEqual([2,4,6,8,10,12,14,16]);
});
```
**Talk about:** order preservation (index into a pre-sized array), what happens on rejection (this version rejects the whole thing — mention an `allSettled` variant), and why this matters in Lambda (10,000 concurrent DynamoDB writes will throttle; 25 at a time won't).

---

**U2 🔴 Retry with exponential backoff + full jitter** — *§4.14 Q105 in code.*

```ts
export interface RetryOptions {
  attempts?: number; baseMs?: number; capMs?: number;
  isRetryable?: (err: unknown) => boolean;
  signal?: AbortSignal;
  onRetry?: (err: unknown, attempt: number, delayMs: number) => void;
}

export async function retry<T>(fn: () => Promise<T>, opts: RetryOptions = {}): Promise<T> {
  const { attempts = 4, baseMs = 100, capMs = 10_000, signal, onRetry } = opts;
  const isRetryable = opts.isRetryable ?? defaultRetryable;
  let lastErr: unknown;

  for (let attempt = 0; attempt < attempts; attempt++) {
    signal?.throwIfAborted();
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      // Don't burn attempts on errors that will fail identically every time.
      if (!isRetryable(err) || attempt === attempts - 1) throw err;
      // FULL JITTER: random(0, min(cap, base * 2^attempt)) — AWS Builders' Library.
      const ceiling = Math.min(capMs, baseMs * 2 ** attempt);
      const delay = Math.random() * ceiling;
      onRetry?.(err, attempt + 1, delay);
      await sleep(delay, signal);
    }
  }
  throw lastErr;
}

function defaultRetryable(err: unknown): boolean {
  const e = err as { $metadata?: { httpStatusCode?: number }; name?: string; code?: string };
  const status = e.$metadata?.httpStatusCode;
  if (status && (status === 429 || status >= 500)) return true;
  return ['ThrottlingException', 'ProvisionedThroughputExceededException',
          'ETIMEDOUT', 'ECONNRESET', 'EAI_AGAIN'].includes(e.name ?? e.code ?? '');
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(t); reject(signal.reason); }, { once: true });
  });
}
```
**Talk about:** why jitter (synchronised retry waves), why `isRetryable` (a 400 will never succeed), the abort path, and **not stacking retries** at every layer.

---

**U3 🔴 Token-bucket rate limiter** — *§5.6 A in code.*

```ts
export class TokenBucket {
  private tokens: number;
  private lastRefill = Date.now();

  constructor(private readonly capacity: number, private readonly refillPerSec: number) {
    this.tokens = capacity;
  }

  /** Lazy refill: compute tokens from elapsed time rather than running a timer. */
  private refill(): void {
    const now = Date.now();
    const elapsedSec = (now - this.lastRefill) / 1000;
    if (elapsedSec <= 0) return;
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.refillPerSec);
    this.lastRefill = now;
  }

  tryRemove(count = 1): boolean {
    this.refill();
    if (this.tokens >= count) { this.tokens -= count; return true; }
    return false;
  }

  /** Seconds until `count` tokens are available — the value for a Retry-After header. */
  retryAfterSec(count = 1): number {
    this.refill();
    if (this.tokens >= count) return 0;
    return (count - this.tokens) / this.refillPerSec;
  }
}
```
**Talk about:** lazy refill (no timers, so it works in Lambda where timers freeze); burst capacity vs sustained rate; and that **distributed** rate limiting needs this state in Redis with an atomic Lua script — an in-process bucket limits per instance, so N instances allow N× the rate.

---

**U4 🟠 LRU cache with TTL**

```ts
interface Entry<V> { value: V; expiresAt: number }

export class LruTtlCache<K, V> {
  // JS Map preserves insertion order — re-inserting moves a key to the end (most recent).
  private map = new Map<K, Entry<V>>();

  constructor(private readonly maxSize: number, private readonly ttlMs: number) {}

  get(key: K): V | undefined {
    const e = this.map.get(key);
    if (!e) return undefined;
    if (Date.now() > e.expiresAt) { this.map.delete(key); return undefined; }
    this.map.delete(key); this.map.set(key, e);   // mark as most-recently-used
    return e.value;
  }

  set(key: K, value: V): void {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.maxSize) {
      const oldest = this.map.keys().next().value as K;   // first key = least recently used
      this.map.delete(oldest);
    }
    this.map.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  get size(): number { return this.map.size; }
}
```
**Talk about:** why `Map` gives you LRU for free (insertion order + O(1) delete/set); lazy expiry vs a sweeper (lazy leaks memory for never-read keys — mention it); and where this is used in Lambda (caching a JWKS or a secret at module scope with a TTL, §4.1 Q5).

---

**U5 🟠 Debounce and throttle** — *know the difference cold; it's a favourite.*

```ts
/** DEBOUNCE: run once, T ms after activity STOPS. Search-as-you-type. */
export function debounce<A extends unknown[]>(fn: (...a: A) => void, waitMs: number) {
  let t: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: A) => {
    if (t) clearTimeout(t);
    t = setTimeout(() => { t = undefined; fn(...args); }, waitMs);
  };
  debounced.cancel = () => { if (t) clearTimeout(t); t = undefined; };
  return debounced;
}

/** THROTTLE: run at most once per T ms, regardless of call rate. Scroll, resize, progress. */
export function throttle<A extends unknown[]>(fn: (...a: A) => void, intervalMs: number) {
  let last = 0;
  let pending: A | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (...args: A) => {
    const now = Date.now();
    const remaining = intervalMs - (now - last);
    if (remaining <= 0) { last = now; fn(...args); return; }
    // Trailing edge: don't drop the LAST call — that's usually the one that matters.
    pending = args;
    if (!timer) {
      timer = setTimeout(() => {
        last = Date.now(); timer = undefined;
        if (pending) { fn(...pending); pending = undefined; }
      }, remaining);
    }
  };
}
```
**The one-liner:** *"Debounce waits for quiet; throttle enforces a maximum rate."*

---

**U6 🟠 Typed EventEmitter**

```ts
type Handler<T> = (payload: T) => void;

export class TypedEmitter<Events extends Record<string, unknown>> {
  private handlers: { [K in keyof Events]?: Set<Handler<Events[K]>> } = {};

  on<K extends keyof Events>(event: K, fn: Handler<Events[K]>): () => void {
    (this.handlers[event] ??= new Set()).add(fn);
    return () => this.off(event, fn);           // return an unsubscribe — prevents listener leaks
  }
  off<K extends keyof Events>(event: K, fn: Handler<Events[K]>): void {
    this.handlers[event]?.delete(fn);
  }
  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    // Copy before iterating: a handler that unsubscribes during emit would mutate the set.
    for (const fn of [...(this.handlers[event] ?? [])]) {
      try { fn(payload); } catch (err) { console.error('handler failed', { event, err }); }
    }
  }
}

// Usage: the event name AND its payload type are both checked.
const bus = new TypedEmitter<{
  'machine.fault': { machineId: string; code: string };
  'machine.online': { machineId: string };
}>();
bus.on('machine.fault', p => console.log(p.code));     // p is typed
// bus.emit('machine.fault', { machineId: 'm1' });     // ✗ compile error: missing `code`
```
**Talk about:** returning an unsubscribe function (the #1 listener-leak fix, §6.5), isolating handler errors so one bad listener doesn't break the rest, and copying the set before iteration.

---

**U7 🟠 `Promise.all` / `allSettled` polyfills** — *tests whether you understand promises, not whether you've memorised the spec.*

```ts
export function promiseAll<T>(promises: Array<T | PromiseLike<T>>): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const results = new Array<T>(promises.length);
    let remaining = promises.length;
    if (remaining === 0) return resolve([]);     // the edge case people forget

    promises.forEach((p, i) => {
      // Promise.resolve() normalises non-promises and thenables.
      Promise.resolve(p).then(
        (v) => { results[i] = v; if (--remaining === 0) resolve(results); },
        reject,                                   // first rejection wins; later ones are ignored
      );
    });
  });
}

export function promiseAllSettled<T>(
  promises: Array<T | PromiseLike<T>>,
): Promise<Array<{ status: 'fulfilled'; value: T } | { status: 'rejected'; reason: unknown }>> {
  return promiseAll(promises.map(p =>
    Promise.resolve(p).then(
      (value) => ({ status: 'fulfilled' as const, value }),
      (reason) => ({ status: 'rejected' as const, reason }),
    ),
  ));
}
```
**Talk about:** the empty-array case; why results are indexed rather than pushed (completion order ≠ input order); and that `allSettled` is just `all` over promises that can't reject — an elegant answer worth stating.

---

**U8 🔴 Async memoize with in-flight deduplication** — *this one impresses; it's the cache-stampede fix.*

```ts
export function memoizeAsync<A extends unknown[], R>(
  fn: (...args: A) => Promise<R>,
  opts: { keyFn?: (...args: A) => string; ttlMs?: number } = {},
) {
  const keyFn = opts.keyFn ?? ((...a: A) => JSON.stringify(a));
  const ttlMs = opts.ttlMs ?? 60_000;
  const settled = new Map<string, { value: R; expiresAt: number }>();
  const inFlight = new Map<string, Promise<R>>();

  return async (...args: A): Promise<R> => {
    const key = keyFn(...args);

    const hit = settled.get(key);
    if (hit && Date.now() < hit.expiresAt) return hit.value;

    // THE POINT: 100 concurrent callers for a cold key share ONE underlying call.
    const existing = inFlight.get(key);
    if (existing) return existing;

    const p = fn(...args)
      .then((value) => { settled.set(key, { value, expiresAt: Date.now() + ttlMs }); return value; })
      .finally(() => { inFlight.delete(key); });   // never cache a rejection

    inFlight.set(key, p);
    return p;
  };
}
```
**Test:**
```ts
it('deduplicates concurrent calls for the same key', async () => {
  let calls = 0;
  const load = memoizeAsync(async (id: string) => { calls++; await sleep(20); return `v-${id}`; });
  const out = await Promise.all([load('a'), load('a'), load('a'), load('b')]);
  expect(calls).toBe(2);                 // one per distinct key, not one per call
  expect(out).toEqual(['v-a','v-a','v-a','v-b']);
});
```
**Talk about:** why failures must not be cached (`finally`, not `then`); that this is stampede protection **within one process**, and the distributed version needs a Redis lock (§4.7 Q65); and the real use case — fetching a secret or a config value from 200 concurrent handlers.

### 11.4 The 45-minute live API task

> **The brief:** a telemetry-readings ingestion and query API. Express or Fastify, zod validation, an idempotency key, cursor pagination, a DynamoDB repository behind an interface, Jest + supertest tests.
>
> **Do it cold with a timer before reading the solution.**

**Plan your 45 minutes out loud at the start — interviewers love this:** 5 min types and interfaces, 10 min repository, 15 min routes and validation, 10 min tests, 5 min talking about what's missing.

```ts
// ── domain.ts ─────────────────────────────────────────────────────────────
import { z } from 'zod';

export const ReadingInput = z.object({
  machineId: z.string().min(1).max(64),
  occurredAt: z.string().datetime(),
  fuelPct: z.number().min(0).max(100),
  engineHours: z.number().nonnegative(),
  faultCodes: z.array(z.string()).max(50).default([]),
});
export type ReadingInput = z.infer<typeof ReadingInput>;
export type Reading = ReadingInput & { id: string; receivedAt: string };

export const ListQuery = z.object({
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(25),   // capped SERVER-side
  cursor: z.string().optional(),
});

export interface Page<T> { items: T[]; cursor?: string }

// The interface is the point: routes never know it's DynamoDB.
export interface ReadingRepository {
  put(reading: Reading): Promise<void>;
  listByMachine(machineId: string, q: z.infer<typeof ListQuery>): Promise<Page<Reading>>;
}
export interface IdempotencyStore {
  /** true if this caller is the first to claim the key. */
  claim(key: string, bodyHash: string): Promise<{ first: boolean; stored?: unknown; conflict?: boolean }>;
  complete(key: string, response: unknown): Promise<void>;
}
```

```ts
// ── dynamo-repository.ts ──────────────────────────────────────────────────
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import type { Reading, ReadingRepository, Page } from './domain';

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export class DynamoReadingRepository implements ReadingRepository {
  constructor(private readonly table = process.env.TABLE_NAME!) {}

  async put(r: Reading): Promise<void> {
    await ddb.send(new PutCommand({
      TableName: this.table,
      Item: { pk: `MACHINE#${r.machineId}`, sk: `READING#${r.occurredAt}#${r.id}`, ...r },
      // Idempotent at the data layer too — belt and braces with the key store.
      ConditionExpression: 'attribute_not_exists(pk) AND attribute_not_exists(sk)',
    })).catch((e: { name?: string }) => {
      if (e.name !== 'ConditionalCheckFailedException') throw e;   // duplicate = success
    });
  }

  async listByMachine(machineId: string, q: { from?: string; to?: string; limit: number; cursor?: string }): Promise<Page<Reading>> {
    const res = await ddb.send(new QueryCommand({
      TableName: this.table,
      KeyConditionExpression: q.from || q.to
        ? 'pk = :pk AND sk BETWEEN :from AND :to'
        : 'pk = :pk',
      ExpressionAttributeValues: {
        ':pk': `MACHINE#${machineId}`,
        ...(q.from || q.to ? { ':from': `READING#${q.from ?? '0000'}`, ':to': `READING#${q.to ?? '9999'}` } : {}),
      },
      ScanIndexForward: false,
      Limit: q.limit,
      ExclusiveStartKey: decodeCursor(q.cursor),
    }));
    return { items: (res.Items ?? []) as Reading[], cursor: encodeCursor(res.LastEvaluatedKey) };
  }
}

const encodeCursor = (k?: Record<string, unknown>) =>
  k ? Buffer.from(JSON.stringify(k)).toString('base64url') : undefined;
const decodeCursor = (c?: string) =>
  c ? JSON.parse(Buffer.from(c, 'base64url').toString()) : undefined;
```

```ts
// ── app.ts ────────────────────────────────────────────────────────────────
import express, { type Request, type Response, type NextFunction } from 'express';
import { randomUUID, createHash } from 'node:crypto';
import { ReadingInput, ListQuery, type ReadingRepository, type IdempotencyStore } from './domain';

export function createApp(repo: ReadingRepository, idem: IdempotencyStore) {
  const app = express();
  app.use(express.json({ limit: '256kb' }));
  app.use((req, _res, next) => { (req as any).correlationId =
    req.header('x-correlation-id') ?? randomUUID(); next(); });

  app.post('/v1/readings', async (req, res, next) => {
    try {
      const parsed = ReadingInput.safeParse(req.body);
      if (!parsed.success) {
        // RFC 9457 problem details, not a bespoke error envelope.
        return res.status(422).type('application/problem+json').json({
          type: 'https://errors.example.com/validation',
          title: 'Validation failed', status: 422,
          errors: parsed.error.issues,
        });
      }

      const key = req.header('idempotency-key');
      const bodyHash = createHash('sha256').update(JSON.stringify(parsed.data)).digest('hex');

      if (key) {
        const claim = await idem.claim(key, bodyHash);
        if (claim.conflict) {
          return res.status(422).json({ title: 'Idempotency-Key reused with a different body', status: 422 });
        }
        if (!claim.first) return res.status(201).json(claim.stored);   // replay the stored response
      }

      const reading = { ...parsed.data, id: randomUUID(), receivedAt: new Date().toISOString() };
      await repo.put(reading);
      if (key) await idem.complete(key, reading);

      res.status(201).location(`/v1/machines/${reading.machineId}/readings`).json(reading);
    } catch (err) { next(err); }
  });

  app.get('/v1/machines/:machineId/readings', async (req, res, next) => {
    try {
      const q = ListQuery.safeParse(req.query);
      if (!q.success) return res.status(422).json({ title: 'Invalid query', errors: q.error.issues });
      const page = await repo.listByMachine(req.params.machineId, q.data);
      res.json(page);
    } catch (err) { next(err); }
  });

  // Error handler LAST, and it must have four arguments or Express won't recognise it.
  app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
    console.error(JSON.stringify({ msg: 'unhandled', correlationId: (req as any).correlationId, err: err.message }));
    res.status(500).json({ title: 'Internal Server Error', status: 500 });
  });

  return app;
}
```

```ts
// ── app.test.ts ───────────────────────────────────────────────────────────
import request from 'supertest';
import { createApp } from './app';

// An in-memory fake — this is why the repository is an interface.
const makeFakes = () => {
  const items: any[] = [];
  const keys = new Map<string, { hash: string; stored?: unknown }>();
  return {
    repo: {
      put: async (r: any) => { items.push(r); },
      listByMachine: async (id: string, q: any) => ({ items: items.filter(i => i.machineId === id).slice(0, q.limit) }),
    },
    idem: {
      claim: async (key: string, hash: string) => {
        const e = keys.get(key);
        if (!e) { keys.set(key, { hash }); return { first: true }; }
        if (e.hash !== hash) return { first: false, conflict: true };
        return { first: false, stored: e.stored };
      },
      complete: async (key: string, response: unknown) => { keys.get(key)!.stored = response; },
    },
    items,
  };
};

const valid = { machineId: 'm1', occurredAt: '2026-09-19T10:00:00.000Z', fuelPct: 62, engineHours: 1200 };

it('creates a reading', async () => {
  const f = makeFakes();
  const res = await request(createApp(f.repo as any, f.idem as any)).post('/v1/readings').send(valid);
  expect(res.status).toBe(201);
  expect(res.body.id).toBeDefined();
});

it('rejects an out-of-range fuel percentage with 422', async () => {
  const f = makeFakes();
  const res = await request(createApp(f.repo as any, f.idem as any))
    .post('/v1/readings').send({ ...valid, fuelPct: 140 });
  expect(res.status).toBe(422);
});

it('is idempotent: the same key writes once and replays the response', async () => {
  const f = makeFakes();
  const app = createApp(f.repo as any, f.idem as any);
  const a = await request(app).post('/v1/readings').set('Idempotency-Key', 'k1').send(valid);
  const b = await request(app).post('/v1/readings').set('Idempotency-Key', 'k1').send(valid);
  expect(f.items).toHaveLength(1);
  expect(b.body.id).toBe(a.body.id);
});

it('returns 422 when a key is reused with a different body', async () => {
  const f = makeFakes();
  const app = createApp(f.repo as any, f.idem as any);
  await request(app).post('/v1/readings').set('Idempotency-Key', 'k2').send(valid);
  const res = await request(app).post('/v1/readings').set('Idempotency-Key', 'k2').send({ ...valid, fuelPct: 10 });
  expect(res.status).toBe(422);
});
```

**What interviewers look for in this task — in priority order:**

| Signal | Why it matters |
|---|---|
| **Validation at the boundary** with a schema, and a 422 not a 500 | Shows you don't trust input |
| **Repository behind an interface** | Testability and a clean seam; it's why the tests need no AWS at all |
| **Cursor pagination with a server-side cap** | Shows production thinking, not tutorial thinking |
| **Idempotency handled correctly** — claim before work, replay stored response, reject key reuse | This is the senior differentiator in this task |
| **Error handler registered last, 4 arguments** | Express-specific knowledge that only comes from use |
| **Correlation ID** | Observability instinct |
| **Tests that test behaviour**, including the failure paths | Anyone can test the happy path |
| **Saying what's missing** | See below — this is worth as much as the code |

**"What I'd add with more time"** — say this at the end:
1. **Auth** — a JWT authorizer and tenant scoping on every query (§5.5).
2. **Rate limiting** per machine and per tenant.
3. **A TTL** on readings plus S3 archival (§5.2).
4. **Structured logging** with the correlation ID on every line, and EMF metrics.
5. **Graceful shutdown** and a `/health` + `/ready` split (§6.5).
6. **Integration tests** against LocalStack, because the unit tests prove nothing about IAM or the key schema.
7. **OpenAPI** generated from the zod schemas, so the docs can't drift.

---

## 12. Behavioral — STAR

> **Why this matters:** Glassdoor reports say Deere runs **explicitly STAR-format behavioural interviews, often with two interviewers and a culture-fit lens**, and names three recurring questions: a difficult coworker, a challenge on a team project, and how you deal with diversity. This is a **scored round**, not a formality — and you flagged STAR storytelling as a weak area. It is also the **cheapest marks in the entire loop**: the material is already true, it just needs structure and rehearsal. **Est. study time: 3 hours, mostly out loud.**

### 12.1 Method — STAR-R

| Letter | What goes here | Time | The failure |
|---|---|---|---|
| **S — Situation** | The context in **two sentences**. Where, when, what was at stake | 10 s | **Spending 60 seconds here.** The single most common failure |
| **T — Task** | *Your* specific responsibility. Not the team's | 10 s | Saying "we were asked to…" and never arriving at what *you* owned |
| **A — Action** | What **you** did, with enough technical substance to be credible. 3–4 concrete steps | 45 s | Passive voice; "we"; no detail |
| **R — Result** | The outcome, **quantified** | 15 s | No number, or a vague "it went well" |
| **R — Reflection** | What you learned or would do differently | 10 s | Skipping it. **This is the senior signal** |

**Target: ~90 seconds.** Time yourself. If you're at three minutes, you're losing the interviewer.

**The three rules:**

1. **"I", not "we".** *"We migrated the platform"* tells the interviewer nothing about you. *"I designed the phased plan and wrote the routing layer; two other engineers ported endpoints against it"* tells them everything — including that you can credit others without hiding behind them.
2. **Quantify, or say the placeholder honestly.** If you can't remember the number, say the *shape*: "roughly a 40% reduction" or "about a quarter of the endpoints". Never invent a precise figure — a fabricated number is the one thing that can't be recovered from if probed.
3. **End on reflection.** *"What I'd do differently now is…"* converts a story about the past into evidence of judgement in the future. It's the difference between a mid-level and a senior answer.

**Common mistakes, ranked by how often they cost people offers:** too much Situation → no Result → no Reflection → blaming someone → picking a story with no real difficulty in it → answering a different question than the one asked.

### 12.2 Story bank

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

### 12.3 Twelve questions with full answers

> **Placeholders in `[brackets]` are yours to fill.** An answer with a real number beats a great answer with a vague one. Fill them *before* you rehearse, so you rehearse the final version.

---

**B1 🔴 "Tell me about a difficult coworker."** *(reported at Deere)*
<details><summary>Full answer</summary>

> **S:** On the UTEC platform there was a senior engineer on an adjacent team whose reviews on my PRs were blocking for days at a time — long comments, often about style preferences rather than correctness, and sometimes reopened after I'd addressed them.
>
> **T:** I owned the search and sync pipeline and my work needed his team's sign-off to merge. The delay was starting to affect the delivery date, and I needed the relationship to work for months, not just for this PR.
>
> **A:** First I checked whether I was the problem — I re-read the comments assuming he was right, and some of them genuinely were, particularly about error handling consistency. Then I asked for 20 minutes on a call instead of continuing in comment threads, because a written thread was making it worse. I opened with what I wanted to understand rather than what I wanted him to stop doing: *"You've flagged this pattern a few times — help me understand the standard you're applying, because I'd rather write it the right way first time than go back and forth."* What came out was that his team had been burned by inconsistent error handling in a shared library and he'd become the informal gatekeeper for it, with no written standard behind it. So I proposed the thing that fixed the cause: we wrote the conventions down — a short document plus lint rules — and I offered to do the writing. After that, reviews were about code, not about taste.
>
> **R:** Review turnaround went from `[several days]` to `[under a day]`, the conventions doc was adopted by `[both teams / the wider group]`, and we worked well together for the rest of my time on the project.
>
> **R (reflection):** What I took from it is that "difficult" usually means *there's an unstated expectation*. I now try to surface the standard early — a five-minute conversation before I write the code rather than a long argument after it. I also learned that moving a stuck conversation out of a comment thread and into a call is almost always the right move; text makes disagreement feel more adversarial than it is.

**20-second version:** *"A reviewer on an adjacent team was blocking my PRs over style. I assumed he had a reason, asked for a call instead of arguing in comments, found out his team had been burned by inconsistent error handling and he was gatekeeping an unwritten standard. So we wrote it down and added lint rules. Reviews went from days to same-day, and it removed the friction for everyone else too."*

**Likely follow-ups:**
- *"What if he'd refused to talk?"* — Then I'd escalate to a process question rather than a person question: raise "our review turnaround is blocking delivery" with the leads and propose an SLA. Escalate the problem, not the person.
- *"Were you ever the difficult coworker?"* — Have a real answer ready. `[Fill in — e.g. a time you were too rigid in a review.]` Admitting one is much stronger than claiming none.
- *"What if you'd been right and he'd been wrong?"* — Then the conversation ends the same way: write the standard down and let it be arbitrated by the team, not by whoever is more stubborn.

</details>

---

**B2 🔴 "Tell me about a challenge on a team project."** *(reported at Deere)*
<details><summary>Full answer</summary>

> **S:** At UTEC we had `[3 weeks]` to deliver OpenSearch-backed search for a client demo — the first time the platform had had anything beyond a MySQL `LIKE` query, on a system with around 6 million users.
>
> **T:** I owned the design and delivery: index mappings, the sync pipeline, and the query layer. The demo date was fixed and the scope as written was larger than the time available.
>
> **A:** I broke it into daily milestones and identified the critical path — the index mapping and the CDC pipeline, because everything else depended on them and they were the parts I couldn't fake. Then I made an explicit scope call with the PM: autocomplete and faceted filtering were nice-to-haves and would come *after* the demo, not before. That was an uncomfortable conversation to have on day two rather than day fifteen, and it was the single most important thing I did. I delivered core search on day 12, added facets by day 18, and kept three days for testing. I sent a short written progress note every day so nobody had to ask.
>
> **R:** The demo went well, autocomplete shipped the following sprint, and search latency went from roughly `[2 seconds]` to around `[200 ms]`.
>
> **R (reflection):** The lesson was that **descoping early is a gift and descoping late is a failure**. Saying "we won't have facets" on day two gave the PM time to manage the client's expectations. If I'd said it on day fifteen it would have been a crisis. I now try to identify the cut line before I start, not when I run out of time.

**20-second version:** *"Three weeks to deliver OpenSearch-backed search for a client demo, on a scope that didn't fit. I identified the critical path, and on day two I told the PM which nice-to-haves were coming after the demo rather than before. Core search shipped day 12, facets day 18, three days left for testing. ~2s to ~200ms."*

**Likely follow-ups:**
- *"What if the PM had said no?"* — Then I'd present the trade-off with the risk attached — "we can attempt all of it and risk the demo, or guarantee the core" — and let them own the decision with the information. My job is to make the trade-off visible, not to make the call alone.
- *"What was hardest technically?"* — The sync pipeline: getting OpenSearch to stay consistent with MySQL under real write volume, and building the repair tooling for when it didn't. §4.9 has the depth.

</details>

---

**B3 🔴 "How do you work with diverse teams?"** *(reported at Deere)*
<details><summary>Full answer</summary>

> **S:** Most of my work has been with distributed teams — on the P&G Olay project the stakeholders were in the US, the delivery team was in India, and the platform vendor's support was in a third timezone. At UTEC the users were construction and manufacturing professionals, which is a very different audience from the engineers building for them.
>
> **T:** My job was to deliver against requirements I was often receiving second-hand, across a 10-plus hour time difference, without the luxury of walking over to someone's desk.
>
> **A:** Three things that actually work, and I'd say they're skills rather than attitudes. First, **I write things down.** A decision made on a call that isn't written up did not happen — so I send a short summary with what was decided, what's open, and who owns what. That single habit removes most timezone friction, because someone waking up eight hours later gets answers instead of questions. Second, **I ask clarifying questions in writing, early**, with my assumption stated: "I'm assuming X — tell me if that's wrong" is far better than a question, because a busy stakeholder can correct it in four words instead of writing a paragraph. Third, **I don't assume shared context.** Different backgrounds means different defaults — about what "done" means, about how directly disagreement is expressed, about whether silence means agreement. With the UTEC users specifically, I had to stop describing features in engineering terms and start describing them in terms of the work they were doing on site.
>
> **R:** Practically: `[fill in — e.g. the Olay migration delivered on schedule with the US stakeholders]`, and I've been asked back to `[client/team]` `[fill in]`.
>
> **R (reflection):** The thing I've changed most is assuming that silence means agreement. In some teams people will tell you directly that they disagree; in others they won't, especially across a seniority or cultural gap. So I now ask specifically — "what's the part of this you're least comfortable with?" — rather than "any concerns?", because the second one gets a polite no.

**20-second version:** *"Most of my work has been across timezones — US stakeholders, India delivery. The practical skill is writing things down: decisions summarised, assumptions stated explicitly so people can correct them in four words. And I've learned not to read silence as agreement — I ask what someone is least comfortable with rather than whether they have concerns."*

**Coaching note:** this question is about **inclusion and practical collaboration**, not politics. Keep it concrete and behavioural. The "silence isn't agreement" observation is genuinely good and specific enough to be memorable.

</details>

---

**B4 🔴 "Tell me about a production incident you owned."**
<details><summary>Full answer</summary>

> **S:** At UTEC we started seeing intermittent failures and occasional stale data from the Lambda functions talking to MySQL — roughly `[5%]` of requests, with no obvious pattern, and it had been dismissed as "flaky" for a while before I picked it up.
>
> **T:** I took ownership of diagnosing it. Intermittent is the worst category because it doesn't reproduce on demand and everyone has a theory.
>
> **A:** I started by making it measurable instead of anecdotal — added structured logging around the database calls with a request ID and the connection's age, so I could correlate failures with something. The pattern that emerged was that failures clustered after periods of low traffic. That pointed at connection reuse: Lambda keeps the execution environment warm and my module-level connection alive, but MySQL had already closed the connection server-side after its idle timeout. The application was handing out a socket that was already dead. The fix was a health check before reuse — ping the connection and reconnect if it fails — plus explicit handling of the "server has gone away" error rather than letting it surface as a generic failure.
>
> **R:** Intermittent errors went from about `[5%]` to near zero. More usefully, the logging I added stayed and gave us visibility we didn't have before.
>
> **R (reflection):** Two things. Technically, I'd internalised that a Lambda execution environment is **frozen** between invocations rather than idle — my code's assumption that "if I have a connection object, I have a connection" was wrong, and understanding the freeze/thaw model is what made the diagnosis obvious in hindsight. Process-wise: the bug had been known for a while and treated as noise. I now treat "it's just flaky" as a red flag — intermittent failures are usually a real bug with a narrow trigger, and they get worse as traffic grows.

**20-second version:** *"About 5% of our Lambda-to-MySQL calls were failing intermittently and it had been written off as flaky. I added structured logging and found failures clustered after idle periods — Lambda was reusing connections MySQL had already timed out. Added a ping-before-reuse and reconnect handling; errors went to near zero. The lesson is that 'it's just flaky' usually means a real bug with a narrow trigger."*

**Likely follow-ups:**
- *"How would you prevent this class of problem?"* — RDS Proxy takes connection lifecycle out of the application entirely (§4.7 Q62). And bounded concurrency so connection count is a designed number rather than an emergent one.
- *"Why didn't anyone catch it earlier?"* — Because 5% intermittent looks like network noise until you instrument it. That's an argument for structured logging as a default, not as an incident response.

</details>

---

**B5 🔴 "Tell me about improving performance or cost."**
<details><summary>Full answer</summary>

> **S:** At Vkonnect Health the telemedicine backend was a monolithic Node service on EC2. Traffic was growing, response times were degrading, and every deployment meant downtime for users — which for a healthcare product is worse than it sounds.
>
> **T:** I led the migration from EC2-hosted Express to Lambda behind API Gateway.
>
> **A:** The decision I'm proudest of is that I **didn't rewrite it**. I designed a phased migration, endpoint by endpoint, so at any moment the system was in a working state and we could stop. Concretely: I refactored Express routes into standalone handlers, set up API Gateway with custom authorizers for JWT validation so auth moved to the edge, dealt with the two things that actually bite in this migration — connection management for MySQL and cold starts — and built a CI/CD pipeline with SAM so deploys were automated rather than manual. Then CloudWatch alarms on error rate and latency, so we'd know if a migrated endpoint regressed.
>
> **R:** p95 response time dropped roughly `[40%]` — around `[800 ms to 480 ms]` — infrastructure cost fell about `[35%]` by moving from always-on instances to pay-per-use, and deployments became zero-downtime. The team adopted serverless as the default for new work after that.
>
> **R (reflection):** What I'd do differently: I'd invest in the observability *first*, before migrating the first endpoint. We measured after each move; measuring the baseline properly up front would have made every comparison cleaner and would have caught the connection problem sooner. And I'd be clearer up front about the operational cost of the model — 245-plus functions is a lot of surface area, and that's a real trade-off I'd want the team to accept deliberately rather than discover.

**20-second version:** *"Migrated a telemedicine backend from EC2 Express to Lambda, phased endpoint by endpoint rather than rewriting, so it was always in a working state. p95 down about 40%, infra cost down about 35%, and deploys became zero-downtime. What I'd change is investing in observability before the first endpoint instead of alongside it."*

**Coaching note:** the *"I didn't rewrite it"* line is the senior signal in this story. Lead with the judgement, not the technology.

</details>

---

**B6 🔴 "Tell me about fixing security findings."**
<details><summary>Full answer</summary>

> **S:** UTEC needed to pass a VAPT — an external vulnerability assessment and penetration test — before a major enterprise client would onboard. The first audit came back with findings across the Node and React stack.
>
> **T:** I owned triaging the findings and closing them across the API surface, to a deadline set by the client's onboarding, not by us.
>
> **A:** I triaged by severity first rather than by how easy things were to fix — critical and high before anything cosmetic — because the audit was pass/fail on those. Then by class: SQL injection risks fixed by moving to parameterised queries everywhere, not just where the finding pointed; a validation layer added on *every* endpoint using a schema library, so nothing reached a handler unvalidated; security headers and a proper CSP via Helmet; CORS tightened from permissive to an allow-list; rate limiting added; and dependency scanning wired into CI. The last one mattered most long-term: fixing findings is a snapshot, gating in CI is what stops them coming back.
>
> **R:** We passed on the second audit with **zero critical and zero high findings**, the enterprise client onboarded, and the practices became the default for new services.
>
> **R (reflection):** The realisation was that most findings weren't clever attacks — they were **missing defaults**. No validation on a handful of endpoints, a permissive CORS config nobody had revisited since local development. So the lasting fix wasn't the patches, it was making the secure thing the default: a validation layer you have to opt out of, and a CI gate. I'd now do that from day one rather than retrofit it, because retrofitting security across an existing API surface is several times the work.

**20-second version:** *"UTEC needed to pass an external pentest before an enterprise client would onboard. I triaged by severity, then fixed by class — parameterised queries everywhere, a validation layer on every endpoint, security headers, CORS allow-list, rate limiting, and dependency scanning gated in CI. Passed on the second audit with zero critical and zero high. The insight was that most findings were missing defaults, not clever attacks."*

</details>

---

**B7 🟠 "Tell me about a complex migration."**
<details><summary>Full answer</summary>

> **S:** On the P&G Olay account we migrated the storefront from BigCommerce to Shopify. The whole data layer changed — a different platform, a different API, and Shopify's is GraphQL where the previous one wasn't.
>
> **T:** I was responsible for `[fill in your specific scope — the data layer? specific integrations?]`.
>
> **A:** The parts that were genuinely hard weren't the obvious ones. Mapping the data models between two platforms that disagree about what a product *is* — variants, options, metafields — took more care than writing any of the code. On the API side, moving to GraphQL meant confronting Shopify's cost-based rate limiting, which charges you by query complexity rather than request count, so a naively-written query that worked in testing would throttle in production; I had to shape queries to fetch what was needed and no more, and handle cursor-based pagination throughout. And `[fill in: how you validated the migration — a reconciliation script? a parallel run?]`.
>
> **R:** `[Fill in: what shipped, on what timeline, with what outcome.]`
>
> **R (reflection):** GraphQL taught me something I've carried since: the flexibility that makes it pleasant for a client is exactly what makes it dangerous at scale, because the client decides how expensive your query is. Shopify's complexity-based throttling is the platform defending itself against that, and I'd design any GraphQL API I owned with the same protection from the start.

**⚠️ This story has the most placeholders. Either fill them in properly or don't lead with it** — a story you can't answer follow-ups on is worse than one you don't tell.

</details>

---

**B8 🔴 "Tell me about disagreeing with a technical decision."**
<details><summary>Full answer</summary>

> **S:** At Vkonnect the team wanted to adopt GraphQL for all our APIs. The appeal was real — the frontend was doing multiple round trips for some screens.
>
> **T:** I thought it was the wrong call for most of what we had, and I was the one who had to say so.
>
> **A:** I made sure I wasn't just being conservative, so I looked at our actual endpoints: most were simple CRUD with a single resource, where GraphQL's flexibility bought nothing and cost us a resolver layer, a new caching story and a new set of failure modes. But one — the product catalogue — genuinely had the nested, variable-shape reads GraphQL is good at. So instead of arguing in the abstract, I put together a concrete comparison: what each approach would cost us in delivery time, and specifically that REST would ship about two weeks sooner for the same functionality. And I proposed the middle option rather than just opposing: REST for the internal CRUD APIs, GraphQL for the catalogue endpoint where it earned its place.
>
> **R:** That's what we did. We shipped on time and the catalogue endpoint got the benefit. Nobody had to be wrong.
>
> **R (reflection):** The thing I'd emphasise is that I changed the question from "GraphQL: yes or no" to "where does GraphQL pay for itself here". Technology arguments become identity arguments when they're framed as all-or-nothing, and they become engineering decisions when they're framed per-use-case. I also went and looked at the data first — having the actual endpoint breakdown meant the discussion was about evidence rather than preference.

**20-second version:** *"The team wanted GraphQL everywhere. I looked at our actual endpoints — most were simple CRUD where it bought nothing, but the product catalogue genuinely fit. So I reframed it from 'GraphQL yes or no' to 'where does it pay for itself', presented the delivery-time comparison, and we went REST for CRUD and GraphQL for the catalogue. Shipped on time."*

**Likely follow-up:** *"What if the decision had gone against you?"* — *"Then I'd commit to it properly. Disagreeing before the decision is my job; undermining it afterwards isn't. I'd want us to agree what would tell us it was wrong, so it's reviewable rather than permanent."* **That answer is worth memorising — "disagree and commit" is what senior interviewers are listening for.**

</details>

---

**B9 🔴 "Tell me about mentoring a junior developer."**
<details><summary>Full answer</summary>

> **S:** At Vkonnect a junior developer was struggling with async patterns in Node — callback nesting, unhandled promise rejections, and code that mostly worked but failed unpredictably under load.
>
> **T:** Nobody had assigned me to help, but I was reviewing their PRs and could see the same class of problem recurring. Fixing it in review comments wasn't working.
>
> **A:** The realisation was that they weren't bad at JavaScript — **nobody had ever explained the event loop to them**, so async behaviour looked arbitrary rather than deterministic. Comments on a PR can't fix a missing mental model. So I did two pair-programming sessions where I explained what actually happens: the single thread, the queues, why a promise resolves after the synchronous code finishes, why an un-awaited promise doesn't fail loudly. Then I wrote a short reference with the patterns they'd hit — parallel versus sequential awaits, error handling with async/await, the `forEach` trap — so they had something to return to when I wasn't there.
>
> **R:** Within about two weeks they independently shipped a feature with genuinely complex async flow — parallel API calls plus database queries — with correct error handling. `[Fill in: did the reference doc get used by others?]`
>
> **R (reflection):** What I took from it is to **diagnose the gap before teaching**. My instinct had been to correct the code; the actual problem was one level down. Ever since, when someone keeps making the same category of mistake, I assume it's a missing model rather than carelessness, and I ask them to explain what they think is happening — which is usually where the misconception is visible in ten seconds.

**20-second version:** *"A junior kept hitting the same async bugs. I realised the problem wasn't JavaScript, it was that nobody had explained the event loop — so async looked arbitrary to them. Two pairing sessions on the actual mechanics plus a short written reference, and within two weeks they shipped a feature with complex parallel async flow and correct error handling. The lesson was to diagnose the missing model rather than correct the code."*

**Coaching note:** the JD explicitly says "mentor junior developers", so this is a **targeted** question, not a generic one. Have it ready, and note the nice symmetry: your own weak area (§6.1) is the thing you taught someone else. That's worth mentioning if the conversation allows — it's honest and it's human.

</details>

---

**B10 🟠 "Tell me about a code review that changed an outcome."**
<details><summary>Full answer</summary>

> **S:** `[Choose one and fill it in. Two candidates:]`
> **Option A** — a PR where you caught something that would have failed in production (a missing `await`, an unbounded `Promise.all`, a query that would scan, a missing tenant filter).
> **Option B** — a PR where **someone caught something in *your* code** and you were wrong. This is the braver choice and it usually scores higher, because it demonstrates you take review seriously rather than performing seniority.
>
> **T:** `[Your role — reviewer or author.]`
>
> **A:** The frame that works regardless of which you choose: explain **what you noticed and why it mattered**, then **how you raised it** — because the "how" is what the question is really about. The approach I'd describe: comment on the *consequence*, not the style ("this will process the batch sequentially, so at 500 records this endpoint will time out" is actionable; "use Promise.all" is an instruction). Offer the reasoning so the author can disagree. And for anything non-trivial, take it to a call rather than a thread (§B1).
>
> **R:** `[The concrete outcome — the bug never reached production / the pattern got adopted / you changed your approach.]`
>
> **R (reflection):** Code review is the highest-leverage teaching moment in a team, and it's also where the most unnecessary friction is created. I try to distinguish clearly between "this is broken", "this will hurt us later", and "this is my preference" — and to say which one I'm doing, because an unlabelled preference reads as a requirement.

**⚠️ Fill this one in properly** — it's the weakest-populated story in the bank, and the JD names code review explicitly.

</details>

---

**B11 🟠 "Tell me about ambiguous requirements."**
<details><summary>Full answer</summary>

> **S:** At EY, Risk.ai was an AI-powered compliance assessment platform, and when I joined the work the requirement was effectively "use AI to help analysts assess client risk". There was no precedent inside the team for what good looked like, and the underlying model technology was changing underneath us — we later re-architected from GPT-4 to GPT-5.1.
>
> **T:** I was responsible for the prompt infrastructure and the agent workflow — turning an aspiration into something that produced trustworthy output in a regulated context.
>
> **A:** I resolved the ambiguity by making it measurable before making it good. I built an **evaluation framework** with labelled test cases first, so "is this working?" had an answer that wasn't someone's opinion. Then the pieces: prompt templates with variable injection per risk category, a tool-calling framework so agents could query the compliance database and calculate scores instead of hallucinating them, a RAG pipeline over the regulatory documents, output validation with schemas so the result was structured and checkable rather than prose, and audit logging of every agent decision and tool call — because in a regulated context, "why did it say that" is a requirement, not a feature.
>
> **R:** Agent-generated assessments reached roughly `[90%]` agreement with human analysts, and the processing time for a client risk report went from about `[45 minutes]` manual to `[5 minutes]` of agent work plus review. The audit trail satisfied the compliance requirement.
>
> **R (reflection):** The general lesson, which I've applied since outside AI: when requirements are vague, **build the measurement before the thing**. Once there's an eval harness or a metric, the arguments about "is this good enough" become empirical and the requirement writes itself. And the re-architecture across model versions was only survivable because the evals existed — we could tell whether the new model was actually better rather than guessing.

**20-second version:** *"Risk.ai started as 'use AI to assess client risk' with no precedent. I built the evaluation framework with labelled cases first, so 'is this working' had a real answer, then the prompt infrastructure, tool-calling, RAG and audit logging. Got to ~90% agreement with human analysts and 45 minutes down to 5. The lesson: when requirements are vague, build the measurement before the thing."*

</details>

---

**B12 🔴 "Tell me about a failure and what you changed."**
<details><summary>Answer — ⚠️ YOU MUST FILL THIS ONE IN</summary>

> ⚠️ **This is the gap in your story bank and it is the highest-risk question in the round.** Every senior candidate is asked it, and an unprepared answer defaults to either a fake weakness ("I work too hard") or a real one with no reflection attached. Both fail.

**What makes a good failure story:**

| Must have | Must not have |
|---|---|
| A real cost — time, money, trust, an outage | "It turned out fine anyway" |
| **You** responsible for a decision, not a victim of one | Blaming a colleague, a manager or a client |
| A specific, concrete change you made afterwards | A vague "I learned to communicate better" |
| Recent enough to be relevant, old enough to be resolved | Something so bad it raises a hiring concern |

**Candidate shapes from your own history — pick one and write it out properly:**

1. **The "it's just flaky" delay (B4).** You could frame this as a failure: the intermittent errors were known and tolerated for a while before someone owned them. If *you* were one of the people who let it sit, that's an honest and quite strong story — the change being "I now treat intermittent as a real bug, not noise."
2. **The 245+ Lambda estate.** If the operational sprawl caused real pain — deploy times, monitoring gaps, functions nobody owned — that's a genuine "the decision was right and I under-weighted a cost" story, which is a *sophisticated* failure story.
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

### 12.4 The 5-minute daily STAR drill (for Gemini Live)

**Paste this into Gemini Live and run it every day until the interview:**

> *You are a behavioural interviewer at a large US engineering company. Ask me ONE behavioural question at a time from this list, in random order: a difficult coworker · a challenge on a team project · working with diverse teams · a production incident you owned · improving performance or cost · fixing security issues · a complex migration · disagreeing with a technical decision · mentoring a junior · a code review that mattered · ambiguous requirements · a failure and what changed.*
>
> *After I answer, score me 1–5 on each of: **Structure** (did I follow Situation-Task-Action-Result-Reflection?), **Specificity** (did I use "I" and give concrete technical detail?), **Result** (did I quantify?), **Reflection** (did I say what I'd do differently?), and **Length** (was it 60–120 seconds?).*
>
> *Then tell me the ONE thing that would most improve the answer. Then ask ONE probing follow-up, the kind a real interviewer would use to test whether I actually did the work. Then move to the next question. Do not give me a model answer unless I ask for one.*

**Rules for yourself:** answer **out loud**, standing up, with a timer. Don't read from this file. The goal is not memorisation — a memorised answer sounds memorised — it's that the *structure* becomes automatic so you can improvise within it.

---

## 13. Vendor / HR round (PruTech)

> **Why this matters:** this round is not about technical depth — it's about whether you're low-friction to place. A vendor recruiter is assessing: will this person clear the client bar, accept the terms, start on time, and stay. Crisp answers here get you to the client fast. **Est. study time: 30 minutes, once.**

| Question | Your answer |
|---|---|
| **Notice period / availability** | *"I'm an **immediate joiner** — I can start as soon as paperwork allows."* **Lead with this unprompted.** It's your strongest non-technical asset in a staffing conversation and it genuinely moves you up a shortlist |
| **Current location / work mode** | *"Pune. I'm set up for remote and comfortable with a hybrid or onsite arrangement if the engagement needs it — what's the expectation?"* `[Adjust to your actual willingness — don't agree to relocation you won't do]` |
| **US time-zone overlap** | *"I'll take a hard overlap through the start of the US Central day — roughly 6:30 to 9:30 p.m. IST covers their morning. Beyond that I'd rather be genuinely async with written end-of-day updates than pretend to be online."* (§2.5) |
| **Contract type and duration** | Ask, don't assume: *"Is this a contract engagement, and what's the initial duration and typical extension pattern?"* Then: *"Is there a conversion path?"* — **once**, here, not in the client round |
| **Expected compensation** | `[FILL IN BEFORE THE CALL — see the script below]` |
| **Why are you looking to move?** | *"I'm looking for deeper AWS ownership on a product at larger scale. My last few years have been Node plus AWS serverless and I want more of the architecture side, not less."* **Forward-looking, never negative about a past employer** |
| **Have you interviewed elsewhere recently?** | Be honest and non-specific: *"I have a couple of processes running in parallel, nothing at offer stage yet."* This is leverage stated calmly, and it's also a reason for them to move fast |
| **Background verification / documents** | *"Happy to provide whatever's needed — `[payslips, offer letters, relieving letters, PAN/Aadhaar, education documents]`. Everything's in order."* Have them in one folder before the call |
| **Why PruTech?** | §3.2 |
| **Any gaps in employment?** | `[If applicable, one factual sentence, no apology, then move forward.]` |

**The compensation script** — the part people fumble:

> *"My expectation is `[X]` per `[annum / month / hour]`, and I'm flexible depending on the overall structure — the engagement length and the work matter to me as well as the rate. What range has the client budgeted for this role?"*

**Rules:** know your number before the call and say it without hesitating. Give a **number or a narrow range**, not a wide one (a wide range means they hear the bottom). If they push for a number before telling you theirs, it's usually best to name yours rather than deflect twice — deflecting twice reads as uncertainty in a staffing conversation. And if your current compensation is asked, in a contract conversation it's fair to redirect: *"I'd rather anchor on the value of this engagement — my expectation is X."*

**Red flags to avoid in this round:**

| Don't | Why |
|---|---|
| Sound uncertain about your start date | It's the one thing that makes a vendor's life easy; uncertainty here costs you the shortlist |
| Criticise a previous employer or client | The recruiter is also assessing "will this person be difficult on the engagement" |
| Oversell a skill the client will test | ECS/Kinesis/Terraform get probed in the client round. A gap caught by the client after the vendor vouched for you damages both of you |
| Ask about conversion/perm more than once | Signals you don't really want the contract |
| Give a wide salary range | They will hear the bottom of it |
| Over-explain | Vendor screens reward crisp. Answer, stop, let them lead |

---

## 14. Questions to ask

> Have **three** ready for each round and ask **two**. Questions signal what you care about — pick ones whose answers would actually change how you'd work.

### 14.1 For PruTech (vendor)

1. *"What's the engagement model — am I contracting through PruTech into John Deere's team, and who do I report to day to day?"*
2. *"What's the initial contract length, and what's the typical extension pattern on this account?"*
3. *"What does the interview loop look like — how many client rounds, and what does each focus on?"* ← **Ask this early; it's what makes the rest of your prep targeted.**
4. *"Is there a conversion path to permanent, and has that happened on this account?"*
5. *"What's the onboarding like — laptop, AWS access, how long before I'm committing code?"*

### 14.2 For John Deere (client)

1. *"Which team and product area is this — is it closer to the machine-data ingestion side or the operator-facing applications?"* ← **The single best opener.** It shows you understand there's a difference, and the answer retargets everything else you ask.
2. *"What does the AWS estate look like for this team — serverless-first, containers, or a mix? And what are you using for infrastructure as code?"* ← Tells you whether to lead with Lambda or with ECS, and whether your CloudFormation depth is an asset or a translation job.
3. *"What does the deploy process look like, and is the team on call for what it builds?"* ← Ownership culture in one question.
4. *"What would success look like for this role at 30, 60 and 90 days?"* ← Classic, and it genuinely tells you whether they've thought about the role.
5. *"What's the biggest technical challenge the team is dealing with right now?"* ← The best question in any interview. You'll learn more from the answer than from the entire job description.
6. *"How does the team handle code review and testing — what's the bar for merging?"*
7. *"How does the team work with `[US / other]` colleagues — what's the meeting cadence and how much is async?"* ← Shows you've thought practically about distributed work rather than assuming it's someone else's problem.
8. *"For someone coming in on a contract basis, how does growth work — is there scope to take on design ownership, or is it more execution-focused?"*

**Two to avoid:** anything about salary or holidays in a *client* technical round (that's the vendor's conversation), and anything whose answer is on the company's website.

---

## 15. Mock interviews & drills

> **Why this matters:** you know more than you can currently deliver under time pressure. These three mocks convert knowledge into performance. Run each once with a real timer. **Est. study time: 3 hours.**

### 15.1 Mock A — 45-minute AWS + Node technical round

**Setup:** timer visible, camera on, stand or sit as you would in the real thing, answer **out loud**. Score yourself with the rubric at the end.

| Minutes | What happens | Questions (from this file) | What "good" looks like |
|---|---|---|---|
| 0–3 | Intro | "Tell me about yourself" | §3.1 60-second version, AWS in the first sentence |
| 3–8 | Project warm-up | "Walk me through the system you're proudest of" | UTEC OpenSearch (§3.5). Constraint first, then design, then a trade-off |
| 8–18 | **AWS core** | §4.2 Q9 (cold start) → §4.2 Q11 (partial batch) → §4.4 Q37 (at-least-once + backpressure) | Every answer reaches trade-off and failure mode, not just mechanism |
| 18–26 | **Data** | §4.5 Q43 (model these access patterns) → §4.5 Q44 (query vs scan) → §4.5 Q45 (hot partition) | You write the key schema down. You say "sparse index" |
| 26–32 | **Node depth** | §6.1 (event loop phases) → puzzle 4 or 12 → §6.2 (CPU-bound in Lambda) | Phase names, `nextTick` vs microtask, the >1.8 GB vCPU nuance |
| 32–40 | **Troubleshooting** | §4.16 D5 (RDS connections) or D7 (VPC timeout) | **Name three specific metrics or queries** before any hypothesis |
| 40–45 | Your questions | §14.2 Q1, Q5 | Ask two, listen to the answers, react to them |

**Rubric — score 1–5 on each; anything under 3 is this week's study list:**

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| **Correctness** | Wrong or stale facts stated confidently | Right, with some 📌 uncertainty flagged honestly | Right, precise, distinguishes what's certain from what needs checking |
| **Depth** | Definitions only | Mechanism explained | Mechanism + trade-off + failure mode + what you'd monitor |
| **Structure** | Rambles, no shape | Answers the question | 30-second answer, then depth on the probe |
| **Evidence** | Generic | Mentions a project | Names the project, the decision, and what it cost |
| **Honesty** | Bluffs | Says "I don't know" | Says "I haven't run X — here's what I know and where my confidence ends" |
| **Communication** | Too long / too short | Clear | Concise, signposted, invites the follow-up |

### 15.2 Mock B — 60-minute system design, with interruptions

**Design:** §5.2 (telemetry + fleet dashboard) or §5.4 (fault alerting). Use §5.1's framework and **say the phase names out loud**.

| Minutes | Phase | **Interviewer interruptions to simulate** |
|---|---|---|
| 0–5 | Clarify | *"Assume 300,000 machines. Why does that number change anything?"* |
| 5–10 | Estimate | *"Do the arithmetic out loud. How many shards?"* |
| 10–17 | API + data model | *"Why DynamoDB and not Postgres? Convince me."* |
| 17–25 | High-level design | *"Walk one reading through the whole system."* |
| 25–45 | Deep dives | **Curveball 1:** *"A machine has been offline for a week and dumps 10,000 readings."* · **Curveball 2:** *"5% of readings never appear in the dashboard. Debug it."* · **Curveball 3:** *"Drop Kinesis. It's not available to you. Now what?"* |
| 45–52 | Ops reality | *"What's your biggest cost line? What do you alarm on?"* |
| 52–60 | Trade-offs + 10× | *"What breaks first at 10×?"* and *"What would you do differently if you started again?"* |

**Two more curveballs to have answers for:**
- *"What if the product needs sub-second freshness instead of seconds?"* — Push more onto the WebSocket path, shorten the OpenSearch refresh interval (at an indexing cost), and be honest that end-to-end sub-second across a cellular link is constrained by the network, not the architecture.
- *"How would this change if you used IoT Core?"* — §5.2's 10× section. Having this answer ready is a differentiator.

**Rubric:** structure (did you follow the phases?) · estimates (did you actually do arithmetic?) · depth (two or three genuinely deep dives, not eight shallow ones?) · failure modes (did you get to them before the interviewer asked?) · trade-offs (did you name what you gave up?) · **adaptability (did the curveball derail you, or did you reason through it?)** — that last one is the real test.

### 15.3 Mock C — 30-minute behavioural panel, two interviewers

**Setup:** two interviewers means you must address both. On video, do it verbally: *"To the second part of that…"*, *"[Name], to your earlier point…"*. Have Gemini play both.

| Minutes | Question | From |
|---|---|---|
| 0–3 | "Tell me about yourself" | §3.1 |
| 3–8 | "Tell me about a challenge on a team project" | §12.3 B2 |
| 8–13 | "Tell me about a difficult coworker" | §12.3 B1 |
| 13–18 | "How do you work with diverse teams?" | §12.3 B3 |
| 18–23 | "Tell me about a failure and what you changed" | §12.3 B12 ⚠️ **fill this in first** |
| 23–27 | "Tell me about mentoring someone" | §12.3 B9 |
| 27–30 | Your questions | §14.2 |

**STAR scoring per answer (1–5):** Structure · Specificity ("I" and technical detail) · Result (quantified) · Reflection (what you'd do differently) · Length (60–120 s).
**Pass bar: average ≥ 4 with no single answer below 3.** If any answer scores 2, that story needs rewriting, not more rehearsal.

### 15.4 Gemini Live pack

**Paste this to start the session:**

> *You are a senior software engineer at John Deere interviewing me for a Full Stack Developer role — Node.js and AWS, 5+ years, contract through a staffing vendor. The role is AWS-heavy: Lambda, ECS/EKS, S3, RDS, DynamoDB, API Gateway, IAM and CloudWatch are all named in the requirements, and John Deere publicly builds on AWS using DynamoDB, Kinesis, OpenSearch Service and S3.*
>
> ***Rules:***
> *1. Ask me ONE question at a time and WAIT for my spoken answer. Never ask two at once.*
> *2. After each answer, score me 1–5 on **technical accuracy**, **structure** (did I give a short answer then depth?), and **seniority signal** (did I cover trade-offs, failure modes and what I'd monitor — or did I stop at the definition?).*
> *3. Then give me a brief model answer — what a strong senior candidate would have said — highlighting only what I MISSED.*
> *4. Then ask ONE probing follow-up before moving on. Probe hardest when my answer sounds rehearsed.*
> *5. Weight your questions: 50% AWS, 20% Node.js internals, 15% system design, 15% behavioural.*
> *6. If I say "I haven't used that in production", do NOT let me off — ask me to reason from what I do know, then tell me whether the reasoning held up.*
> *7. Be direct. If an answer is weak, say so plainly. I am preparing, not looking for encouragement.*
>
> *Start with your first question.*

**50 rapid-fire questions — answer each in ≤2 sentences, out loud, no notes.** Aim for 20 minutes for all 50.

*AWS — Lambda & compute (1–10)*
1. What causes a Lambda cold start? 2. Reserved vs provisioned concurrency? 3. What happens when a Lambda is throttled synchronously? 4. Lambda sync vs async retry behaviour? 5. How do you make a Lambda idempotent? 6. What survives between invocations? 7. Why does memory affect Lambda cost? 8. When do you put a Lambda in a VPC? 9. Lambda alias — what's it for? 10. When would you pick Fargate over Lambda?

*AWS — messaging & events (11–18)*
11. SQS standard vs FIFO? 12. How do you size a visibility timeout? 13. What is `ReportBatchItemFailures`? 14. SNS vs EventBridge? 15. What's a Kinesis partition key for? 16. What does rising iterator age mean? 17. Step Functions Standard vs Express? 18. What does at-least-once delivery force you to do?

*AWS — data (19–28)*
19. Query vs Scan? 20. Why doesn't a filter expression save money? 21. What is a hot partition? 22. GSI vs LSI? 23. DynamoDB on-demand vs provisioned? 24. What's a sparse index? 25. How do you paginate DynamoDB? 26. What's the item size limit and what do you do about it? 27. Lambda plus RDS — what breaks? 28. What does RDS Proxy solve?

*AWS — S3, security, network (29–38)*
29. S3 consistency model today? 30. How do you upload a 2 GB file? 31. Presigned URL vs presigned POST? 32. Three causes of S3 AccessDenied? 33. IAM evaluation — who wins? 34. Lambda execution role vs ECS task role? 35. Gateway vs interface VPC endpoint? 36. Security group vs NACL? 37. What's OAC for? 38. Secrets Manager vs Parameter Store?

*AWS — ops, IaC, cost (39–44)*
39. What would you alarm on for a serverless API? 40. What's `@initDuration`? 41. Why are CloudFormation exports a trap? 42. How does GitHub Actions authenticate to AWS without keys? 43. Name three things that double an AWS bill. 44. What is full jitter and why does it matter?

*Node.js (45–50)*
45. Name the event loop phases. 46. `nextTick` vs promise microtask? 47. `setImmediate` vs `setTimeout(0)` — when is it deterministic? 48. What uses the libuv thread pool? 49. How do you handle CPU-bound work in Node? 50. What's wrong with `forEach` and an async callback?

**How to use them:** three passes. Pass 1 — say every answer out loud, note which ones you fumble. Pass 2 — restudy only the fumbles. Pass 3 — all 50 again, timed. **If you can do all 50 cleanly in 20 minutes, you are ready for the technical round.**

### 15.5 NotebookLM pack

**Add this file as a source and use this customisation for the audio overview:**

> *Focus on three things and skip everything else.*
>
> *First, **AWS trade-offs**: for each major service decision in the document — Lambda versus Fargate, SQS versus Kinesis versus EventBridge, DynamoDB versus a relational database, CloudFormation versus CDK versus Terraform — explain what each option buys you, what it costs you, and the specific failure mode that makes you regret the wrong choice. Do not define the services; assume the listener knows what they are. Spend time on the reasoning.*
>
> *Second, **Node.js event loop internals**: the phases in order, how the `process.nextTick` queue and the promise microtask queue are drained between callbacks, why `setImmediate` beats `setTimeout(0)` inside an I/O callback but is a race in the main module, what uses the libuv thread pool, and what it means that a Lambda execution environment is frozen rather than idle between invocations. Use the output-prediction puzzles as worked examples, reading out the code and then the ordering step by step.*
>
> *Third, the **STAR stories**: read each behavioural answer in full, then state its structure explicitly — here is the situation, here is the task, here is the action, here is the result, here is the reflection — so I internalise the shape rather than the words.*
>
> *Tone: two experienced engineers talking, direct and specific. Prefer concrete numbers and named failure modes over general principles. Where the document marks something "📌 Verify", say so out loud — I need to remember those are unverified.*

**When to listen:** the AWS trade-offs section on a commute; the event loop section twice, because ordering rules stick better through repetition; the STAR section the day before the behavioural round.

---

## 16. Cheat sheets

> **Print §16.1 and §16.2.** They're the night-before and the five-minutes-before material.

### 16.1 AWS numbers and limits

> ⚠️ **Every row is 📌 Verify.** These are from training data, not a live doc fetch on 2026-09-19. AWS changes quotas regularly. **Re-check anything you intend to state as a fact**, and in the interview prefer *"that's a soft limit around N — I'd check the current value"* over a confident wrong number.

| Service | Limit | Value 📌 | Why it matters |
|---|---|---|---|
| **Lambda** | Max timeout | 15 minutes | The boundary that sends you to Fargate or Step Functions |
| | Memory | 128 MB – 10,240 MB | The only performance dial; CPU scales with it |
| | >1 vCPU at roughly | ~1.8 GB | Below this, `worker_threads` don't help |
| | Payload — sync | **6 MB** request *and* response | Why large files go via S3 |
| | Payload — async | **256 KB** | Catches people who only remember 6 MB |
| | Deployment package | 50 MB zipped / **250 MB unzipped**; 10 GB container image | Bundle, don't ship `node_modules` |
| | `/tmp` | 512 MB, configurable to 10 GB | Scratch space for file processing |
| | Default concurrency | **1,000 per region**, raisable | The first quota you'll hit |
| | Scaling rate | **+1,000 concurrency per 10 s, per function** | ⚠️ **Replaced the old burst model — most-often-stale fact** |
| | Env var size | 4 KB total | Store secret *references*, not values |
| **SQS** | Message size | **256 KB** | Larger → S3 pointer pattern |
| | Retention | 4 days default, **14 days max** | Set DLQs to 14 |
| | Visibility timeout | 30 s default, **12 h max** | Size at ≥6× the Lambda timeout |
| | Long polling | up to 20 s | Cuts empty receives and cost |
| | FIFO throughput | 300/s per API, 3,000/s batched; high-throughput mode far higher | Ordering costs throughput |
| **SNS** | Message size | 256 KB | Same pointer pattern |
| **Kinesis** | Shard write | **1 MB/s or 1,000 records/s** | Determines shard count |
| | Shard read | **2 MB/s shared**; EFO 2 MB/s **per consumer** | Why a 4th consumer starves the others |
| | Retention | 24 h default, up to **365 days** | Replay window |
| **DynamoDB** | Item size | **400 KB** | S3 pointer above it |
| | Query page | **1 MB** | Always paginate on `LastEvaluatedKey` |
| | Transaction | **100 items / 4 MB** | Costs 2× capacity |
| | BatchWrite / BatchGet | 25 / 100 items, 16 MB | Batch, but handle unprocessed items |
| | GSIs per table | 20 default, raisable | More than that → wrong store |
| | LSI item collection | **10 GB** per partition key | The reason LSIs are risky |
| | 1 WCU / 1 RCU | 1 KB write/s ; 4 KB strong read/s (or 2 eventual) | The capacity arithmetic |
| **S3** | Max object | 5 TB (multipart required >5 GB) | |
| | Multipart part | 5 MB min (except last), 5 GB max, **10,000 parts** | |
| | Request rate | **3,500 write / 5,500 read per second per prefix** | Prefix design at scale |
| | Consistency | **Strong read-after-write, all operations** | Since Dec 2020 |
| **API Gateway** | Integration timeout | **29 s** (raisable for regional REST 📌); HTTP API ~30 s max | Forces the async pattern |
| | Payload | ~10 MB (REST) | Presigned URLs for anything bigger |
| **Step Functions** | Standard duration | 1 year | |
| | Express duration | **5 minutes** | |
| | Distributed Map | up to 10,000 parallel child executions | |
| **STS** | `AssumeRole` session | 1 h default, up to 12 h; **role chaining capped at 1 h** | |
| **CloudWatch Logs** | Retention default | **Never expire** | A compounding bill — set it on every log group |

### 16.2 Old answer → current answer

> **The fastest way to sound out of date is to confidently give a 2019 answer.** These are the ones interviewers still ask because they still catch people.

| Topic | ❌ Old answer | ✅ Current answer |
|---|---|---|
| **S3 consistency** | Eventually consistent for overwrites and deletes | **Strong read-after-write for all operations** (Dec 2020) |
| **S3 key design** | Randomise the prefix for throughput | Obsolete — S3 auto-partitions; 3,500/5,500 per prefix 📌 |
| **S3 defaults** | Remember to block public access and enable encryption | **Both on by default** for new buckets (2023); **ACLs disabled by default** 📌 |
| **Lambda scaling** | 500–3,000 burst, then +500/min | **+1,000 concurrency per 10 s, per function**, independent 📌 |
| **Lambda in a VPC** | Adds ~10 s to cold starts | Fixed by Hyperplane ENIs (2019); overhead now small |
| **Lambda keep-alive** | Set `AWS_NODEJS_CONNECTION_REUSE_ENABLED=1` | SDK **v2** fix; v3 keeps connections alive by default 📌 |
| **Lambda warming** | Ping it every 5 minutes | **Provisioned concurrency** |
| **API Gateway timeout** | Hard 29 s, nothing you can do | 📌 Raisable for regional REST via quota; HTTP API still ~30 s |
| **CloudFront + S3** | Use an Origin Access Identity | **Origin Access Control (OAC)** — OAI is legacy |
| **Terraform state locking** | You need a DynamoDB lock table | **S3 native locking** (`use_lockfile`) in Terraform 1.10+ 📌 |
| **Cron on AWS** | CloudWatch Events rule | **EventBridge Scheduler** |
| **EKS pod IAM** | Node instance profile | **IRSA**, or **EKS Pod Identity** 📌 |
| **SQS FIFO ceiling** | 300 TPS, full stop | High-throughput FIFO is much higher 📌 |
| **Glue between services** | Write a Lambda | **EventBridge Pipes** for simple glue |
| **DynamoDB → OpenSearch** | Always needs a Lambda | 📌 **Zero-ETL integration** exists — verify before proposing |
| **SnapStart** | Fixes all cold starts | 📌 **Verify runtime support.** Do **not** claim Node.js support unchecked |

### 16.3 Event loop ordering — one-pager

```
SYNCHRONOUS CODE
      ↓
[drain process.nextTick queue COMPLETELY]   ← including ticks queued by ticks
      ↓
[drain promise microtask queue COMPLETELY]  ← including microtasks queued by microtasks
      ↓
┌─────────────────────────────────────────┐
│  timers        setTimeout / setInterval │
│  pending       deferred system callbacks│
│  idle/prepare  internal                 │
│  poll          I/O callbacks (BLOCKS)   │
│  check         setImmediate             │
│  close         'close' handlers         │
└─────────────────────────────────────────┘
   ↑ after EVERY callback in EVERY phase: drain nextTick, then microtasks
```

| Rule | Memorise |
|---|---|
| `nextTick` vs promises | **nextTick always first**, and both drain fully |
| Starvation | A recursive `nextTick` **blocks the loop forever**; `setImmediate` yields |
| `setImmediate` vs `setTimeout(0)` | **Main module: a race.** Inside an I/O callback: **immediate always wins** |
| `await` | Suspends and queues the continuation as a **microtask**; the body runs synchronously up to the first `await` |
| `forEach(async …)` | **Does not wait.** Use `for...of` + `await` or `Promise.all(map(…))` |
| Thread pool | `fs`, `dns.lookup`, `zlib`, heavy `crypto`. **Not** TCP/HTTP — those use OS async I/O |
| Thread pool size | **4** by default (`UV_THREADPOOL_SIZE`) 📌 |
| Blocking | A 500 ms synchronous loop delays **every** concurrent request by up to 500 ms |
| Measuring | `perf_hooks.monitorEventLoopDelay()` — watch the **p99** |

### 16.4 HTTP status codes & API design

| Code | Means | Use it when |
|---|---|---|
| **200** | OK | Successful GET/PUT/PATCH |
| **201** | Created | POST created a resource — include `Location` |
| **202** | Accepted | Work queued, not done — include a status URL (§4.3 Q24) |
| **204** | No Content | Successful DELETE, or a PUT with nothing to return |
| **304** | Not Modified | Response to `If-None-Match` — free bandwidth |
| **400** | Bad Request | Malformed — can't even parse it |
| **401** | Unauthorized | **Not authenticated** (the name is historically wrong) |
| **403** | Forbidden | Authenticated but not allowed — **but return 404 for another tenant's resource** (§5.5) |
| **404** | Not Found | Doesn't exist, or you may not know it exists |
| **409** | Conflict | Version conflict, or an idempotency key still in progress |
| **410** | Gone | Deprecated endpoint removed — kinder than 404 for integrators |
| **412** | Precondition Failed | `If-Match` failed — optimistic concurrency |
| **422** | Unprocessable | Parsed fine, semantically invalid — **the validation-failure code** |
| **429** | Too Many Requests | Throttled — **always include `Retry-After`** |
| **500** | Internal Error | Your bug. Never leak a stack trace |
| **502** | Bad Gateway | **Integration returned something malformed** — your Lambda (§4.16 D4) |
| **503** | Service Unavailable | Temporarily down — `Retry-After` |
| **504** | Gateway Timeout | **Integration exceeded the timeout** |

**API design one-liners:** plural nouns for collections · nest only one level deep · cursor pagination, never offset · cap `limit` server-side · version in the path for partner APIs · `Idempotency-Key` on unsafe methods · RFC 9457 `application/problem+json` for errors with a stable machine-readable `code` · `ETag`/`If-None-Match` on collections · never return `200 {"success": false}`.

### 16.5 SDK v3 snippets

```ts
// ── DynamoDB: get / put / query ───────────────────────────────────────────
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, GetCommand, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

await ddb.send(new GetCommand({ TableName: T, Key: { pk: 'MACHINE#1', sk: 'META' } }));

await ddb.send(new PutCommand({
  TableName: T, Item: { pk: 'MACHINE#1', sk: 'META', status: 'RUNNING' },
  ConditionExpression: 'attribute_not_exists(pk)',          // create-if-absent
}));

await ddb.send(new QueryCommand({
  TableName: T,
  KeyConditionExpression: 'pk = :pk AND begins_with(sk, :prefix)',
  ExpressionAttributeValues: { ':pk': 'MACHINE#1', ':prefix': 'READING#' },
  ScanIndexForward: false, Limit: 25,
}));

// ── SQS: send / receive ───────────────────────────────────────────────────
import { SQSClient, SendMessageCommand, ReceiveMessageCommand } from '@aws-sdk/client-sqs';
const sqs = new SQSClient({});
await sqs.send(new SendMessageCommand({
  QueueUrl: Q, MessageBody: JSON.stringify(payload),
  MessageAttributes: { correlationId: { DataType: 'String', StringValue: cid } },
}));
await sqs.send(new ReceiveMessageCommand({
  QueueUrl: Q, MaxNumberOfMessages: 10, WaitTimeSeconds: 20,   // long polling
}));

// ── S3: presigned PUT ─────────────────────────────────────────────────────
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
const url = await getSignedUrl(new S3Client({}),
  new PutObjectCommand({ Bucket: B, Key: k, ContentType: 'application/json' }),
  { expiresIn: 300 });

// ── EventBridge: PutEvents ────────────────────────────────────────────────
import { EventBridgeClient, PutEventsCommand } from '@aws-sdk/client-eventbridge';
await new EventBridgeClient({}).send(new PutEventsCommand({
  Entries: [{
    EventBusName: 'platform',
    Source: 'telemetry.ingest',
    DetailType: 'machine.fault.detected.v1',
    Detail: JSON.stringify({ machineId, code, severity, occurredAt }),
  }],
}));
// NOTE: PutEvents returns 200 with FailedEntryCount — ALWAYS check it, like the bulk API.
```

### 16.6 Phrases that signal seniority vs phrases to avoid

| ✅ Say | ❌ Avoid |
|---|---|
| *"The trade-off is X versus Y; I'd take X because…"* | *"X is better."* |
| *"That's at-least-once, so the consumer has to be idempotent."* | *"We'd make sure it only happens once."* |
| *"What breaks first at 10× is…"* | *"It scales horizontally."* |
| *"I'd alarm on backlog **age**, not depth."* | *"We'd monitor it."* |
| *"I haven't run that in production — here's what I know and where my confidence ends."* | Bluffing, then being found out three questions later |
| *"That's a soft limit; I'd check the current value."* | A confidently wrong number |
| *"Before I design, what's the failure we most want to avoid?"* | Drawing boxes immediately |
| *"I'd expect to be slow for about two weeks on Terraform, specifically around state."* | *"I can pick it up quickly."* |
| *"I didn't rewrite it — I migrated endpoint by endpoint."* | *"We rewrote the whole thing."* |
| *"Filter expressions don't reduce what you pay."* | *"I'd add a filter to make it faster."* |
| *"Let me do the arithmetic out loud."* | *"It'd be a lot of data."* |
| *"Disagreeing before the decision is my job; undermining it afterwards isn't."* | *"They didn't listen to me."* |

---

## 17. Study plan

### 17.1 Three-day crash plan

> **Use this if the interview is this week.** Ordered by JD weight × your gaps. Skip nothing in **bold**.

**Day 1 — AWS core (6 h)**
- [ ] (30 m) §1 Role decoder + §1.3 self-rating grid — adjust it honestly
- [ ] (20 m) §3.1 "Tell me about yourself" — write your version, say it aloud 5 times
- [ ] (2 h) **§4.2 Lambda + §4.4 Messaging** — all P0, out loud
- [ ] (1 h 30 m) **§4.5 DynamoDB** — all P0 + §8.3 modelling exercise on paper
- [ ] (45 m) §4.1 IAM P0 + §4.6 S3 P0
- [ ] (45 m) **§4.16 drills D1–D5** — say the first three checks aloud for each
- [ ] (20 m) §15.4 rapid-fire Q1–Q28

**Day 2 — Design + Node (6 h)**
- [ ] (30 m) §5.1 framework — memorise the seven phases
- [ ] (2 h) **§5.2 Design 1** — do it on paper cold, *then* read. Do the arithmetic yourself
- [ ] (1 h) §5.4 Design 3 skim + §5.6 lightning designs
- [ ] (1 h 30 m) **§6.1 event loop + all 12 puzzles** — write predictions before checking
- [ ] (30 m) §6.2 CPU-bound + §6.3 async pitfalls
- [ ] (30 m) §4.16 drills D6–D12
- [ ] (20 m) §15.4 rapid-fire Q29–Q50

**Day 3 — Behavioural, gaps, rehearsal (5 h)**
- [ ] (1 h) **§12.3 — write B12 (the failure story). Do not skip this.** Then B1, B2, B3
- [ ] (45 m) §12.4 STAR drill in Gemini Live, out loud
- [ ] (45 m) §3.4 gap bridges — say each one aloud until it's calm, not defensive
- [ ] (30 m) §2.2–§2.3 Deere context + the five values mapped to your stories
- [ ] (30 m) §10.4 core Java quick answers + §10.6 positioning script
- [ ] (45 m) §11.4 — the live API task, at least the design and the validation layer
- [ ] (30 m) §13 vendor answers + **decide your compensation number**
- [ ] (15 m) §14 questions to ask — pick your two per round

### 17.2 Seven-day plan

| Day | Focus | Blocks |
|---|---|---|
| **1** | AWS compute + events | - [ ] §4.2 Lambda (all) · - [ ] §4.4 Messaging (all) · - [ ] §4.3 API Gateway P0 · - [ ] Rapid-fire 1–18 |
| **2** | AWS data | - [ ] §4.5 DynamoDB (all) · - [ ] §4.6 S3 (all) · - [ ] §8.3 modelling exercise · - [ ] §4.9 OpenSearch + rehearse the UTEC story in 90 s **and** 5 min |
| **3** | 🎯 **Gaps** | - [ ] **Lab (b) Kinesis** (2 h — highest ROI in this file) · - [ ] §4.4 Q35 · - [ ] §4.8 Containers · - [ ] §4.7 RDS · - [ ] rewrite the §3.4 Kinesis bridge with what you observed |
| **4** | System design | - [ ] §5.1 framework · - [ ] §5.2 cold, then read · - [ ] §5.3 · - [ ] §5.5 · - [ ] **Mock B (60 min, timed, with curveballs)** |
| **5** | Node + coding | - [ ] §6.1 + 12 puzzles · - [ ] §6.3–§6.5 · - [ ] §11.2 problems P1–P5 · - [ ] §11.3 utilities U1, U2, U8 · - [ ] §11.4 live API task, timed |
| **6** | Behavioural + ops | - [ ] **Write B12** · - [ ] §12.3 all twelve, out loud · - [ ] §12.4 drill · - [ ] §4.11 observability + the 5 Insights queries · - [ ] §4.12 IaC · - [ ] §4.16 all 12 drills · - [ ] **Mock C (30 min)** |
| **7** | Integrate + rehearse | - [ ] **Mock A (45 min, timed)** · - [ ] §16 cheat sheets · - [ ] §15.4 all 50 rapid-fire in 20 min · - [ ] §7 React skim + §9 Docker/K8s skim · - [ ] §10 Java floor · - [ ] §13 + §14 · - [ ] §17.3 checklist |

### 17.3 T-24h checklist

- [ ] **Confirm the loop with PruTech** — how many rounds, who, how long, what platform (§14.1 Q3)
- [ ] **Compensation number decided** and said out loud once (§13)
- [ ] **B12 failure story written and rehearsed** ⚠️
- [ ] TMAY 60-second version rehearsed 5× out loud, timed
- [ ] All seven STAR stories: can you name which question each answers, in 10 seconds?
- [ ] §3.4 gap bridges rehearsed — Kinesis, ECS, RDS, Terraform, Java
- [ ] §16 cheat sheets read once; the old-vs-current table read **twice**
- [ ] Two questions chosen per round (§14)
- [ ] 📌-tagged facts you plan to *state*: verified against AWS docs, or reworded to "around N, I'd check"
- [ ] **Coding environment ready**: a scratch TS file that runs (`tsx` or `ts-node`), your editor at a readable font size, a browser IDE tested if they use one (CoderPad/HackerRank — **run one problem in it beforehand**)
- [ ] Clipboard/snippets: nothing you'd be embarrassed to paste. Close anything that autocompletes from a private repo
- [ ] Camera, mic and **screen-share** tested in the actual meeting tool
- [ ] Background tidy, lighting in front of you not behind you, notifications silenced on every device
- [ ] Resume open in a tab, and dates on it matching what you'll say
- [ ] Water, paper, two pens. **Paper matters** — you'll want to sketch a key schema
- [ ] Power and a backup connection (phone hotspot) ready

### 17.4 T-1h checklist

- [ ] Read only: §0.2 Top 25 · §16.2 old-vs-current · §16.3 event loop one-pager · §3.1 TMAY. **Nothing new.**
- [ ] Say the TMAY 60-second version out loud, once
- [ ] Say one STAR story out loud, once, to warm up your voice
- [ ] Close every tab except this file, your notes and the meeting link
- [ ] Stand up, walk for five minutes. Do not cram
- [ ] Join 3 minutes early

**In the room, three reminders:** ① **Ask a clarifying question before every design and coding answer.** ② **30-second answer first, then depth** — let them steer. ③ **When you don't know, say so and reason from what you do know.** That's the answer that gets people hired.

---

## 18. Sources & further reading

### 18.1 What was verified, and what wasn't

| Source | Used for | Status |
|---|---|---|
| [AWS — John Deere enterprise support testimonial](https://aws.amazon.com/solutions/case-studies/john-deere-enterprise-support-testimonial) | Deere builds on AWS with **DynamoDB, Kinesis, OpenSearch Service, S3** | ✅ From the verified context supplied with this build |
| [investor.deere.com/governance](https://investor.deere.com/governance/) | Core values: integrity, quality, humanity, commitment, innovation | ✅ Same |
| [Deere — Operations Center FAQ](https://www.deere.ca/en/technology-products/precision-ag-technology/operations-center/faq/) | Operations Center capabilities; JDLink; near-real-time monitoring | ✅ Same |
| [prutech.com](https://www.prutech.com) | Founded 1998, HQ Iselin NJ, India presence | ✅ Same |
| Glassdoor — John Deere interview reviews | Loop shape; STAR format; paired interviewers; the three reported behavioural questions; core-Java questions | ⚠️ **Candidate-reported, unverified, and variable by team.** Treat as a prior, not a fact |
| The JD itself | The one-line client requirement + the expanded boilerplate | ✅ As pasted |
| **AWS quotas, limits and behaviour** | §16.1, §16.2 and every 📌 in §4 | ❌ **NOT re-fetched on 2026-09-19.** Verify before stating any of them |

**Official docs to check the 📌 items against:**
- AWS Lambda Developer Guide — quotas, execution environment lifecycle, event source mappings, SnapStart runtime support
- Amazon DynamoDB Developer Guide — quotas, best practices for partition keys, zero-ETL integrations
- Amazon S3 User Guide — consistency, request-rate performance, security defaults
- Amazon API Gateway Developer Guide — quotas (the integration-timeout change in particular)
- Amazon Kinesis Data Streams Developer Guide — shard quotas, on-demand behaviour
- **AWS Well-Architected Framework** — the six pillars, for §4.14
- **Amazon Builders' Library** — *"Timeouts, retries, and backoff with jitter"*, *"Avoiding insurmountable queue backlogs"*, *"Making retries safe with idempotent APIs"*, *"Using load shedding to avoid overload"*. **These four are the best free senior-engineer reading on AWS and directly back §4.14 and §5**
- [Node.js docs — The Node.js Event Loop, Timers, and process.nextTick()](https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/) — the authority for §6.1
- Node.js docs — Backpressuring in Streams (for §6.4)
- Powertools for AWS Lambda (TypeScript) docs — Logger, Tracer, Metrics, Idempotency, Batch Processing
- RFC 9457 — Problem Details for HTTP APIs
- OWASP API Security Top 10

### 18.2 Placeholder register — fill these before you rehearse

> **Sweep this list in one sitting.** A story with a real number beats a better story with a vague one, and a placeholder you discover mid-answer is worse than either.

**🔴 Critical — do these first**

| # | Placeholder | Where | Why it matters |
|---|---|---|---|
| 1 | **The B12 failure story** (entire) | §12.3 B12 | ⚠️ **Highest risk item in this file.** You will be asked |
| 2 | Your compensation number | §13 | The vendor screen stalls without it |
| 3 | Reconcile the UTEC search numbers — **~2 s → ~200 ms** or **~5 s → ~50 ms**? | §3.1, §4.9, §12.2 | Your own notes contain both. **Pick one and use it consistently** |
| 4 | Lab (b) observations — iterator age, DLQ contents, bisect behaviour | §3.4, §4.17(b) | Converts the Kinesis bridge into experience |
| 5 | Verify the Vkonnect numbers: 40% p95, 35% cost, 245+ Lambdas | §3.3, §12.3 B5 | Never quote a number you can't defend |

**🟠 Important**

| # | Placeholder | Where |
|---|---|---|
| 6 | Cold-start fix and resulting p95 at Vkonnect | §4.2 Q9 |
| 7 | UTEC notification engine: sync or async? DLQ or destination? How were duplicates prevented? | §4.2 Q15, §4.4 Q34, §4.4 Q40 |
| 8 | Did the UTEC CDC pipeline have a DLQ + alarm? | §4.4 Q33 |
| 9 | Were the UTEC Lambdas VPC-attached? NAT or VPC endpoints? | §4.2 Q16 |
| 10 | How were the 245+ Vkonnect Lambdas packaged — per-function zips, layers, SAM? | §4.2 Q18 |
| 11 | Vkonnect deploys: aliases and CodeDeploy canaries, or plain SAM deploys? | §4.2 Q17, §12.3 B5 |
| 12 | Did you use aliases for OpenSearch reindexing at UTEC? | §4.9 Q77 |
| 13 | UTEC OpenSearch sizing: index size, shard count, node type | §4.9 Q78 |
| 14 | How UTEC's nested CloudFormation stacks were split, and one thing that went wrong | §4.12 Q93, Q94 |
| 15 | How many AWS accounts did UTEC use? | §4.12 Q97 |
| 16 | What Reapmind's pipeline used for credentials (role or keys) | §4.1 Q3, §4.13 Q100 |
| 17 | What you cached in Redis at UTEC, and the TTL/invalidation strategy | §4.7 Q65 |
| 18 | What was on the UTEC CloudWatch dashboards | §4.11 Q88 |
| 19 | Your specific scope on P&G Olay, and how the migration was validated | §12.3 B7 |
| 20 | The B10 code-review story (choose A or B and write it) | §12.3 B10 |

**🟢 Nice to have**

| # | Placeholder | Where |
|---|---|---|
| 21 | Whether UTEC handled file uploads, and how | §4.6 Q54 |
| 22 | Branching model used at UTEC/Reapmind | §4.13 Q104 |
| 23 | A real memory-leak debugging story (or confirm you don't have one) | §6.5 |
| 24 | Review turnaround before/after in the B1 story | §12.3 B1 |
| 25 | Whether the mentoring reference doc was adopted more widely | §12.3 B9 |
| 26 | A time you were the difficult coworker | §12.3 B1 follow-up |
| 27 | Your AWS budget threshold for the labs | §4.17 |
| 28 | Team sizes, month/year markers across the stories | §12 throughout |

### 18.3 Related repo files

[15-AWS-Services/](../../15-AWS-Services/README.md) · [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md) · [07-System-Design/in-depth/](../../07-System-Design/in-depth/01-system-design-interview-prep.md) · [19-Distributed-Systems/](../../19-Distributed-Systems/README.md) · [20-Redis-OpenSearch/](../../20-Redis-OpenSearch/) · [17-CS-Fundamentals/networking/](../../17-CS-Fundamentals/networking/) · [06-SQL-MySQL-MongoDB/playground/](../../06-SQL-MySQL-MongoDB/playground/README.md) · [08-DSA/](../../08-DSA/) · [16-DSA-Practice/](../../16-DSA-Practice/) · [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) · [21-Mock-Interviews/](../../21-Mock-Interviews/) · [22-Revision/](../../22-Revision/)

---

*Built 2026-09-19. Company facts limited to the verified sources in §18.1. Every AWS number marked 📌 is unverified as of this build and must be re-checked before you state it. No metrics about Onkar's work were invented — every unknown is a placeholder in §18.2.*
