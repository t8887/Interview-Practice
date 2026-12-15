---
title: Project Deep-Dive Cross-Questioning to Last 2 Days Revision Plan
description: 'Part 5 of 6 of Capgemini L2 Interview – Complete Preparation Guide: Project Deep-Dive Cross-Questioning; Node.js – Deep Technical Q&A; React.js – Technical Q…'
tags: [company, prep]
status: active
updated: 2026-05-17
part: 5/6
---

# Project Deep-Dive Cross-Questioning to Last 2 Days Revision Plan

## 5. Project Deep-Dive Cross-Questioning

> **These are the "challenge" questions a real L2 interviewer will ask. Practice answering these under pressure.**

### Architecture Challenges

#### Q8. You used Redis cache-aside. What happens if Redis goes down?

<details>
<summary>Answer</summary>

"The app falls back to direct MySQL queries. Our cache layer was designed as a **performance optimization, not a dependency**. Code pattern:

```js
async function getData(key) {
  try {
    const cached = await redis.get(key);
    if (cached) return JSON.parse(cached);
  } catch (err) {
    logger.warn('Redis unavailable, falling back to DB');
  }
  const data = await mysql.query(/*...*/);
  // Try to repopulate cache, but don't block on failure
  redis.set(key, JSON.stringify(data), 'EX', 300).catch(() => {});
  return data;
}
```

Performance degrades but service stays available. We also had CloudWatch alarms on Redis cluster health."

</details>

#### Q9. You say 30% faster search with OpenSearch. How did you measure that?

<details>
<summary>Answer</summary>

"We ran identical search queries on both MySQL (LIKE-based) and OpenSearch for 2 weeks in production using shadow traffic. Measured P50 and P95 latency:

- MySQL P95: 3.2 seconds
- OpenSearch P95: 280ms
- That's ~91% improvement at P95. The 30% figure was the average across all query types including simple lookups where MySQL was already fast."

</details>

#### Q10. What if your OpenSearch index gets out of sync with MySQL?

<details>
<summary>Answer</summary>

"We handled this with:

1. **Write-through:** On every MySQL write, an async event pushed the change to OpenSearch via SQS
2. **Nightly reconciliation job:** Compared MySQL record count with OpenSearch doc count, flagged mismatches
3. **Manual reindex trigger:** Admin API to force full reindex if drift detected
4. **Trade-off:** We accepted eventual consistency (few seconds delay) for search, since real-time accuracy wasn't critical for search results"

</details>

#### Q11. You mention circuit breaker. Which library? How did you configure it?

<details>
<summary>Answer</summary>

"We used `opossum` (Node.js circuit breaker library):

```js
const CircuitBreaker = require('opossum');
const breaker = new CircuitBreaker(callExternalAPI, {
  timeout: 10000,       // 10s timeout
  errorThresholdPercentage: 50,  // Open after 50% failures
  resetTimeout: 30000    // Try again after 30s
});
breaker.fallback(() => getCachedResponse());
breaker.on('open', () => logger.warn('Circuit OPEN for supplier API'));
```

Configured per external service — stricter thresholds for critical services (payment), lenient for non-critical (analytics)."

</details>

### Scaling Challenges

#### Q12. How would you scale UTEC from 1,000 to 1,000,000 concurrent users?

<details>
<summary>Answer</summary>

"Step-by-step:

**1K → 10K:** Vertical scaling + Redis caching + DB indexing optimization (where we actually were)

**10K → 100K:**

- Horizontal scaling: Multiple EC2 instances behind ELB with sticky sessions → switch to stateless JWT
- Database: Read replicas for report queries, connection pooling
- CDN for static assets (CloudFront)

**100K → 1M:**

- Microservices split: Decompose monolith into Project Service, User Service, Search Service, Notification Service
- Database sharding by `tenant_id` (multi-tenant SaaS model)
- Event-driven architecture: EventBridge + SQS for async communication
- Edge caching: API responses cached at CloudFront edge locations
- Rate limiting per tenant
- Move to Kubernetes (EKS) for container orchestration

**Cost optimization at scale:** Reserved instances for baseline, spot instances for batch processing, Lambda for spiky workloads"

</details>

#### Q13. What about cost optimization on AWS specifically?

<details>
<summary>Answer</summary>

"Measures I implemented:

1. **Right-sizing:** CloudWatch CPU/memory metrics → downgraded t3.large to t3.medium (saved 30%)
2. **Reserved instances:** 1-year commitment for prod servers (40% savings)
3. **S3 lifecycle policies:** Moved old documents to S3 Infrequent Access after 90 days, Glacier after 1 year
4. **Lambda right-sizing:** Reduced memory allocation from 1024MB to 512MB after profiling (cut Lambda costs 50%)
5. **CloudWatch log retention:** Set to 30 days instead of indefinite
6. **Cost Explorer alerts:** Weekly budget alerts, anomaly detection"

</details>

## 6. Node.js – Deep Technical Q&A

### Q1. Explain the Node.js Event Loop with all phases

<details>
<summary>Answer</summary>

6 phases in order:

