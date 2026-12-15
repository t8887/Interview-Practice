---
title: AWS deep dive — the core (continued 10)
description: 'Part 12 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (Well-Architected, resilience & cost…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 12/22
---

# AWS deep dive — the core (continued 10)

## 4.14 Well-Architected, resilience & cost

**Mental model**

- **Six pillars:** Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability. You don't need to recite them; you need one real trade-off per pillar.
- **Everything fails.** Design for the failure, then decide how much it's worth spending to reduce its probability.
- **Retries are dangerous.** An unbounded retry storm turns a brownout into an outage. Backoff, jitter, and a budget.
- **RPO and RTO are business numbers**, not engineering preferences. Ask for them before designing DR.
- **The biggest cost lever is usually architectural**, not a discount: what you store, how long, and how much data moves between AZs and out of AWS.

---

**Q105 🔴 Explain retries with exponential backoff and jitter. Why jitter?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Exponential backoff means each retry waits longer than the last — 100 ms, 200 ms, 400 ms — so a struggling downstream gets breathing room instead of the same load again immediately. **Jitter** randomises that delay. Without it, every client that failed at the same instant retries at the same instant, so you get synchronised waves that hit the recovering service harder than the original spike. With **full jitter** — sleep a random duration between zero and the backoff ceiling — the retries spread out and the service actually recovers.
- **Deep dive:** The full-jitter formula from the AWS Builders' Library: `sleep = random(0, min(cap, base * 2^attempt))`. Just as important as the algorithm: (1) **only retry idempotent or idempotency-keyed operations**, because retrying a non-idempotent write is how you create duplicates; (2) **only retry retryable errors** — a 500, a throttle, a timeout — never a 400, which will fail identically every time; (3) **cap total attempts and total elapsed time**, so a retry loop can't outlive the caller's own timeout; and (4) **don't stack retries at every layer** — if the SDK retries 3 times, your code retries 3 times, and the queue redelivers 5 times, one logical request becomes 45 attempts. AWS SDK v3 has configurable retry modes (`standard`, `adaptive`) with built-in backoff, and `adaptive` adds client-side rate limiting that backs off the whole client when it sees throttling. I'd set `maxAttempts` explicitly rather than inherit the default.
- **Likely follow-ups:**
  - _"What's a retry budget?"_ — Cap retries as a percentage of total requests, so retries can never become a majority of your traffic. Prevents the retry storm structurally rather than per-call.
  - _"Circuit breaker?"_ — After N consecutive failures, stop calling entirely for a cooling period and fail fast, then let a trial request through to test recovery. It protects _you_ from a slow dependency consuming all your concurrency, which is the failure that cascades.
- **Trap / red flag:** "I retry three times with a 1-second delay." No jitter, no exponential growth, and usually no check on whether the error is retryable.
- **My hook:** Bridge: _"The Lambda + SQS pattern gives you a lot of this for free — the queue's redelivery is the retry, with the visibility timeout as the backoff — which is one reason I default to it over in-process retry loops."_

</details>

**Q106 🔴 Our AWS bill doubled last month. Walk me through it.**
<details>
<summary>Answer</summary>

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
  - _"What's the first thing you'd do differently?"_ — Budgets with alerts and Cost Anomaly Detection, so you find out in days rather than on the invoice.
  - _"How do you make cost a team habit?"_ — Put cost per environment on the same dashboard as latency. Invisible costs grow.
