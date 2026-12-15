---
title: Top 25 must-know to Company & client context
description: 'Part 1 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): Top 25 must-know; Role decoder; Company & client context'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 1/22
---

# Top 25 must-know to Company & client context

## 0.2 Top 25 must-know

If you only get one evening, these are the twenty-five. Every one is 🔴 P0 and every one is a _"do you actually run this in production"_ discriminator.

| # | Question | Where |
|---|---|---|
| 1 | Walk me through a Lambda cold start — and four ways you cut it | [§4.2 Q13](./04-aws-deep-dive-the-core-part-2.md#42-lambda) |
| 2 | How does Lambda handle a partially failed SQS batch? | [§4.4 Q41](./06-aws-deep-dive-the-core-part-4.md#44-messaging--events) |
| 3 | SQS vs SNS vs EventBridge vs Kinesis — pick one and defend it | [§4.4 Q44](./06-aws-deep-dive-the-core-part-4.md#44-messaging--events) |
| 4 | Design a DynamoDB table for these access patterns (they will give you patterns) | [§4.5 Q49](./07-aws-deep-dive-the-core-part-5.md#45-dynamodb) · [§8.3](./18-databases-to-docker-kubernetes.md#83-dynamodb-single-table-exercise) |
| 5 | Query vs Scan, and why a filter expression doesn't save you money | [§4.5 Q53](./07-aws-deep-dive-the-core-part-5.md#45-dynamodb) |
| 6 | What is a hot partition and how do you fix one? | [§4.5 Q52](./07-aws-deep-dive-the-core-part-5.md#45-dynamodb) |
| 7 | IAM policy evaluation logic — who wins, and what does cross-account need? | [§4.1 Q1](./03-aws-deep-dive-the-core-part-1.md#41-iam-kms--security) |
| 8 | Lambda execution role vs ECS task role vs task execution role | [§4.1 Q5](./03-aws-deep-dive-the-core-part-1.md#41-iam-kms--security) |
| 9 | Your Lambda is in a VPC and can't reach an external API. Debug it. | [§4.16 D7](./12-aws-deep-dive-the-core-part-10.md#416-production-troubleshooting-drills) |
| 10 | API Gateway 502 vs 504 — which is your fault? | [§4.16 D4](./12-aws-deep-dive-the-core-part-10.md#416-production-troubleshooting-drills) |
| 11 | The API Gateway timeout and what you do when work takes longer | [§4.3 Q30](./05-aws-deep-dive-the-core-part-3.md#43-api-gateway--alb-appsync) |
| 12 | Lambda + RDS = "too many connections". Explain and fix. | [§4.7 Q77](#47-rds--aurora) · [§4.16 D5](./12-aws-deep-dive-the-core-part-10.md#416-production-troubleshooting-drills) |
| 13 | S3 AccessDenied even though IAM allows it — name three causes | [§4.16 D8](./12-aws-deep-dive-the-core-part-10.md#416-production-troubleshooting-drills) |
| 14 | S3 consistency: the old answer vs the current one | [§4.6 Q70](./08-aws-deep-dive-the-core-part-6.md#46-s3--cloudfront) |
| 15 | Kinesis shard, partition key, ordering — and why iterator age climbs | [§4.4 Q45](./06-aws-deep-dive-the-core-part-4.md#44-messaging--events) · [§4.16 D10](./12-aws-deep-dive-the-core-part-10.md#416-production-troubleshooting-drills) |
| 16 | At-least-once delivery → how do you make a consumer idempotent? | [§4.4 Q47](./06-aws-deep-dive-the-core-part-4.md#44-messaging--events) |
| 17 | Retries: exponential backoff **with jitter**, and why jitter matters | [§4.14 Q118](./12-aws-deep-dive-the-core-part-10.md#414-well-architected-resilience--cost) |
| 18 | Lambda vs Fargate vs ECS-on-EC2 vs EKS — the decision | [§4.15](./12-aws-deep-dive-the-core-part-10.md#415-service-selection-decision-tables) |
| 19 | Keeping OpenSearch in sync with the source of truth (your strongest story) | [§4.9 Q92](./09-aws-deep-dive-the-core-part-7.md#49-opensearch-service) |
| 20 | Nested CloudFormation stacks — the coupling trap, and `UPDATE_ROLLBACK_FAILED` | [§4.12 Q103](./11-aws-deep-dive-the-core-part-9.md#412-infrastructure-as-code) |
| 21 | CI/CD to AWS with **no long-lived keys** (GitHub OIDC) | [§4.13 Q110](./11-aws-deep-dive-the-core-part-9.md#413-cicd-on-aws) |
| 22 | Event loop: phases, `nextTick` vs microtasks, `setImmediate` vs `setTimeout(0)` | [§6.1](./16-node-js-deep-dive.md#61-event-loop-internals) |
| 23 | CPU-bound work in Node — and specifically inside Lambda | [§6.2](./16-node-js-deep-dive.md#62-cpu-bound-work) |
| 24 | Design: connected-machine telemetry ingestion + live fleet dashboard | [§5.2](#52-design-1--connected-machine-telemetry--fleet-dashboard) |
| 25 | STAR: a difficult coworker / a team challenge / working with diverse teams | [§12.3](./20-behavioral-star.md#123-twelve-questions-with-full-answers) |

---

## 1. Role decoder

> **Why this matters:** a staff-aug JD is two documents glued together — a real one-line client requirement and a generic recruiter expansion. Answering the generic half as if it were the real half is how you spend your prep on C# and lose the round on Kinesis. **Est. study time: 20 minutes, once.**

### 1.1 JD line → what's actually tested → your evidence

| JD line | What they'll actually test | Your evidence | Fit | Prep action |
|---|---|---|---|---|
| "Strong knowledge on **Node JS and AWS**" _(the real requirement)_ | Production depth, not syntax: event loop, async failure modes, Lambda/SQS/DynamoDB mechanics, what you monitor | UTEC (6M users), Vkonnect EC2→Lambda, data-sync tooling | ✅ | §4 + §6 — 60% of your time |
| "High-performance backend services and APIs using Node.js" | REST design, validation, pagination, idempotency, GraphQL basics | UTEC APIs, P&G Shopify **GraphQL** migration | ✅ | §6.7 |
| "**Asynchronous programming, event-driven architecture**" | Event loop internals + SQS/SNS/EventBridge/Streams patterns | UTEC notification engine, OpenSearch CDC Lambda | ✅ | §6.1 (weak — drill), §4.4 |
| "Architect, configure and manage cloud infra on AWS" | Can you _own_ infra, not just consume it: IaC, IAM, networking, cost | Nested CloudFormation on UTEC — **your differentiator** | ✅ | §4.12 — go deep, it's rare |
| "Lambda, **ECS/EKS**, S3, RDS, DynamoDB, API Gateway, IAM, CloudWatch" | Breadth across the named eight. ECS/EKS and RDS are your soft spots | Lambda/S3/DynamoDB/API GW/IAM/CW ✅; ECS/EKS ❌; RDS ⚠️ (MySQL yes, RDS ops no) | ⚠️ | §4.7, §4.8, lab (a) and (c) in §4.17 |
| "Databases (SQL/NoSQL)" | Indexing, EXPLAIN, isolation, plus DynamoDB modelling | MySQL + MongoDB + DynamoDB + OpenSearch | ✅ | §8 |
| "**CI/CD pipelines**" | Real pipelines with gates, not "we had Jenkins" | Reapmind (CodeCommit + Amplify), iProgrammer (**post-deploy Postman gate**) | ✅ | §4.13 — the Postman story is a differentiator |
| "Version control (Git)" | Branching model, PR hygiene, rollback | Daily | ✅ | Mention trunk-based vs GitFlow once |
| "**Mentor junior developers**, code reviews" | Seniority signal — they're hiring at 5+ for a reason | Mentoring story in [10-Interview-Prep](../../10-Interview-Prep/01-stories-behavioral.md) | ✅ | §12.3 Q9, Q10 |
| "Optimize for speed, **security**, scalability" | Concrete optimisation + a security posture | OpenSearch 2s→200ms, **VAPT hardening** | ✅ | §4.1 + §6.9 |
| "Modern frontend technologies" / "React.js" _(desirable)_ | Hooks, effects, state choice — one or two questions, not a round | UTEC + Vkonnect React | ✅ | §7 — cap at 2 hours |
| "Java or C# enterprise backend" _(desirable)_ | **Deere panels have reportedly asked core Java** (e.g. `Object` methods) | None | ❌ | §10 — 1 hour, floor only, be honest |
| "Docker / Kubernetes" _(desirable)_ | Dockerfile quality, probes, why EKS | Containers used, not operated | ⚠️ | §9 — Dockerfile + 10 K8s answers |
| "**Terraform or AWS CDK**" _(desirable)_ | State, plan/apply, modules — or CDK constructs | CloudFormation deep, CDK/TF light | ⚠️ | §4.12 — "CFN deep, CDK is CFN with types" |

**Fit summary you can say out loud:** _"Eight of the ten named AWS services I've run in production. The two I haven't — ECS/EKS and RDS as a managed service — I've bridged deliberately, and I'll tell you exactly where the line is."_ That sentence buys you enormous credibility. Say it early.

### 1.2 What "AWS-focused" means here — depth ranked

Ranked by `P(asked) × depth_expected`, using the named-service list plus the verified fact that Deere's public AWS testimonial names **DynamoDB, Kinesis, OpenSearch Service and S3**.

| Rank | Area | Why it ranks here |
|---|---|---|
| 1 | **Lambda + event-driven glue (SQS/SNS/EventBridge)** | The JD's "event-driven architecture" + your own stack. Guaranteed. |
| 2 | **DynamoDB modelling** | Named in the JD _and_ in Deere's public AWS usage. Expect a live modelling exercise. |
| 3 | **API Gateway** (+ auth, throttling, timeouts) | Named. Pairs with Lambda in every question. |
| 4 | **IAM** (roles, policy evaluation, least privilege) | Named. The single most common "does he actually operate AWS" filter. |
| 5 | **CloudWatch / observability** | Named. "What would you look at first" is the senior test. |
| 6 | **S3** (+ presigned, events, lifecycle) | Named + public Deere usage. Large field files → §5.3. |
| 7 | **Kinesis / streaming** | 🎯 **Public Deere usage, your biggest single gap.** Highest ROI study item in this file. |
| 8 | **OpenSearch** | Public Deere usage **and your strongest story**. Exploit hard. |
| 9 | **ECS/Fargate** | Named. Bridge from Lambda; lab (a). |
| 10 | **RDS/Aurora + connection management** | Named. The Lambda→RDS connection question is near-certain. |
| 11 | **IaC** (CFN → CDK/Terraform) | Desirable-listed; your CFN depth is above the bar for this level. |
| 12 | **VPC/networking** | Rarely asked head-on, always asked _inside_ a troubleshooting question. |
| 13 | **EKS/Kubernetes** | Desirable. Floor only. |

**The one-sentence strategy:** _lean on the DynamoDB + S3 + OpenSearch overlap with Deere's published stack, and close Kinesis this week._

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
> ⚠️ **Accuracy rule for this section:** everything here comes from the verified public sources listed in §18.1. **Nothing** about Deere's internal architecture is stated as fact. The scenarios in §5 are _inspired by_ their public product ecosystem — if asked, say so.

### 2.1 PruTech vs John Deere — who cares about what

| | **PruTech Solutions** (vendor) | **John Deere** (client) |
|---|---|---|
| Who they are | US IT services + staffing firm, founded **1998**, HQ **Iselin, New Jersey**, offices including India (Hyderabad) | Founded **1837**, HQ **Moline, Illinois**. Agriculture, construction and forestry equipment + a large connected-machine software business |
| Their incentive | Place a candidate who will **clear the client bar and stay**. A candidate who drops out mid-contract costs them the account | Get an engineer who is **productive without hand-holding** and fits the team |
| What they screen for | Availability, notice period, location/work mode, **US time-zone overlap**, communication clarity, rate expectation, stability (no job-hopping), realistic self-assessment | Technical depth, ownership, debugging instinct, code quality, collaboration, culture fit |
| Failure modes | Sounding uncertain about joining date or rate; overselling skills the client will test | Shallow answers ("we used Lambda") with no trade-off or failure-mode reasoning |
| Your play | Be crisp, decisive, low-friction. Immediate joiner is a **strong asset** — lead with it | Depth + honesty. Name your gaps before they find them, with a bridge |

**The framing that works in the vendor screen:** _"I'm an immediate joiner in Pune, comfortable overlapping into US Central for the first half of Deere's day, and my last three years have been Node plus AWS serverless in production. Happy to go straight to technical depth whenever the client is ready."_

### 2.2 John Deere primer

**The company in one paragraph you can speak:** _John Deere has been building agricultural and construction equipment since 1837, but the interesting part for an engineer is that it now runs a large connected-machine software business. Machines in the field stream telemetry over cellular, and that data lands in a cloud platform farmers and dealers use to plan work, watch it happen in near real time, and analyse the results afterwards. That's a high-volume, intermittently-connected, time-series ingestion problem with a serious analytics and search layer on top — which is why their public AWS story names DynamoDB, Kinesis, OpenSearch Service and S3._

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

**⚠️ Discipline:** never say _"I know Deere's architecture does X."_ Say _"given what's public about Operations Center and their AWS usage, I'd expect something shaped like…"_ Getting caught asserting an internal design you invented is worse than not knowing.

### 2.3 The five core values → one of your stories each

Per Deere's investor site the values are **integrity, quality, humanity, commitment, innovation** (older sources list four; use five). Map one story to each and you can answer any values-based behavioural question without scrambling.

| Value | Your story | The one line that lands it |
|---|---|---|
| **Integrity** | **UTEC VAPT hardening** | _"I'd rather delay a release than ship an endpoint I know is exploitable — and I've made that call."_ |
| **Quality** | **iProgrammer CI/CD Postman gate** | _"Every deploy ran the full Postman collection and emailed the report to the client. Quality wasn't a promise, it was an artifact."_ |
| **Humanity** | **Mentoring the junior dev through async/event-loop confusion** | _"They weren't bad at JavaScript — nobody had explained the event loop to them. I pair-programmed twice and wrote them a reference."_ |
| **Commitment** | **Vkonnect EC2 → Lambda migration** | _"A phased, endpoint-by-endpoint migration is slower and less glamorous than a rewrite, but it's the one that doesn't break users."_ |
| **Innovation** | **EY Risk.ai agentic platform** | _"We got an agent to ~90% of human-analyst accuracy on risk reports — but the part I'm proud of is the eval harness and audit log that made it trustworthy."_ |

**Extra credit — "how you deal with diversity" is a reported Deere question.** Your real answer is strong and doesn't need embellishment: you've delivered for **US, UK and enterprise Indian clients** across time zones, in teams where the reviewer, the PM and the QA were in three countries. Lead with _"the practical skill is writing things down"_ — async-first written communication is genuinely the answer, and it's also what a US-client engagement needs.

### 2.4 Likely interview loop

⚠️ **Unconfirmed** — the exact loop wasn't verified. This is the shape reported for Deere software roles (Glassdoor) plus the standard vendor pattern. Prepare for all of it; ask PruTech to confirm (§14).

_Figure: 2.4 Likely interview loop._

```mermaid
flowchart LR
  accTitle: 2.4 Likely interview loop
  accDescr: Diagram of 2.4 likely interview loop.
  A["PruTech screen<br/>30 min · recruiter"] --> B["PruTech technical<br/>optional · 45 min"]
  B --> C["Deere technical 1<br/>Node + AWS + coding"]
  C --> D["Deere technical 2<br/>system design / project deep dive"]
  D --> E["Behavioral panel<br/>often 2 interviewers · STAR"]
  E --> F["Manager / fit<br/>+ rate & start date via PruTech"]
```

| Round | Who | What it tests | Your prep |
|---|---|---|---|
| **Vendor screen** | PruTech recruiter | Availability, rate, location, communication, resume walk | §13 — 30 min, one pass |
| **Vendor technical** _(may not happen)_ | PruTech senior engineer | Keyword validation, not depth. Don't be lulled — answer at full depth anyway | §16 cheat sheets |
| **Client technical 1** | Deere engineer(s) | **Node + AWS hands-on, a coding exercise** (reported: DSA/problem solving + hands-on coding) | §4 P0, §6, §11 |
| **Client technical 2** | Senior engineer / architect | **Project deep dive** (reported) and/or system design | §3 project scripts, §5 |
| **Behavioral** | Often **a pair of interviewers**, culture lens (reported) | STAR, values, collaboration, difficult-coworker/diversity questions | §12 |
| **Manager / close** | Hiring manager + PruTech | Fit, start date, expectations | §13, §14 |

**Reported specifics to take seriously:**

- **STAR format is explicitly used** — they will structure the behavioural round around it. §12 is therefore not optional padding; it's a scored round.
- **Pairs of interviewers** — address both. Answer to the asker, then sweep eye contact to the other. On video, this means _saying_ "to the second part of that…" rather than relying on body language.
- **Some candidates got core-Java questions** (e.g. the methods of `Object`). §10 exists for exactly this. Fifteen minutes of §10.4 converts a potential stumble into a composed "not my primary language, but —" answer.

### 2.5 Working with US teams (Moline is US Central)

Pune is **UTC+5:30**; US Central is **UTC−5 (CDT)** in summer, **UTC−6 (CST)** in winter — roughly a **10.5–11.5 hour** difference. 📌 Verify the current offset on the day; the US moves off DST in early November.

**The practical overlap:** your **6:30–9:30 p.m. IST** ≈ their **8–11 a.m. CDT**. That's a genuine 3-hour window covering their morning stand-up and the start of their day.

**What to say (and mean):**

- _"I'll take a hard overlap through the start of their day — that's evening for me and I'm fine with it. Beyond that I'd rather be async than pretend to be online."_
- _"I write a written end-of-day update: what moved, what's blocked, what I need a decision on. That way their morning starts with answers instead of questions."_ ← **This is the single most effective thing you can say about distributed work.** It's concrete, it's a behaviour not a promise, and it's what actually makes an offshore engineer valuable.
- On PR reviews: _"I try to open PRs before my end of day so they land in their morning — it turns a 24-hour round trip into a same-day one."_
- Honest boundary: don't promise full US-hours availability. Promising it and then degrading is worse than scoping it now.

---

<!-- nav:start -->

---

[Folder index](./README.md) · [Next →](./02-my-positioning.md)

<!-- nav:end -->
