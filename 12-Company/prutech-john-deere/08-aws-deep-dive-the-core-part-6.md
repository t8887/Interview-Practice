---
title: AWS deep dive — the core (continued 6)
description: 'Part 8 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (S3 & CloudFront…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 8/22
---

# AWS deep dive — the core (continued 6)

## 4.6 S3 & CloudFront

**Mental model**

- S3 is an **object store with a flat namespace**. "Folders" are a console illusion over key prefixes — which matters for request-rate scaling and for lifecycle rules.
- **Durability is not availability, and neither is backup.** Eleven nines of durability doesn't protect you from a delete; **versioning plus MFA delete or Object Lock** does.
- **Security is four independent switches:** Block Public Access, the bucket policy, the object's encryption/KMS key policy, and (legacy) ACLs. An `AccessDenied` can come from any of them.
- **Big files never go through your API.** Presigned URLs and multipart uploads put the bytes on the client↔S3 path.
- **CloudFront is the read path** for anything public or latency-sensitive, and **Origin Access Control** is how the bucket stays private behind it.

---

**Q53 🔴 Someone gets `AccessDenied` on an S3 object even though their IAM policy allows `s3:GetObject`. Name the causes.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Five candidates, and I check them in this order: (1) the **bucket policy** has an explicit deny or simply doesn't allow that principal (required cross-account); (2) the object is **SSE-KMS** encrypted and the caller lacks `kms:Decrypt` on the **key policy**; (3) **Block Public Access** is blocking a policy that would otherwise grant public/anonymous access; (4) an **SCP** or **permission boundary** is capping the principal; (5) the object is owned by a **different account** — the classic cross-account-upload problem where the uploader's account owns the object and the bucket owner can't read it.
- **Deep dive:** Cause (2) is the one that catches most people, and it's the reason "the S3 policy looks right" is never the end of the investigation — the KMS key policy is a separate resource-based policy with its own principal list. Cause (5) used to be endemic; **Object Ownership = Bucket owner enforced** (the default for buckets created since April 2023 📌) fixes it by disabling ACLs and making the bucket owner own everything written to it. To debug systematically: CloudTrail data events for S3 show the exact API call and the denial, and the error context often names which policy type denied. I'd also use the **IAM policy simulator** for the identity side.
- **Likely follow-ups:**
  - _"How would you find it fastest?"_ — CloudTrail data events (they have to be enabled — the management events you get by default don't include `GetObject`), then check the KMS key policy, then the bucket policy.
  - _"Presigned URL returns AccessDenied."_ — The URL inherits the _signer's_ permissions; if the signing role can't read the object, neither can the URL. Also check expiry and clock skew.
- **Trap / red flag:** Only checking the IAM policy. This question exists specifically to see whether you know there are four other places to look.
- **My hook:** UTEC — S3 with Block Public Access on, access via bucket policies scoped to service roles, presigned URLs for user downloads. Says "I've operated this" without over-claiming.

</details>

**Q54 🔴 How do you handle a 2 GB file upload from a browser?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Never through my API. The client asks my API for a **presigned URL**, and uploads directly to S3 — so the bytes never touch API Gateway or Lambda, and I'm not paying for or limited by them. At 2 GB it must be a **multipart upload**: the API creates the multipart upload and hands back presigned URLs per part, the client uploads parts in parallel (retrying individual parts on failure), then completes the upload. S3 then emits an event that starts processing.
- **Deep dive:** Numbers: a single `PUT` maxes at **5 GB** and multipart is required above that, but I'd use multipart well below it — parts are **5 MB minimum** (except the last), **5 GB maximum**, up to **10,000 parts**, giving the 5 TB object ceiling. 📌 Verify. Multipart's real value is resumability and parallelism on a flaky connection — a failed part is retried, not the whole file, which matters for field uploads over cellular. Operational details: set an **abort-incomplete-multipart-upload lifecycle rule**, because abandoned parts are stored and billed invisibly, and that's a line item people discover in an audit. **Presigned POST** is the alternative when you want to _constrain_ the upload — it takes a policy document that can limit content-type, key prefix and size, which a presigned PUT URL can't. For untrusted uploads I'd land them in a quarantine bucket, scan, then copy to the real bucket (§5.3).
- **Likely follow-ups:**
  - _"How do you know when it's done?"_ — S3 event notification on `s3:ObjectCreated:CompleteMultipartUpload`, into EventBridge or SQS.
  - _"How do you stop someone uploading a 50 GB file?"_ — Presigned POST with a content-length-range condition; a presigned PUT can't enforce size.
  - _"Expiry?"_ — Short, and remember the URL's lifetime is also capped by the signing credentials' lifetime — a role session expiring invalidates a longer-lived presigned URL, which is a genuinely confusing bug.
- **Trap / red flag:** Proxying the upload through Lambda. The 6 MB payload limit makes it impossible anyway, and suggesting it signals you haven't done this.
- **My hook:** `[Fill in: did UTEC handle document/photo uploads? If yes — presigned URLs? — that's a direct hit for §5.3.]`

</details>

**Q55 🔴 S3 consistency: what's the old answer and what's the current one?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Old answer (pre-December 2020):** read-after-write consistency for new object PUTs, but _eventual_ consistency for overwrites and deletes — so after updating an object you might read the old version, and people built around it with unique keys per version. **Current answer:** S3 provides **strong read-after-write consistency for all operations** — PUTs of new objects, overwrites and deletes — at no extra cost and with no performance penalty. A successful write is immediately visible to any subsequent read.
- **Deep dive:** Two caveats worth adding, because they're the part that separates a memorised fact from understanding. First, the strong consistency applies to the object data and to the **list** operations; what is _not_ transactional is anything spanning multiple objects — there's no atomic multi-object write. Second, **caching layers are still eventually consistent**: a CloudFront edge or any client cache will happily serve the old object until the TTL expires or you invalidate, so "S3 is strongly consistent" doesn't mean your users see the new file. Cross-region replication is also asynchronous by nature (S3 Replication Time Control gives an SLA on it 📌).
- **Likely follow-ups:**
  - _"Why did people use unique keys before?"_ — To avoid overwrites entirely, since new-object PUTs were the only strongly consistent case. It's still a good pattern for immutability and cache-friendliness.
  - _"Is bucket listing consistent?"_ — Yes now; previously list-after-write could lag, which broke a lot of ETL.
- **Trap / red flag:** Giving the pre-2020 answer confidently. It's one of the most common stale AWS facts in interviews and it dates you by five years.
- **My hook:** No story needed. Just be right.

</details>

**Q56 🟠 Storage classes and lifecycle — how would you store two years of telemetry?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Hot data in **S3 Standard**, then a **lifecycle rule** moving it down as it ages: Standard → Standard-IA after 30 days → Glacier Instant Retrieval or Flexible Retrieval after 90 → Deep Archive for the long tail. If access patterns are genuinely unpredictable, **Intelligent-Tiering** does the same automatically for a small per-object monitoring fee, which is the safer default when I don't have access data yet.
- **Deep dive:** The traps: Standard-IA and One Zone-IA have a **minimum billable object size (128 KB) and a minimum storage duration (30 days)** 📌, so transitioning millions of tiny telemetry files to IA can cost _more_ than leaving them in Standard — the fix is to compact small files into larger partitioned objects (Parquet, hourly or daily) before they age out, which also makes Athena dramatically cheaper. Retrieval cost is the other half: IA and Glacier charge per GB retrieved, so a class that looks cheap to store can be expensive if someone runs a full-history analysis quarterly. And Glacier Flexible/Deep Archive have retrieval _latency_ measured in minutes to hours, which must match the business requirement, not just the budget.
- **Likely follow-ups:**
  - _"Intelligent-Tiering vs explicit rules?"_ — IT when access is unpredictable and objects are large enough that the monitoring fee is noise; explicit rules when you know the pattern, because they're free.
  - _"How would you partition the lake?"_ — `s3://bucket/telemetry/dt=2026-09-19/hour=14/` so Athena prunes by partition. That single choice is often a 10–100× cost difference on queries.
- **Trap / red flag:** Recommending Glacier for anything a user might need in seconds.
- **My hook:** No data-lake story → bridge: _"I've done the operational half — moving data between stores and re-indexing — but the lake tiering is something I'd design from the access pattern and the retrieval SLA, not the storage price alone."_

</details>

**Q57 🟠 S3 event notifications — what are the delivery caveats?**
<details>
<summary>Answer</summary>

- **30-sec answer:** S3 can notify Lambda, SQS, SNS, or **EventBridge**. The caveats: notifications are delivered **at least once**, so consumers must be idempotent; delivery is typically seconds but **not guaranteed to be instant**; and with the _legacy_ notification configuration you could only have one destination per event-type-and-prefix combination, which forced awkward fan-out. Sending to **EventBridge** solves that — many rules can match the same event — and it's my default now.
- **Deep dive:** The failure mode that surprises people: if the destination is unavailable (a Lambda throttled beyond its retry window, a queue you deleted), **events can be lost**, because S3's notification is not a durable log you can replay. If the event is business-critical, the resilient pattern is S3 → SQS (durable buffer) → consumer, or S3 → EventBridge with an archive. For reconciliation, S3 **Inventory** gives you a daily manifest of the bucket you can diff against what you processed — that's the backstop for "did we miss any files?", and proposing it is a strong senior signal.
- **Likely follow-ups:**
  - _"Event on a multipart upload?"_ — `s3:ObjectCreated:CompleteMultipartUpload`, which is distinct from `:Put`. If you only subscribe to `:Put` you'll silently miss every large file.
  - _"Ordering?"_ — None. Two rapid writes to the same key can notify out of order; carry the version ID and check.
- **Trap / red flag:** Assuming S3 events are guaranteed and ordered. Neither is true.
- **My hook:** UTEC data-sync — the reconciliation instinct is exactly why you built the manual re-index tool. Same principle: _never trust the pipeline to be complete; build the way to check._

</details>

**Q58 🟠 CloudFront in front of S3 — how do you keep the bucket private?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Origin Access Control (OAC)**. CloudFront signs its requests to S3 with SigV4 using a service principal, and the bucket policy allows only that distribution — so the bucket stays fully private with Block Public Access on, and the only way in is through CloudFront where WAF, logging and caching apply. OAC replaced **Origin Access Identity (OAI)**, which is legacy and doesn't support SSE-KMS properly.
- **Deep dive:** Beyond access: **cache policies** control what's in the cache key (which headers, cookies and query strings) — the classic mistake is including everything, which drops your hit rate to zero and turns CloudFront into an expensive proxy. **Invalidations** cost money beyond a free tier and are slow; the better pattern is **versioned object keys** (`app.a1b2c3.js`) with a long `max-age`, so you never invalidate, you just publish a new key. For private content, **signed URLs** (one file) or **signed cookies** (a whole path, e.g. a user's set of field files) let you serve protected media through the CDN. For a React SPA (§7.5) you also need the SPA fallback: a custom error response mapping 403/404 to `/index.html` with a 200.
- **Likely follow-ups:**
  - _"CloudFront in front of API Gateway?"_ — Sometimes: for WAF at the edge, custom domain consolidation, or caching GETs. Mostly unnecessary since API Gateway's edge-optimised endpoints already use the CloudFront network.
  - _"How do you cache a personalised response?"_ — Usually don't; or use `Vary` carefully and keep TTLs short. Getting this wrong serves one user's data to another — the worst CDN bug there is.
