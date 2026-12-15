---
title: AWS deep dive — the core (continued 2)
description: 'Part 4 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (Lambda…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 4/22
---

# AWS deep dive — the core (continued 2)

## 4.2 Lambda

**Mental model**

- Lambda gives you an **execution environment**, not a container you own. Its life is `INIT → INVOKE → (freeze) → INVOKE → … → SHUTDOWN`. Everything about cold starts, connection reuse and background work follows from that one sentence.
- **Between invocations the environment is frozen, not running.** A `setTimeout` or an un-awaited promise doesn't progress after you return — it may resume on the next invocation, in the wrong request's context, or never.
- **Concurrency is the unit of scale, not requests.** `concurrency ≈ requests/sec × avg duration`. Every capacity and cost conversation starts there.
- **Memory is the only performance dial** — CPU (and network) scale with it. A 256 MB function is often _more expensive_ than a 1024 MB one because it runs four times as long.
- **Three invocation models, three failure behaviours:** synchronous (caller handles the error), asynchronous (Lambda retries twice, then DLQ/destination), and event source mappings (the poller owns retries and ordering).

---

**Q9 🔴 Walk me through a cold start, and four ways you'd cut it.**
<details>
<summary>Answer</summary>

- **30-sec answer:** A cold start happens when there's no warm execution environment to take the request, so Lambda has to create one: download the code, start the runtime, and run my module-level initialisation — imports, SDK client construction, config fetches — before the handler is called. That init code is the part I actually control. The four levers I use are: bundle smaller with esbuild, only import what I need and lazy-load the rest, do init once outside the handler, and where latency really matters, provisioned concurrency.
- **Deep dive:** Breaking it down: there's AWS-side time (fetching and unpacking code, starting the runtime), which I influence mainly through package size, and there's my **INIT phase**, which is usually the dominant term in a badly-built Node function. The big wins in Node specifically: **bundle with esbuild** so you ship one minified file instead of a `node_modules` tree — this is often the single biggest improvement; **import granularly** — `@aws-sdk/client-dynamodb` not `aws-sdk`, and only the commands you use, since SDK v3's modular clients exist precisely for this; **lazy-require** heavy dependencies that only some code paths need; and **construct SDK clients at module scope** so they're reused across warm invocations. Beyond code: **arm64/Graviton** typically gives better price-performance, and **provisioned concurrency** keeps N environments initialised and warm, which eliminates the init cost for those N — at a price, since you're paying for idle. For traffic with a known shape, I'd put Application Auto Scaling on provisioned concurrency rather than a flat number. **SnapStart** takes a snapshot of an initialised environment and restores from it — 📌 **Verify runtime support before quoting this; it launched for Java and later added Python and .NET; do not claim Node.js support unless you've checked.**
- **Likely follow-ups:**
  - _"When is provisioned concurrency the wrong answer?"_ — When cold starts are rare or the workload is asynchronous. You're paying continuously to fix a p99 on an event pipeline nobody is waiting on.
  - _"Does a VPC still make cold starts terrible?"_ — That was the **old** answer. Hyperplane ENIs (2019) moved ENI setup out of the per-invocation path; VPC cold-start overhead is now small. Saying "VPC adds 10 seconds" dates you.
  - _"How do you measure it?"_ — CloudWatch Logs Insights on `@initDuration` (§4.11), and the `Init Duration` line in the REPORT record.
- **Trap / red flag:** "I use a CloudWatch Events rule to ping the function every 5 minutes." Warming pings are a stale hack — they don't scale past one environment, they cost invocations, and provisioned concurrency is the supported answer. Mention it only to dismiss it.
- **My hook:** Vkonnect EC2 → Lambda — cold starts were one of the two things that actually bit during the migration (the other was connections). `[Fill in: what you did — bundling? memory bump? what the p95 went to.]`

</details>

**Q10 🔴 Reserved vs provisioned concurrency — and what happens when you're throttled?**
<details>
<summary>Answer</summary>

