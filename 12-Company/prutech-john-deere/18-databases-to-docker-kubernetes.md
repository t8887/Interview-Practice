---
title: Databases to Docker & Kubernetes
description: 'Part 18 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): Databases; Docker & Kubernetes'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 18/22
---

# Databases to Docker & Kubernetes

## 8. Databases

> **Why this matters:** the JD names "databases (SQL/NoSQL)", and a Deere technical round is likely to include a live SQL question. You're strong on MySQL and MongoDB; the gaps to close are **PostgreSQL-flavoured syntax** (window functions, `EXPLAIN ANALYZE`) and **DynamoDB modelling under time pressure**. **Est. study time: 2.5 hours.** The repo has a working SQL playground at [06-SQL-MySQL-MongoDB/playground/](../../06-SQL-MySQL-MongoDB/playground/README.md) — use it.

### 8.1 SQL — ten Q&A

**Q🔴 Explain the join types, and when a LEFT JOIN silently becomes an INNER JOIN.**
<details>
<summary>Answer</summary>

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
<details>
<summary>Answer</summary>

A B-tree index on `(a, b, c)` is sorted by `a`, then `b` within equal `a`, then `c`. So it can serve predicates on `a`, on `a AND b`, and on `a AND b AND c` — the **leftmost prefix** — but not a query filtering only on `b`. The rule of thumb: **equality columns first, then the range column, then columns used for sorting.** A range predicate stops the index being usable for anything to its right, so `WHERE a = 1 AND b > 5 AND c = 3` uses `(a, b)` and then filters `c`; reordering to `(a, c, b)` would use all three.

A **covering index** includes every column the query needs (via `INCLUDE` in Postgres, or just extra key columns in MySQL), so the engine answers from the index alone — an index-only scan, no heap/table lookups. That's often the single biggest win available.

</details>

**Q🔴 How do you read `EXPLAIN ANALYZE`?**
<details>
<summary>Answer</summary>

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
<details>
<summary>Answer</summary>

| Level | Dirty read | Non-repeatable read | Phantom read |
|---|---|---|---|
| Read Uncommitted | possible | possible | possible |
| **Read Committed** (Postgres default) | prevented | possible | possible |
| **Repeatable Read** (MySQL InnoDB default) | prevented | prevented | possible in the standard; **prevented in InnoDB** via next-key locks |
| Serializable | prevented | prevented | prevented |

**Dirty read:** seeing another transaction's uncommitted data. **Non-repeatable read:** the same row read twice gives different values. **Phantom:** the same range query returns different _rows_. The subtlety worth knowing: **Postgres and MySQL differ at Repeatable Read** — MySQL's InnoDB uses next-key locking to prevent phantoms, Postgres uses snapshot isolation and prevents them for the snapshot but can still hit serialization anomalies, which is why Postgres has true Serializable via SSI that can _abort_ transactions with a serialization failure your application must retry.

</details>

**Q🟠 MVCC, locks and deadlocks.**
<details>
<summary>Answer</summary>

**MVCC** means readers see a snapshot and don't block writers, and writers don't block readers — each row version is tagged with transaction visibility. The cost is garbage: old versions must be cleaned up (Postgres `VACUUM`; long-running transactions prevent it and cause table bloat, which is a real production problem).

**Deadlock:** two transactions each hold a lock the other wants. The engine detects the cycle and kills one with a deadlock error. Prevention: **acquire locks in a consistent order** across the codebase, keep transactions short, don't do network I/O inside a transaction, and use `SELECT ... FOR UPDATE` deliberately rather than accidentally. The application must be prepared to **retry** a deadlock victim — it's an expected operational error (§6.5), not a bug.

</details>

**Q🟠 Window functions vs GROUP BY.**
<details>
<summary>Answer</summary>

`GROUP BY` collapses rows into one per group. A **window function** computes across a set of rows _without collapsing them_ — every input row stays, with an extra computed column. That's what makes "each machine's latest reading" or "each row's share of its group's total" a single query instead of a self-join.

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
<details>
<summary>Answer</summary>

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
<details>
<summary>Answer</summary>

Spot it by the log: one query for the list, then one query per row, in a loop. Or by query count per request — an endpoint issuing 200 queries has an N+1 regardless of how fast each one is. Fixes: a `JOIN` to fetch it all at once; a second query with `WHERE id = ANY($1)` and an in-memory join (often better than a join when the "many" side is large, since a join multiplies rows); or an ORM's eager loading (`include`, `JOIN FETCH`). The GraphQL equivalent is DataLoader (§6.7). The prevention is a test or a middleware that asserts a query-count budget per endpoint.

</details>

**Q🟠 Normalisation vs denormalisation.**
<details>
<summary>Answer</summary>