```text
┌───────────────────────────┐
│         Timers             │  ← setTimeout, setInterval
├───────────────────────────┤
│     Pending Callbacks      │  ← deferred I/O callbacks
├───────────────────────────┤
│       Idle / Prepare       │  ← internal use only
├───────────────────────────┤
│          Poll              │  ← retrieve new I/O events
├───────────────────────────┤
│          Check             │  ← setImmediate()
├───────────────────────────┤
│     Close Callbacks        │  ← socket.on('close')
└───────────────────────────┘
```

Between EVERY phase: drain **microtask queue** — `process.nextTick()` first, then Promise callbacks.

```js
console.log('1');                          // sync
setImmediate(() => console.log('2'));       // check phase
setTimeout(() => console.log('3'), 0);     // timer phase
process.nextTick(() => console.log('4'));   // microtask (highest priority)
Promise.resolve().then(() => console.log('5')); // microtask
console.log('6');                          // sync

// Output: 1, 6, 4, 5, 3, 2
```

</details>

### Q2. Cluster module vs Worker Threads — when to use which?

<details>
<summary>Answer</summary>

| Aspect | Cluster | Worker Threads |
|--------|---------|----------------|
| **What** | Fork child processes | Spawn threads in same process |
| **Memory** | Separate memory per process | SharedArrayBuffer possible |
| **Use case** | HTTP server scaling (multi-core) | CPU-heavy tasks (image processing, crypto) |
| **Communication** | IPC (Inter-Process Communication) | MessagePort |
| **Isolation** | Full isolation (crash-safe) | Shares some memory (less isolated) |

```js
// Cluster — scale HTTP server across CPUs
const cluster = require('cluster');
const numCPUs = require('os').cpus().length;

if (cluster.isPrimary) {
  for (let i = 0; i < numCPUs; i++) cluster.fork();
  cluster.on('exit', (worker) => {
    console.log(`Worker ${worker.process.pid} died, respawning...`);
    cluster.fork(); // auto-restart crashed workers
  });
} else {
  app.listen(3000);
}

// Worker Threads — offload CPU work
const { Worker } = require('worker_threads');
function runHeavyTask(data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./heavy-task.js', { workerData: data });
    worker.on('message', resolve);
    worker.on('error', reject);
  });
}
```

**In UTEC:** "We used Cluster with PM2 for HTTP scaling, and Worker Threads for generating PDF reports (CPU-intensive) without blocking the main event loop."

</details>

### Q3. How do you detect and fix memory leaks in Node.js?

<details>
<summary>Answer</summary>

"My real debugging process from UTEC:

**Detection:**

1. CloudWatch memory metric showing steady climb (no plateau)
2. `process.memoryUsage()` logged every 60s showing heapUsed growing

**Diagnosis:**

1. Enable `--inspect` flag: `node --inspect server.js`
2. Chrome DevTools → Memory tab → Take Heap Snapshot
3. Take 3 snapshots at 10-min intervals
4. Compare: Sort by Delta → Look for objects with count growing
5. Found: Event listener objects growing unbounded

**Common causes:**

- Unreleased event listeners (our case)
- Global variables accumulating data
- Closures holding references
- Unclosed database connections
- Forgotten timers (`setInterval` without `clearInterval`)

**Prevention:**

- `--max-old-space-size=2048` to set heap limit
- `process.on('warning', ...)` for max listeners warning
- Regular heap profiling in staging
- Code review checklist for listener cleanup"

</details>

### Q4. Explain Streams in depth. When did you use them?

<details>
<summary>Answer</summary>

4 types: Readable, Writable, Duplex, Transform.

**Real use case at UTEC:** "Exporting 500K construction records to CSV. Loading all into memory would OOM the server."

```js
const { Transform } = require('stream');
const { pipeline } = require('stream/promises');

// Create a transform stream that converts DB rows to CSV lines
const toCSV = new Transform({
  objectMode: true,
  transform(row, encoding, callback) {
    const line = `${row.id},${row.name},${row.status}\n`;
    callback(null, line);
  }
});

// Stream pipeline: DB cursor → Transform → HTTP response
await pipeline(
  db.query('SELECT * FROM projects').stream(),
  toCSV,
  res // Express response is a writable stream
);
```

**Key benefit:** Memory stays constant (~50MB) regardless of data size. Without streams, 500K rows would need ~2GB memory.

**Backpressure:** If the writable stream can't keep up, the readable stream automatically pauses. `pipeline()` handles this + error propagation.

</details>

### Q5. Node.js performance tuning — what techniques have you used?

<details>
<summary>Answer</summary>

1. **Connection pooling:** MySQL pool with 10-50 connections (avoid connection creation overhead)
2. **Compression:** `compression` middleware for gzip responses (60% smaller payloads)
3. **Cluster mode:** PM2 with `max` instances (utilize all CPU cores)
4. **Caching:** Redis for repeated queries
5. **Async hooks for tracing:** Identified slow middleware using `async_hooks`
6. **Profiling:** `clinic.js` flame graphs to find hot functions
7. **Payload optimization:** Pagination, field selection (`?fields=id,name,status`)
8. **Queue heavy work:** Offload to SQS + Lambda instead of processing in request cycle

