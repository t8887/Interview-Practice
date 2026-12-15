---
title: AWS deep dive — the core (continued 5)
description: 'Part 7 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (DynamoDB…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 7/22
---

# AWS deep dive — the core (continued 5)

## 4.5 DynamoDB

**Mental model**

- DynamoDB is not a database you query — it's a **distributed hash table with sorted buckets**. The partition key picks a bucket; the sort key orders items inside it. Everything else follows.
- **You model the access patterns, not the entities.** List the queries first; the key schema falls out. If you design the table before you know the queries, you'll be doing Scans forever.
- **A Query is cheap and a Scan is not.** Query reads a contiguous slice of one partition; Scan reads the whole table and _then_ filters.
- **Filter expressions don't save money** — they're applied _after_ the read, so you pay for everything examined.
- **Uniform key distribution is the performance model.** Hot keys are the one way to make DynamoDB slow.
- **400 KB per item, 1 MB per query page.** Both push you to S3 pointers and pagination.

---

**Q43 🔴 Design a DynamoDB table for machine telemetry. Here are the access patterns.**
<details>
<summary>Answer</summary>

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

  Two techniques are doing the work here. **Index overloading**: `gsi1pk`/`gsi1sk` are generic names holding different values per item type, so one GSI serves several patterns. **Sparse indexes**: only items that _have_ the indexed attribute appear in the GSI, so if I only write `gsi1sk = FAULT#OPEN#<ts>` while a fault is open and remove it on close, the index contains only open faults — the index is the filter, and it costs nothing to read closed faults because they aren't there. That's the single most elegant DynamoDB trick and it's worth saying out loud.
  I'd also say what I'd **not** put here: the raw readings at full telemetry volume shouldn't all live in DynamoDB forever. I'd keep a hot window (say 7–30 days) with a **TTL** and archive everything to S3 for analytics (§5.2).

- **Likely follow-ups:**
  - _"What if a machine produces a reading every second?"_ — That's ~86k items/day for one machine in one partition; the partition key is fine for lookups but the item count and cost aren't. Aggregate at write time (1-minute rollups), or shard the key by day: `pk = MACHINE#123#2026-09-19`.
  - _"How do you get 'all readings across all machines for a day'?"_ — That's an analytics query, not an operational one. Don't force it into DynamoDB; that's what the S3 + Athena path is for.
- **Trap / red flag:** Designing entity-per-table like a relational schema and then doing client-side joins. That's the most common DynamoDB failure and it shows up as N+1 round trips.
- **My hook:** UTEC — the OpenSearch work was exactly this lesson from the other direction: MySQL couldn't serve the read patterns, so we moved the read model to a store shaped for them. **Model the reads.**

</details>

**Q44 🔴 Query vs Scan, and why doesn't a filter expression reduce my bill?**
<details>
<summary>Answer</summary>

- **30-sec answer:** `Query` requires an equality condition on the partition key, so DynamoDB goes to exactly one partition and reads a contiguous, sorted range — cost is proportional to what you retrieve. `Scan` reads **every item in the table** and then applies the filter. A **filter expression is applied after the read**, on the DynamoDB side, so you are charged for every item examined, not every item returned. A Scan that returns 10 items out of 10 million costs you 10 million items' worth of read capacity.
- **Deep dive:** Consequences: a filter is useful for _trimming a page_ (you still pay, but you save network and client CPU), never for _finding_ things. If you need to find items by a non-key attribute, the answer is a GSI, not a filter. `Scan` has legitimate uses — a one-off backfill, a small config table, a migration — and for those use **parallel scan** with `Segment`/`TotalSegments`, plus a rate limit, because an unthrottled parallel scan will consume all your provisioned capacity and take production down with it. Pagination applies to both: results are capped at **1 MB per page**, and you follow `LastEvaluatedKey` until it's absent — that's the cursor you expose to clients (§6.7, and it's why keyset pagination is the right API design).
- **Likely follow-ups:**
  - _"How do you know it's scanning?"_ — `ReturnConsumedCapacity: 'TOTAL'` and compare consumed capacity to item count; `ScannedCount` vs `Count` in the response is the direct tell.
  - _"1 MB page and I asked for `Limit: 100`?"_ — `Limit` is evaluated _before_ the filter, so you can get a page of 3 items with a `LastEvaluatedKey` set. Client code must loop until the key is gone, not until it has fewer than `Limit` items. This bug is everywhere.
- **Trap / red flag:** "I added a filter expression to make it faster." It reduces what comes back, not what you pay or how long it takes.
- **My hook:** UTEC — same class of insight: the query that looks cheap because it returns little can be the one reading everything. That's what `EXPLAIN` showed on the MySQL side and it's what pushed the search path to OpenSearch.

</details>

**Q45 🔴 What's a hot partition, and how do you fix one?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A hot partition is when one partition key takes a disproportionate share of traffic. DynamoDB spreads data across physical partitions by key hash, and each partition has its own throughput ceiling, so a single very busy key can throttle while the table overall looks idle. The fixes in order: **choose a higher-cardinality key**; **write-shard** by appending a suffix (`ORG#77#3`) and fanning reads across the shards; or **cache** the hot item in DAX or ElastiCache if it's read-hot rather than write-hot.
- **Deep dive:** **Adaptive capacity** mitigates this automatically — DynamoDB shifts capacity toward busy partitions and can isolate a frequently-accessed item onto its own partition — so many mild imbalances never surface. It doesn't save you from a genuinely pathological key (everything written under `pk = "GLOBAL"`, or a status key like `pk = "PENDING"`). Classic bad keys: a boolean-ish status, a low-cardinality category, a timestamp truncated to the day (which makes _today's_ partition hot for every write — the "hot latest partition" problem). If you must write-shard, remember the read side: N shards means N queries and a client-side merge, so keep N small and derived deterministically (e.g. `hash(machineId) % 10`) if you need to target a specific shard on read.
- **Likely follow-ups:**
  - _"How do you detect it?"_ — CloudWatch `ThrottledRequests` / `WriteThrottleEvents` with overall consumed capacity well below provisioned, plus **CloudWatch Contributor Insights for DynamoDB**, which shows you the most-accessed keys directly. That's the specific answer that shows you've done it.
  - _"Does on-demand fix it?"_ — No. On-demand removes _table-level_ capacity planning; per-partition limits still apply.