- **Trap / red flag:** Recommending OAI. It's the old answer.
- **My hook:** Reapmind — **AWS Amplify for frontend deploys**, which is CloudFront + S3 with the wiring done for you. Good bridge: _"Amplify gave me the managed version; the explicit version is S3 + CloudFront with OAC, which I'd use when I need control over cache policies and WAF."_

</details>

**Q59 🟢 S3 request-rate scaling and prefixes.**
<details>
<summary>Answer</summary>

- **30-sec answer:** S3 scales to at least **3,500 PUT/COPY/POST/DELETE and 5,500 GET/HEAD requests per second per partitioned prefix** 📌, and it partitions automatically as load grows. So a single prefix has a ceiling, and spreading keys across prefixes multiplies it. The **old** advice — put a random hash at the _front_ of the key — is obsolete; S3 handles sequential prefixes far better now, but a genuinely extreme workload still benefits from spreading across prefixes.
- **Deep dive:** For a telemetry lake the prefix design is driven by two forces that pull in opposite directions: **query pruning** wants date partitions (`dt=2026-09-19/`), while **write throughput** doesn't want every machine writing under today's single prefix. The usual resolution is `dt=…/hour=…/machine_bucket=NN/`, which keeps partitions prunable while spreading writes. Also worth knowing: S3 scaling adapts over **minutes**, so a cold prefix hit by a sudden burst can throttle (`503 SlowDown`) before it scales — the client should retry with backoff, which the SDK does by default.
- **Likely follow-ups:** _"Does this apply to CloudFront-cached reads?"_ — No; cache hits never reach S3, which is another reason to put a CDN in front of a read-heavy bucket.
- **Trap / red flag:** Giving the "random prefix hash" advice as current best practice.
- **My hook:** No direct story → bridge honestly and reason from the shape.