</details>

## 7. React.js – Technical Q&A

### Q1. React Hooks deep dive — explain the gotchas

<details>
<summary>Answer</summary>

**useState gotchas:**

```js
// ❌ Stale state in async
const [count, setCount] = useState(0);
const handleClick = () => {
  setCount(count + 1);  // Uses stale closure value
  setCount(count + 1);  // Still uses same stale value!
  // count will be 1, not 2
};

// ✅ Fix with functional update
const handleClick = () => {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  // count will be 2
};
```

**useEffect gotchas:**

```js
// ❌ Missing dependency causes stale closure
useEffect(() => {
  const interval = setInterval(() => {
    console.log(count); // Always logs initial count
  }, 1000);
  return () => clearInterval(interval);
}, []); // Empty deps — count is stale!

// ✅ Fix: include count in deps OR use ref
useEffect(() => {
  const interval = setInterval(() => {
    setCount(prev => prev + 1); // Functional update doesn't need count in deps
  }, 1000);
  return () => clearInterval(interval);
}, []);
```

</details>

### Q2. useEffect lifecycle — when does cleanup run?

<details>
<summary>Answer</summary>

```text
Mount   → useEffect callback runs
Update  → cleanup of PREVIOUS effect runs → new effect runs
Unmount → cleanup runs

Timeline:
1. Component renders → DOM updated → browser paints → useEffect runs
2. State changes → re-render → DOM updated → cleanup previous → browser paints → new useEffect runs
3. Component unmounts → cleanup runs
```

**Key insight:** Effects run AFTER paint (async). Use `useLayoutEffect` to run BEFORE paint (sync, blocking).

</details>

### Q3. How do you prevent unnecessary re-renders?

<details>
<summary>Answer</summary>

```js
// 1. React.memo — skip re-render if props unchanged
const ExpensiveList = React.memo(({ items }) => {
  return items.map(item => <Item key={item.id} {...item} />);
});

// 2. useMemo — memoize expensive computation
const sortedItems = useMemo(() => {
  return items.sort((a, b) => a.name.localeCompare(b.name));
}, [items]);

// 3. useCallback — stable function reference
const handleDelete = useCallback((id) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []); // No deps because using functional update

// 4. State co-location — move state closer to where it's used
// Instead of global state for a modal's open/close, keep it in the modal component
```

**React DevTools Profiler:** I use this to identify which components re-render and why. Look for "Why did this render?" info.

</details>

### Q4. Context API vs Redux — real-world decision

<details>
<summary>Answer</summary>

"At UTEC's React admin panel:

- **Context** for: Theme, user auth/permissions, locale — low-frequency updates
- **Redux** for: Project data, task lists, real-time notifications — high-frequency updates with many consumers

**Why Redux over Context for data?**

1. Context re-renders ALL consumers when value changes. With 50+ components consuming project data, this killed performance.
2. Redux selectors (`useSelector`) only re-render when THEIR slice changes
3. Redux DevTools for time-travel debugging was invaluable in a large app
4. Middleware (thunk/saga) for complex async flows"

</details>

## 8. JavaScript – Tricky Output & Concepts

### Output Prediction Questions

```js
// Q1: What's the output?
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// Output: 3, 3, 3 (var is function-scoped, shares same i)

// Fix with let (block-scoped):
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// Output: 0, 1, 2
```

```js
// Q2: What's the output?
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
Promise.resolve().then(() => setTimeout(() => console.log(4), 0));
Promise.resolve().then(() => console.log(5));
setTimeout(() => console.log(6), 0);
console.log(7);

// Output: 1, 7, 3, 5, 2, 6, 4
// Sync first → microtasks → macrotasks
```

```js
// Q3: What's the output?
const obj = {
  name: 'Onkar',
  greet: function() { return this.name; },
  greetArrow: () => this.name
};
console.log(obj.greet());      // 'Onkar' (this = obj)
console.log(obj.greetArrow()); // undefined (arrow fn, this = global/module)
```

```js
// Q4: What's the output?
console.log(typeof null);        // 'object' (JS bug, never fixed)
console.log(typeof undefined);   // 'undefined'
console.log(null == undefined);  // true (loose equality)
console.log(null === undefined); // false (strict)
console.log(NaN === NaN);        // false (NaN is not equal to itself)
console.log(Number.isNaN(NaN));  // true (correct way to check)
```

```js
// Q5: What's the output?
async function foo() {
  console.log('A');
  await Promise.resolve();
  console.log('B');
}
console.log('C');
foo();
console.log('D');

// Output: C, A, D, B
// 'C' sync → foo() starts → 'A' sync → await pauses → 'D' sync → 'B' microtask
```

### Closure Deep Dive

```js
// Classic closure interview question
function createFunctions() {
  const result = [];
  for (var i = 0; i < 3; i++) {
    result.push(function() { return i; });
  }
  return result;
}
const fns = createFunctions();
console.log(fns[0]()); // 3 (not 0!)
console.log(fns[1]()); // 3
console.log(fns[2]()); // 3

// Fix 1: Use let
// Fix 2: Use IIFE
// Fix 3: Use bind
```