- **30-sec answer:** They sound similar and do opposite things. **Reserved concurrency** is a _cap and a guarantee_: it carves out N of the account's concurrency for this function, so the function can never exceed N and nothing else can steal those N from it. **Provisioned concurrency** is _pre-warmed capacity_: N environments already initialised, so requests up to N don't pay a cold start. Reserved is about protecting the blast radius; provisioned is about latency.
- **Deep dive:** The account has a regional concurrent-execution quota — **1,000 by default**, raisable on request. Unreserved concurrency is shared, so one runaway function can starve every other function in the account; reserved concurrency is how I stop that. I also use it as a deliberate throttle — for example capping the concurrency of a function that writes to RDS so I don't exhaust database connections (§4.7), or setting it to **zero** as a kill switch to stop a misbehaving consumer without deleting anything. When you exceed available concurrency: **synchronous** invocations get a `429 TooManyRequestsException` and the caller sees it (API Gateway surfaces 500/502 unless you handle it); **asynchronous** invocations are retried internally with backoff for up to about 6 hours before going to the DLQ/destination; **SQS event source mappings** just leave the messages on the queue and the poller backs off, which is why SQS in front of Lambda is such a good shock absorber. The metrics are `Throttles`, `ConcurrentExecutions` and `ClaimedAccountConcurrency`. 📌 Verify current metric names and the default quota.
- **Likely follow-ups:**
  - _"How fast does Lambda scale up?"_ — Each function scales independently now, in steps of 1,000 concurrent executions per 10 seconds, up to the account limit. This **replaced** the older account-wide burst-limit model (500–3000 initial burst plus 500/minute). 📌 Verify — this is the most commonly out-of-date Lambda fact in interviews.
  - _"Reserved concurrency of 0?"_ — Kill switch.
- **Trap / red flag:** Saying reserved concurrency pre-warms anything. It doesn't; it's purely an allocation.
- **My hook:** UTEC — reserved concurrency on the OpenSearch indexing consumer so a burst of changes couldn't overwhelm the cluster with `429`s (§4.9).

</details>

**Q11 🔴 How does Lambda handle a partially failed SQS batch?**
<details>
<summary>Answer</summary>

- **30-sec answer:** By default, if the handler throws, the **entire batch** goes back on the queue and every message is retried — including the ones that already succeeded, which is how you get duplicate side effects. The fix is **partial batch response**: set `ReportBatchItemFailures` on the event source mapping and return `{ batchItemFailures: [{ itemIdentifier: messageId }] }` listing only the ones that failed. Lambda deletes the rest and only those are redelivered.
- **Deep dive:** Three things have to be true for this to work. (1) The function must return that shape **and not throw** — if it throws, the whole batch is retried regardless of what you were about to return. (2) The **visibility timeout** on the queue must be comfortably larger than the function timeout — the usual guidance is at least six times, because the poller may be holding messages while the function runs, and a too-short visibility timeout means messages reappear while you're still processing them, which is a duplicate-processing generator. (3) You still need a **DLQ with a `maxReceiveCount` redrive policy** so a permanently-bad message leaves the queue instead of cycling forever. For **FIFO** queues the semantics differ: failures stop processing for that **message group** to preserve order, and returning partial failures means everything after the failed message in that group is retried too — which is correct, but it means a poison message blocks its group (§4.16 D11). I also set **maximum concurrency** on the event source mapping when the downstream is the bottleneck — it limits concurrent invocations from that queue without reserving account concurrency.
- **Likely follow-ups:**
  - _"So messages can still be processed twice?"_ — Yes. SQS standard is **at-least-once**. Partial batch response reduces duplicates; it doesn't eliminate them. Consumers must be idempotent (Q40).
  - _"Batch size vs latency?"_ — Bigger batches are more efficient but increase the blast radius of a failure and the time-to-first-processing. A batching window trades latency for fewer invocations.
  - _"What if processing legitimately takes longer than the visibility timeout?"_ — Extend it per-message with `ChangeMessageVisibility`, or redesign so the unit of work is smaller.
- **Trap / red flag:** Saying "SQS guarantees exactly-once." Only FIFO queues offer deduplication, and only within a 5-minute dedup window — that is not the same as exactly-once processing.
- **My hook:** UTEC OpenSearch CDC — MySQL → SQS → Lambda → OpenSearch. Indexing is naturally idempotent because I index by document ID, so a replay overwrites rather than duplicates. That's a design choice worth stating out loud: **I made the consumer idempotent by using a deterministic document ID instead of trying to make delivery exactly-once.**

</details>