</details>

**Q60 🟢 S3 + Athena + Glue — the data-lake floor.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **S3** holds the data, **Glue Data Catalog** holds the schema and partitions, **Athena** runs standard SQL over it, billed per TB scanned. The three things that decide whether it's cheap or ruinous: **columnar format** (Parquet, so a query touching 3 of 40 columns reads 3), **partitioning** (so a date-filtered query prunes to one day's prefix), and **file size** (a few hundred MB per file, because millions of tiny files destroy query performance).
- **Deep dive:** The natural pipeline is Kinesis → **Firehose** → S3 with Parquet conversion and dynamic partitioning, with a Glue crawler or explicit partition projection maintaining the catalog. Partition _projection_ is the better option at scale because it avoids crawler runs and partition-metadata bloat entirely. The honest boundary: Athena is for analytical, batch-ish queries — it is not a low-latency API backend. If an operator-facing screen needs sub-second filtering across a fleet, that's OpenSearch or DynamoDB, not Athena.
- **Likely follow-ups:** _"Athena vs Redshift?"_ — Athena for ad-hoc over a lake with no cluster to run; Redshift when you need sustained, complex, high-concurrency warehouse workloads and are prepared to operate one.
- **Trap / red flag:** Putting Athena behind a user-facing API and calling it real-time.
- **My hook:** No Athena story → bridge: _"My analytics experience is OpenSearch aggregations rather than a lake, and I'd be clear about the boundary: OpenSearch for operator-facing search and dashboards, S3+Athena for historical analysis."_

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