### Promise.all Polyfill

```js
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) return reject(new TypeError('Expected array'));
    const results = [];
    let completed = 0;
    if (promises.length === 0) return resolve([]);

    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(value => {
        results[index] = value;
        completed++;
        if (completed === promises.length) resolve(results);
      }).catch(reject); // First rejection rejects all
    });
  });
}
```

---

## 9. TypeScript – Key Questions

### Q1. Generics with constraints

<details>
<summary>Answer</summary>

```ts
// Constrain T to objects with an 'id' property
function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}

// Works
findById([{ id: 1, name: 'A' }], 1);
// Error: string doesn't have 'id'
// findById(['a', 'b'], 1);
```

</details>

### Q2. Discriminated Unions (real-world pattern)

<details>
<summary>Answer</summary>

```ts
type ApiResponse<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; error: string }
  | { status: 'loading' };

function handleResponse(res: ApiResponse<User>) {
  switch (res.status) {
    case 'success': return res.data; // TS knows data exists
    case 'error': return res.error;  // TS knows error exists
    case 'loading': return null;
  }
}
```

</details>

### Q3. Mapped Types & Utility Types

<details>
<summary>Answer</summary>

```ts
// Make all properties optional at one level deep
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

// Real use: API update payload where only changed fields are sent
interface User { name: string; address: { city: string; zip: string } }
type UserUpdate = DeepPartial<User>;
// { name?: string; address?: { city?: string; zip?: string } }
```

</details>

## 10. AWS – Architecture & Cloud Q&A

### Q1. Explain your AWS architecture for UTEC end-to-end

<details>
<summary>Answer</summary>

```text
Client (React)
    ↓
CloudFront (CDN for static assets)
    ↓
API Gateway (REST, rate limiting, auth)
    ↓
┌─────────────────────────────────┐
│   EC2 / Lambda (Node.js APIs)    │
│   - EC2: Long-running processes  │
│   - Lambda: Event-driven tasks   │
└─────────────────────────────────┘
    ↓
┌────────────────────┬────────────────────┬──────────────┐
│ RDS MySQL          │ ElastiCache Redis  │ OpenSearch    │
│ (Primary + Replica)│ (Caching, Sessions)│ (Full-text)  │
└────────────────────┴────────────────────┴──────────────┘
    ↓
S3 (Documents, assets)
    ↓
CloudWatch (Monitoring, Alerts)
    ↓
CloudFormation (IaC, nested stacks)
```

</details>

### Q2. Auto Scaling — how does it work?

<details>
<summary>Answer</summary>

"We configured Auto Scaling Groups:

- **Min:** 2 instances (HA)
- **Max:** 8 instances
- **Scale-out trigger:** Average CPU > 70% for 5 minutes → add 1 instance
- **Scale-in trigger:** Average CPU < 30% for 10 minutes → remove 1 instance
- **Cooldown:** 300 seconds to prevent flapping
- **Health checks:** ELB health check on `/health` endpoint every 30s

Also used **Target Tracking Scaling** for Lambda concurrency — set target at 70% utilization."

</details>

### Q3. S3 security best practices you implemented

<details>
<summary>Answer</summary>

1. **Bucket policy:** Deny public access globally
2. **Presigned URLs:** For temporary access to documents (15-min expiry)
3. **Server-side encryption:** AES-256 (SSE-S3) for all objects
4. **VPC endpoint:** S3 accessed from private subnet without internet
5. **CORS:** Restricted to our domain only
6. **Lifecycle rules:** Move to IA after 90 days, Glacier after 1 year

</details>

### Q4. Lambda cold start — how did you handle it?

<details>
<summary>Answer</summary>

1. **Provisioned concurrency:** For critical APIs (user auth), kept 5 warm instances
2. **Small deployment packages:** Separate node_modules layer, tree-shake unused code
3. **SDK initialization outside handler:** Reuse DB connections across invocations

```js
// ✅ Outside handler — reused across warm invocations
const mysql = require('mysql2/promise');
const pool = mysql.createPool({ /* config */ });

exports.handler = async (event) => {
  // ✅ Reuses pool connection
  const [rows] = await pool.query('SELECT ...');
  return { statusCode: 200, body: JSON.stringify(rows) };
};
```

</details>

## 11. Database – MySQL, MongoDB, Redis, OpenSearch

### MySQL

#### Q14. Explain indexing strategies you used

<details>
<summary>Answer</summary>

```sql
-- Composite index for common queries
CREATE INDEX idx_project_status_date ON tasks(project_id, status, created_at);

-- Covering index — query served entirely from index
CREATE INDEX idx_covering ON users(email) INCLUDE (name, role);

-- EXPLAIN analysis
EXPLAIN SELECT * FROM tasks WHERE project_id = 5 AND status = 'active'
ORDER BY created_at DESC LIMIT 20;
-- Should show: Using index, rows scanned: ~20 (not 100K)
```

