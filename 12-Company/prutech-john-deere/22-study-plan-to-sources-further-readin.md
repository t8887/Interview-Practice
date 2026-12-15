---
title: Study plan to Sources & further reading
description: 'Part 22 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): Study plan; Sources & further reading'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 22/22
---

# Study plan to Sources & further reading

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
- [ ] (2 h) **§5.2 Design 1** — do it on paper cold, _then_ read. Do the arithmetic yourself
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
- [ ] 📌-tagged facts you plan to _state_: verified against AWS docs, or reworded to "around N, I'd check"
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
- **Amazon Builders' Library** — _"Timeouts, retries, and backoff with jitter"_, _"Avoiding insurmountable queue backlogs"_, _"Making retries safe with idempotent APIs"_, _"Using load shedding to avoid overload"_. **These four are the best free senior-engineer reading on AWS and directly back §4.14 and §5**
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

[15-AWS-Services/](../../15-AWS-Services/README.md) · [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md) · [07-System-Design/in-depth/](../../07-System-Design/05-deep-dives/README.md) · [19-Distributed-Systems/](../../19-Distributed-Systems/README.md) · [20-Redis-OpenSearch/](../../20-Redis-OpenSearch/README.md) · [17-CS-Fundamentals/networking/](../../17-CS-Fundamentals/02-networking/README.md) · [06-SQL-MySQL-MongoDB/playground/](../../06-SQL-MySQL-MongoDB/playground/README.md) · [08-DSA/](../../08-DSA/README.md) · [16-DSA-Practice/](../../16-DSA-Practice/README.md) · [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) · [21-Mock-Interviews/](../../21-Mock-Interviews/README.md) · [22-Revision/](../../22-Revision/README.md)

---

_Built 2026-09-19. Company facts limited to the verified sources in §18.1. Every AWS number marked 📌 is unverified as of this build and must be re-checked before you state it. No metrics about Onkar's work were invented — every unknown is a placeholder in §18.2._

<!-- nav:start -->

---

[← Previous](./21-vendor-hr-round-prutec-to-cheat-sheets.md) · [Folder index](./README.md)

<!-- nav:end -->
