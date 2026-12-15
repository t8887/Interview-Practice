---
title: AWS deep dive — the core (continued 4)
description: 'Part 6 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (Messaging & events…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 6/22
---

# AWS deep dive — the core (continued 4)

## 4.4 Messaging & events

**Mental model**

- Four different jobs, four different services, and the interview is almost always about telling them apart: **SQS = work distribution** (one consumer per message, buffer, retries). **SNS = fan-out** (push to many subscribers, now). **EventBridge = routing** (content-based rules, decoupled producers and consumers, cross-account, replay). **Kinesis = ordered stream** (replayable log, per-shard ordering, many independent readers).
- **Everything is at-least-once.** Design consumers to be idempotent and stop trying to buy exactly-once.
- **Ordering costs throughput.** FIFO queues and stream shards both serialise per key, which is exactly why they can guarantee order.
- **A queue is a shock absorber.** It converts "we fell over during a spike" into "the queue got deeper for ten minutes".
- **Step Functions is for workflows, not messaging** — when you need state, branching, retries per step, and compensation.

---

**Q31 🔴 SQS standard vs FIFO — and when do you actually need FIFO?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Standard queues give effectively unlimited throughput, **at-least-once** delivery and **best-effort ordering** — messages can arrive out of order and more than once. FIFO queues give strict ordering **within a message group** and deduplication within a 5-minute window, at much lower throughput. My default is standard plus an idempotent consumer, because most workloads don't actually need global ordering — they need _per-entity_ ordering, which you get from the message group ID.
- **Deep dive:** The FIFO knobs: **`MessageGroupId`** is the ordering key — messages in the same group are delivered in order and only one in-flight at a time per group, while different groups process in parallel. So throughput is really "number of active groups × per-group rate", and choosing `machineId` as the group gives you per-machine ordering with fleet-wide parallelism. **`MessageDeduplicationId`** (explicit, or a content hash) suppresses duplicates for 5 minutes. Throughput: roughly **300 messages/sec per API action, 3,000 with batching**, and **high-throughput FIFO** raises that substantially. 📌 Verify current numbers — they've been raised more than once. The failure mode to name: a poison message **blocks its entire group** until it's removed (§4.16 D11), which is the price of ordering.
- **Likely follow-ups:**
  - _"Does FIFO give exactly-once?"_ — Exactly-once _processing_ only in the sense that dedup suppresses identical sends within 5 minutes. Across longer windows or after a consumer crash mid-work, no. Still be idempotent.
  - _"When have you genuinely needed ordering?"_ — State transitions where the last write wins incorrectly if reordered — e.g. `ENGINE_ON` then `ENGINE_OFF` arriving backwards leaves the machine wrongly showing as running.
- **Trap / red flag:** Defaulting to FIFO "to be safe". You've capped throughput and introduced group-blocking to solve a problem you may not have.
- **My hook:** UTEC CDC — standard queue with idempotent indexing. If asked why not FIFO: _"OpenSearch indexing by document ID is last-write-wins, and out-of-order updates were handled with a version field rather than by serialising the whole pipeline."_ `[Verify this matches what you actually did — if you didn't use a version field, say the simpler truth.]`

</details>

**Q32 🔴 How do you size a visibility timeout, and what goes wrong if you get it wrong?**
<details>
<summary>Answer</summary>

- **30-sec answer:** The visibility timeout is how long a message is hidden after a consumer receives it. It must be **longer than the worst-case processing time** — with Lambda the guidance is at least **six times the function timeout**, because the poller may hold a batch and retry internally. Too short and the message becomes visible again while you're still working on it, so a second consumer picks it up: duplicate processing. Too long and a genuinely failed message sits invisible for ages before anyone retries it.
- **Deep dive:** Maximum is **12 hours**. For variable-length work, call `ChangeMessageVisibility` to extend the lease as you go — a heartbeat — rather than setting a huge blanket timeout. If processing routinely approaches the timeout, that's a design smell: break the unit of work up, or move it to Step Functions where each step is separately bounded. Related settings: **message retention** (default 4 days, max 14) determines how long you have to fix a consumer outage before data is lost — I raise it to 14 days on anything important — and **long polling** (`ReceiveMessageWaitTimeSeconds` up to 20 s) which cuts empty receives and cost, and is on by default for Lambda event source mappings.
- **Likely follow-ups:**
  - _"Duplicates in the logs — first thing you check?"_ — Visibility timeout versus actual p99 processing duration. It's the single most common cause. §4.16 D2.
  - _"Max message size?"_ — **256 KB** 📌 verify; for larger payloads use the **extended client** pattern: store the body in S3 and send a pointer. Same pattern as the DynamoDB 400 KB limit.
