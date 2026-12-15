---
title: 5. System design — AWS-centric
description: 'Part 14 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): System design — AWS-centric (The framework…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 14/22
---

# 5. System design — AWS-centric

> **Why this matters:** you named system design as a weak area, and a Deere loop reportedly includes a project deep dive and senior technical rounds where this is how depth gets measured. It is also the round where a 6-year engineer can _look_ like an 8-year engineer or a 3-year one, depending entirely on structure. **Est. study time: 6 hours. Do design 1 twice.**
>
> ⚠️ **Framing discipline:** these scenarios are _inspired by John Deere's publicly described product ecosystem_ — Operations Center, JDLink, connected machines, and their public AWS testimonial naming DynamoDB, Kinesis, OpenSearch and S3. **They are not Deere's internal architecture and you must not present them as such.** If you use one in the interview, say: _"I've thought about this shape of problem using what's public about your products — tell me where the real constraints differ."_ That sentence is a strength, not a hedge.

## 5.1 The framework

**Seven phases, 45 minutes. Say the phase names out loud — it tells the interviewer you have a method.**

_Figure: 5.1 The framework._

```mermaid
flowchart TD
  accTitle: 5.1 The framework
  accDescr: Diagram of 5.1 the framework.
  A["1. Clarify<br/>functional + non-functional<br/>~5 min"] --> B["2. Estimate<br/>back-of-envelope<br/>~5 min"]
  B --> C["3. API + data model<br/>access patterns first<br/>~7 min"]
  C --> D["4. High-level design<br/>draw the boxes<br/>~8 min"]
  D --> E["5. Deep dives ×2–3<br/>where the difficulty is<br/>~15 min"]
  E --> F["6. Failure, security,<br/>cost, observability<br/>~5 min"]
  F --> G["7. Trade-offs +<br/>what changes at 10×<br/>~5 min"]
```

**Phase 1 — Clarify (5 min).** Never start drawing. Ask:

- _Functional:_ who are the users (operator? dealer? machine?), what are the top 3 things they do, what's explicitly out of scope?
- _Non-functional:_ how many machines/users, what read:write ratio, what latency matters and for which path, how fresh must data be, what's the retention requirement, what's the availability target?
- _The one question most candidates skip:_ **"what's the failure we're most trying to avoid?"** Losing data? Being slow? Being wrong? The answer reorders the whole design.

**Phase 2 — Estimate (5 min).** Do the arithmetic out loud and round aggressively. `100,000 machines × 1 reading/min = 1.67M/min ≈ 28k/sec`. At 1 KB that's 28 MB/s, ~2.4 TB/day. These numbers _choose your components_ — 28k writes/sec rules out a single relational writer immediately, and saying that connection out loud is the point of the exercise.

**Phase 3 — API and data model (7 min).** List the access patterns before choosing a store (§4.5). Sketch 3–5 endpoints. Name the entities and their keys.

**Phase 4 — High-level design (8 min).** Boxes and arrows, left to right, ingest → process → store → serve. Keep it to 8–10 boxes. Then **walk one request through it end to end** — that narration is what makes a diagram a design.

**Phase 5 — Deep dives (15 min).** Pick the two or three genuinely hard parts and go deep. Let the interviewer steer; if they don't, choose the ones with the most interesting trade-offs. This is where the marks are.

**Phase 6 — Operational reality (5 min).** Failure modes, security, cost drivers, what you'd monitor and alarm on. Most candidates never get here, and it's the cheapest place to differentiate.

**Phase 7 — Trade-offs and 10× (5 min).** Name what you gave up and what breaks first at ten times the load.

**Phrases that signal seniority:**

| Say this | Instead of |
|---|---|
| _"Before I design, what's the failure we most want to avoid?"_ | Starting to draw |
| _"I'll assume X — tell me if that's wrong, it changes the design."_ | Silently assuming |
| _"The trade-off here is A versus B; I'd take A because…"_ | "We'll use Kafka" |
| _"That's at-least-once, so the consumer has to be idempotent."_ | Ignoring delivery semantics |
| _"What breaks first at 10× is the …"_ | "It scales horizontally" |
| _"I'd alarm on backlog **age**, not depth."_ | "We'd monitor it" |
| _"I haven't run X in production — here's what I know and where my confidence ends."_ | Bluffing |

