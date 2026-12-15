---
title: Databases — 20 Q&A + 6 SQL Drills to Cloud & DevOps — AWS-Native, GCP-Ready
description: 'Part 3 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Databases — 20 Q&A + 6 SQL Drills; React + Build Tools Refresher; Clou…'
tags: [company, prep]
status: active
updated: 2026-08-19
part: 3/4
---

# Databases — 20 Q&A + 6 SQL Drills to Cloud & DevOps — AWS-Native, GCP-Ready

## 6. Databases — 20 Q&A + 6 SQL Drills

**Working schema for all examples (also used in the drills):**

```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  kyc_tier TINYINT NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE transactions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  txn_ref CHAR(20) NOT NULL UNIQUE,            -- external reference
  user_id BIGINT NOT NULL,
  amount_paise BIGINT NOT NULL,                -- integer money (§5.9)
  status ENUM('INITIATED','PENDING','SUCCESS','FAILED','REFUNDED') NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user_created (user_id, created_at),
  INDEX idx_status_created (status, created_at)
);
```

### 6A. MySQL (Q1–Q8)

#### Q1. Explain the join types with this schema

<details>
<summary>Answer</summary>

- `INNER JOIN` — only matching rows both sides: _users who have transactions_.
- `LEFT JOIN` — all left rows, NULLs where no match: _all users incl. those with zero txns_ (basis of drill D3).
- `RIGHT JOIN` — mirror of LEFT (rarely written; re-order tables instead).
- `CROSS JOIN` — cartesian product (every user × every status, for report scaffolding).
- `SELF JOIN` — table joined to itself (a txn to its refund parent).
Interview reflex: "users **without** transactions" = `LEFT JOIN … WHERE t.id IS NULL` or `NOT EXISTS` — say both, prefer `NOT EXISTS` on big tables (stops at first match, no NULL surprises).

</details>

#### Q2. How does MySQL indexing actually work?

<details>
<summary>Answer</summary>

InnoDB indexes are **B+trees**. The **clustered index** = the table itself, ordered by primary key (why PK choice matters; why UUIDv4 PKs fragment pages — use `AUTO_INCREMENT` or time-ordered ids). **Secondary indexes** store the indexed columns + the PK, requiring a second lookup unless the index **covers** the query. **Composite indexes** obey the **leftmost-prefix rule**: `(user_id, created_at)` serves `WHERE user_id = ?` and `WHERE user_id = ? AND created_at > ?` but **not** `WHERE created_at > ?` alone. Range column goes **last**. A **covering index** (all selected columns in the index) skips the table entirely — `EXPLAIN` shows `Using index`. Costs: writes maintain every index; don't index low-cardinality columns alone (`status` — but `(status, created_at)` for sweeper queries is fine).

</details>

#### Q3. How do you diagnose a slow query?

<details>
<summary>Answer</summary>

`EXPLAIN` (or `EXPLAIN ANALYZE` in 8.0 for actual timings): read **type** (`const` > `ref` > `range` > `index` ≫ `ALL` = full scan), **key** (index chosen — or NULL 🚨), **rows** (estimate), **Extra** (`Using filesort`/`Using temporary` = sort/group not served by an index). Process: slow-query log → `EXPLAIN` → check leftmost-prefix fit → add/adjust composite index → re-explain. Real causes I've hit: function on an indexed column (`DATE(created_at) = …` kills the index — rewrite as a range), leading-wildcard `LIKE '%x'`, implicit type conversion (string column, numeric literal), `OFFSET 100000` pagination (Q7).

</details>

#### Q4. What do transactions guarantee? (ACID, InnoDB specifics)

<details>
<summary>Answer</summary>

**A**tomicity — all-or-nothing via undo logs; **C**onsistency — constraints hold at commit; **I**solation — Q5; **D**urability — redo log (WAL) fsync'd at commit. Node usage: get one connection from the pool, `BEGIN` … `COMMIT`/`ROLLBACK` in `finally`, **never** interleave two logical flows on one connection. Fintech reflex: debit + ledger entries + state transition = one transaction (§5.4/§5.5); cross-service consistency = outbox pattern, not distributed transactions.

</details>