- **Trap / red flag:** Leaving the default 30 seconds with a 60-second Lambda. Guaranteed duplicates.
- **My hook:** No incident story here → bridge honestly: _"I've set these from the start rather than debugging them after the fact — visibility at 6× and a DLQ with maxReceiveCount from day one."_

</details>

**Q33 🔴 Explain DLQs and redrive. What do you do with a dead letter?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A DLQ is a second queue that messages land in after failing `maxReceiveCount` times — that's the **redrive policy** on the source queue. It stops a poison message from cycling forever and, just as importantly, turns "silent repeated failure" into a visible, alarmable number. Then I treat the DLQ as an **inbox**: alarm on `ApproximateNumberOfMessagesVisible > 0`, inspect, fix the bug, and use **redrive** to move the messages back to the source queue.
- **Deep dive:** Redrive (DLQ redrive, available in console and API) is the bit people don't know — you don't have to write a script to move messages back. What matters operationally: the DLQ's **retention should be the maximum 14 days**, because a DLQ with 4-day retention silently deletes your evidence over a long weekend. I also alarm on **queue age** (`ApproximateAgeOfOldestMessage`) rather than just depth — depth can look fine while one stuck message ages. And I'd never auto-redrive without fixing the cause first; you just re-poison the queue.
- **Likely follow-ups:**
  - _"Lambda async DLQ vs destinations?"_ — Destinations carry the error context; prefer them (Q15).
  - _"DLQ for a Kinesis consumer?"_ — The on-failure destination gets record _metadata_, not the body; you replay from the stream using it.
- **Trap / red flag:** Having a DLQ with no alarm on it. That's a queue nobody looks at, which is worse than no queue because it creates false confidence.
- **My hook:** `[Fill in: did the UTEC CDC pipeline have a DLQ + alarm? If yes, say so — it's a strong operational-maturity signal.]`

</details>

**Q34 🔴 SNS vs EventBridge — they both fan out. Why two?**
<details>
<summary>Answer</summary>