Normalise to 3NF by default: each fact in one place, so updates can't create inconsistency. Denormalise deliberately when a read pattern is hot enough that the joins cost more than the duplication — a pre-computed `open_ticket_count` on a machine row, or a materialised view. The rule: **denormalisation is a cache**, so it needs an invalidation strategy (triggers, CDC, or a scheduled rebuild), and "we'll keep it in sync in application code" is where the bugs live. This is the same reasoning as the OpenSearch read model in §4.9 — a derived store with an explicit sync mechanism.

</details>

**Q🟢 ACID, concretely.**
<details>
<summary>Answer</summary>

**Atomicity** — all of a transaction or none, implemented with the undo log. **Consistency** — the database moves from one valid state to another, enforced by constraints (and it's the pillar most often misexplained: it's about _your_ constraints, not about distributed-systems consistency). **Isolation** — concurrent transactions don't see each other's intermediate state, tuned by isolation level. **Durability** — a committed transaction survives a crash, implemented with the write-ahead log and `fsync`. Worth adding: in a distributed setup, "durable" depends on replication — an acknowledged commit that hasn't reached a replica can be lost on failover, which is exactly the async-read-replica trade-off from §4.7 Q61.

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
<details>
<summary>Solution</summary>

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

**What the interviewer is testing:** whether you know more than one way and can say _when_ each wins. The index `(machine_id, recorded_at DESC)` is what makes A and C fast; B scans and ranks everything. Say that.

</details>

---

**E2 🔴 Machines with no service in the last 90 days (including never serviced).**
<details>
<summary>Solution</summary>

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
<details>
<summary>Solution</summary>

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

**Follow-up they'll ask:** _"What if there's a tie for third?"_ — `DENSE_RANK` returns all of them (so possibly four rows); `ROW_NUMBER` returns exactly three but arbitrarily picks which. **Ask which the business wants** — that question is the point of the exercise.

</details>

---

**E4 🟠 Seven-day moving average of daily fuel use, per machine.**
<details>
<summary>Solution</summary>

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

**The subtlety worth raising:** `ROWS BETWEEN 6 PRECEDING` counts _rows_, not days — so a machine with gaps in its data averages over its last 7 _reporting_ days, not the last 7 calendar days. If calendar days matter, either generate the full date series with `generate_series` and left-join, or use `RANGE BETWEEN INTERVAL '6 days' PRECEDING AND CURRENT ROW`. Spotting that is a strong answer.

</details>

---

**E5 🟠 Find duplicate readings (same machine and timestamp) and keep the newest.**
<details>
<summary>Solution</summary>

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
| Ticket (closed) | `MACHINE#<machineId>` | `TICKET#<ticketId>` | `DEALER#<dealerId>` | _(attribute removed)_ | — | — |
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
| 1 | `GetItem pk=FARM#f1, sk=MACHINE#m7` — _or_ keep a `MACHINE#id / META` item if you don't know the farm. **Raise this trade-off out loud.** |
| 2 | `Query pk=MACHINE#m7, sk BETWEEN READING#<from> AND READING#<to>, ScanIndexForward=false` |
| 3 | `Query pk=FARM#f1, begins_with(sk, 'MACHINE#')` |
| 4 | `Query GSI1 gsi1pk=DEALER#d9, begins_with(gsi1sk, 'MACHINE#')` |
| 5 | `Query pk=MACHINE#m7, begins_with(sk, 'TICKET#')` + filter on status, or a separate open-ticket item |
| 6 | `Query GSI1 gsi1pk=DEALER#d9, begins_with(gsi1sk, 'OPENTICKET#'), ScanIndexForward=false` — **sparse**: closed tickets have no `gsi1sk`, so they aren't in the index at all |
| 7 | `Query pk=FARM#f1` — one query returns `META` **and** every machine. This is the single-table payoff |
| 8 | `Query GSI2 gsi2pk=MACHINE#...` won't do it fleet-wide; for a farm, query pattern 3 and filter client-side, or **use OpenSearch** — which is the honest answer, and §4.5 Q46's "when the index permutations grow, switch stores" |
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

**What to say while designing this in an interview:** _"Closing a ticket removes `gsi1sk`, so the index only ever contains open tickets — the index is the filter, and I never pay to read closed ones."_ That sentence is the whole exercise.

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

**The sentence to say:** _"In practice I use two or three of these together — a system of record, plus a derived read model shaped for the read patterns the source of truth can't serve, kept in sync by CDC. That's exactly what I built at UTEC."_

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
<details>
<summary>Answer</summary>

A **Pod** is the smallest deployable unit — one or more containers sharing a network namespace and volumes. You rarely create one directly because nothing restores it if the node dies. A **ReplicaSet** keeps N identical pods running. A **Deployment** manages ReplicaSets to give you **declarative updates**: changing the image creates a new ReplicaSet and scales it up while scaling the old one down, which is what makes rolling updates and `kubectl rollout undo` work. So: you write a Deployment, it makes ReplicaSets, they make Pods.