## 4.7 RDS / Aurora (+ RDS Proxy, ElastiCache)

**Mental model**

- A relational database is a **stateful, connection-limited** resource in a world of stateless, infinitely-scaling compute. Every problem in this block comes from that mismatch.
- **Multi-AZ is availability, read replicas are throughput.** They are not the same feature and mixing them up is an instant tell.
- **Aurora separates compute from storage** — a shared, replicated storage layer that all instances read, which is why replicas are fast to add and lag is small.
- **Failover is a DNS change.** Your client must re-resolve, and a cached DNS entry is how a 60-second failover becomes a 15-minute outage.
- **Cache to remove load, not to hide a bad query.** Fix the index first.

---

**Q61 🔴 Multi-AZ vs read replicas vs Aurora replicas.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Multi-AZ** is a standby in another AZ kept in sync synchronously; you can't read from it (in the classic single-standby configuration) and its only job is automatic failover. **Read replicas** are asynchronous copies you _can_ read from, used to scale reads — and they can lag. **Aurora replicas** are both: they serve reads _and_ are failover targets, and because Aurora's storage is shared, replica lag is typically milliseconds rather than seconds.
- **Deep dive:** The distinction matters because people reach for a read replica to get availability and end up with data loss on failover (async replication means unreplicated writes are lost), or reach for Multi-AZ to get read scaling and find they can't connect. RDS also offers **Multi-AZ DB cluster** deployments (two readable standbys, faster failover) which blurs the line 📌 — verify the current options. On Aurora, the cluster gives you two endpoints that matter: the **writer endpoint** and the **reader endpoint**, which load-balances across replicas. Your application must actually use them correctly — sending writes to the reader endpoint fails, and sending all reads to the writer wastes the replicas.
- **Likely follow-ups:**
  - _"Read-after-write on a replica?"_ — Not guaranteed. Either route reads-after-writes to the writer for that user's session, or accept staleness and design the UI for it. This is a real bug source and naming it is a seniority signal.
  - _"How much does Multi-AZ cost?"_ — Roughly double the instance cost, because you're running a standby. That's the price of an RPO near zero.