**Leftmost prefix rule:** Index on `(A, B, C)` works for queries on `(A)`, `(A, B)`, `(A, B, C)` — NOT `(B, C)` alone.

</details>

#### Q15. How do you handle deadlocks in MySQL?

<details>
<summary>Answer</summary>

1. **Detection:** `SHOW ENGINE INNODB STATUS` → latest deadlock info
2. **Prevention:**
   - Always access tables in same order across transactions
   - Keep transactions short
   - Use `SELECT ... FOR UPDATE` with `NOWAIT` or `SKIP LOCKED`
3. **Handling:** Application-level retry with exponential backoff on deadlock error (1213)

</details>

### MongoDB

#### Q16. Aggregation pipeline vs Map-Reduce — why pipeline?

<details>
<summary>Answer</summary>

"Pipeline is faster (native C++), supports indexes, returns cursor. Map-Reduce is JavaScript-based and deprecated since MongoDB 5.0.

Real example — top 10 users by order value:

```js
db.orders.aggregate([
  { $match: { status: 'completed', date: { $gte: ISODate('2025-01-01') } } },
  { $group: { _id: '$userId', totalSpent: { $sum: '$amount' }, orderCount: { $sum: 1 } } },
  { $sort: { totalSpent: -1 } },
  { $limit: 10 },
  { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
  { $unwind: '$user' },
  { $project: { userName: '$user.name', totalSpent: 1, orderCount: 1 } }
]);
```

</details>

#### Q17. MongoDB sharding — when and how?

<details>
<summary>Answer</summary>

"Shard when single server can't handle write volume or data size exceeds disk.

**Shard key selection is critical:**

- Choose high-cardinality field (e.g., `userId`, `tenantId`)
- Avoid monotonically increasing keys (`_id`, timestamps) — causes hot spots
- Hashed shard key for even distribution

**Trade-off:** Cross-shard queries (scatter-gather) are slower. Design queries to target a single shard."

</details>

### Redis

#### Q18. Redis eviction policies — which did you use and why?

<details>
<summary>Answer</summary>

| Policy | Behavior | Use Case |
|--------|----------|----------|
| `noeviction` | Error on full memory | When data loss is unacceptable |
| `allkeys-lru` | Evict least recently used | **General caching (our choice)** |
| `volatile-lru` | LRU only on keys with TTL | Mix of permanent + cached data |
| `allkeys-random` | Random eviction | When all keys equally important |
| `volatile-ttl` | Evict keys closest to TTL expiry | Time-sensitive data |

"At UTEC, we used `allkeys-lru` because all our cached data could be regenerated from MySQL. No data loss risk."

</details>

#### Q19. Redis data structures — beyond simple key-value?

<details>
<summary>Answer</summary>

```text
String  → Caching API responses, session tokens
Hash    → User profiles (HSET user:123 name "Onkar" role "admin")
List    → Recent activity feed (LPUSH + LTRIM for fixed-size)
Set     → Online users tracking (SADD, SMEMBERS)
Sorted Set → Leaderboard (ZADD + ZRANGE)
Stream  → Event streaming / message queue alternative
```

</details>

### OpenSearch

#### Q20. How did you optimize OpenSearch query performance?

<details>
<summary>Answer</summary>

1. **Index mappings:** Defined explicit types (`keyword` for exact match, `text` for full-text) instead of dynamic mapping
2. **Analyzers:** Custom analyzer with `edge_ngram` tokenizer for autocomplete
3. **Sharding:** 3 primary shards for parallel query execution
4. **Routing:** Queries routed to specific shard by `project_id` to avoid scatter-gather
5. **Caching:** OpenSearch query cache enabled for repeated queries
6. **Result:** Sub-300ms P95 for search queries across 10M+ documents

</details>

## 12. System Design & Architecture

### Q1. Design a system like UTEC from scratch for 1M users

<details>
<summary>Answer</summary>

```text
                    ┌──────────────┐
                    │   CloudFront  │ (CDN, Static Assets)
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │  API Gateway  │ (Rate Limiting, Auth, Routing)
                    └──────┬───────┘
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
   ┌─────▼─────┐    ┌─────▼─────┐    ┌─────▼─────┐
   │  Project    │    │   User     │    │  Search    │
   │  Service    │    │  Service   │    │  Service   │
   │  (ECS)     │    │  (ECS)     │    │  (Lambda)  │
   └─────┬─────┘    └─────┬─────┘    └─────┬─────┘
         │                 │                 │
         ├─────────────────┼─────────────────┤
         │                 │                 │
   ┌─────▼─────┐    ┌─────▼─────┐    ┌─────▼──────┐
   │  MySQL      │    │  Redis     │    │ OpenSearch  │
   │  (RDS,      │    │(ElastiCache│    │  (Search    │
   │   Sharded)  │    │  Cluster)  │    │   Cluster)  │
   └────────────┘    └────────────┘    └─────────────┘
         │
   ┌─────▼─────┐    ┌──────────────┐
   │  S3         │    │ SQS + Lambda │ (Async Processing)
   │ (Documents) │    │ (Notifications, Reports)
   └────────────┘    └──────────────┘
```