**Q12 🔴 Compare SQS, Kinesis and DynamoDB Streams as Lambda event sources.**
<details>
<summary>Answer</summary>

- **30-sec answer:** SQS is a **queue**: messages are consumed and deleted, there's no ordering in standard queues, and scale comes from more consumers. Kinesis and DynamoDB Streams are **logs**: records stay for a retention period, ordering is guaranteed _per shard_, consumers checkpoint a position, and multiple independent consumers can read the same data. The practical consequence is the failure mode — a bad message in SQS affects one message; a bad record in a shard blocks that shard until you handle it.

| | SQS | Kinesis Data Streams | DynamoDB Streams |
|---|---|---|---|
| Model | Queue, delete on ack | Log with retention | Log with retention (change capture) |
| Ordering | None (standard) / per group (FIFO) | Per shard, by partition key | Per partition key |
| Replay | No — gone once deleted | Yes, within retention | Within 24 h 📌 |
| Multiple consumers | Each message to one consumer | Many, independently | Limited 📌 |
| Scaling knob | More concurrency | Shard count (or on-demand) | Managed |
| Poison record | Affects one message → DLQ | **Blocks the shard** until bisect/retry limits | Same |
| Retention | Up to 14 days | Up to 365 days 📌 | 24 h 📌 |

- **Deep dive:** For stream sources the event source mapping options that matter are: **`BisectBatchOnFunctionError`** — on failure, split the batch in half and retry each half, binary-searching down to the single bad record; **`MaximumRetryAttempts`** and **`MaximumRecordAgeInSeconds`** so a poison record eventually gets discarded rather than blocking forever; **`DestinationConfig` / on-failure destination** so the discarded record lands somewhere you can inspect (an SQS DLQ gets the _metadata_, not the record body, which surprises people — you use it to find and replay from the stream); and **`ParallelizationFactor`**, which lets up to 10 concurrent invocations process a single shard while preserving per-partition-key order. Without those, the default behaviour is retry-until-it-expires, and `IteratorAge` climbing is your first symptom.
- **Likely follow-ups:**
  - _"Why would you pick Kinesis over SQS?"_ — Ordering per key, replay, and fan-out to several independent consumers. Telemetry is the canonical case: one stream feeding a hot store, an archiver and an alerting consumer, each with its own position.
  - _"Why SQS over Kinesis?"_ — Simplicity, per-message failure isolation, no shard management, and scaling that doesn't require capacity planning.
- **Trap / red flag:** Saying "Kinesis scales automatically" without qualifying — provisioned mode does not; on-demand does, within limits. 📌 Verify current on-demand scaling behaviour.
- **My hook:** ✅ SQS and DynamoDB Streams — UTEC CDC pipeline. ❌ Kinesis is the named gap; use the bridge in §3.4 and the lab in §4.17(b).

</details>

**Q13 🔴 A Lambda writes to DynamoDB and sends an email. It's invoked twice for the same event. What do you do?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Assume it _will_ be invoked twice — every AWS event source is at-least-once — and make the handler idempotent. For the DynamoDB write, use a **conditional write** so the second attempt is a no-op. For the email, which is a non-idempotent external side effect, I need an idempotency record: derive a key from the event, claim it with a conditional `PutItem`, and if the claim fails because a record already exists, skip the send.
- **Deep dive:** The pattern I'd write: a DynamoDB table with the idempotency key as the partition key, a status field, the response payload and a TTL. On entry, `PutItem` with `ConditionExpression: 'attribute_not_exists(pk)'`. If that succeeds I'm the first — do the work, then update the record to `COMPLETED` with the result. If it fails with `ConditionalCheckFailedException`, I read the existing record: if it's `COMPLETED` I return the stored response; if it's `IN_PROGRESS` I either throw so the message is retried later or wait, depending on whether the caller is synchronous. The TTL stops the table growing forever. **Powertools for AWS Lambda (TypeScript)** implements exactly this as the `idempotent` decorator/wrapper over a DynamoDB persistence store, and I'd use it rather than hand-roll — it handles the in-progress race, the expiry and the payload hash. The key choice matters: for SQS use a business key (order ID, machine ID + timestamp), **not** the SQS `messageId`, because a genuine retry of the same business event may arrive with a new message ID.
- **Likely follow-ups:**
  - _"Where do the duplicates come from?"_ — SQS at-least-once redelivery, async Lambda retries, a visibility timeout that fired mid-processing, or the producer retrying after a timeout where the request actually succeeded.
  - _"Can't you use a FIFO queue's deduplication?"_ — Only within a 5-minute window and only for identical bodies. Useful, not sufficient.
  - _"What about ordering guarantees plus idempotency?"_ — Different problems. Idempotency handles repeats; ordering needs a FIFO group or a stream partition key.