- **Trap / red flag:** "We used a read replica for high availability." It's the wrong tool and it implies you haven't run one.
- **My hook:** ⚠️ Honest gap. Bridge (§3.4): deep MySQL as a developer, RDS as a consumer. Say it plainly.

</details>

**Q62 🔴 A Lambda function calls RDS and you start seeing "too many connections". Explain and fix.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Each warm Lambda execution environment holds its own connection — there's no shared pool across environments, because they're separate processes on separate hosts. So connections scale with **concurrency**, not with traffic smoothness: 500 concurrent invocations means up to 500 connections, and a `db.t3.medium` has a `max_connections` in the low hundreds. The database hits its limit long before Lambda hits any of its own. The fixes, in order of preference: **RDS Proxy**, **reserved concurrency** as a hard cap, and making sure each environment holds **one** connection rather than a pool of ten.
- **Deep dive:** **RDS Proxy** sits between Lambda and the database, maintains a warm pool of database connections, and multiplexes many client connections onto few database connections. It also handles failover faster — it holds the client connection while the backend fails over — and integrates with Secrets Manager and IAM auth. The catch is **pinning**: if a session does something that makes it non-shareable (session variables, temporary tables, prepared statements in some drivers, an open transaction), the proxy pins that client connection to a database connection for its lifetime and you lose the multiplexing benefit. You monitor `DatabaseConnectionsCurrentlySessionPinned` to catch this. The second fix, reserved concurrency, is crude but effective and free: if the database can take 200 connections, cap the function at, say, 100. Third, in Node, don't use a pool of size 10 inside a Lambda — one connection per environment is the correct configuration, since each environment serves one request at a time.
- **Likely follow-ups:**
  - _"Why not just increase max_connections?"_ — Each connection costs memory on the instance; raising it trades one failure (rejected connections) for a worse one (the instance swapping or OOMing).
  - _"What's the alternative architecture?"_ — Aurora Serverless v2 with the Data API (HTTP, no connections at all) 📌 verify current support, or putting SQS between the API and the database writer so concurrency is bounded by design.
  - _"What about stale connections?"_ — Q20's bug: a pooled connection the server already closed. Health-check before reuse and handle the reconnect.
- **Trap / red flag:** "Lambda pools connections for you." It does not.
- **My hook:** ✅ **You have this story.** UTEC — implemented connection pooling with keep-alive checks for MySQL from Lambda, and the intermittent-stale-data bug that came from reusing timed-out connections. Reduced intermittent errors from ~5% to near zero. Tell it as a debugging story; it's better than the textbook answer.

</details>