- **30-sec answer:** SNS is **pub/sub for throughput**: a topic, subscribers, very high fan-out, low latency, cheap, and message filtering on attributes. EventBridge is **an event router**: rules match on the _content_ of the event, it has a schema registry, input transformers, cross-account and SaaS integrations, and — the differentiator — **archive and replay**. I use SNS when I want to notify many subscribers fast, and EventBridge when I want producers and consumers that don't know about each other, routed by content, with the ability to replay history.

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
  - _"SNS filtering vs EventBridge rules?"_ — SNS filters on message _attributes_ the publisher sets (and there's a payload-based option 📌); EventBridge matches on the event JSON itself, which means consumers can filter on data producers never thought to attribute.
  - _"Which for an internal domain-event bus?"_ — EventBridge, for the routing flexibility and replay.
- **Trap / red flag:** "EventBridge is just the new CloudWatch Events." It grew from it, but the routing, buses and replay are the product now.
- **My hook:** UTEC notification engine — `[fill in: SNS topics? EventBridge rules? both?]` This is your natural fan-out story; get the detail straight.

</details>

**Q35 🔴 Kinesis Data Streams: explain shards, partition keys and ordering.**
<details>
<summary>Answer</summary>

- **30-sec answer:** A stream is split into **shards**, and each shard is an ordered log. The **partition key** on each record is hashed to choose the shard, so **ordering is guaranteed per shard**, which in practice means per partition key. Throughput is per shard: roughly **1 MB/s or 1,000 records/s in**, and **2 MB/s out shared across standard consumers** 📌. So capacity planning is "how many shards", and the partition key choice decides both ordering _and_ whether the load spreads evenly.
- **Deep dive:** For machine telemetry the natural key is `machineId` — it gives per-machine ordering, which is what you actually need, and with many machines it distributes well. The failure is a **hot shard**: a key that gets far more traffic than the others (one very chatty machine, or worse, a constant like `"default"` or a low-cardinality key like region). Symptoms are write throttling (`ProvisionedThroughputExceededException`) on one shard while the stream looks under-utilised overall, and rising `IteratorAge` on that shard. Fixes: pick a higher-cardinality key; add a suffix to split a hot key across shards (giving up strict ordering for that key); or use **on-demand mode** which scales shards automatically — though it doesn't fix a single key that's hot, because one key still maps to one shard. **Enhanced fan-out** gives each consumer its own dedicated 2 MB/s per shard over a push model instead of sharing the 2 MB/s, at extra cost — the answer when a third and fourth consumer start starving the first two. Retention defaults to 24 hours and can go to 365 days 📌.
- **Likely follow-ups:**
  - _"Kinesis vs SQS for telemetry?"_ — Kinesis: ordering per machine, replay when a consumer has a bug, and multiple consumers off one stream. SQS: simpler, but consumed-and-gone and no ordering.
  - _"Firehose vs Data Streams?"_ — Firehose is managed **delivery** to S3/Redshift/OpenSearch with buffering and format conversion and no code; Data Streams is a stream you write consumers against. Common design: Data Streams for real-time consumers **and** a Firehose consumer archiving to S3.
  - _"What about MSK?"_ — Managed Kafka: pick it when you need Kafka's ecosystem, long retention with compaction, or you're migrating existing Kafka. More operational surface than Kinesis.
- **Trap / red flag:** Saying "Kinesis guarantees ordering" without the per-shard qualifier. Global ordering across a stream does not exist.
- **My hook:** ❌ **The gap.** Bridge via DynamoDB Streams (same shard/checkpoint/poison-record model) and do lab (b) in §4.17 — then replace this line with what you observed.

</details>

**Q36 🔴 Which do you pick: queue, pub/sub, event bus, stream or workflow?**
<details>
<summary>Answer</summary>

- **30-sec answer:** I ask four questions. _Does one consumer own each message, or many?_ One → SQS; many → SNS or EventBridge. _Do I need to replay?_ Yes → EventBridge archive or Kinesis. _Do I need ordering per entity?_ Yes → FIFO groups or stream partition keys. _Is there multi-step state with branching and compensation?_ Yes → Step Functions.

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
- **Likely follow-ups:** _"Why not just put everything on one stream?"_ — Coupling. Every consumer inherits the stream's shard model, and a change in one consumer's needs becomes a capacity conversation for everyone.
- **Trap / red flag:** Picking Kafka/MSK reflexively for everything. Ask what it buys you that Kinesis doesn't here.
- **My hook:** UTEC CDC + notification engine — you've built the SQS and fan-out halves; be clear that Kinesis is reasoned, not run.

</details>

**Q37 🔴 What does "at-least-once" force you to do, and how do you build backpressure?**
<details>
<summary>Answer</summary>

- **30-sec answer:** At-least-once forces **idempotent consumers** — a conditional write, a dedup table with a TTL, or a naturally idempotent operation like indexing by document ID (Q13). Backpressure means the system degrades by queueing rather than by failing: a queue between the fast producer and the slow consumer, a concurrency cap on the consumer so it can't overwhelm the database, and alarms on queue **age** so you find out while it's recoverable.
- **Deep dive:** The layered picture: producer → queue (absorbs the spike) → consumer with bounded concurrency (protects the store) → store with its own capacity limits. Where there's no queue, you need explicit shedding: reject early with `429` rather than accepting work you can't finish, because accepting it just moves the failure somewhere with less context. The metric that tells you the truth is **backlog age, not backlog depth** — depth tells you volume, age tells you how far behind you are, and age is what the user feels. For ECS I'd scale on **backlog per task** (queue depth ÷ running tasks) rather than CPU, because CPU on a consumer waiting for I/O tells you nothing.
- **Likely follow-ups:**
  - _"Poison messages?"_ — DLQ with `maxReceiveCount` (Q33); for streams, bisect-on-error plus a max record age (Q12).
  - _"How do you know you're behind?"_ — `ApproximateAgeOfOldestMessage` for SQS, `IteratorAge` for Kinesis/DynamoDB Streams. Alarm on both.
- **Trap / red flag:** "We'll just scale the consumer." Fine until the database is the bottleneck, at which point scaling the consumer accelerates the outage.
- **My hook:** UTEC — reserved concurrency on the indexing consumer existed precisely so a burst of MySQL changes couldn't push OpenSearch into 429 rejections.

</details>

**Q38 🟠 Step Functions Standard vs Express, and what's the Map state for?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Standard** workflows run up to a year, are exactly-once in execution semantics, keep full execution history and are priced per state transition — for long-running business processes. **Express** workflows run up to 5 minutes, are at-least-once, are priced by duration and memory, and handle very high volume — for short, high-throughput orchestration. **Map** runs the same steps over a collection; **Distributed Map** takes that to huge scale — it can read millions of objects from S3 and fan out to thousands of parallel child executions.
- **Deep dive:** What makes Step Functions worth the indirection: **per-state retry and catch** with backoff configured declaratively rather than written in every handler; **`waitForTaskToken`** callbacks so a workflow can pause for a human approval or an external system and resume when someone posts the token back; and **saga/compensation** — model the undo steps as explicit catch branches so a half-completed multi-service operation can roll itself back. The honest trade-off: Amazon States Language is verbose, local testing is awkward, and per-transition cost adds up on chatty workflows, which is why you don't orchestrate a two-step process with it.
- **Likely follow-ups:**
  - _"When not to use it?"_ — A single Lambda that does three things in sequence with no branching and no need for visibility. You've added cost and JSON for nothing.
  - _"Distributed Map vs SQS + Lambda?"_ — Distributed Map when you want a bounded, observable batch job with a completion state and per-item failure tolerance; SQS when it's a continuous stream of work.
- **Trap / red flag:** Claiming Step Functions is "exactly-once" end to end. Standard guarantees the _execution_ semantics; your Lambda task can still be retried, so the task must be idempotent.
- **My hook:** No production Step Functions story → bridge: _"I've orchestrated multi-step work with queues and state flags in DynamoDB, which is Step Functions hand-rolled and with worse observability. For the §5.3 file-processing pipeline I'd use the real thing."_

</details>

**Q39 🟠 How would you design an event schema that doesn't break consumers?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Treat the event as a published contract. Give it a **type and a version** (`machine.fault.detected.v1`), a stable **event ID** for idempotency, a **source**, an **occurred-at** timestamp separate from the ingestion timestamp, and a payload that carries **IDs plus the minimum facts**, not a dump of the producer's internal model. Then evolve **additively only** — new optional fields are fine, removing or retyping a field is a new version.
- **Deep dive:** Two more things I'd insist on. First, **occurred-at vs received-at** — for telemetry from intermittently-connected machines these differ by hours, and if you only record one you can't tell late data from new data (§5.2). Second, the **thin vs fat event** trade-off: a thin event (IDs only) keeps the contract small but forces every consumer to call back for details, which is a load amplifier; a fat event is self-contained but couples consumers to the producer's shape and risks carrying PII into places it shouldn't be. My default is thin-plus-essentials: the IDs, the fact, and the two or three fields most consumers need. EventBridge's **schema registry** can discover and generate types from events, which helps TypeScript consumers stay honest.
- **Likely follow-ups:** _"How do you deprecate v1?"_ — Publish both for a window, instrument consumption per version so you know who's still reading v1, then stop.
- **Trap / red flag:** Publishing your database row as the event. Now every consumer depends on your schema and you can't refactor.
- **My hook:** UTEC CDC — the change events flowing from MySQL to the indexer are exactly this problem; the index mapping is a contract too (§4.9).

</details>

**Q40 🟠 Walk me through making a payment-like operation idempotent end to end.**
<details>
<summary>Answer</summary>

- **30-sec answer:** The client generates an **idempotency key** and sends it as a header. The API stores it with a conditional write before doing anything: if the key is new, proceed and record the result; if it exists and is complete, return the **stored response** with the same status; if it exists and is in progress, return `409` so the client retries. The key is business-scoped, has a TTL, and the whole thing is one small DynamoDB table.
- **Deep dive:** The subtleties: (1) **hash the request body** and store it with the key, so the same key with a _different_ body is rejected rather than silently returning the wrong cached answer. (2) Record the **response**, not just "done", or a retried client gets a 200 with no body. (3) Choose the TTL for the client's realistic retry window — 24 hours is a common choice. (4) The claim must be a **conditional write**, not a read-then-write. This is the same machinery as Q13; the difference is the key comes from the client rather than being derived from an event.
- **Likely follow-ups:** _"What if the work succeeds but writing the completion record fails?"_ — You're back to at-least-once; either make the underlying operation itself conditional, or accept the retry and let the conditional write on the _business_ record be the real guard. Naming that honestly is the senior answer — there is no perfect solution without a transaction spanning both systems.
- **Trap / red flag:** Using a random UUID generated _server-side_ as the idempotency key. It has to come from the client, or every retry is a new key.
- **My hook:** No payments story → bridge: _"The notification engine had the same shape — don't send the same alert twice — and the fix is a dedup record, not a cleverer delivery guarantee."_

</details>

**Q41 🟢 EventBridge Pipes, Scheduler and archive/replay — when have they earned their place?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Pipes** when I'd otherwise write a Lambda whose entire job is "read from X, maybe enrich, write to Y" — DynamoDB Streams to EventBridge, SQS to Step Functions. It removes code I'd have to test and monitor. **Scheduler** for anything cron-like: it scales to huge numbers of schedules, supports one-off future schedules and time zones, and doesn't clutter the default event bus. **Archive/replay** for the incident where a consumer had a bug for six hours and you need those events again.
- **Deep dive:** Replay is worth understanding precisely: you archive events on a bus with a retention period and an optional filter, then replay a time range to specific rules. Consumers see the events again — which is exactly why idempotency is not optional. The Pipes trade-off is that logic hidden in a Pipe's enrichment/filter config is less visible than logic in a repo; I'd use Pipes for genuinely trivial glue and keep anything with business meaning in code.
- **Likely follow-ups:** _"Replay vs Kinesis replay?"_ — EventBridge replays _routed events_ to rules; Kinesis replays raw records from a shard position. Different granularity, different use case.
- **Trap / red flag:** Enabling replay without idempotent consumers, then replaying into production.
- **My hook:** UTEC data-sync tooling — your **manual re-index by userId/orderId** is a hand-built replay mechanism. Saying _"I built the replay tool because I needed it during an incident"_ is stronger than knowing the feature exists.

</details>

**Q42 🟢 SQS message size limits and the large-payload pattern.**
<details>
<summary>Answer</summary>

- **30-sec answer:** SQS caps a message at **256 KB** 📌 (and SNS similarly 📌). For anything larger the pattern is the same everywhere in AWS: **put the payload in S3 and send a pointer**. The Amazon SQS Extended Client does this transparently for Java; in Node I implement it directly — upload to S3 with a deterministic key, send `{ s3Bucket, s3Key, contentLength }`, and the consumer fetches and then deletes.
- **Deep dive:** Details that matter: set an **S3 lifecycle rule** to expire the payload bucket so orphaned objects from failed consumers don't accumulate; make the S3 key **deterministic** from the business key so a retry overwrites rather than duplicating; and remember the consumer now has _two_ failure modes (message received but object missing) so handle the 404 explicitly rather than crashing the batch. The same pattern applies to DynamoDB's 400 KB item limit and to API Gateway's payload limit — the general principle is **"large binary never travels through the control path."**
- **Likely follow-ups:** _"Lambda payload limits interact here?"_ — Yes: 6 MB synchronous, 256 KB asynchronous 📌, which is another reason large objects go via S3.
- **Trap / red flag:** Base64-encoding a 5 MB file into a queue message. It won't fit, and if it did, it would be the wrong design.
- **My hook:** §5.3 uses exactly this for large field-data file uploads — presigned multipart to S3, event carries the key.

</details>

**Mermaid — the fan-out shape I'd draw on the whiteboard:**

_Figure: 4.4 Messaging & events._

```mermaid
flowchart LR
  accTitle: 4.4 Messaging & events
  accDescr: Diagram of 4.4 messaging & events.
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

<!-- nav:start -->

---

[← Previous](./05-aws-deep-dive-the-core-part-3.md) · [Folder index](./README.md) · [Next →](./07-aws-deep-dive-the-core-part-5.md)

<!-- nav:end -->