- **Trap / red flag:** Jumping to Reserved Instances. Discounts on waste are still waste — fix the architecture first, then buy commitments for what's left.
- **My hook:** ✅ Vkonnect — **35% infrastructure cost reduction** from EC2 → Lambda, i.e. pay-per-use instead of always-on. That's a real cost story with a real number. `[Confirm the 35% figure before quoting it — it's from your own notes.]`

</details>

**Q107 🔴 What are the DR strategies and how do you choose?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Four, in increasing cost and decreasing recovery time. **Backup and restore** — backups in another region, restore when needed; RPO/RTO in hours, cheapest. **Pilot light** — data replicated continuously and a minimal core running, scale up on failover; RTO in tens of minutes. **Warm standby** — a scaled-down but fully functional copy running; RTO in minutes. **Multi-site active/active** — full capacity in both regions serving traffic; RTO near zero and the highest cost and complexity. The choice comes from the **business's RPO and RTO**, not from engineering ambition.

| Strategy | RPO | RTO | Cost | Complexity |
|---|---|---|---|---|
| Backup & restore | Hours | Hours+ | $ | Low |
| Pilot light | Minutes | 10s of min | $$ | Medium |
| Warm standby | Seconds–min | Minutes | $$$ | Medium-high |
| Active/active | ~0 | ~0 | $$$$ | High |

- **Deep dive:** The questions I'd ask before picking: _how much data can we lose_ (RPO) and _how long can we be down_ (RTO), **in money**. For a fleet-management platform the answer probably differs by component: losing 15 minutes of telemetry might be survivable because machines buffer and resend, while losing the work-order system for four hours during harvest season might not. That per-component reasoning is the senior answer — a single DR tier for the whole system is usually over-spending on some parts and under-spending on others. Then the mechanics: cross-region backups for DynamoDB and RDS, S3 cross-region replication, IaC in every region so infrastructure can be recreated, and — the part everyone skips — **actually testing the failover**, because an untested DR plan is a document, not a capability.
- **Likely follow-ups:**
  - _"Active/active with DynamoDB global tables?"_ — Possible, but last-writer-wins conflict resolution changes your data model (Q51). Don't propose it casually.
  - _"What's often forgotten?"_ — DNS and TTLs, quota limits in the secondary region (your account limits aren't automatically the same), and the secrets/keys the secondary region needs.
- **Trap / red flag:** Proposing multi-region active/active without being asked for an RTO. It's expensive, and it makes every correctness problem harder.
- **My hook:** No multi-region story → bridge honestly and reason from the requirement.

</details>

**Q108 🟠 Timeouts, circuit breakers and bulkheads — why all three?**
<details>
<summary>Answer</summary>

- **30-sec answer:** They solve three different failure modes. **Timeouts** stop a slow dependency from consuming your capacity indefinitely — every outbound call gets one, and it should be tighter than your own caller's timeout so you can return a useful error rather than being cut off. **Circuit breakers** stop you from hammering a dependency that's already failing, and let you fail fast instead of queueing. **Bulkheads** partition your resources so one dependency's failure can't consume all of them — separate connection pools, separate concurrency limits, separate queues per tenant or per workload.
- **Deep dive:** The failure this prevents is the classic cascade: a downstream service slows from 50 ms to 5 s; your requests pile up; every worker is blocked waiting; your service stops responding to _everything_, including the endpoints that don't touch that dependency. Timeouts bound the damage, circuit breakers stop adding to it, and bulkheads confine it to the affected feature. In a serverless world the bulkhead is often **reserved concurrency per function** — the function that calls the flaky partner API can't consume all the account's concurrency and starve the ingest path. **Load shedding** is the fourth: when you're over capacity, reject early with a 429 rather than accepting work you'll fail at anyway, and prioritise — shed the analytics query before the safety alert.
- **Likely follow-ups:**
  - _"Timeout values?"_ — Derived from the dependency's p99 plus headroom, not a round number someone liked. And the SDK's default timeouts are often far longer than you want.
  - _"Where would you set a circuit breaker in Lambda?"_ — In-process state doesn't survive across environments, so the state has to be shared — a flag in DynamoDB or ElastiCache — or you accept per-environment breakers, which still helps.
- **Trap / red flag:** No timeout on outbound HTTP calls. Node's default for many clients is effectively none, which is how one slow partner API takes down a service.
- **My hook:** UTEC — reserved concurrency as a bulkhead protecting OpenSearch. That's the pattern, and you've used it.

</details>

**Q109 🟠 One probing question per Well-Architected pillar.**
<details>
<summary>Answer</summary>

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
<details>
<summary>Answer</summary>

- **30-sec answer:** I'd describe it as three layers. At the **edge**, client-supplied idempotency keys on mutating requests (Q40). In the **pipeline**, idempotent consumers using conditional writes or deterministic document IDs (Q13, Q76). At the **data layer**, an explicit decision about which reads are allowed to be stale and for how long — GSIs are eventually consistent, replicas lag, search indexes lag, caches lag, and pretending otherwise is where bugs live.
- **Deep dive:** The part worth saying out loud: **consistency is a product decision as much as a technical one.** "Your machine's fuel level may be up to 30 seconds old" is fine; "your work order may or may not have been created" is not. So I'd map each read path to a freshness requirement and then choose the store, rather than choosing the store and discovering the freshness afterwards. Where strong consistency is genuinely required — a transactional write across two items — DynamoDB transactions or a relational database, and accept the cost.
- **Likely follow-ups:** _"How do you communicate staleness to users?"_ — Show the timestamp. "Last updated 14:32" turns a bug report into an understood behaviour.
- **Trap / red flag:** Claiming a distributed system is "consistent" without qualifying which reads and which paths.
- **My hook:** UTEC — search results lag the database by seconds, and that was a stated, accepted property, with the re-index tooling as the repair path.

</details>

**Q111 🟢 What's the cost shape of the §5.2 telemetry design, roughly?**
<details>
<summary>Answer</summary>

- **30-sec answer:** I'd rather show the method than quote prices. Take `N` machines × `R` readings/minute × `B` bytes. That gives records/second (Kinesis shard count), write units (DynamoDB), GB/day (S3 and data transfer) and log volume. Then the four lines that dominate: **DynamoDB write capacity**, **S3 storage growth**, **CloudWatch Logs ingestion**, and **Kinesis shard-hours or on-demand throughput**. Lambda invocation cost is usually _not_ the biggest line, which surprises people.
- **Deep dive:** Worked shape for 100,000 machines reporting once a minute: ~1.67M readings/minute ≈ **28,000 records/second**. At 1 KB each that's ~28 MB/s, so roughly **28+ Kinesis shards** at 1 MB/s each (plus headroom, so more like 40). DynamoDB at 1 KB/write = **28,000 WCU sustained**, and a GSI on the same items doubles it. S3 at 28 MB/s ≈ **2.4 TB/day raw**, which is the number that forces compaction to Parquet and lifecycle tiering immediately. 📌 All of this is arithmetic, not quoted pricing — do the multiplication live in the interview and say "I'd check the current per-unit prices."
  The **levers** that follow from those numbers: batch and aggregate at the edge or in the first consumer (one 60-reading payload per machine per hour instead of 60 separate writes changes the WCU line by an order of magnitude), compress and columnarise the archive, TTL the hot store aggressively, and set log retention to days not forever.
- **Likely follow-ups:** _"Which line would you attack first?"_ — DynamoDB writes, via aggregation. It's the biggest and the most reducible by design rather than by discount.
- **Trap / red flag:** Quoting dollar figures from memory. Do the arithmetic, flag the prices.
- **My hook:** Vkonnect cost reduction shows you think this way already.

</details>

---

## 4.15 Service-selection decision tables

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

## 4.16 Production troubleshooting drills

> **How to use these:** cover the answer, read the symptom, and say your **first three checks out loud** before reading on. That habit — naming specific metrics and queries rather than "I'd investigate" — is the single biggest differentiator in an AWS interview at this level.

---

**D1 🔴 Lambda throttling during a traffic spike**

| | |
|---|---|
| **Symptoms** | `Throttles` metric spikes; API returns 500/502; some events processed late or not at all |
| **First three checks** | 1. `Throttles` + `ConcurrentExecutions` for this function vs the **account** concurrency quota. 2. Is another function hogging unreserved concurrency? 3. Is the invocation sync, async or an event source mapping — because the _consequence_ differs |
| **Likely root causes** | Account quota reached; another function consuming shared concurrency; this function's own reserved concurrency set too low; duration grew (so concurrency = rate × duration grew) without traffic growing |
| **Fix** | Short term: raise the account quota (it's a support request, so not instant — do it _before_ you need it), or set reserved concurrency to protect this function. Medium: reduce duration (the fastest way to reduce concurrency), add SQS in front so spikes queue instead of fail |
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
| **Senior note** | Say plainly: _"SQS standard is at-least-once. The goal isn't zero duplicates, it's a consumer where duplicates don't matter."_ |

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
| **Prevention** | A response-shaping middleware so no handler can return a malformed response; a Lambda timeout comfortably below the API Gateway timeout so _you_ fail first with a useful message |
| **Senior note** | _"I want my Lambda timeout lower than the gateway's, so the error is mine and it's diagnosable."_ |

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
| **Senior note** | _"Timeout means dropped, refused means answered."_ That single heuristic tells you it's a network policy problem rather than an application one |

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
| **First three checks** | 1. Is it **all shards or one**? One shard → hot partition key. All → the consumer can't keep up. 2. Consumer Lambda `Duration` and `Errors` — a failing record retried forever blocks the shard. 3. Is the consumer being throttled by _its_ downstream (DynamoDB, OpenSearch)? |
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
| **Senior note** | _"Ordering guarantees and poison messages are the same coin. If you want ordering, you're accepting head-of-line blocking, so the DLQ isn't optional."_ |

---

**D12 🔴 p99 latency jumped right after a deploy**

| | |
|---|---|
| **Symptoms** | p50 unchanged, p99 up sharply; error rate normal; started within minutes of a release |
| **First three checks** | 1. **Cold starts** — Logs Insights on `@initDuration` before vs after (a bigger bundle or a new heavy dependency is the classic). 2. Did a **downstream call** get added to the hot path? X-Ray segment comparison. 3. Did **provisioned concurrency** get dropped, or did a new version start cold? |
| **Likely root causes** | Bundle grew (a new dependency imported at module scope); an N+1 introduced in a loop; a synchronous call added that used to be async; a new GSI query that's less selective; provisioned concurrency not applied to the new version |
| **Fix** | Roll back first (alias pointer — seconds), diagnose second. Then: lazy-import the heavy dependency, batch the N+1, restore provisioned concurrency on the new version |
| **Prevention** | Bundle-size check in CI with a budget; canary with a **latency** alarm, not just an error alarm; p99 on the dashboard next to p50, because p50-only monitoring is blind to exactly this |
| **Senior note** | _"p99 moving while p50 doesn't means a subset of requests — cold starts, one tenant, one key, or a retry path. That's a different investigation from 'everything got slower'."_ |

---

<!-- nav:start -->

---

[← Previous](./11-aws-deep-dive-the-core-part-9.md) · [Folder index](./README.md) · [Next →](./13-aws-deep-dive-the-core-part-11.md)

<!-- nav:end -->