- **Trap / red flag:** "I'll check if the row exists first, then insert." That's a read-then-write race. Use a conditional write; that's what they're for.
- **My hook:** UTEC — indexing by deterministic document ID made the OpenSearch consumer naturally idempotent. For the notification engine, `[fill in: how you avoided sending duplicate notifications — dedupe key? state flag?]`.

</details>

**Q14 🔴 How do you pick a Lambda's memory setting?**
<details>
<summary>Answer</summary>

- **30-sec answer:** I don't guess — I measure. Memory and CPU are coupled: more memory means proportionally more CPU and network, so for anything CPU-bound raising memory often _reduces_ cost because duration falls faster than the per-ms price rises. I run **AWS Lambda Power Tuning** (a Step Functions state machine that invokes the function across memory settings and plots cost against duration) and pick from the curve.
- **Deep dive:** Memory ranges from **128 MB to 10,240 MB**, and you're billed for GB-seconds plus a per-request charge. 📌 Verify the current vCPU crossover point — roughly, you get one full vCPU somewhere near 1.8 GB, and more than one above that, which matters because a single-threaded Node handler can't use the second core for its own JavaScript, but _can_ benefit for garbage collection and for anything in the libuv thread pool (§6.1). The counter-intuitive case: a function doing JSON parsing and crypto at 128 MB may cost more than at 1024 MB. The case where more memory doesn't help: a function that spends 900 ms waiting on a database — you're paying for idle wall-clock time, and the fix is the database or concurrency, not memory. Also consider **arm64/Graviton**, which is typically cheaper per GB-second and often faster for Node workloads — the migration is usually just a runtime-architecture flag plus rebuilding any native dependencies. 📌 Verify current pricing delta.
- **Likely follow-ups:**
  - _"Where does that leave the timeout?"_ — Set it to slightly above realistic p99, not the 15-minute maximum. A too-generous timeout turns a hung downstream call into 15 minutes of billing per invocation and delays your alarm.
  - _"What would you monitor?"_ — `Duration` p95/p99, `MaxMemoryUsed` from the REPORT line, and cost per invocation.
- **Trap / red flag:** "I set everything to 128 MB to save money." It's the single most common Lambda cost mistake.
- **My hook:** No direct story → bridge: _"On Vkonnect I sized by trial during the migration; the disciplined version is Power Tuning, which I'd run on any function with real volume."_

</details>

**Q15 🔴 Sync vs async invocation — how do errors and retries differ?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Synchronous** (API Gateway, ALB, SDK `Invoke`): the caller waits, gets the response or the error, and **Lambda does not retry** — retrying is the caller's decision. **Asynchronous** (S3 events, SNS, EventBridge, `Invoke` with `Event`): Lambda takes the event into an internal queue, returns `202` immediately, and on failure **retries twice** with delays, then sends the event to a **dead-letter queue or an on-failure destination**. **Event source mappings** (SQS, Kinesis, DynamoDB Streams) are a third model where a Lambda-managed poller reads the source and the source's semantics govern retries.
- **Deep dive:** For async I strongly prefer **destinations** over the older DLQ: `OnFailure` _and_ `OnSuccess` destinations can be SQS, SNS, EventBridge or another Lambda, and the payload includes the original event plus the response/error context — a DLQ only gets the event, so you lose the reason. You can also tune `MaximumRetryAttempts` (0–2) and `MaximumEventAge` on the async config. The subtle one: if the function is **throttled** rather than erroring, async invocations are retried for up to ~6 hours, so a throttled async workload looks like silence followed by a flood, not like errors. 📌 Verify the current retry window.
- **Likely follow-ups:**
  - _"Where does SNS → Lambda fit?"_ — Async invocation, so Lambda's own retry policy applies; but SNS _also_ has its own delivery retry policy before that. Two retry layers stacked.
  - _"Why is a DLQ not enough?"_ — You get the event but not the error. Destinations give you both.