#### Q5. Isolation levels — differences, anomalies, and what a payments system uses

<details>
<summary>Answer</summary>

| Level | Prevents | Still allows | Note |
|---|---|---|---|
| READ UNCOMMITTED | — | dirty reads | never |
| READ COMMITTED | dirty reads | non-repeatable reads, phantoms | common OLTP default (Postgres) |
| **REPEATABLE READ** | + non-repeatable reads | write skew; lost updates without locking | **InnoDB default**; MVCC snapshots + gap locks handle most phantoms |
| SERIALIZABLE | everything | — | throughput cost; rarely default |

The anomaly to narrate: **lost update** — two concurrent "read balance 500, subtract 300, write" flows both succeed → balance −100 in effect. MVCC alone doesn't stop it. Fixes: `SELECT … FOR UPDATE` (pessimistic row lock), atomic single statement (`UPDATE wallet SET bal = bal - 300 WHERE user_id = ? AND bal >= 300` + check affectedRows), or optimistic versioning (`WHERE version = ?`). In payments: atomic conditional UPDATE first, `FOR UPDATE` when multi-row invariants require it.

</details>

#### Q6. How do deadlocks happen and how do you handle them?

<details>
<summary>Answer</summary>

Two transactions acquire row locks in opposite orders (T1 locks A then wants B; T2 locks B then wants A). InnoDB detects and kills one (`ER_LOCK_DEADLOCK 1213`). Prevention: lock rows in a **canonical order** (sort ids before multi-row updates), keep transactions short (no external API calls inside a transaction — the classic payments bug: calling the PSP while holding row locks), use conditional atomic updates over read-modify-write. Handling: deadlock errors are **retryable by design** — wrap in a small retry (3 attempts, jitter). Saying "1213 is normal at scale; you retry" is a senior tell.

</details>

#### Q7. OFFSET pagination is slow on big tables. What do you use?

<details>
<summary>Answer</summary>

`LIMIT 20 OFFSET 100000` reads and discards 100 020 rows — O(offset), and rows shift between pages. **Keyset (cursor) pagination:**

```sql
SELECT id, txn_ref, amount_paise, status, created_at
FROM transactions
WHERE user_id = ? AND (created_at, id) < (?, ?)   -- cursor from last row of prev page
ORDER BY created_at DESC, id DESC
LIMIT 20;   -- walks idx_user_created directly; O(page) regardless of depth
```

`id` in the tuple breaks `created_at` ties (stable order). API shape: return `next_cursor` (base64 of `created_at|id`). This is the pagination used in machine-coding task §9-MC3.

</details>

#### Q8. Design review: what's right/wrong with the `transactions` table above?

<details>
<summary>Answer</summary>

Right: integer paise; `txn_ref UNIQUE` (idempotent inserts — duplicate webhook = constraint violation, not double row); composite indexes matching the two hot queries (user history; status sweepers); FK for integrity. Would add at scale: `updated_at`, append-only `transaction_events` audit table (§5.4), partitioning by month once past ~100M rows (archival + recon jobs scan bounded partitions), and read replicas for reporting with the caveat of **replica lag** (never read your own writes from a replica right after payment — bad UX bug worth mentioning).

</details>

### 6B. MongoDB (Q9–Q14)

#### Q9. When Mongo over MySQL (and the reverse)?

<details>
<summary>Answer</summary>