</details>

### Q2. How do you implement rate limiting?

<details>
<summary>Answer</summary>

"Sliding window counter in Redis:

```js
async function rateLimit(userId, limit = 100, windowSec = 60) {
  const key = `ratelimit:${userId}`;
  const now = Date.now();
  const windowStart = now - windowSec * 1000;

  const multi = redis.multi();
  multi.zremrangebyscore(key, 0, windowStart); // Remove old entries
  multi.zadd(key, now, `${now}`);              // Add current request
  multi.zcard(key);                             // Count requests in window
  multi.expire(key, windowSec);                 // Auto-cleanup

  const [, , count] = await multi.exec();
  return count <= limit; // true = allowed
}
```

**In API Gateway:** Also used AWS API Gateway built-in throttling (10K requests/sec burst, 5K sustained) as first line of defense."

</details>

### Q3. Design a real-time notification system

<details>
<summary>Answer</summary>

```text
Event Trigger (API write)
    ↓
SNS Topic (fan-out)
    ↓
┌──────────────┬──────────────┬──────────────┐
│ SQS Queue    │ SQS Queue    │ SQS Queue    │
│ (Push Notif) │ (Email)      │ (WebSocket)  │
└──────┬───────┴──────┬───────┴──────┬───────┘
       ↓              ↓              ↓
  Lambda (FCM)   Lambda (SES)   API Gateway
                                WebSocket
                                    ↓
                              Connected Clients
```

**Delivery guarantee:** At-least-once via SQS + idempotency keys.
**Preferences:** User notification settings stored in DynamoDB.

</details>

## 13. Scenario-Based Problem Solving (MOST IMPORTANT)

### Q21. Scenario 1: API latency suddenly increases — what do you do?

<details>
<summary>Answer</summary>

"Structured debugging approach:

**Minute 0-5 (Triage):**

1. Check CloudWatch dashboard — is it all APIs or specific endpoints?
2. Check if latency spike correlates with traffic spike (DDoS? Marketing campaign?)
3. Check recent deployments — did someone push code in the last hour?

**Minute 5-15 (Diagnose):**
4. Check database: `SHOW PROCESSLIST` — are queries queued? Slow query log active?
5. Check Redis: `INFO stats` — cache hit ratio dropped? Memory full? Evictions spiking?
6. Check external APIs: Are third-party services responding slowly? (Circuit breaker state?)
7. Check CPU/memory: Is the server resource-constrained?

**Minute 15-30 (Fix):**

- If DB: Kill long-running queries, add missing index, scale read replicas
- If cache miss storm: Warm cache, increase TTL, add cache-aside fallback
- If code regression: Rollback deployment
- If traffic spike: Scale out (Auto Scaling should handle, but check if limits are hit)
- If external API: Enable circuit breaker, serve cached/stale data

**Post-incident:**

- Root cause analysis document
- Add monitoring for the specific failure mode
- Runbook update for on-call engineers"

</details>

### Q22. Scenario 2: Database becomes slow — how to debug?

<details>
<summary>Answer</summary>

"Step-by-step:

1. **`SHOW PROCESSLIST`** — identify long-running queries
2. **Slow query log** — enable if not already: `SET GLOBAL slow_query_log = 'ON'; SET GLOBAL long_query_time = 1;`
3. **`EXPLAIN`** the slow query:
   - `ALL` type = full table scan → needs index
   - `filesort` → needs composite index matching ORDER BY
   - `Using temporary` → query needs optimization
4. **Check connections:** `SHOW STATUS LIKE 'Threads_connected'` — are we maxing out the pool?
5. **Check locks:** `SELECT * FROM information_schema.innodb_locks` — deadlocks?
6. **Check replication lag:** If using read replicas, lag causes stale reads

**Quick fixes:**

- Add composite index
- Kill blocking queries
- Enable query cache (if MySQL < 8.0)
- Add caching layer (Redis)
- Vertical scale (temporary)

**Long-term:** Query refactoring, schema optimization, sharding"

</details>

### Scenario 3: Cache inconsistency — stale data being served

**A:** "Diagnosis:

1. **Identify the pattern:** Is it all keys or specific ones?
2. **Check TTL:** Is TTL too long for this data type?
3. **Check invalidation:** Is the write path properly invalidating/updating cache?
4. **Race condition:** Are concurrent writes causing update→cache-set→older-write→cache-set?

**Solutions by severity:**

- **Quick:** Reduce TTL (5 min → 30 sec for volatile data)
- **Medium:** Implement write-through cache — update DB + cache atomically
- **Robust:** Use Redis `WATCH` for optimistic locking on critical keys
- **Nuclear:** Cache-aside with version numbers — `key:v2` instead of invalidation

**Pattern I use:**

```js
// Write path — update DB then invalidate cache
await db.query('UPDATE users SET name = ? WHERE id = ?', [name, id]);
await redis.del(`user:${id}`); // Next read will rebuild cache

// For critical data — write-through
await db.query('UPDATE users SET name = ? WHERE id = ?', [name, id]);
const updated = await db.query('SELECT * FROM users WHERE id = ?', [id]);
await redis.set(`user:${id}`, JSON.stringify(updated), 'EX', 300);
```