- **Trap / red flag:** Saying "Lambda always retries three times." Only async does, and it's two retries (three attempts).
- **My hook:** UTEC notification engine — `[fill in: async invocation? DLQ or destination? what you did with the failures]`.

</details>

**Q16 🟠 Lambda in a VPC — when, and what does it cost you?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Put a Lambda in a VPC only when it must reach something private — RDS, ElastiCache, an internal ALB, a VPC-only OpenSearch domain. It is **not** a security upgrade by itself; a Lambda outside a VPC still runs in an AWS-managed isolated environment and still needs IAM to reach anything. The cost is that a VPC Lambda has **no route to the internet by default**, so calls to public AWS APIs or third parties fail with a timeout, not an error, until you add a NAT Gateway or VPC endpoints.
- **Deep dive:** Since 2019 Lambda uses **Hyperplane ENIs**: ENIs are created and shared per unique subnet + security group combination rather than per concurrent execution, which removed both the ENI-exhaustion problem and most of the VPC cold-start penalty. The two things that still bite: (1) **egress** — you need a NAT Gateway in each AZ (which costs an hourly charge plus per-GB processing and becomes a real bill at telemetry volumes), or **VPC endpoints**: a _gateway_ endpoint for S3 and DynamoDB, which is free, and _interface_ endpoints (PrivateLink) for everything else, which cost per hour per AZ plus per GB but keep traffic off NAT. For a Lambda that only talks to DynamoDB and S3, gateway endpoints mean **no NAT at all** — that's the design I'd push. (2) **Subnet IP space** — use private subnets across at least two AZs with enough addresses.
- **Likely follow-ups:**
  - _"The function times out calling an external API. First check?"_ — §4.16 D7: is it in a VPC, is it in a private subnet, is there a NAT, is there a route, is the security group's egress open, does the NACL allow return traffic.
  - _"Gateway vs interface endpoint?"_ — Gateway: S3 and DynamoDB only, route-table based, free. Interface: an ENI in your subnet with a private DNS name, costs money, works for most services.
- **Trap / red flag:** "I put my Lambdas in a VPC for security." Unless they need private resources, you've added failure modes and cost for nothing.
- **My hook:** UTEC — OpenSearch and MySQL access patterns. `[Fill in: were the Lambdas VPC-attached? NAT or endpoints? This is a great detail to have ready.]`

</details>

**Q17 🟠 Versions, aliases and safe deployment.**
<details>
<summary>Answer</summary>

- **30-sec answer:** `$LATEST` is mutable and shouldn't be what production points at. Publishing a **version** freezes the code and configuration immutably. An **alias** is a named pointer to a version — `prod`, `staging` — and it's what triggers and API Gateway integrations should reference, so a deploy is just moving the pointer. Aliases support **weighted routing**, so I can send 10% of traffic to the new version and the rest to the old one.
- **Deep dive:** The production pattern is alias weighting driven by **CodeDeploy**, which supports canary (`Canary10Percent5Minutes`) and linear (`Linear10PercentEvery1Minute`) strategies with **automatic rollback on a CloudWatch alarm**. That's the part that matters: a canary with no alarm attached is just a slower way to break production. I'd wire the alarm to the function's `Errors` metric and to a business-level metric if there is one. SAM and CDK both generate this. The gotcha is that **provisioned concurrency is configured per version or alias**, so a new version starts cold unless you provision it before shifting traffic, and weighted aliases with provisioned concurrency need the provisioning on both sides during the shift.
- **Likely follow-ups:**
  - _"How do you roll back?"_ — Point the alias at the previous version. Seconds, no rebuild.
  - _"What about the database?"_ — Code rollback is easy; schema rollback isn't. Expand/contract migrations (§4.7) so old and new code both work against the intermediate schema.
- **Trap / red flag:** Wiring API Gateway directly to `$LATEST` and then deploying during business hours.
- **My hook:** Vkonnect — zero-downtime deploys were an explicit goal of the Lambda migration. `[Fill in: aliases? CodeDeploy canaries? or just SAM deploys?]`

</details>

**Q18 🟠 Layers vs bundling vs container images.**
<details>
<summary>Answer</summary>