- **Trap / red flag:** "On-demand mode means no throttling." Wrong, and it's a common one.
- **My hook:** No DynamoDB hot-key incident → bridge: _"I've hit the analogous problem in OpenSearch — an unbalanced shard taking the write load — and the reasoning is the same: the distribution key is the performance design."_

</details>

**Q46 🔴 GSI vs LSI — and what surprises people about GSIs?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A **GSI** has a completely different partition and sort key, can be created and deleted any time, has **its own capacity**, and is **eventually consistent** — always. An **LSI** shares the table's partition key with a different sort key, must be created **at table creation and never after**, supports strongly consistent reads, and constrains the item collection for a partition key to **10 GB total** 📌. In practice I almost always use GSIs, because the "create at table creation only" restriction on LSIs is an unacceptable design lock-in.
- **Deep dive:** The GSI surprises worth naming: (1) **Eventually consistent, no exceptions** — you cannot request a strongly consistent read from a GSI, so read-your-own-write through a GSI is not guaranteed and code that writes then immediately queries the index will intermittently miss. (2) **Writes cost twice** — every write that touches an indexed attribute writes to the index too, and if you project everything you pay for the whole item again. (3) **Throttling on the index throttles the table's writes** — under provisioned mode, if the GSI can't keep up, back-pressure reaches the base table. (4) **Projection choice matters**: `KEYS_ONLY` is cheapest but forces a second lookup, `INCLUDE` with a few attributes is usually the sweet spot, `ALL` is convenient and expensive.
- **Likely follow-ups:**
  - _"How many GSIs can you have?"_ — 20 by default, raisable 📌. If you need more, your access patterns probably want a different store (OpenSearch) rather than more indexes.
  - _"Sparse index?"_ — Q43: only items with the indexed attribute are in the index; a fantastic way to index "the small interesting subset".
- **Trap / red flag:** Saying GSIs can be strongly consistent. They cannot, and this is a favourite check.
- **My hook:** Bridge to search: _"When the number of index permutations starts growing, that's my signal the workload wants OpenSearch rather than another GSI — which is exactly the decision we made at UTEC."_

</details>

**Q47 🔴 On-demand vs provisioned capacity — how do you choose?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **On-demand** for unpredictable, spiky or new workloads, and for anything where I'd rather not think about capacity — you pay per request, there's nothing to tune, and it absorbs spikes. **Provisioned with auto scaling** for steady, predictable traffic, where it's meaningfully cheaper per request, and where a Reserved Capacity purchase can cut it further. The crossover is roughly "is my utilisation high and flat" — if I'd be provisioning for peak and running at 20% average, on-demand usually wins.
- **Deep dive:** Numbers: 1 WCU = one 1 KB write/second; 1 RCU = one **strongly consistent** 4 KB read/second, or two eventually consistent. So a 3.5 KB item read eventually consistent costs 0.5 RCU; the same item written costs 4 WCUs. Being able to do that arithmetic out loud is a strong signal. Provisioned auto scaling reacts on a **minutes** timescale, so it does not save you from a sudden spike — that's what on-demand or a queue in front is for. On-demand does have a scaling ramp too: it handles up to double your previous peak instantly, and beyond that ramps. 📌 Verify current behaviour — AWS has improved both the pricing and the ramp. You can switch modes, with a cooldown between switches 📌.
- **Likely follow-ups:**
  - _"How would you cost the §5.2 design?"_ — Show the arithmetic: machines × readings/minute × item size ÷ 1 KB = WCUs, then × the per-WCU price, and note that a GSI doubles the write cost.
  - _"Cheapest way to store 2 years of telemetry?"_ — Not DynamoDB. TTL the hot window, archive to S3, query with Athena.