Mongo: flexible/evolving schema (bill formats differ per biller!), document-shaped reads (fetch user's whole card profile in one doc), horizontal scale via native sharding, high-volume event/log data. MySQL: relational integrity, multi-row invariants, mature transactional semantics — **the ledger and transactions live in MySQL; biller metadata, notification templates, user-preference docs can live in Mongo.** Answer with a split like that rather than a winner — CheQ's JD lists both, which tells you they run both.

</details>

#### Q10. Write an aggregation: monthly successful spend per user, top 5, last 90 days

<details>
<summary>Answer</summary>

```js
db.transactions.aggregate([
  { $match: { status: 'SUCCESS',
              createdAt: { $gte: new Date(Date.now() - 90 * 864e5) } } }, // filter FIRST (uses index)
  { $group: { _id: { user: '$userId',
                     month: { $dateToString: { format: '%Y-%m', date: '$createdAt' } } },
              totalPaise: { $sum: '$amountPaise' },
              count: { $sum: 1 } } },
  { $sort: { totalPaise: -1 } },
  { $limit: 5 },
  { $project: { _id: 0, user: '$_id.user', month: '$_id.month',
                totalInr: { $divide: ['$totalPaise', 100] }, count: 1 } },
]);
```

Say the optimization rule: `$match`/`$sort` early so they ride indexes; `$project` late; check with `.explain()`; `allowDiskUse` for big groups.

</details>

#### Q11. Mongo indexing — what's different from MySQL?

<details>
<summary>Answer</summary>

Same B-tree idea, same leftmost-prefix logic, plus the **ESR rule** for compound indexes: **E**quality fields, then **S**ort fields, then **R**ange fields — `{ userId: 1, createdAt: -1 }` for "user's txns newest-first." Mongo extras worth naming: **TTL indexes** (`expireAfterSeconds` — auto-purge OTPs/sessions), **partial indexes** (`{ status: 1 }` only where `status: 'PENDING'` — tiny index for the sweeper), **unique** (idempotency keys), **text/wildcard**. Watch: index builds on huge collections (rolling builds), and the same write-cost trade-off as MySQL.

</details>

#### Q12. Embed or reference? Give the decision rule

<details>
<summary>Answer</summary>

**Embed** what you read together and what has bounded size (a bill's line items, a user's notification preferences). **Reference** what grows without bound or is queried independently (a user's transactions — unbounded array in the user doc is the classic 16MB-document-limit horror story). Rules of thumb: 1:few → embed; 1:many-unbounded → reference; many:many → reference; "data that's accessed together should be stored together" but never unbounded arrays. Denormalize read-hot snapshot fields (store `billerName` in the txn doc at write time — historical correctness is a _feature_ in payments: the name at payment time shouldn't change retroactively).

</details>

#### Q13. Do MongoDB transactions exist? Would you use them?

<details>
<summary>Answer</summary>

Yes — multi-document ACID transactions since 4.0 (replica sets) / 4.2 (sharded). But they cost: latency, lock contention, 60s default limit. The idiomatic answer: **model so single-document atomicity suffices** (a document updates atomically by itself — put the state + history array in one doc), reach for multi-doc transactions sparingly, and keep the money-critical invariants in MySQL anyway (Q9 split). Knowing they exist but preferring design-around = the senior answer.

</details>

#### Q14. What are change streams? Where would you use one here?

<details>
<summary>Answer</summary>

`db.collection.watch()` — a cursor of real-time change events (insert/update/…), built on the oplog, resumable via resume tokens. Uses: cache invalidation (§6-Q18) without app-level hooks, syncing Mongo → OpenSearch (your UTEC search pipeline story: "we did this with a pipeline into OpenSearch"), notifying on payment-status writes. Caveats: needs replica set; consumer must handle resume-token persistence; not a message queue — pair with one for fan-out.

</details>

### 6C. Redis (Q15–Q20)

#### Q15. Why is Redis fast, and which data structures do you actually use?

<details>
<summary>Answer</summary>

In-memory + single-threaded command loop (no lock contention, atomic commands) + efficient structures. Production uses: **string** (cache blobs, counters via `INCR` — rate limits), **hash** (session/user objects, `HINCRBY` for per-field counters), **list** (simple queues, `LPUSH`/`BRPOP`), **set** (dedupe, e.g. processed webhook ids), **sorted set** (leaderboards, sliding-window rate limiter §9-MC1, delayed-job queues by score=timestamp), plus TTLs on everything cacheable. Single-threaded caveat: one `KEYS *` or huge `SMEMBERS` blocks everyone — `SCAN` in production, always.

</details>

#### Q16. Explain caching patterns — which do you default to?

<details>
<summary>Answer</summary>

- **Cache-aside (lazy)** — app reads cache → miss → read DB → `SET` with TTL. Default; resilient (cache down = slow, not wrong). My UTEC pattern.
- **Read-through / write-through** — cache library sits in line with the DB; writes update both synchronously. Consistent but write-latency cost.
- **Write-behind** — write to cache, flush to DB async. Fast writes, **data-loss window — disqualified for payments**; fine for view counters.
Answer shape: "cache-aside with TTL + explicit invalidation on write (Q18); write-through only for read-heavy config; write-behind never for money."

</details>

#### Q17. How do TTL and eviction work? Which policy would you set?

<details>
<summary>Answer</summary>

TTL: `SET k v EX 300`, `EXPIRE`, `TTL k`; expiry is lazy (on access) + active sampling. Eviction when `maxmemory` hits: `noeviction` (errors on write — right for Redis-as-store: locks, idempotency keys), `allkeys-lru` (right for pure cache), `volatile-lru/ttl` (mixed workloads, evict only TTL'd keys), `allkeys-lfu` (frequency beats recency for skewed access). Interview answer: **separate Redis instances by role** — cache instance `allkeys-lru`, state instance (locks/idempotency/rate limits) `noeviction` — because one instance mixing both silently evicts your locks under memory pressure. That failure mode is a great story to _predict_.

</details>

#### Q18. Cache invalidation and the stampede problem

<details>
<summary>Answer</summary>

Invalidation options: TTL (bounded staleness — fine for a credit-score widget), delete-on-write (`DEL user:42:summary` after update; delete, don't set — avoids write races), event-driven (change streams/CDC → invalidator), versioned keys (`user:42:v7` — bump version, old keys age out). **Stampede:** hot key expires → 5 000 concurrent misses hammer MySQL. Fixes: (1) per-key mutex — one rebuilder, others wait or serve stale (`SET rebuild:k 1 NX EX 10`); (2) **jittered TTLs** (`300 + rand(60)` — never let a whole class of keys expire in sync); (3) stale-while-revalidate — serve expired value, refresh in background; (4) pre-warm known-hot keys on deploy. Month-end bill-due spikes at CheQ are exactly where this matters — say so.

</details>

#### Q19. Redis pub/sub vs Streams vs a real queue — when each?

<details>
<summary>Answer</summary>

**Pub/sub:** fire-and-forget broadcast; **no persistence — subscriber down = message gone**. Fine: live dashboards, invalidation pings, WebSocket fan-out across nodes. **Redis Streams:** append-only log with consumer groups, acks, replay (`XADD`/`XREADGROUP`/`XACK`) — a real lightweight queue with at-least-once semantics. **SQS/Pub/Sub/Kafka:** durability SLAs, DLQs, scale (my default for payment events — my UTEC stack was SQS/SNS with DLQs). Rule: money events never ride Redis pub/sub; anything requiring "must be processed" needs acks + persistence + DLQ.

</details>

#### Q20. Implement a distributed lock in Redis. What are the pitfalls?

<details>
<summary>Answer</summary>

```js
const { randomUUID } = require('crypto');

async function withLock(redis, resource, ttlMs, fn) {
  const token = randomUUID();                       // fencing: only owner may unlock
  const ok = await redis.set(`lock:${resource}`, token, 'NX', 'PX', ttlMs);
  if (!ok) throw new Error('LOCK_HELD');
  try {
    return await fn();
  } finally {
    // atomic check-and-delete — never plain DEL (you might delete someone else's lock)
    await redis.eval(
      `if redis.call("get", KEYS[1]) == ARGV[1] then
         return redis.call("del", KEYS[1]) else return 0 end`,
      1, `lock:${resource}`, token);
  }
}
// use: cron singleton across replicas — withLock(redis, 'job:reminders:2026-07-14', 60000, run)
```

Pitfalls to name: (1) **TTL vs job duration** — job outlives lock → two holders; heartbeat-extend or size TTL generously; (2) unlock-by-token via Lua (atomicity); (3) single Redis = single point of failure — **Redlock** (quorum over 5 nodes) exists but is debated (Kleppmann's fencing-token critique); the honest senior line: "for correctness-critical mutual exclusion I put the invariant in the database (unique constraint / conditional update) and use Redis locks only to avoid duplicate _work_, not to guarantee correctness."

</details>

### 6D. Six SQL drills — write by hand, then check

Progress: [ ] D1 · [ ] D2 · [ ] D3 · [ ] D4 · [ ] D5 · [ ] D6 (schema at §6 top)

**D1. Top 5 users by successful spend, last 30 days (name + total).**

<details>
<summary>Solution</summary>

```sql
SELECT u.id, u.email, SUM(t.amount_paise) / 100 AS total_inr, COUNT(*) AS txn_count
FROM users u
JOIN transactions t ON t.user_id = u.id
WHERE t.status = 'SUCCESS'
  AND t.created_at >= NOW() - INTERVAL 30 DAY
GROUP BY u.id, u.email
ORDER BY SUM(t.amount_paise) DESC
LIMIT 5;
```

Trap: filter in `WHERE` (before grouping), not `HAVING`; `HAVING` is for aggregate conditions like `HAVING COUNT(*) > 3`.

</details>

**D2. Find duplicate payments: same user, same amount, within 5 minutes of each other.**

<details>
<summary>Solution</summary>

```sql
SELECT a.id AS txn_a, b.id AS txn_b, a.user_id, a.amount_paise,
       TIMESTAMPDIFF(SECOND, a.created_at, b.created_at) AS gap_s
FROM transactions a
JOIN transactions b
  ON a.user_id = b.user_id
 AND a.amount_paise = b.amount_paise
 AND a.id < b.id                                   -- each pair once, no self-pairs
 AND b.created_at BETWEEN a.created_at AND a.created_at + INTERVAL 5 MINUTE
WHERE a.status = 'SUCCESS' AND b.status = 'SUCCESS';
```

Self-join with `a.id < b.id` is the pattern; this is a real fraud/recon query shape.

</details>

**D3. Users with zero transactions in the last 60 days (dormant — for re-engagement).**

<details>
<summary>Solution</summary>

```sql
SELECT u.id, u.email
FROM users u
WHERE NOT EXISTS (
  SELECT 1 FROM transactions t
  WHERE t.user_id = u.id
    AND t.created_at >= NOW() - INTERVAL 60 DAY
);

-- equivalent LEFT JOIN form (be ready to write both):
SELECT u.id, u.email
FROM users u
LEFT JOIN transactions t
  ON t.user_id = u.id AND t.created_at >= NOW() - INTERVAL 60 DAY
WHERE t.id IS NULL;
```

⚠️ Classic mistake: putting the date filter in the `WHERE` of the LEFT JOIN version — that turns it into an INNER JOIN. Extra conditions on the outer table go in the `ON`.

</details>

**D4. Running total of successful spend per user by day (window function).**

<details>
<summary>Solution</summary>

```sql
SELECT user_id,
       DATE(created_at) AS day,
       SUM(amount_paise) AS day_paise,
       SUM(SUM(amount_paise)) OVER (
         PARTITION BY user_id ORDER BY DATE(created_at)
       ) AS running_paise
FROM transactions
WHERE status = 'SUCCESS'
GROUP BY user_id, DATE(created_at)
ORDER BY user_id, day;
```

The `SUM(SUM(...)) OVER` looks odd — inner SUM is the group aggregate, outer is the window over the grouped rows. If that's shaky, wrap the GROUP BY in a subquery and window over it.

</details>

**D5. Second-highest successful transaction amount (the classic, 3 ways).**

<details>
<summary>Solution</summary>

```sql
-- 1) OFFSET (simple; DISTINCT handles ties)
SELECT DISTINCT amount_paise FROM transactions
WHERE status = 'SUCCESS'
ORDER BY amount_paise DESC LIMIT 1 OFFSET 1;

-- 2) Subquery (works everywhere)
SELECT MAX(amount_paise) FROM transactions
WHERE status = 'SUCCESS'
  AND amount_paise < (SELECT MAX(amount_paise) FROM transactions WHERE status = 'SUCCESS');

-- 3) DENSE_RANK (generalizes to Nth)
SELECT amount_paise FROM (
  SELECT amount_paise, DENSE_RANK() OVER (ORDER BY amount_paise DESC) AS rnk
  FROM transactions WHERE status = 'SUCCESS'
) ranked WHERE rnk = 2 LIMIT 1;
```

</details>

**D6. Daily settlement summary: one row per day with success/failed/refunded counts and success amount (conditional aggregation).**

<details>
<summary>Solution</summary>

```sql
SELECT DATE(created_at) AS day,
       COUNT(*)                                                   AS total_txns,
       SUM(status = 'SUCCESS')                                    AS success_count,
       SUM(status = 'FAILED')                                     AS failed_count,
       SUM(status = 'REFUNDED')                                   AS refunded_count,
       SUM(CASE WHEN status = 'SUCCESS' THEN amount_paise END)/100 AS success_inr,
       ROUND(100 * SUM(status = 'SUCCESS') / COUNT(*), 2)         AS success_rate_pct
FROM transactions
WHERE created_at >= CURDATE() - INTERVAL 7 DAY
GROUP BY DATE(created_at)
ORDER BY day DESC;
```

`SUM(condition)` works in MySQL because booleans are 0/1; portable form is `SUM(CASE WHEN … THEN 1 ELSE 0 END)`. This is the query behind §4 Script 5 — say that.

</details>

---

## 7. React + Build Tools Refresher

### 7.1 Pointers into your HCLTech prep (re-read, don't re-learn)

| Topic (in [HCLTech_MERN_Interview_Prep.md](../hcltech-mern/README.md)) | Why CheQ/Recro may ask it |
|---|---|
| Hooks: `useState`/`useEffect`/`useMemo`/`useCallback` + dependency arrays | OA MCQs + "optimize this component" |
| Virtual DOM & Fiber reconciliation | Recro loves "how does React update the DOM?" |
| `call`/`apply`/`bind`, closures, `this` | JS output MCQs in the OA |
| `reduce` and array-method fluency | Feeds directly into §9 problems |
| Controlled components & forms | Fintech = forms (card entry, payment amounts) |
| Custom hooks | "How would you share bill-fetch logic across screens?" |

Add-ons worth 10 minutes each (not in HCLTech file): `React.memo` vs `useMemo` distinction; lazy loading routes (`React.lazy` + `Suspense` — ties into code-splitting below); error boundaries (payments UI must fail gracefully).

### 7.2 Webpack core concepts (JD names it explicitly)

The mental model — **five nouns**:

1. **Entry** — module(s) where dependency-graph building starts (`./src/index.js`).
2. **Output** — bundled files + naming (`[name].[contenthash].js` → long-term caching; hash changes only when content does).
3. **Loaders** — per-file transformers, applied right-to-left: webpack only speaks JS/JSON natively; `babel-loader` (JSX/TS), `css-loader` (CSS→JS module), `style-loader`/`MiniCssExtractPlugin` (inject vs extract).
4. **Plugins** — whole-build hooks: `HtmlWebpackPlugin` (inject bundles into HTML), `DefinePlugin` (env constants), `MiniCssExtractPlugin`, `BundleAnalyzerPlugin`.
5. **Mode** — `production` enables minification (Terser), tree-shaking, scope hoisting; `development` enables fast rebuilds + rich source maps.

```js
// webpack.config.js — minimal but complete; be able to sketch this on a whiteboard
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  entry: './src/index.jsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    clean: true,
    publicPath: '/',
  },
  resolve: { extensions: ['.js', '.jsx', '.ts', '.tsx'] },
  module: {
    rules: [
      { test: /\.[jt]sx?$/, exclude: /node_modules/, use: 'babel-loader' },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },  // applied RIGHT → LEFT
      { test: /\.(png|svg|woff2?)$/, type: 'asset' },           // webpack 5 asset modules
    ],
  },
  plugins: [new HtmlWebpackPlugin({ template: './public/index.html' })],
  optimization: { splitChunks: { chunks: 'all' } },  // vendor/common chunk splitting
  devServer: { historyApiFallback: true, port: 3000, hot: true },
};
```

**Code splitting — the three mechanisms:** multiple entries (rare now); `optimization.splitChunks` (auto-extract shared/vendor chunks); **dynamic `import()`** — the one to talk about:

```jsx
const RewardsPage = React.lazy(() => import('./pages/RewardsPage')); // own chunk,
// fetched on first navigation — first-load bundle stays small (payments app = mobile users)
```

**Tree shaking** one-liner: dead-export elimination, requires ESM (`import/export`, not `require`), production mode, and `"sideEffects": false` (or a list) in package.json so webpack knows removals are safe.

### 7.3 npm — the parts interviews touch

- **Scripts:** `npm run x` runs with `node_modules/.bin` on PATH (why `"test": "jest"` works). Lifecycle hooks: `prebuild`/`build`/`postbuild` auto-chain. `npx` = run a package binary without global install.
- **`package-lock.json`:** exact resolved tree — commit it; `npm ci` (clean, lockfile-exact, fails on drift) in CI/Docker, `npm install` locally.
- **Semver:** `^1.2.3` = up to <2.0.0 (minor+patch float); `~1.2.3` = patch only; pin exact for risk-sensitive deps.
- **`dependencies` vs `devDependencies`:** runtime vs build/test; `npm ci --omit=dev` in the production Docker stage (§8.2).
- Security: `npm audit` in CI + lockfile review — supply-chain attacks land via postinstall scripts; `--ignore-scripts` where feasible. (Security JD line again.)

### 7.4 Legacy one-liners (deliver with a smile, don't over-explain)

- **Grunt:** "Config-driven task runner from the pre-bundler era — file watching, concat, minify defined in a Gruntfile; superseded by npm scripts + bundlers."
- **Gulp:** "Grunt's successor — code-over-config, Node streams piping files through transforms; faster than Grunt's write-to-disk-between-tasks model; same fate."
- **Bower:** "Front-end package manager before npm swallowed that role; flat dependency tree; officially deprecated — migration path is npm/yarn + a bundler."
- **Modern context (shows currency):** "New projects I'd start with **Vite** — esbuild-powered dev server, Rollup production builds; webpack remains the incumbent in large existing apps, which is why I keep it sharp."

---

## 8. Cloud & DevOps — AWS-Native, GCP-Ready

### 8.1 GCP AWS service mapping (CheQ may be on either)

| Need | AWS (your home) | GCP equivalent | One-line note |
|---|---|---|---|
| VMs | EC2 | Compute Engine | like-for-like |
| Containers, serverless | Fargate / Lambda | **Cloud Run** | Cloud Run = containers-as-serverless; scale-to-zero; closest to "Lambda for containers" |
| Functions | Lambda | Cloud Functions | same triggers idea (HTTP, pub/sub, storage) |
| Kubernetes | EKS | **GKE** | GKE is the most-managed K8s anywhere (Autopilot mode) |
| Object storage | S3 | Cloud Storage (GCS) | `gsutil`/`gcloud storage` ≈ `aws s3` |
| Queues + fan-out | SQS + SNS | **Pub/Sub** (one service does both) | topics + subscriptions; pull or push; DLQ = dead-letter topics |
| Cron triggers | EventBridge Scheduler | **Cloud Scheduler** | fires HTTP/Pub-Sub on cron — the JD's batch/cron in cloud form |
| Managed MySQL | RDS/Aurora | **Cloud SQL** / AlloyDB | read replicas, PITR — same concepts |
| Redis | ElastiCache | Memorystore | same client code |
| NoSQL managed | DynamoDB | Firestore/Bigtable | different data models — say "closest, not identical" |
| Warehouse | Redshift/Athena | **BigQuery** | serverless SQL — GCP's crown jewel; recon/analytics jobs |
| Secrets | Secrets Manager / Parameter Store | Secret Manager | same envelope pattern |
| IaC | CloudFormation/SAM/CDK | Deployment Manager / **Terraform** (de facto) | "my CFN experience maps to Terraform HCL in a week" |
| Observability | CloudWatch | Cloud Logging + Monitoring (ex-Stackdriver) | structured JSON logs work identically |
| IAM | IAM roles/policies | IAM + service accounts | GCP: service accounts attach to workloads — like instance profiles |

**Delivery script:** pick the row they ask about, answer in AWS from experience, translate explicitly: _"At UTEC this was EventBridge → Lambda with an SQS DLQ; on GCP I'd wire Cloud Scheduler → Pub/Sub → Cloud Run with a dead-letter topic — same architecture, different nouns."_

### 8.2 Docker essentials (you know this — have the artifacts ready)

```dockerfile
# Multi-stage Node build — memorize the shape
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci                      # lockfile-exact, cache-friendly layer
COPY . .
RUN npm run build               # tsc / webpack

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
USER node                                    # never run as root (VAPT reflex)
EXPOSE 3000
HEALTHCHECK CMD node -e "fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "dist/server.js"]               # node directly — npm swallows SIGTERM (§3-Q25!)
```

Talking points: layer-caching order (lockfiles before source — deps rebuild only when they change), multi-stage (build tools never ship; smaller attack surface), `.dockerignore` (`node_modules`, `.env`, `.git`), `USER node`, and **`CMD ["node", ...]` not `npm start`** — npm doesn't forward SIGTERM, which breaks the graceful shutdown you described in §3-Q25. That cross-reference is a killer interview moment.

### 8.3 Kubernetes core objects (conceptual fluency, honestly framed)

Opening frame when K8s comes up: _"I haven't operated K8s in production — my orchestration experience is Lambda/serverless — but I know the object model and how my services should behave inside it."_ Then prove it:

| Object | What it is | Your mental mapping |
|---|---|---|
| **Pod** | Smallest unit: 1+ containers, shared network/volumes | ≈ one running task/container instance |
| **Deployment** | Desired-state manager for N pod replicas; rolling updates + rollback | ≈ Lambda versions/aliases + ASG in one |
| **Service** | Stable virtual IP/DNS load-balancing across pods (ClusterIP/NodePort/LoadBalancer) | ≈ internal ALB/target group |
| **Ingress** | L7 HTTP routing (host/path → services) + TLS termination | ≈ API Gateway/ALB rules |
| **HPA** | Auto-scales replicas on CPU/memory/custom metrics | ≈ Lambda concurrency scaling made explicit |
| ConfigMap / Secret | Config and secrets mounted as env/files | ≈ Parameter Store / Secrets Manager refs |
| CronJob | Scheduled pods | ≈ EventBridge cron → the JD's batch jobs |

```yaml
# Enough YAML to not blink at a whiteboard:
apiVersion: apps/v1
kind: Deployment
metadata: { name: payments-api }
spec:
  replicas: 3
  selector: { matchLabels: { app: payments-api } }
  template:
    metadata: { labels: { app: payments-api } }
    spec:
      containers:
        - name: api
          image: registry/payments-api:1.4.2
          ports: [{ containerPort: 3000 }]
          resources:
            requests: { cpu: 250m, memory: 256Mi }
            limits: { cpu: "1", memory: 512Mi }
          readinessProbe: { httpGet: { path: /health/ready, port: 3000 } }
          livenessProbe:  { httpGet: { path: /health/live,  port: 3000 } }
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: payments-api }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: payments-api }
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }
```

The two probe types are a favorite question: **liveness** = "restart me if this fails" (deadlock detector); **readiness** = "don't route to me" (startup, drain during shutdown — ties to §3-Q25). Getting them backwards in production causes restart storms — knowing _that_ is the senior tell.

### 8.4 CI/CD narrative — your UTEC story, told for this JD

> "At UTEC I owned deployment infrastructure for a serverless estate — **245+ Lambdas across 5 environments** (dev → test → stage → preprod → prod). IaC was **nested CloudFormation** via SAM: a root stack composing network, data, and per-domain service stacks, `samconfig.toml` per environment, and **change sets reviewed before every prod deploy** — infrastructure diffs got code review like application code. Pipeline: Git branch → build + unit tests → deploy to dev → integration tests → promote the _same artifact_ through environments with manual gates at preprod/prod. Rollback = redeploy previous template/artifact version; we rehearsed it. The **VAPT remediation rode this pipeline** — security fixes went through the same gates with scan verification at the end. The JD says 'leverage the DevOps team across all release cycles' — this was me being that DevOps leverage. In a GKE/Cloud Build world the nouns change — image per commit SHA, deployment rollout, `kubectl rollout undo` — but the discipline is identical: immutable artifacts, promotion not rebuild, gates, rehearsed rollback."

---

<!-- nav:start -->

---

[← Previous](./02-python-shell-crash-cou-to-fintech-domain-primer.md) · [Folder index](./README.md) · [Next →](./04-coding-practice-set-15-to-final-word.md)

<!-- nav:end -->