- **30-sec answer:** For Node/TypeScript I **bundle with esbuild** by default — one small artifact, fastest cold start, dependencies versioned with the code, reproducible. **Layers** I use for genuinely shared, rarely-changing things — an extension like the Parameters and Secrets extension, or a native binary — not as a way to share application code, because a layer becomes a hidden coupling nobody can see in the function's repo. **Container images** when the artifact is genuinely large (up to 10 GB, versus the 250 MB unzipped limit for zip deployments 📌) or the team's tooling is container-first and consistency with ECS matters more than cold start.
- **Deep dive:** The layer anti-pattern is real: a "common" layer shared by 40 functions means bumping it redeploys nothing, but changes behaviour everywhere at once with no per-function test. Version pinning helps but you've reinvented a package registry, worse. If you want shared code, publish an internal npm package. On image-based functions, cold start is generally competitive because Lambda caches and lazily loads image layers, but the build/push loop is slower and you own base-image patching. 📌 Verify current size limits.
- **Likely follow-ups:** _"ESM or CommonJS?"_ — §6.6; ESM works on modern runtimes and enables top-level await for init, but check bundling and any CJS-only dependency.
- **Trap / red flag:** Shipping the whole `node_modules` in a zip and then complaining about cold starts.
- **My hook:** `[Fill in: how the 245+ Vkonnect Lambdas were packaged — SAM with per-function zips? A shared layer? This is a good concrete detail.]`

</details>

**Q19 🟠 Anti-patterns: what would you refuse to build with Lambda?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Three things. **Synchronous Lambda-to-Lambda chains** — you pay twice for the same wall-clock time, you inherit the sum of the timeouts, and you've built a distributed monolith with no backpressure; put a queue or Step Functions between them. **Recursive invocation** — a function writing to the bucket or queue that triggers it, which is an unbounded bill (Lambda now detects and stops some recursive loops 📌, but don't rely on it). And **long-running or steadily-high-throughput compute** — past the 15-minute limit, or at a duty cycle where Fargate is simply cheaper.
- **Deep dive:** The fourth I'd add is **Lambda in front of a relational database at high concurrency** without RDS Proxy (§4.7). On the "Lambda-lith vs function-per-route" debate: a single function handling all routes via an embedded Express/Fastify app is easier to develop, test locally and share code in, and has fewer cold starts because traffic keeps one pool of environments warm — but you lose per-route IAM scoping, per-route concurrency limits and per-route metrics, and the bundle is bigger so the cold start that does happen is worse. Function-per-route gives least privilege and surgical scaling at the cost of operational sprawl. My honest position: **function-per-route for anything with distinct permissions or distinct scaling behaviour, a shared function for a cluster of trivial CRUD routes on the same table.** Absolutism in either direction is the wrong answer.
- **Likely follow-ups:** _"You mentioned 245+ Lambdas — isn't that sprawl?"_ — Answer honestly: it's the cost of the per-function model, and it's paid in IaC discipline, consistent naming, shared tooling and dashboards. §4.12.
- **Trap / red flag:** "Serverless is always cheaper." At sustained high utilisation it isn't, and saying so shows you've only read the marketing.
- **My hook:** Vkonnect — the 245+ Lambda estate is a genuine talking point _and_ a genuine trade-off. Own both halves.

</details>

**Q20 🟠 Node.js specifics inside Lambda — what survives between invocations?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Everything at module scope survives: SDK clients, database connection pools, cached config, and — importantly — any global mutable state, which is a bug waiting to happen. What does _not_ reliably survive is anything still in flight when you return: the environment is **frozen**, so an un-awaited promise or a pending `setTimeout` is paused and may resume during a _later, unrelated_ invocation.
- **Deep dive:** Practical rules I follow: construct SDK clients **once at module scope** — creating a `DynamoDBClient` per invocation re-does credential resolution and TLS handshakes. Cache config and secrets at module scope **with a TTL**. Never store per-request state in a module-level variable — under concurrency you're fine (each environment is single-request), but across invocations in the same environment you'll leak one user's data into another's response, which is the worst class of bug. Always `await` everything you start, or explicitly fire-and-forget with a written comment explaining why. On **keep-alive**: TCP connection reuse to AWS endpoints is a real latency win, and AWS SDK v3's Node HTTP handler enables keep-alive by default — the old `AWS_NODEJS_CONNECTION_REUSE_ENABLED=1` environment variable was a v2-era fix. 📌 Verify for the SDK version you're on.
- **Likely follow-ups:**
  - _"What's `context.callbackWaitsForEmptyEventLoop`?"_ — A callback-style-handler flag; setting it `false` lets the function return without waiting for the event loop to drain. With `async` handlers the promise resolution ends the invocation. Knowing this is a good signal you've actually dealt with hanging Lambdas.
  - _"Why did my function return but the work didn't happen?"_ — Un-awaited promise, frozen environment.