#### Q23. Scenario 4: Production Service Failure — how do you respond?

<details>
<summary>Answer</summary>

"**Incident Response Framework (what I follow):**

**P1: Service Down (complete outage)**

1. Acknowledge incident in Slack/PagerDuty
2. Check: Is it infrastructure (AWS status page) or application?
3. Check latest deployment — rollback if deployed in last 2 hours
4. Check logs for fatal errors (OOM, unhandled exception)
5. Restart service (quick mitigation while investigating)
6. Scale up if resource-constrained

**P2: Degraded Performance**

1. Identify affected component (DB, cache, external API)
2. Enable fallback/circuit breaker if external dependency
3. Scale horizontally if load-related
4. Disable non-critical features (feature flags)

**Communication:**

- Status page update within 10 minutes
- Stakeholder update every 30 minutes
- Post-incident review within 48 hours"

</details>

### Scenario 5: Rate limiting & throttling — design it

**A:** "Three layers:

**Layer 1: API Gateway** — IP-based rate limiting (1000 req/min per IP)
**Layer 2: Application** — User-based rate limiting (Redis sliding window, 100 req/min per user)\
**Layer 3: Service** — Per-endpoint limiting (sensitive endpoints like `/login`: 5 attempts per 15 min)

**Response when limited:**

```json
HTTP 429 Too Many Requests
{
  "error": "Rate limit exceeded",
  "retryAfter": 30,
  "limit": 100,
  "remaining": 0,
  "resetAt": "2026-04-14T10:30:00Z"
}
Headers: Retry-After: 30, X-RateLimit-Limit: 100, X-RateLimit-Remaining: 0
```

### Scenario 6: High traffic event — system getting 10x normal load

**A:** "Proactive measures I implement:

1. **Pre-scale:** Manually increase ASG min from 2 → 6 instances before the event
2. **Enable CDN caching:** Cache API responses for read-heavy endpoints at CloudFront edge (TTL 60s)
3. **Database read replicas:** Add temporary replica, route read queries there
4. **Redis cluster:** Ensure cluster mode with enough shards for connection count
5. **Feature flags:** Disable non-critical features (analytics, recommendations)
6. **Queue non-critical operations:** Push email, notifications to SQS for processing later
7. **Circuit breakers active:** External APIs won't cascade failures to our system
8. **Load testing beforehand:** Use Artillery or k6 to simulate 10x load and find bottlenecks before the event"

---

## 14. DSA / Coding Questions

### Two Sum (HashMap approach)

```js
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}
// Time: O(n), Space: O(n)
```

### Debounce Polyfill