</details>

**Q🟠 Service types and Ingress.**
<details>
<summary>Answer</summary>

**ClusterIP** (default) — reachable only inside the cluster, which is what service-to-service traffic uses. **NodePort** — opens a port on every node; mostly a building block, rarely used directly. **LoadBalancer** — provisions a cloud load balancer (on EKS, an NLB or, with the AWS Load Balancer Controller, an ALB). **ExternalName** — a DNS CNAME. An **Ingress** is an HTTP(S) routing layer: host and path rules across many Services behind **one** load balancer — the reason you don't pay for a load balancer per service. On EKS the AWS Load Balancer Controller turns Ingress resources into ALBs.

</details>

**Q🔴 Liveness vs readiness vs startup probes.**
<details>
<summary>Answer</summary>

**Liveness** — "is this container wedged?" Failing it makes Kubernetes **restart** the container. **Readiness** — "can it serve traffic right now?" Failing it **removes the pod from the Service endpoints** but leaves it running. **Startup** — "has it finished booting?" It disables the other two until it passes, which is how you support a slow-starting app without setting a liveness timeout so generous it never detects a real hang.

**The failure people cause:** pointing liveness at a check that depends on the database. The database blips, every pod fails liveness, every pod restarts simultaneously, and you've converted a degraded dependency into a full outage. **Liveness must check only the process itself; readiness is where dependency checks belong.** That distinction is the whole answer.

</details>

**Q🟠 Requests vs limits, and OOMKilled.**
<details>
<summary>Answer</summary>

A **request** is what the scheduler reserves — it decides which node the pod fits on. A **limit** is the ceiling the runtime enforces. Exceeding a **CPU** limit throttles you (slow, not fatal); exceeding a **memory** limit gets the container **OOMKilled** immediately, because memory can't be throttled. Requests and limits also determine the QoS class — `Guaranteed` when they're equal, `Burstable` otherwise — which decides eviction order under node pressure.

**Node-specific point worth making:** V8 sizes its heap from what it perceives as available memory, and in older setups that meant the _node's_ memory rather than the container limit, so Node would happily grow past the limit and get killed. Set `--max-old-space-size` below the container limit (or use a Node version and runtime that are container-aware) — this is a genuinely good detail that shows Node-plus-container thinking.

</details>

**Q🟠 ConfigMaps and Secrets.**
<details>
<summary>Answer</summary>

Both inject configuration as environment variables or mounted files. **Secrets are only base64-encoded, not encrypted, by default** — so the real controls are encryption at rest for etcd, RBAC limiting who can read them, and preferably an external store: on EKS, IRSA plus Secrets Manager, or the **Secrets Store CSI driver** mounting AWS secrets as files. Mounted secrets update when the secret changes; environment variables do not, so a rotation needs a pod restart — the same trade-off as ECS (§4.8 Q71).

</details>

**Q🟠 HPA — how does it decide?**
<details>
<summary>Answer</summary>

The Horizontal Pod Autoscaler compares an observed metric to a target and scales replicas: `desired = ceil(current × observed/target)`. CPU and memory come from the metrics server; custom and external metrics (via a metrics adapter, or **KEDA** for event-driven sources like SQS depth) let you scale on what actually matters. Same lesson as §4.8 Q70: **a queue consumer should scale on backlog, not CPU.** HPA changes pod count; the **Cluster Autoscaler** or **Karpenter** then adds nodes when pods can't be scheduled — two different autoscalers that people conflate.

</details>

**Q🟠 Rolling updates and rollbacks.**
<details>
<summary>Answer</summary>

`maxSurge` and `maxUnavailable` control how many extra pods can exist and how many can be missing during a rollout. New pods must pass readiness before old ones are removed — which is why a wrong readiness probe produces either an outage (traffic to unready pods) or a stuck rollout. `kubectl rollout status` watches it; `kubectl rollout undo` reverts to the previous ReplicaSet. A `PodDisruptionBudget` protects you during _voluntary_ disruptions like a node drain, ensuring a minimum stay available.

</details>

**Q🟢 Namespaces and RBAC.**
<details>
<summary>Answer</summary>

**Namespaces** are a logical partition for names, quotas and policy — not a security boundary on their own (pods in different namespaces can still reach each other unless NetworkPolicies say otherwise). **RBAC** binds Roles (namespaced) or ClusterRoles (cluster-wide) to subjects via RoleBindings. The practical rule: humans get read-only plus a narrowly-scoped write role; CI gets a service account limited to the namespaces it deploys to.

</details>

**Q🟠 How does EKS tie into IAM and ALBs?**
<details>
<summary>Answer</summary>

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

<!-- nav:start -->

---

[← Previous](./17-react.md) · [Folder index](./README.md) · [Next →](./19-java-c-bridge-to-coding-round.md)

<!-- nav:end -->