- **Trap / red flag:** Quoting capacity-mode prices from memory. Say the _shape_ of the cost and offer to check the number.
- **My hook:** No DynamoDB cost-tuning story → bridge to the EC2→Lambda cost work at Vkonnect (35% infra cost reduction): _"same instinct — pay for what's used rather than provisioning for peak."_

</details>

**Q48 🟠 Conditional writes, optimistic locking and transactions.**
<details>
<summary>Answer</summary>

- **30-sec answer:** A **conditional write** makes the write happen only if a condition on the current item holds — `attribute_not_exists(pk)` for create-if-absent, or `version = :expected` for optimistic locking. It fails with `ConditionalCheckFailedException`, which is a normal control-flow outcome, not an error to log at ERROR level. **Transactions** (`TransactWriteItems` / `TransactGetItems`) give ACID across up to **100 items** 📌 in one or more tables, all-or-nothing.
- **Deep dive:** Optimistic locking in practice: every item carries a `version` number; the update sets `version = version + 1` with a condition that `version = :expected`; a conflict means someone else wrote first, so the caller re-reads and retries. That's how you get safe concurrent updates without any locking. **Atomic counters** (`SET counter = counter + :n`) are the other primitive — no read needed, no lost updates, but also no way to reject the update based on the result, so a counter that must not go below zero needs a condition too. Transactions cost **twice the capacity** of the equivalent non-transactional operations, can't span regions, and fail the whole set on any single conditional failure or conflicting concurrent transaction — so I use them where correctness genuinely spans items (create a machine and its org-membership record together) and avoid them as a default.
- **Likely follow-ups:**
  - _"What do you do on a conditional failure?"_ — Depends: for idempotency it _is_ the success path (Q13); for optimistic locking, re-read and retry with backoff, bounded.
  - _"DynamoDB Transactions vs a saga?"_ — Transactions for multiple items in DynamoDB; a saga (Step Functions with compensation) when the operation spans services.
- **Trap / red flag:** Read-modify-write with no condition. Under any concurrency you will lose updates, and it's invisible until it matters.
- **My hook:** Ties back to Q13 — the conditional-write idempotency pattern is the same primitive.

</details>

**Q49 🟠 DynamoDB Streams → OpenSearch. How do you keep them in sync?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Enable the stream with `NEW_AND_OLD_IMAGES`, attach a Lambda event source mapping, and have the Lambda translate each change into an index or delete on OpenSearch, batching with the bulk API. That's CDC — a single source of truth in DynamoDB, with OpenSearch as a derived read model. 📌 There's now also a **zero-ETL integration from DynamoDB to OpenSearch Service** that does this without a Lambda — verify its current availability and constraints before proposing it.
- **Deep dive:** The operational realities, which is where this becomes a real answer: (1) **Idempotency** — index using the item's key as the OpenSearch document ID so replays overwrite rather than duplicate. (2) **Ordering** — stream records are ordered per partition key, so per-item updates arrive in order; but if you retry out of band you can apply a stale update, which is why I'd carry a version or timestamp and use OpenSearch's external versioning to reject older writes. (3) **Poison records** — bisect on error, a max record age, and an on-failure destination, or one bad document blocks the shard (Q12). (4) **Backfill and reindex** — a stream only carries changes from the moment it's enabled, so the initial load is a separate scan-and-bulk-index job, and schema changes need a **reindex behind an alias** (§4.9). (5) **Monitoring** — `IteratorAge` on the stream consumer is the single metric that tells you whether search results are fresh.
- **Likely follow-ups:**
  - _"Dual writes instead?"_ — No. Writing to both stores from application code means a partial failure leaves them permanently divergent with no repair path. CDC has one source of truth and is replayable.
  - _"What's the lag?"_ — Stream propagation plus Lambda plus OpenSearch's refresh interval (1 second by default). So "near real time" means roughly seconds — say that explicitly rather than implying instant.
- **Trap / red flag:** Promising the two stores are always consistent. They're eventually consistent by construction; the honest answer names the lag and the repair tooling.
- **My hook:** 🎯 **This is your single strongest answer in the whole file.** UTEC: MySQL → SQS → Lambda → OpenSearch, plus the operational tooling — full migrate, incremental sync, targeted re-index by `userId`/`orderId`, and a change-watching Lambda. Search went from ~2 s to ~200 ms. And it maps directly onto Deere's published use of DynamoDB + OpenSearch. Lead with it.

