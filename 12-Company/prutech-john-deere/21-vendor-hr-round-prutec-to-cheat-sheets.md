---
title: Vendor / HR round (PruTech) to Cheat sheets
description: 'Part 21 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): Vendor / HR round (PruTech); Questions to ask; Mock interviews & dril…'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 21/22
---

# Vendor / HR round (PruTech) to Cheat sheets

## 13. Vendor / HR round (PruTech)

> **Why this matters:** this round is not about technical depth — it's about whether you're low-friction to place. A vendor recruiter is assessing: will this person clear the client bar, accept the terms, start on time, and stay. Crisp answers here get you to the client fast. **Est. study time: 30 minutes, once.**

| Question | Your answer |
|---|---|
| **Notice period / availability** | _"I'm an **immediate joiner** — I can start as soon as paperwork allows."_ **Lead with this unprompted.** It's your strongest non-technical asset in a staffing conversation and it genuinely moves you up a shortlist |
| **Current location / work mode** | _"Pune. I'm set up for remote and comfortable with a hybrid or onsite arrangement if the engagement needs it — what's the expectation?"_ `[Adjust to your actual willingness — don't agree to relocation you won't do]` |
| **US time-zone overlap** | _"I'll take a hard overlap through the start of the US Central day — roughly 6:30 to 9:30 p.m. IST covers their morning. Beyond that I'd rather be genuinely async with written end-of-day updates than pretend to be online."_ (§2.5) |
| **Contract type and duration** | Ask, don't assume: _"Is this a contract engagement, and what's the initial duration and typical extension pattern?"_ Then: _"Is there a conversion path?"_ — **once**, here, not in the client round |
| **Expected compensation** | `[FILL IN BEFORE THE CALL — see the script below]` |
| **Why are you looking to move?** | _"I'm looking for deeper AWS ownership on a product at larger scale. My last few years have been Node plus AWS serverless and I want more of the architecture side, not less."_ **Forward-looking, never negative about a past employer** |
| **Have you interviewed elsewhere recently?** | Be honest and non-specific: _"I have a couple of processes running in parallel, nothing at offer stage yet."_ This is leverage stated calmly, and it's also a reason for them to move fast |
| **Background verification / documents** | _"Happy to provide whatever's needed — `[payslips, offer letters, relieving letters, PAN/Aadhaar, education documents]`. Everything's in order."_ Have them in one folder before the call |
| **Why PruTech?** | §3.2 |
| **Any gaps in employment?** | `[If applicable, one factual sentence, no apology, then move forward.]` |

**The compensation script** — the part people fumble:

> _"My expectation is `[X]` per `[annum / month / hour]`, and I'm flexible depending on the overall structure — the engagement length and the work matter to me as well as the rate. What range has the client budgeted for this role?"_

**Rules:** know your number before the call and say it without hesitating. Give a **number or a narrow range**, not a wide one (a wide range means they hear the bottom). If they push for a number before telling you theirs, it's usually best to name yours rather than deflect twice — deflecting twice reads as uncertainty in a staffing conversation. And if your current compensation is asked, in a contract conversation it's fair to redirect: _"I'd rather anchor on the value of this engagement — my expectation is X."_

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

1. _"What's the engagement model — am I contracting through PruTech into John Deere's team, and who do I report to day to day?"_
2. _"What's the initial contract length, and what's the typical extension pattern on this account?"_
3. _"What does the interview loop look like — how many client rounds, and what does each focus on?"_ ← **Ask this early; it's what makes the rest of your prep targeted.**
4. _"Is there a conversion path to permanent, and has that happened on this account?"_
5. _"What's the onboarding like — laptop, AWS access, how long before I'm committing code?"_

### 14.2 For John Deere (client)

1. _"Which team and product area is this — is it closer to the machine-data ingestion side or the operator-facing applications?"_ ← **The single best opener.** It shows you understand there's a difference, and the answer retargets everything else you ask.
2. _"What does the AWS estate look like for this team — serverless-first, containers, or a mix? And what are you using for infrastructure as code?"_ ← Tells you whether to lead with Lambda or with ECS, and whether your CloudFormation depth is an asset or a translation job.
3. _"What does the deploy process look like, and is the team on call for what it builds?"_ ← Ownership culture in one question.
4. _"What would success look like for this role at 30, 60 and 90 days?"_ ← Classic, and it genuinely tells you whether they've thought about the role.
5. _"What's the biggest technical challenge the team is dealing with right now?"_ ← The best question in any interview. You'll learn more from the answer than from the entire job description.
6. _"How does the team handle code review and testing — what's the bar for merging?"_
7. _"How does the team work with `[US / other]` colleagues — what's the meeting cadence and how much is async?"_ ← Shows you've thought practically about distributed work rather than assuming it's someone else's problem.
8. _"For someone coming in on a contract basis, how does growth work — is there scope to take on design ownership, or is it more execution-focused?"_