- **Trap / red flag:** Opening a new database connection inside the handler on every invocation.
- **My hook:** UTEC — the **stale-connection bug**: Lambda reused a pooled MySQL connection that the server had already timed out, producing intermittent errors. Fixed with a health check before reuse and handling the "server has gone away" error with reconnect. That's a genuinely good story — it proves you understand the frozen-environment model from the wrong side of an incident.

</details>

**Q21 🟢 What does Powertools for AWS Lambda give you that you'd otherwise hand-roll?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Three things I'd otherwise build badly: a **Logger** that emits structured JSON with the request ID and cold-start flag injected automatically, a **Tracer** that wraps the handler and SDK clients for X-Ray without manual segments, and **Metrics** using CloudWatch **Embedded Metric Format**, so metrics are emitted as part of the log line instead of a blocking `PutMetricData` API call. Plus **idempotency** (Q13), **parameters** with TTL caching (Q5), and **batch processing** helpers that implement partial batch response correctly.
- **Deep dive:** EMF is the non-obvious win: `PutMetricData` is a network call in your request path with its own throttling limits; EMF writes a specially-structured log line and CloudWatch extracts the metric asynchronously, so custom metrics cost you nothing in latency and come with the dimensions you choose. The batch-processing utility matters because hand-written partial batch response is easy to get subtly wrong — particularly the "don't throw" rule from Q11.
- **Likely follow-ups:** _"What do you log?"_ — §4.11: structured JSON, a correlation ID propagated end to end, never PII or tokens.
- **Trap / red flag:** `console.log` of whole event objects. At telemetry volume that's a CloudWatch Logs bill that will get noticed, and it's where PII leaks into logs.
- **My hook:** No direct Powertools story → bridge: _"I've built the pieces by hand — structured logging and request IDs on UTEC — and Powertools is the version I'd adopt rather than re-implement."_

</details>

**Q22 🟢 Explain the Lambda execution environment lifecycle, including extensions.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Three phases. **INIT**: the runtime starts, extensions register, and my module-level code runs — this is the cold-start cost and it gets a CPU boost. **INVOKE**: the handler runs, once per event, and between events the environment is **frozen** — clocks stop for your code, background work pauses. **SHUTDOWN**: when the environment is reclaimed, the runtime gets a signal and extensions get a short window to flush. Your handler is not called during shutdown, which is why you can't rely on a shutdown hook to flush application buffers.
- **Deep dive:** Extensions run as separate processes in the same environment and hook the lifecycle — that's how the Parameters and Secrets extension keeps a local cache, and how log-forwarding extensions ship logs to a third party via the Telemetry API without the function doing it. The freeze/thaw behaviour is also why **background flushing is dangerous**: a metrics buffer flushed on a timer may sit frozen for minutes and then flush stale data, or never flush if the environment is reclaimed. Emit synchronously (EMF via stdout) or flush before returning.
- **Likely follow-ups:** _"How long does a warm environment live?"_ — Not documented and not guaranteed; treat it as "minutes, maybe". Never build correctness on it.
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
| "Lambda payload limit is 6 MB" | 6 MB **synchronous** (request _and_ response), **256 KB asynchronous**. Response streaming raises the response ceiling for streaming-enabled functions. 📌 |
| "Lambda can't do more than 15 minutes" | Still true — and still the right reason to reach for Fargate or Step Functions |
| "SnapStart fixes Node cold starts" | 📌 **Do not claim this.** Verify runtime support before mentioning it |

---

<!-- nav:start -->

---

[← Previous](./03-aws-deep-dive-the-core-part-1.md) · [Folder index](./README.md) · [Next →](./05-aws-deep-dive-the-core-part-3.md)

<!-- nav:end -->