**Phrases to avoid:** "it just scales", "we'd use microservices", "Kafka" (without saying why not Kinesis), "we can cache that" (without saying what invalidates it), "that's a solved problem".

---

## 5.2 Design 1 — Connected-machine telemetry ingestion + near-real-time fleet dashboard

> 🎯 **Do this one first and do it twice.** It is the most likely design question in this loop, it maps directly onto the publicly-described product shape, and it exercises every AWS service in §4.

### Requirements

**Functional:** machines stream telemetry (location, engine hours, fuel, fault codes) over cellular. Operators see a live fleet dashboard with each machine's current status and recent history, can filter and search across the fleet, and get alerted on faults. Historical data is available for analysis.

**Non-functional (my stated assumptions — state yours explicitly):**

- `[300,000]` machines, each reporting roughly once per minute while active; assume `[30%]` active at any time.
- Connectivity is **intermittent** — machines buffer offline and dump a backlog on reconnect. Events arrive **late, out of order and duplicated**.
- Dashboard freshness: **seconds**, not milliseconds. "Near real time" is the published product language and it's the right target.
- Retention: 90 days hot/queryable, **multiple years** in the archive.
- Availability: ingestion must not lose data — that's the failure we're most trying to avoid.

### Estimates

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

**What the numbers decide:** the reconnect burst is the design driver, not the steady rate. A system sized for 1,500/sec falls over on a Monday morning when a thousand machines come back online at once. That observation — _"the burst is the requirement"_ — is the best thing you can say in this design.

### API

```text
POST /v1/telemetry            # batch of readings from a machine (authenticated device)
  body: { machineId, readings: [{ eventId, occurredAt, lat, lon, engineHours, fuelPct, faultCodes[] }] }
  → 202 Accepted { accepted: n }

GET  /v1/machines/{id}                       # current state
GET  /v1/machines/{id}/readings?from=&to=&cursor=   # history, cursor-paginated
GET  /v1/orgs/{orgId}/machines?status=&q=&cursor=   # fleet list, filter + search
WSS  /v1/fleet/{orgId}                       # live updates pushed to the dashboard
```

### Data model

| Store | What lives there | Why |
|---|---|---|
| **DynamoDB** (hot) | `pk=MACHINE#id`, `sk=META` → current state; `sk=READING#<occurredAt>` → recent readings with a **TTL of 30 days** | Single-digit-ms reads by machine; TTL keeps it bounded |
| **S3** (archive) | `telemetry/dt=2026-09-19/hour=14/part-*.parquet` via Firehose | Cheap, permanent, Athena-queryable |
| **OpenSearch** (search) | One document per machine: current state + denormalised org/dealer/model/status | Fleet-wide filtering, faceting and free-text search — what DynamoDB can't do |
| **EventBridge** | Derived domain events (`machine.fault.detected.v1`) | Decouples alerting from ingest |

### High-level design

_Figure: High-level design._