**Two to avoid:** anything about salary or holidays in a _client_ technical round (that's the vendor's conversation), and anything whose answer is on the company's website.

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
| 0–5 | Clarify | _"Assume 300,000 machines. Why does that number change anything?"_ |
| 5–10 | Estimate | _"Do the arithmetic out loud. How many shards?"_ |
| 10–17 | API + data model | _"Why DynamoDB and not Postgres? Convince me."_ |
| 17–25 | High-level design | _"Walk one reading through the whole system."_ |
| 25–45 | Deep dives | **Curveball 1:** _"A machine has been offline for a week and dumps 10,000 readings."_ · **Curveball 2:** _"5% of readings never appear in the dashboard. Debug it."_ · **Curveball 3:** _"Drop Kinesis. It's not available to you. Now what?"_ |
| 45–52 | Ops reality | _"What's your biggest cost line? What do you alarm on?"_ |
| 52–60 | Trade-offs + 10× | _"What breaks first at 10×?"_ and _"What would you do differently if you started again?"_ |

**Two more curveballs to have answers for:**

- _"What if the product needs sub-second freshness instead of seconds?"_ — Push more onto the WebSocket path, shorten the OpenSearch refresh interval (at an indexing cost), and be honest that end-to-end sub-second across a cellular link is constrained by the network, not the architecture.
- _"How would this change if you used IoT Core?"_ — §5.2's 10× section. Having this answer ready is a differentiator.

**Rubric:** structure (did you follow the phases?) · estimates (did you actually do arithmetic?) · depth (two or three genuinely deep dives, not eight shallow ones?) · failure modes (did you get to them before the interviewer asked?) · trade-offs (did you name what you gave up?) · **adaptability (did the curveball derail you, or did you reason through it?)** — that last one is the real test.

### 15.3 Mock C — 30-minute behavioural panel, two interviewers

**Setup:** two interviewers means you must address both. On video, do it verbally: _"To the second part of that…"_, _"[Name], to your earlier point…"_. Have Gemini play both.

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