**Q63 🟠 Aurora's storage architecture, and Serverless v2.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Aurora decouples compute from storage. The storage layer is a distributed, self-healing volume spread across **three AZs with six copies of the data**, and the database instances write log records to it rather than pushing full pages. Because storage is shared, adding a read replica doesn't copy data, replica lag is typically milliseconds, and failover is fast. **Aurora Serverless v2** scales the _compute_ in fine-grained increments (ACUs) in seconds, in place, without dropping connections — unlike v1, which scaled by swapping instances at "scaling points" and could pause entirely.
- **Deep dive:** The write path is the interesting part: Aurora sends redo log records, not dirty pages, and the storage nodes materialise pages themselves, which cuts write amplification dramatically versus classic MySQL replication. The practical consequences you'd use in an interview: replicas are cheap to add, storage auto-grows, backups are continuous and don't hit the instance, and restore/clone is fast (copy-on-write clones for test environments are genuinely useful). Serverless v2 fits spiky or unpredictable workloads and dev environments; for steady high load, provisioned instances with reserved pricing are cheaper. 📌 Verify current minimum ACU (it was lowered, and zero-scaling was added for some configurations).
- **Likely follow-ups:** _"Aurora vs RDS MySQL?"_ — Aurora for performance, fast replicas and managed storage; RDS MySQL when you want exact MySQL compatibility including version and plugin support, or lower cost at small scale.
- **Trap / red flag:** Claiming Aurora is "just RDS with more replicas." The storage layer is the whole product.
- **My hook:** ⚠️ Gap. Bridge and move on — don't dwell.

</details>