```mermaid
flowchart LR
  accTitle: High-level design
  accDescr: Diagram of high-level design.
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

**Walk one reading through it:** a machine reconnects and posts a batch of 400 buffered readings. API Gateway authenticates the device, validates the schema, and writes straight to Kinesis via a **direct service integration** — no Lambda in the ingest path, so a code bug or a concurrency limit can't lose data. Kinesis partitions by `machineId`, so all of this machine's readings land on one shard, in order. Three consumers read that shard independently: the hot writer batches them into DynamoDB (keeping `META` as the latest _by `occurredAt`_, not by arrival), Firehose buffers and writes Parquet to S3, and the fault detector inspects fault codes and publishes a domain event if it sees something. A DynamoDB Stream carries the `META` update to the indexer, which bulk-updates the machine's OpenSearch document. The dashboard either polls the REST API or receives a push over the WebSocket.

### Deep dive 1 — late, out-of-order and duplicate events

This is the heart of the problem and the thing the interviewer most wants to probe.

- **Two timestamps, always.** `occurredAt` is set by the machine; `receivedAt` is set at ingest. Conflating them is the mistake that makes everything downstream wrong: a 6-hour-old reading arriving now is not "the machine's current state".
- **Latest state must be conditional on time, not on arrival:**

  ```text
  UpdateExpression: 'SET lastReading = :r, occurredAt = :t'
  ConditionExpression: 'attribute_not_exists(occurredAt) OR occurredAt < :t'
  ```

  A `ConditionalCheckFailedException` here means "an older reading arrived late" — which is a **success**, not an error. Log it at debug, count it as a metric, move on.
- **Duplicates:** `eventId` generated by the machine, and the reading item's sort key derived from `occurredAt` — so a re-sent reading overwrites itself idempotently. Combined with a conditional write on the reading item, duplicates are free.
- **Clock skew:** machine clocks drift and can be wrong by a lot. Reject readings more than `[N]` hours in the future outright; flag and still store readings implausibly far in the past, because they're usually a real backlog, not corruption.
- **Ordering:** per-machine order is preserved by the Kinesis partition key, which is all you need — there is no meaningful global order across machines and pretending otherwise costs throughput for nothing.

### Deep dive 2 — handling the reconnect burst

- **The shock absorber is the stream itself.** Because API Gateway writes directly to Kinesis, a burst becomes shard backpressure rather than dropped data — and if writes exceed shard capacity, the caller gets a throttle and retries with backoff (the device SDK must do this with jitter, §4.14).
- **Consumer keeps up via `ParallelizationFactor`** (up to 10 concurrent invocations per shard, preserving per-key order) and larger batch sizes. The bounded resource downstream is DynamoDB write capacity — on-demand handles it, or provisioned with auto scaling plus headroom.
- **On-demand vs provisioned shards:** on-demand removes the burst planning problem and costs more at steady state. Given the burst is 10× and unpredictable, I'd start on-demand and move to provisioned once the daily shape is known. 📌 Verify current on-demand scaling limits.
- **Watch `IteratorAge`.** It is _the_ health metric. An alarm at, say, 60 seconds is the early warning that the dashboard is about to show stale data.
- **The backpressure boundary that matters:** if OpenSearch indexing falls behind, search is stale but the _source of truth_ is fine, because DynamoDB is upstream of it. Designing so the degraded mode is "search is a minute behind" rather than "we lost readings" is the whole point of the ordering of these components.

### Deep dive 3 — the live dashboard push

Two options, and I'd state the trade-off:

| | API Gateway WebSocket | AppSync subscriptions |
|---|---|---|
| Connection registry | **You manage it** (connection ID → orgId in DynamoDB, with a TTL) | Managed |
| Filtering | Your code decides who gets what | Declared in the schema |
| Auth | Authorizer on `$connect` | Cognito/IAM/OIDC built in |
| Effort | More code | Less code, but you're adopting GraphQL |
| Cost | Connection-minutes + messages | Request + subscription-minutes |

I'd choose **WebSocket + DynamoDB connection registry** here unless the team already uses GraphQL, because the fan-out logic is simple (org → connections) and I'd rather not adopt GraphQL for push alone. Mechanics: on `$connect`, the authorizer validates the JWT and the handler stores `{connectionId, orgId, ttl}`; on a fault event, the push Lambda queries by `orgId` on a GSI and calls `PostToConnection` for each; a `GoneException` means the client disconnected, so delete the record. **Don't push every reading** — at 1,500/sec you'd melt the browser; push state _changes_ and faults, and let the dashboard poll a summary endpoint every `[15]` seconds for the rest. That restraint is a good thing to volunteer.

### Failure modes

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

### Security

- **Device authentication** is the hard part and worth raising: a machine in a field is physically accessible, so credentials can be extracted. Per-device credentials (certificates, or IoT Core's X.509 model), revocable individually, scoped so a compromised device can only write its **own** `machineId` — enforced server-side, never trusted from the payload.
- **Tenant isolation:** every read path filters by the org derived from the **token**, never from a request parameter. This is the BOLA risk in §4.1 Q8 and it's the most likely real vulnerability in a system like this.
- Encryption at rest everywhere (Kinesis, DynamoDB, S3, OpenSearch); TLS in transit; OpenSearch in a VPC with fine-grained access control.
- **PII consideration:** machine location is personal data in many jurisdictions — it reveals where a person works and when. Retention limits and access controls are a legal requirement, not just hygiene. Raising this unprompted is a strong signal.

### Cost drivers

Ranked: **DynamoDB writes** → **S3 storage growth** → **Kinesis shard-hours** → **CloudWatch Logs ingestion** → Lambda. The levers, in order of impact: **aggregate at the edge** (one payload per machine per minute instead of per-signal), **compact to Parquet** in Firehose, **TTL the hot store** at 30 days, **lifecycle S3** to IA/Glacier, and **set log retention explicitly** on every log group.

### Observability

- **Metrics:** ingest rate, Kinesis `IteratorAge` per consumer, DynamoDB throttles, indexer lag, end-to-end latency from `occurredAt` to visible-in-dashboard (an **EMF custom metric** — this is the number the product owner cares about).
- **Alarms:** iterator age > 60 s (page), DLQ depth > 0 (page), ingest rate dropping to zero (page — **"no data" is the most serious state**), indexer lag > 5 min (ticket).
- **Tracing:** correlation by `machineId` + `eventId` through structured logs; X-Ray on the query path.

### What changes at 10× (3M machines, 15,000/sec steady)

1. **Aggregate before the hot store.** Writing every reading to DynamoDB stops being sensible — the first consumer computes 1-minute or 5-minute rollups and writes those, with raw data only in S3. This is the single biggest change.
2. **Shard the DynamoDB time-series key by day** (`MACHINE#123#2026-09-19`) so item collections stay bounded.
3. **Enhanced fan-out** on Kinesis, once four or five consumers are sharing 2 MB/s per shard.
4. **Time-based OpenSearch indices** with ISM rollover, and probably a separate cluster for the search workload.
5. **Consider IoT Core** at the front instead of API Gateway: it's built for device fleets — MQTT with per-device certificates, a device registry, a rules engine that routes to Kinesis/DynamoDB directly, and a shadow for last-known state. At 3M devices the per-device identity management alone justifies it. _(Raising IoT Core as the "what I'd reconsider" is a strong close — it shows you know the serverless-web toolkit isn't the only toolkit.)_