</details>

**Q50 🟠 TTL, backups and point-in-time recovery.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **TTL** deletes items after an epoch-seconds timestamp you set — it's free, but it's **best-effort and can lag by hours**, so it's a retention mechanism, never a correctness mechanism. **PITR** gives continuous backups with restore to any second in the last 35 days 📌, restoring into a _new_ table. **On-demand backups** are point-in-time snapshots you keep indefinitely.
- **Deep dive:** Two things people miss. First, **TTL deletions appear in the stream** (as `REMOVE` with a `userIdentity` marking it as a TTL delete), which is how you archive expiring items to S3 automatically — a very clean hot/cold pattern for telemetry. Second, **PITR restores to a new table**, so recovery is not "undo"; it's restore-then-switch, which means your application needs a way to point at a different table name and you should have rehearsed it. I'd also enable `RemovalPolicy.RETAIN` in IaC on any production table so a stack delete can't take the data with it — a lesson people usually learn the hard way.
- **Likely follow-ups:** _"How do you delete a user's data for a compliance request?"_ — TTL is too vague; you need a targeted delete across the item collection plus the derived stores (OpenSearch, S3 archive), which is why you keep a repair/reindex tool.
- **Trap / red flag:** "TTL deletes at exactly that time." It doesn't; if the item must be invisible at a hard deadline, filter it out on read as well.
- **My hook:** UTEC data-sync tooling — the targeted re-index by ID is exactly the "repair one entity across stores" capability this question is probing.

</details>

**Q51 🟢 Global tables and the 400 KB item limit.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Global tables** replicate a table across regions with multi-active writes, resolved **last-writer-wins** on a timestamp — so they buy you regional availability and local read latency, but they do not give you cross-region transactional correctness, and an application that can write the same item in two regions needs to be comfortable losing one of those writes. 📌 Verify current consistency options — AWS added a strongly-consistent multi-region mode; check before claiming it. The **400 KB item limit** is a hard cap; over it, store the payload in S3 and keep a pointer, same as Q42.
- **Deep dive:** The conflict-resolution point is the one that matters. Last-writer-wins on an item is fine for "latest machine state" and wrong for "increment this counter", because two concurrent increments in two regions produce one increment. If you need that, you either pin writes for an entity to a home region or you model it as an append-only log and aggregate. On the 400 KB limit: watch item _growth_, not just initial size — an item with a list you keep appending to will hit the wall in production, and the fix (splitting into multiple items under the same partition key) is a migration.
- **Likely follow-ups:** _"Cost of global tables?"_ — Replicated write capacity in every region plus cross-region data transfer. It roughly multiplies your write cost by the number of regions.
- **Trap / red flag:** Proposing global tables as a DR strategy without mentioning the write-conflict semantics.
- **My hook:** No multi-region story → bridge: _"Single-region with cross-region backups is what I've run; I'd want a concrete RPO/RTO requirement before arguing for active-active, because it changes the data model, not just the infrastructure."_ (§4.14)

</details>

**Q52 🟢 DAX, and when caching in front of DynamoDB is the wrong answer.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **DAX** is a DynamoDB-specific in-memory cache with a DynamoDB-compatible API — microsecond reads, write-through, no application changes beyond swapping the client. It's the right answer for a **read-heavy, hot-key-heavy** workload where the same items are fetched constantly. It's the wrong answer when the access pattern has poor locality (you'd cache-miss constantly and pay for the cluster), when you need strong consistency (DAX serves eventually-consistent reads from cache), or when the real problem is a bad key design — caching a hot partition is treating the symptom.
- **Deep dive:** DAX runs in your VPC as a cluster of nodes, which means it's a thing you operate and pay for hourly, unlike DynamoDB itself. For Lambda, that also means VPC attachment (Q16) with all its consequences. Before reaching for DAX I'd ask whether the item is genuinely hot enough that adaptive capacity isn't handling it, and whether ElastiCache in front of the _application logic_ (caching a computed response rather than a raw item) would deliver more.
- **Likely follow-ups:** _"Cache invalidation?"_ — DAX is write-through for writes that go through DAX; writes that bypass it go stale until the item TTL. Mixed write paths are how DAX bugs happen.
- **Trap / red flag:** Adding a cache before understanding the access pattern. §4.7 covers cache-aside, write-through and stampede protection properly.
- **My hook:** Redis is on your stack — bridge: _"I've used Redis for cache-aside with TTLs; DAX is the same idea with the invalidation problem partly solved for you because it speaks the DynamoDB API."_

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

<!-- nav:start -->

---

[← Previous](./06-aws-deep-dive-the-core-part-4.md) · [Folder index](./README.md) · [Next →](./08-aws-deep-dive-the-core-part-6.md)

<!-- nav:end -->