```js
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

### Throttle Polyfill

```js
function throttle(fn, limit) {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
```

### Flatten Nested Array

```js
function flatten(arr) {
  return arr.reduce((acc, item) =>
    acc.concat(Array.isArray(item) ? flatten(item) : item), []);
}
// Or: arr.flat(Infinity)
```

### Deep Clone Object

```js
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof Array) return obj.map(item => deepClone(item));
  const clone = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) clone[key] = deepClone(obj[key]);
  }
  return clone;
}
```

### Implement Promise.all

```js
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;
    if (promises.length === 0) return resolve([]);

    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(value => {
        results[index] = value;
        completed++;
        if (completed === promises.length) resolve(results);
      }).catch(reject);
    });
  });
}
```

### Check if Anagram

```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const char of s) count[char] = (count[char] || 0) + 1;
  for (const char of t) {
    if (!count[char]) return false;
    count[char]--;
  }
  return true;
}
```

### Merge Two Sorted Arrays

```js
function mergeSorted(a, b) {
  const result = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  return result.concat(a.slice(i), b.slice(j));
}
```

---

## 15. Behavioral & Managerial Questions

### Q1. Why Capgemini?

<details>
<summary>Answer</summary>

"Capgemini is a global leader in digital transformation with operations across 50+ countries. What attracts me is:

1. **Scale** — Capgemini works on large enterprise projects that match my experience with scaling systems like UTEC
2. **Technology diversity** — Multi-cloud, multi-stack projects where I can grow
3. **Innovation focus** — Capgemini's emphasis on AI and cloud-native aligns with my recent work on AI agents at EY Risk.ai
4. **Career growth** — Path from Senior Engineer to Technical Architect/Lead is well-defined
5. **Location** — Pune presence is ideal for me"

</details>

### Q2. Tell me about a conflict with a team member

<details>
<summary>Answer</summary>

_(Use STAR format)_

"**Situation:** At UTEC, a senior developer disagreed with my decision to use OpenSearch for search, arguing MySQL full-text index was sufficient.

**Task:** We needed sub-second search across millions of records with faceted filtering.

**Action:** Instead of pulling rank, I proposed a 3-day POC. We implemented both approaches and benchmarked with production-like data.

**Result:** OpenSearch was 10x faster at P95 latency and supported features MySQL FTS couldn't (fuzzy matching, analyzers, aggregations). The developer appreciated the data-driven approach and became an advocate for OpenSearch. We documented the decision in an ADR (Architecture Decision Record)."

</details>

### Q3. Tell me about a time you failed

<details>
<summary>Answer</summary>

"**Situation:** During UTEC's third-party logistics API integration, I estimated 2 weeks.

**What went wrong:** The API documentation was outdated, had undocumented rate limits (50 req/min, not the 1000/min stated), and returned inconsistent error codes.

**Impact:** Missed deadline by 8 days. The delayed integration blocked the QA team.

**What I learned:**

1. Always do a **spike/POC** before estimating third-party integrations
2. Add **50% buffer** for external API work
3. Contact the API provider early to verify docs
4. I now create a **risk register** for every sprint with mitigation plans"

</details>

### Q4. How do you handle pressure/tight deadlines?

<details>
<summary>Answer</summary>

"Real example from P&G Olay migration:

We had a hard deadline to migrate 10,000 products before Black Friday. Three weeks before, we were at 40%.

**What I did:**

1. **Broke work into parallel streams** — assigned batch ranges to 3 developers
2. **Cut scope** — migrated core product data first, deferred images/reviews to phase 2
3. **Automated testing** — built reconciliation script that ran nightly to catch issues early
4. **Daily standups** — 15-min syncs to unblock anyone immediately

**Result:** Completed migration 2 days early. Zero data inconsistencies. Client was thrilled."

</details>

### Q5. Where do you see yourself in 5 years?

<details>
<summary>Answer</summary>

"Growing into a **Technical Architect** role where I:

1. Design system architectures for enterprise-scale projects
2. Make technology decisions across teams
3. Mentor senior developers into technical leads
4. Stay hands-on with code (at least 30% of my time)
5. Contribute to Capgemini's technical excellence and knowledge sharing initiatives"

</details>

### Q6. Why are you looking to leave LTIMindtree?

<details>
<summary>Answer</summary>

"I've had great experiences at LTIMindtree, working on diverse projects like P&G and EY Risk.ai. I'm looking for:

1. Larger-scale systems with greater architectural ownership
2. More exposure to cloud-native and microservices architecture
3. A clear growth path into architecture/lead roles
Capgemini's project scale and global exposure aligns with these goals."

</details>

### Q7. What is your expected CTC? How do you justify it?

<details>
<summary>Answer</summary>

"Based on my 5+ years of experience, strong AWS/Node.js expertise, and proven impact (50% faster processing, 30% search improvements), I'm targeting [X LPA]. I bring:

- Backend architecture experience at scale (110-member project)
- Cloud-native expertise (Lambda, EC2, S3, OpenSearch, Redis)
- AI/ML integration experience (EY Risk.ai)
- Proven mentoring ability and team leadership"

</details>

## 16. Questions to Ask the Interviewer

1. "What is the tech stack and project type I'd be working on?"
2. "How is the team structured? How many developers, and what does the development lifecycle look like?"
3. "What does the growth path look like for a Senior Software Engineer at Capgemini?"
4. "Are there opportunities for cloud certifications or technical training?"
5. "What's the onboarding process for experienced hires?"
6. "How does Capgemini handle on-call and production support?"

---

## 17. Last 2 Days Revision Plan

### Day -2 (Focus Day)

| Time | Topic | Duration |
|------|-------|----------|
| Morning | Self-intro + Resume project stories (Sections 3-4) | 1.5 hrs |
| Late Morning | Project cross-questioning (Section 5) — say answers out loud | 1 hr |
| Afternoon | Node.js + JavaScript tricky questions (Sections 6, 8) | 1.5 hrs |
| Evening | Scenario-based problem solving (Section 13) | 1 hr |
| Night | System design — draw UTEC architecture on paper (Section 12) | 45 min |

### Day -1 (Polish Day)

| Time | Topic | Duration |
|------|-------|----------|
| Morning | React + TypeScript + AWS questions (Sections 7, 9, 10) | 1 hr |
| Late Morning | Database Q&A (Section 11) | 30 min |
| Afternoon | Behavioral Q&A — practice STAR format (Section 15) | 30 min |
| Evening | Quick revision cheatsheet (Section 18) — screenshot on phone | 20 min |
| Night | **SLEEP EARLY** — rested mind > cramming | - |

### What to SKIP (low ROI for L2)

- ❌ Deep DSA (linked lists, trees, graphs) — unlikely in L2
- ❌ CSS/HTML questions
- ❌ Theoretical OOP definitions (they want practical stories)
- ❌ Memorizing exact API syntax

### What to FOCUS (high ROI)

- ✅ Project stories with numbers
- ✅ "Why" behind every technology choice
- ✅ Debugging/production-issue stories
- ✅ Scenario-based problem solving
- ✅ Trade-offs and alternatives

---

<!-- nav:start -->

---

[← Previous](./04-resume-project-defense-critical-part-3.md) · [Folder index](./README.md) · [Next →](./06-quick-revision-cheatsh-to-capgemini-liberty-mutu.md)

<!-- nav:end -->