> _You are a senior software engineer at John Deere interviewing me for a Full Stack Developer role — Node.js and AWS, 5+ years, contract through a staffing vendor. The role is AWS-heavy: Lambda, ECS/EKS, S3, RDS, DynamoDB, API Gateway, IAM and CloudWatch are all named in the requirements, and John Deere publicly builds on AWS using DynamoDB, Kinesis, OpenSearch Service and S3._
>
> _**Rules:**_
> _1. Ask me ONE question at a time and WAIT for my spoken answer. Never ask two at once._
> _2. After each answer, score me 1–5 on **technical accuracy**, **structure** (did I give a short answer then depth?), and **seniority signal** (did I cover trade-offs, failure modes and what I'd monitor — or did I stop at the definition?)._
> _3. Then give me a brief model answer — what a strong senior candidate would have said — highlighting only what I MISSED._
> _4. Then ask ONE probing follow-up before moving on. Probe hardest when my answer sounds rehearsed._
> _5. Weight your questions: 50% AWS, 20% Node.js internals, 15% system design, 15% behavioural._
> _6. If I say "I haven't used that in production", do NOT let me off — ask me to reason from what I do know, then tell me whether the reasoning held up._
> _7. Be direct. If an answer is weak, say so plainly. I am preparing, not looking for encouragement._
>
> _Start with your first question._

**50 rapid-fire questions — answer each in ≤2 sentences, out loud, no notes.** Aim for 20 minutes for all 50.

_AWS — Lambda & compute (1–10)_

1. What causes a Lambda cold start? 2. Reserved vs provisioned concurrency? 3. What happens when a Lambda is throttled synchronously? 4. Lambda sync vs async retry behaviour? 5. How do you make a Lambda idempotent? 6. What survives between invocations? 7. Why does memory affect Lambda cost? 8. When do you put a Lambda in a VPC? 9. Lambda alias — what's it for? 10. When would you pick Fargate over Lambda?

_AWS — messaging & events (11–18)_
11. SQS standard vs FIFO? 12. How do you size a visibility timeout? 13. What is `ReportBatchItemFailures`? 14. SNS vs EventBridge? 15. What's a Kinesis partition key for? 16. What does rising iterator age mean? 17. Step Functions Standard vs Express? 18. What does at-least-once delivery force you to do?

_AWS — data (19–28)_
19. Query vs Scan? 20. Why doesn't a filter expression save money? 21. What is a hot partition? 22. GSI vs LSI? 23. DynamoDB on-demand vs provisioned? 24. What's a sparse index? 25. How do you paginate DynamoDB? 26. What's the item size limit and what do you do about it? 27. Lambda plus RDS — what breaks? 28. What does RDS Proxy solve?

_AWS — S3, security, network (29–38)_
29. S3 consistency model today? 30. How do you upload a 2 GB file? 31. Presigned URL vs presigned POST? 32. Three causes of S3 AccessDenied? 33. IAM evaluation — who wins? 34. Lambda execution role vs ECS task role? 35. Gateway vs interface VPC endpoint? 36. Security group vs NACL? 37. What's OAC for? 38. Secrets Manager vs Parameter Store?

_AWS — ops, IaC, cost (39–44)_
39. What would you alarm on for a serverless API? 40. What's `@initDuration`? 41. Why are CloudFormation exports a trap? 42. How does GitHub Actions authenticate to AWS without keys? 43. Name three things that double an AWS bill. 44. What is full jitter and why does it matter?

_Node.js (45–50)_
45. Name the event loop phases. 46. `nextTick` vs promise microtask? 47. `setImmediate` vs `setTimeout(0)` — when is it deterministic? 48. What uses the libuv thread pool? 49. How do you handle CPU-bound work in Node? 50. What's wrong with `forEach` and an async callback?

**How to use them:** three passes. Pass 1 — say every answer out loud, note which ones you fumble. Pass 2 — restudy only the fumbles. Pass 3 — all 50 again, timed. **If you can do all 50 cleanly in 20 minutes, you are ready for the technical round.**

### 15.5 NotebookLM pack

**Add this file as a source and use this customisation for the audio overview:**

> _Focus on three things and skip everything else._
>
> _First, **AWS trade-offs**: for each major service decision in the document — Lambda versus Fargate, SQS versus Kinesis versus EventBridge, DynamoDB versus a relational database, CloudFormation versus CDK versus Terraform — explain what each option buys you, what it costs you, and the specific failure mode that makes you regret the wrong choice. Do not define the services; assume the listener knows what they are. Spend time on the reasoning._
>
> _Second, **Node.js event loop internals**: the phases in order, how the `process.nextTick` queue and the promise microtask queue are drained between callbacks, why `setImmediate` beats `setTimeout(0)` inside an I/O callback but is a race in the main module, what uses the libuv thread pool, and what it means that a Lambda execution environment is frozen rather than idle between invocations. Use the output-prediction puzzles as worked examples, reading out the code and then the ordering step by step._
>
> _Third, the **STAR stories**: read each behavioural answer in full, then state its structure explicitly — here is the situation, here is the task, here is the action, here is the result, here is the reflection — so I internalise the shape rather than the words._
>
> _Tone: two experienced engineers talking, direct and specific. Prefer concrete numbers and named failure modes over general principles. Where the document marks something "📌 Verify", say so out loud — I need to remember those are unverified._

**When to listen:** the AWS trade-offs section on a commute; the event loop section twice, because ordering rules stick better through repetition; the STAR section the day before the behavioural round.

---

## 16. Cheat sheets

> **Print §16.1 and §16.2.** They're the night-before and the five-minutes-before material.

### 16.1 AWS numbers and limits

> ⚠️ **Every row is 📌 Verify.** These are from training data, not a live doc fetch on 2026-09-19. AWS changes quotas regularly. **Re-check anything you intend to state as a fact**, and in the interview prefer _"that's a soft limit around N — I'd check the current value"_ over a confident wrong number.

| Service | Limit | Value 📌 | Why it matters |
|---|---|---|---|
| **Lambda** | Max timeout | 15 minutes | The boundary that sends you to Fargate or Step Functions |
| | Memory | 128 MB – 10,240 MB | The only performance dial; CPU scales with it |
| | >1 vCPU at roughly | ~1.8 GB | Below this, `worker_threads` don't help |
| | Payload — sync | **6 MB** request _and_ response | Why large files go via S3 |
| | Payload — async | **256 KB** | Catches people who only remember 6 MB |
| | Deployment package | 50 MB zipped / **250 MB unzipped**; 10 GB container image | Bundle, don't ship `node_modules` |
| | `/tmp` | 512 MB, configurable to 10 GB | Scratch space for file processing |
| | Default concurrency | **1,000 per region**, raisable | The first quota you'll hit |
| | Scaling rate | **+1,000 concurrency per 10 s, per function** | ⚠️ **Replaced the old burst model — most-often-stale fact** |
| | Env var size | 4 KB total | Store secret _references_, not values |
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

```text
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
| _"The trade-off is X versus Y; I'd take X because…"_ | _"X is better."_ |
| _"That's at-least-once, so the consumer has to be idempotent."_ | _"We'd make sure it only happens once."_ |
| _"What breaks first at 10× is…"_ | _"It scales horizontally."_ |
| _"I'd alarm on backlog **age**, not depth."_ | _"We'd monitor it."_ |
| _"I haven't run that in production — here's what I know and where my confidence ends."_ | Bluffing, then being found out three questions later |
| _"That's a soft limit; I'd check the current value."_ | A confidently wrong number |
| _"Before I design, what's the failure we most want to avoid?"_ | Drawing boxes immediately |
| _"I'd expect to be slow for about two weeks on Terraform, specifically around state."_ | _"I can pick it up quickly."_ |
| _"I didn't rewrite it — I migrated endpoint by endpoint."_ | _"We rewrote the whole thing."_ |
| _"Filter expressions don't reduce what you pay."_ | _"I'd add a filter to make it faster."_ |
| _"Let me do the arithmetic out loud."_ | _"It'd be a lot of data."_ |
| _"Disagreeing before the decision is my job; undermining it afterwards isn't."_ | _"They didn't listen to me."_ |

---

<!-- nav:start -->

---

[← Previous](./20-behavioral-star.md) · [Folder index](./README.md) · [Next →](./22-study-plan-to-sources-further-readin.md)

<!-- nav:end -->