### Interviewer follow-ups

<details>
<summary>**"Why Kinesis and not SQS?"**</summary>

Three reasons, in order: **replay** — if the hot writer has a bug for two hours, the data is still in the stream and I can reprocess it, whereas SQS messages are gone once consumed; **multiple independent consumers** — the hot store, the archive and the fault detector each read the same records at their own pace with their own checkpoints, which with SQS would need SNS fan-out into three queues; and **per-machine ordering**, which the partition key gives me for free. The cost is shard capacity planning and the fact that a poison record blocks a shard rather than one message.

</details>

<details>
<summary>**"Why not write straight to DynamoDB from API Gateway?"**</summary>

I could, and for a much simpler system I would — API Gateway has a direct DynamoDB integration. I don't here because I'd lose the archive and the fault detector: either the API writes to three places (coupling the device's request to all three being healthy) or I add a stream anyway. The stream is what lets me add a fourth consumer next year without touching ingest.

</details>

<details>
<summary>**"A machine has been offline for a week and dumps 10,000 readings. What happens?"**</summary>

They arrive as a batch, all with old `occurredAt` values and a current `receivedAt`. The reading items are written normally (sort key is `occurredAt`, so they slot into history correctly). The `META` update is conditional on `occurredAt` being newer, so 9,999 of them fail that condition harmlessly and only the most recent one updates current state. On the burst side, one machine's 10,000 readings all hash to one shard — so a thousand machines doing this simultaneously is the peak I sized for. If it's worse than that, the device SDK should spread the backlog upload over minutes rather than dumping it, which is a client-side fix for a server-side problem and often the right one.

</details>

<details>
<summary>**"The dashboard needs to show 'machines idle for more than 2 hours'. How?"**</summary>

That's a fleet-wide query on a derived attribute, so it's an OpenSearch query, not a DynamoDB one — filter on `lastOccurredAt < now - 2h` with the org filter, in **filter context** so it's cacheable. The alternative — a DynamoDB GSI keyed on org with a sort key of last-seen time — also works and is cheaper, but it only answers this one question; OpenSearch answers this and the next twenty the product team asks for. That's the actual trade-off: a GSI per question versus one search index.

</details>

<details>
<summary>**"How do you backfill OpenSearch after a mapping change?"**</summary>

Alias-based reindex (§4.9 Q77): create `machines_v2` with the new mapping, reindex from v1, keep the CDC indexer writing to both during the catch-up, then swap the alias atomically. If the change is bad enough that v1 is unusable, I can rebuild entirely from DynamoDB with a parallel scan, because DynamoDB is the source of truth — that's exactly why OpenSearch is a derived store and never authoritative.

</details>

<details>
<summary>**"What if we need the dashboard in Europe and the US?"**</summary>

Read-local, write-regional first: serve the dashboard from a CDN and put read replicas of the derived stores close to users, while ingest stays in the region nearest the machines. I'd resist multi-region active-active writes unless there's a stated RTO requiring it, because DynamoDB global tables resolve conflicts last-writer-wins and that changes the data model (§4.5 Q51). There's also a data-residency question — EU machine location data may not be allowed to leave the EU — and that's a legal constraint that would drive the architecture more than latency would.

</details>

<details>
<summary>**"We're seeing 5% of readings never appear in the dashboard. Debug it."**</summary>

Narrow by layer using counts at each stage: readings accepted at the API (API Gateway metrics), records into Kinesis (`IncomingRecords`), records out (consumer invocations × batch size), DynamoDB writes, indexer writes. The stage where the count drops is the answer. My prior order of suspicion: (1) the **bulk API partial failures** at the OpenSearch end — a 200 with per-item errors that nobody checks, which would produce exactly a silent percentage loss; (2) conditional-write failures being counted as errors when they're expected, or vice versa; (3) records failing schema validation at ingest and being rejected with a 4xx the device ignores; (4) a poison record in one shard. The fix regardless of cause is the same instrumentation: a counter at every stage, and reconciliation against S3 Inventory or a periodic count comparison.

</details>

---

## 5.3 Design 2 — Large field-data file upload and processing pipeline

### Requirements

**Functional:** operators and machines upload large field-data files — as-applied maps, yield data, imagery — up to `[2 GB]`. Files are validated, scanned, parsed, and the extracted data is made available in the platform. The uploader sees progress and is notified on completion or failure.

**Non-functional:** uploads happen over unreliable connections and must be **resumable**; processing can take **minutes** (so it's not a request/response); `[500]` uploads/day with seasonal peaks of 10×; a failed file must never be silently lost; files may be malicious and must be scanned.

### API

```text
POST /v1/uploads                       # start
  body: { filename, sizeBytes, contentType, fieldId }
  → 201 { uploadId, jobId, parts: [{ partNumber, url }] }   # presigned part URLs
POST /v1/uploads/{uploadId}/complete   # { parts: [{ partNumber, eTag }] } → 202
GET  /v1/jobs/{jobId}                  # { status, progress, resultUrl?, error? }
```

### High-level design

_Figure: High-level design._

```mermaid
flowchart LR
  accTitle: High-level design
  accDescr: Diagram of high-level design.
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

### Deep dives

**1 — Why Step Functions rather than chained Lambdas.** The pipeline has five steps with different failure characteristics, two of which exceed Lambda's 15-minute limit on large files. Step Functions gives me per-step retry with backoff declared rather than coded, a `Catch` branch that marks the job failed with a reason the user can see, and an execution history that shows exactly which step failed for any given file — which is the difference between "it failed" and a support answer. Chaining Lambdas through queues would work, but I'd be rebuilding the state machine in DynamoDB flags and losing the visibility.

**2 — Why Fargate for parse, not Lambda.** Parsing a 2 GB file is CPU- and memory-heavy and can exceed 15 minutes. Fargate gives me up to much larger CPU/memory, no time limit, and a normal process that can stream through the file. The Step Functions integration (`ecs:runTask.sync`) waits for the task and surfaces its exit status. If most files were small I'd use Lambda for those and route only the large ones to Fargate — a size-based `Choice` state — which is a nice cost optimisation to mention.

**3 — Idempotency and partial failure.** The S3 event is at-least-once, so the same file can trigger two executions. I make the **execution name deterministic** from the object key and version ID — Step Functions rejects a duplicate execution name within its retention window, which gives me idempotency for free at the orchestration layer. Within the pipeline, every write is keyed deterministically from the file so a re-run overwrites. A partial failure — 8,000 of 10,000 records parsed — is handled by making the parse step transactional at the file level: write results to a staging prefix, and only on success flip the job to `COMPLETED` and publish. Half-imported data is worse than no imported data.

**4 — Malware scanning.** The file lands in a **quarantine bucket** that nothing downstream can read, gets scanned (a Fargate task running an AV engine, or GuardDuty Malware Protection for S3 📌 — verify current capability), and only on a clean result is it copied to the processed bucket. Bucket policies enforce the boundary so a bug in the pipeline can't promote an unscanned file. This is the kind of control a large enterprise will definitely ask about.

### Failure modes, security, cost, observability

| Concern | Answer |
|---|---|
| Client dies mid-upload | Multipart parts persist; the client resumes from the last completed part. **Lifecycle rule to abort incomplete multipart uploads after 7 days** or you pay for orphaned parts forever |
| Corrupt/invalid file | Validate step fails fast → job `FAILED` with a human-readable reason → user notified. Never a generic "processing error" |
| Processing crashes | Step Functions retries with backoff; after N attempts, `Catch` → failed state + ops alert |
| Duplicate S3 event | Deterministic execution name |
| Security | Presigned **POST** with a content-length-range and key-prefix condition so a client can't upload 50 GB or write outside its own prefix; SSE-KMS; quarantine bucket isolation; presigned URLs expire in minutes |
| Cost | S3 storage + lifecycle; Fargate per task-second (so right-size, and use Fargate Spot for retryable parsing); Step Functions per transition (Standard — fine at 500/day) |
| Observability | Job status in DynamoDB is the user-facing truth; Step Functions execution history is the engineer-facing truth; EMF metrics for files processed/failed by reason; alarm on failure rate and on the oldest `PENDING` job |

### What changes at 10×

Batch small files (many tiny uploads → a **Distributed Map** over an S3 prefix rather than one execution each, because per-execution overhead dominates); move parsing to a pool of long-running consumers rather than a task per file; and reconsider whether Step Functions' per-transition cost still makes sense at 5,000 files/day — it probably does, but you should check rather than assume.

### Interviewer follow-ups

<details>
<summary>**"Why not upload through your API?"**</summary>

API Gateway caps payloads around 10 MB and Lambda at 6 MB synchronous, so a 2 GB file physically can't go that way. Even if it could, I'd be paying for and adding latency to bytes that S3 can receive directly, and I'd lose resumability.

</details>

<details>
<summary>**"How does the client know the upload is progressing?"**</summary>

The client knows its own part progress locally. Server-side progress starts at `complete`, and the job resource (`GET /v1/jobs/{id}`) reports the pipeline stage. If the UX needs live push, the same WebSocket mechanism as design 1 — but polling a job status every few seconds is genuinely fine here and much less machinery.

</details>

<details>
<summary>**"A file processes successfully but the data is wrong. How would you find out?"**</summary>

Validation has to include _semantic_ checks, not just format: record counts within expected bounds, coordinates inside the field boundary, timestamps in a plausible range. Those become metrics, and an anomaly in them alarms. And because the raw file is retained in S3 with versioning, any file can be reprocessed after a parser fix — which is the real answer: **keep the raw input immutable so every downstream mistake is recoverable.**

</details>

<details>
<summary>**"Two users upload the same file simultaneously."**</summary>

Content-hash the file as part of the key or as a job attribute; a duplicate hash for the same field either short-circuits to the existing job's result or is stored as a distinct version, depending on whether the product treats re-upload as "replace" or "add". That's a product question I'd ask rather than assume — and saying so is better than picking one.

</details>

<details>
<summary>**"How do you handle a parser upgrade that changes results?"**</summary>

Version the parser and stamp every output with the parser version. Then reprocessing is a Distributed Map over the raw archive filtered by parser version — which is only possible because the raw files were kept. Without that, a parser bug is permanent data corruption.

</details>

<details>
<summary>**"What if the scan takes 20 minutes on a big file?"**</summary>

Fine — it's a Fargate task inside a Standard workflow, so there's no timeout pressure, and the user sees `SCANNING` in the job status. What I would _not_ do is put a scan in the synchronous upload path.

</details>

---

<!-- nav:start -->

---

[← Previous](./13-aws-deep-dive-the-core-part-11.md) · [Folder index](./README.md) · [Next →](./15-system-design-aws-centric-part-2.md)

<!-- nav:end -->