**Q64 🟠 How do you do a zero-downtime schema change?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Expand/contract**, in three deploys. _Expand:_ add the new column as nullable with a default, and deploy code that writes to both old and new but still reads the old. _Migrate:_ backfill in batches, throttled, while both are being written. _Contract:_ deploy code that reads the new column, verify, then drop the old one in a later release. At no point does a running version of the code depend on a schema shape that doesn't exist.
- **Deep dive:** The reason this matters more with Lambda than with a monolith: during a deploy you have **both versions running simultaneously** — old warm environments and new ones — so "deploy the schema change and the code together" is never actually atomic. Details: backfill in bounded batches with a sleep, not one `UPDATE` over 50 million rows, which will lock or blow up replication lag; watch replica lag while you do it; and for MySQL specifically, know which DDL operations are online and which rebuild the table (`pt-online-schema-change` or `gh-ost` exist precisely because some aren't). Renaming a column is never a single step; it's add + dual-write + backfill + switch reads + drop.
- **Likely follow-ups:**
  - _"Where do migrations run in a pipeline?"_ — §4.13: a separate, gated step before the application deploy, idempotent and forward-only, never inside application startup where 50 concurrent containers race each other.
  - _"How do you roll back?"_ — You don't roll back the schema; you roll forward. That's why every step is backwards-compatible.
- **Trap / red flag:** "We take a maintenance window." Sometimes legitimate, but say it as a considered choice, not as the only tool you have.
- **My hook:** Vkonnect — the phased EC2→Lambda migration is the same discipline applied to code: both versions live at once, so every intermediate state must be valid.

</details>

**Q65 🟠 Caching: cache-aside vs write-through, TTLs and stampedes.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Cache-aside** (lazy loading) is my default: on read, check the cache, on miss read the database and populate. It's simple, only caches what's actually used, and tolerates a cache failure gracefully. **Write-through** writes to cache and database together, so reads are always warm but you cache things nobody reads and every write pays cache latency. The failure mode to plan for is a **stampede**: a popular key expires and a thousand concurrent requests all miss and hit the database at once.
- **Deep dive:** Stampede protection, in increasing order of effort: **jittered TTLs** so a thousand keys don't expire in the same second; a **per-key lock** (a Redis `SET NX` with a short TTL) so only one request recomputes while the others wait or serve stale; and **stale-while-revalidate**, where you keep the old value past its logical expiry and refresh in the background. Invalidation strategy matters as much as population: TTL-only is the simplest correct thing; explicit invalidation on write is more accurate and much easier to get wrong (miss one write path and you serve stale forever). My rule is **short TTLs plus explicit invalidation on the paths you control** — belt and braces, because the TTL bounds the damage of a missed invalidation. On AWS this is **ElastiCache** (Redis OSS / Valkey), and from Lambda that means VPC attachment (Q16).
- **Likely follow-ups:**
  - _"What do you cache?"_ — Expensive, frequently-read, tolerably-stale data. Not user-specific auth decisions with long TTLs, and never anything where staleness is a correctness bug.
  - _"Cache key design?"_ — Include everything that varies the result, including the tenant, or you'll leak one tenant's data to another. That's the single scariest cache bug.
- **Trap / red flag:** Adding a cache to fix a slow query without looking at the query plan first. §8.1.
- **My hook:** Redis is on your stack. `[Fill in: what you cached at UTEC and the TTL/invalidation strategy — this is worth 60 seconds of specifics.]`

</details>

**Q66 🟠 RDS vs DynamoDB — how do you actually decide?**
<details>
<summary>Answer</summary>

- **30-sec answer:** I decide on **access patterns and query flexibility**, not on scale. If the queries are known, entity-keyed and high-volume — "latest state for machine X", "readings for machine X between two times" — DynamoDB is better: predictable latency, no connection management, no capacity ceiling to plan. If the queries are _unknown_ or ad-hoc, or the data is genuinely relational with joins and aggregations across entities, a relational database is better and trying to force it into DynamoDB produces a worse system with more code.

| Choose | When | Because |
|---|---|---|
| **DynamoDB** | Known access patterns, entity-keyed, very high throughput, serverless compute | Predictable p99, no connections, scales without planning |
| **RDS/Aurora** | Ad-hoc queries, joins, aggregations, transactions across many entities, reporting | SQL, referential integrity, mature tooling |
| **Both** | Operational reads in DynamoDB, analytics in a warehouse/lake | Right tool per access pattern |

- **Deep dive:** The honest framing: the strongest argument for a relational database is **the queries you haven't thought of yet**. DynamoDB makes you commit to your access patterns up front, and changing them later means a new GSI or a migration. For a product still discovering its shape, that's a real cost. The strongest argument for DynamoDB is that **it doesn't degrade** — a relational database at 100× load needs a plan; DynamoDB at 100× load needs a bigger bill. And the "both" row is usually the real answer in a system of any size.
- **Likely follow-ups:** _"What about MongoDB?"_ — Document model with richer querying than DynamoDB and no connection-free serverless story; you've used it (Vkonnect MERN), so answer from experience rather than theory.
- **Trap / red flag:** "NoSQL scales, SQL doesn't." Both scale; they make different things hard.
- **My hook:** You've shipped MySQL, MongoDB, DynamoDB and OpenSearch. That breadth _is_ the answer — say you've chosen wrong before and what it cost.

</details>

**Q67 🟢 Performance Insights, slow query logs and parameter groups.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Performance Insights** is the first place I'd look: it shows database load broken down by wait event, SQL statement, user and host, so you see _what the database is waiting on_ rather than just CPU. The **slow query log** (with `long_query_time` tuned down) catches individual offenders. **Parameter groups** are where you change engine settings — and they're per-cluster/instance, with some parameters requiring a reboot, which is the gotcha in a production change.
- **Deep dive:** The flow I'd describe: Performance Insights shows the top SQL by load → `EXPLAIN ANALYZE` on it (§8.1) → fix with an index or a rewrite → verify the load drops. Wait events are the diagnostic: `io/table/sql/handler` points at missing indexes or too much data scanned; lock waits point at long transactions; CPU-bound points at sorts, temporary tables or genuinely expensive queries. IAM database authentication plus Secrets Manager rotation is the credentials answer (Q5) — IAM auth issues short-lived tokens so there's no password to rotate for application access, with a connection-rate limit to be aware of 📌.
- **Likely follow-ups:** _"What would you alarm on?"_ — CPU, freeable memory, `DatabaseConnections` against max, read/write latency, replica lag, and `DiskQueueDepth`.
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

<!-- nav:start -->

---

[← Previous](./07-aws-deep-dive-the-core-part-5.md) · [Folder index](./README.md) · [Next →](./09-aws-deep-dive-the-core-part-7.md)

<!-- nav:end -->
