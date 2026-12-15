---
title: Coding Practice Set — 15 JS Problems + 3 Machine-Coding Tasks to Final word
description: 'Part 4 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Coding Practice Set — 15 JS Problems + 3 Machine-Coding Tasks; STAR Ba…'
tags: [company, prep]
status: active
updated: 2026-08-19
part: 4/4
---

# Coding Practice Set — 15 JS Problems + 3 Machine-Coding Tasks to Final word

## 9. Coding Practice Set — 15 JS Problems + 3 Machine-Coding Tasks

> Rules of engagement: solve on paper/blank editor **before** opening the solution; say complexity out loud; narrate as you code (Recro interviewers grade communication). The promise pool is already solved at §3-Q10 — that one's a freebie.

Progress: [ ] P1 [ ] P2 [ ] P3 [ ] P4 [ ] P5 [ ] P6 [ ] P7 [ ] P8 [ ] P9 [ ] P10 [ ] P11 [ ] P12 [ ] P13 [ ] P14 [ ] P15 · [ ] MC1 [ ] MC2 [ ] MC3

**P1. Flatten a nested array — without `Array.flat`, then with configurable depth.**

<details>
<summary>Solution</summary>

```js
// Full flatten — recursion + reduce (the version they expect)
const flatten = arr =>
  arr.reduce((acc, x) => acc.concat(Array.isArray(x) ? flatten(x) : x), []);

// Depth-limited (how Array.prototype.flat actually behaves)
const flattenDepth = (arr, d = 1) =>
  d < 1 ? arr.slice()
        : arr.reduce((acc, x) =>
            acc.concat(Array.isArray(x) ? flattenDepth(x, d - 1) : x), []);

console.log(flatten([1, [2, [3, [4]], 5]]));        // [1,2,3,4,5]
console.log(flattenDepth([1, [2, [3, [4]]]], 1));   // [1,2,[3,[4]]]
```

O(n) over total elements; recursion depth = nesting depth. Follow-up they like: iterative version with a stack (avoids call-stack limits).

</details>

**P2. Implement `debounce` and `throttle`. Explain a fintech use for each.**

<details>
<summary>Solution</summary>

```js
function debounce(fn, wait) {          // fire AFTER quiet period
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

function throttle(fn, wait) {          // fire at most once per window
  let last = 0, timer;
  return function (...args) {
    const now = Date.now(), remaining = wait - (now - last);
    if (remaining <= 0) { last = now; fn.apply(this, args); }
    else if (!timer) timer = setTimeout(() => {
      last = Date.now(); timer = null; fn.apply(this, args);
    }, remaining);       // trailing call so the final event isn't lost
  };
}
```

Uses: debounce = biller-name search box (fire the API after typing stops); throttle = scroll-position tracker or a "check payment status" button (at most one call per 2s). Say why `function` not arrow: to preserve caller `this` with `apply`. (Your `01-JavaScript/Practice/debounce-throttle.js` has your earlier take — compare.)

</details>

**P3. Group anagrams: `['eat','tea','tan','ate','nat','bat']` → `[['eat','tea','ate'],['tan','nat'],['bat']]`.**

<details>
<summary>Solution</summary>

```js
function groupAnagrams(words) {
  const map = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');          // canonical form
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(w);
  }
  return [...map.values()];
}
```

O(n · k log k). Follow-up: replace sort with a 26-char count key → O(n·k). The pattern (canonical key → Map bucket) recurs in half these problems — name it.

</details>

**P4. First non-repeating character in a string (return index or -1).**

<details>
<summary>Solution</summary>

```js
function firstUniqueChar(s) {
  const counts = new Map();
  for (const c of s) counts.set(c, (counts.get(c) || 0) + 1);
  for (let i = 0; i < s.length; i++) if (counts.get(s[i]) === 1) return i;
  return -1;
}
console.log(firstUniqueChar('cheqcheque'));  // index of 'u'
```

Two passes, O(n). Trap: a single pass with nested `indexOf/lastIndexOf` is O(n²) — mention you avoided it.

</details>

**P5. Two-sum: return indices of the pair summing to target (one pass).**

<details>
<summary>Solution</summary>

```js
function twoSum(nums, target) {
  const seen = new Map();                        // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
```

O(n)/O(n). Check-before-insert handles duplicates (`[3,3]`, target 6) correctly — say that unprompted.

</details>

**P6. Deep clone an object (handle arrays, dates, nested objects, cycles).**

<details>
<summary>Solution</summary>

```js
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (value instanceof Date) return new Date(value);
  if (seen.has(value)) return seen.get(value);            // cycle guard

  const out = Array.isArray(value) ? [] : {};
  seen.set(value, out);
  for (const [k, v] of Object.entries(value)) out[k] = deepClone(v, seen);
  return out;
}
```

Then level up the answer: `structuredClone(obj)` is built-in (Node 17+) and handles Maps/Sets/cycles; `JSON.parse(JSON.stringify(x))` is the naive version — drops functions/undefined, breaks Dates, throws on cycles. Knowing all three tiers is the point of the question.

</details>

**P7. Flatten an object to dot-notation keys (and unflatten).**

<details>
<summary>Solution</summary>

```js
function flattenObj(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flattenObj(v, key, out);
    else out[key] = v;
  }
  return out;
}
console.log(flattenObj({ user: { name: 'Onkar', card: { last4: '4242' } }, active: true }));
// { 'user.name': 'Onkar', 'user.card.last4': '4242', active: true }

function unflatten(flat) {
  const out = {};
  for (const [path, v] of Object.entries(flat)) {
    const keys = path.split('.');
    let node = out;
    keys.slice(0, -1).forEach(k => (node = node[k] ??= {}));
    node[keys.at(-1)] = v;
  }
  return out;
}
```

Real-world hook: Mongo update paths (`$set: {'user.card.last4': …}`) use exactly this form.

</details>

**P8. Implement `Promise.all` from scratch (a confirmed Recro favorite).**

<details>
<summary>Solution</summary>

```js
function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const items = [...iterable];
    const results = new Array(items.length);
    let remaining = items.length;
    if (remaining === 0) return resolve([]);

    items.forEach((item, i) => {
      Promise.resolve(item).then(value => {     // handles non-promise values too
        results[i] = value;                     // ORDER by index, not completion
        if (--remaining === 0) resolve(results);
      }, reject);                               // first rejection wins
    });
  });
}

promiseAll([1, Promise.resolve(2), new Promise(r => setTimeout(() => r(3), 100))])
  .then(console.log);   // [1, 2, 3]
```

The three graded details: `Promise.resolve` wrapping, index-based ordering, and the counter (not `results.length`, which lies with sparse arrays). Follow-up: `allSettled` = same skeleton, push `{status, value/reason}` and never reject.

</details>

**P9. Retry an async function with exponential backoff + jitter (Node twin of §4 Script 3).**

<details>
<summary>Solution</summary>

```js
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function retry(fn, { attempts = 5, baseMs = 200, capMs = 5000, retryOn = () => true } = {}) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); }
    catch (err) {
      lastErr = err;
      if (i === attempts - 1 || !retryOn(err)) break;
      const delay = Math.min(capMs, baseMs * 2 ** i) * (0.5 + Math.random()); // jitter
      await sleep(delay);
    }
  }
  throw lastErr;
}

// retry(() => payGateway.status(txnId), { retryOn: e => e.code !== 'INVALID_TXN' })
```

Talk about `retryOn`: retrying a 4xx is a bug (it'll never succeed); retry 5xx/timeouts only — and for POSTs, only with an idempotency key (§5.2). That sentence is the senior differentiator.

</details>

**P10. Chunk an array: `chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]]`.**

<details>
<summary>Solution</summary>

```js
const chunk = (arr, size) => {
  if (size < 1) throw new RangeError('size >= 1');
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};
```

O(n). Use case to mention: batching 10K reminder sends into API-friendly pages (§4 Script 7 did the same in Python).

</details>

**P11. LRU cache with O(1) get/put (Map insertion order trick).**

<details>
<summary>Solution</summary>

```js
class LRUCache {
  constructor(capacity) { this.cap = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key); this.map.set(key, val);      // re-insert = mark recent
    return val;
  }
  put(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.cap)
      this.map.delete(this.map.keys().next().value);   // oldest = first key
    this.map.set(key, val);
  }
}
```

JS `Map` preserves insertion order, so it replaces the classic hashmap+doubly-linked-list — but _say_ you know the classic design (that's what makes it O(1) in other languages). Bridge: "this is Redis `allkeys-lru` in miniature (§6-Q17)."

</details>

**P12. Longest substring without repeating characters (sliding window).**

<details>
<summary>Solution</summary>

```js
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let best = 0, left = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (lastSeen.has(c) && lastSeen.get(c) >= left)
      left = lastSeen.get(c) + 1;                 // jump left past the repeat
    lastSeen.set(c, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
console.log(lengthOfLongestSubstring('abcabcbb')); // 3
```

O(n), one pass. The `>= left` guard (stale entries) is where most candidates bug out — rehearse explaining it.

</details>

**P13. Transaction report with `reduce`: total + count per status from a txn list (Recro loves reduce).**

<details>
<summary>Solution</summary>

```js
const txns = [
  { id: 'T1', status: 'SUCCESS', amountPaise: 99950 },
  { id: 'T2', status: 'FAILED',  amountPaise: 120000 },
  { id: 'T3', status: 'SUCCESS', amountPaise: 450000 },
  { id: 'T4', status: 'PENDING', amountPaise: 78000 },
];

const report = txns.reduce((acc, t) => {
  const s = (acc[t.status] ??= { count: 0, totalPaise: 0 });
  s.count += 1;
  s.totalPaise += t.amountPaise;
  return acc;
}, {});
// { SUCCESS: {count:2, totalPaise:549950}, FAILED: {...}, PENDING: {...} }

// generic groupBy — the follow-up:
const groupBy = (arr, keyFn) =>
  arr.reduce((acc, x) => ((acc[keyFn(x)] ??= []).push(x), acc), {});
```

This is drill D6 in JavaScript — say that; interviewers love cross-domain recognition.

</details>

**P14. Implement `memoize` (configurable cache key; mention the cache-growth trap).**

<details>
<summary>Solution</summary>

```js
function memoize(fn, keyFn = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  return function (...args) {
    const key = keyFn(...args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    if (result instanceof Promise)                    // async memoize nuance:
      result.catch(() => cache.delete(key));          // don't cache rejections
    return result;
  };
}
```

Two senior notes: unbounded Map = the memory leak from §3-Q24 (cap it — LRU from P11); and caching in-flight promises deduplicates concurrent identical calls — that's cache-stampede protection (§6-Q18) in five lines.

</details>

**P15. Build an `EventEmitter` (on/once/off/emit).**

<details>
<summary>Solution</summary>

```js
class Emitter {
  #listeners = new Map();                       // event -> Set<fn>
  on(evt, fn) {
    if (!this.#listeners.has(evt)) this.#listeners.set(evt, new Set());
    this.#listeners.get(evt).add(fn);
    return () => this.off(evt, fn);             // unsubscribe handle
  }
  once(evt, fn) {
    const wrap = (...a) => { this.off(evt, wrap); fn(...a); };
    return this.on(evt, wrap);
  }
  off(evt, fn) { this.#listeners.get(evt)?.delete(fn); }
  emit(evt, ...args) {
    for (const fn of [...(this.#listeners.get(evt) ?? [])]) fn(...args);
    // copy before iterating: a listener that calls off() mid-emit won't skip others
  }
}
```

Ties to §3-Q24 (leaks = listeners never `off`'d) and Node's own `events` module (`maxListeners` warning). The copy-before-iterate line is the detail that separates you.

</details>

---

### 9-MC. Machine-coding tasks (60–90 min format — build, then defend)

**MC1. Rate limiter middleware — sliding window, per-user, Redis-backed with in-memory fallback.**
_Spec: 100 requests/min per API key; 429 + Retry-After; must work across multiple replicas._

<details>
<summary>✍️ Full solution</summary>

```js
// rate-limiter.js
// In-memory sliding-window (single instance) + Redis sorted-set version (replicas).

class MemorySlidingWindow {
  constructor(limit, windowMs) { this.limit = limit; this.windowMs = windowMs; this.hits = new Map(); }
  check(key, now = Date.now()) {
    const cutoff = now - this.windowMs;
    const arr = (this.hits.get(key) || []).filter(t => t > cutoff);  // drop expired
    if (arr.length >= this.limit) {
      this.hits.set(key, arr);
      return { allowed: false, retryAfterMs: arr[0] + this.windowMs - now };
    }
    arr.push(now); this.hits.set(key, arr);
    return { allowed: true, remaining: this.limit - arr.length };
  }
}

// Redis version — sorted set per key: member=uuid, score=timestamp. Atomic via MULTI.
async function redisSlidingWindow(redis, key, limit, windowMs) {
  const now = Date.now(), cutoff = now - windowMs;
  const zkey = `rl:${key}`;
  const [, count] = await redis
    .multi()
    .zremrangebyscore(zkey, 0, cutoff)          // evict old hits
    .zcard(zkey)                                 // count current window
    .exec()
    .then(rs => rs.map(([, v]) => v));
  if (count >= limit) {
    const oldest = await redis.zrange(zkey, 0, 0, 'WITHSCORES');
    const retryAfterMs = Math.max(0, Number(oldest[1]) + windowMs - now);
    return { allowed: false, retryAfterMs };
  }
  await redis.multi()
    .zadd(zkey, now, `${now}:${Math.random()}`)  // unique member per hit
    .pexpire(zkey, windowMs)                     // GC idle keys
    .exec();
  return { allowed: true, remaining: limit - count - 1 };
}

// Express middleware factory
function rateLimit({ limit = 100, windowMs = 60_000, redis = null, keyFn = req => req.get('x-api-key') || req.ip } = {}) {
  const mem = new MemorySlidingWindow(limit, windowMs);
  return async (req, res, next) => {
    const key = keyFn(req);
    let result;
    try {
      result = redis ? await redisSlidingWindow(redis, key, limit, windowMs)
                     : mem.check(key);
    } catch {
      result = { allowed: true };   // fail-open for reads; discuss fail-closed for OTP (§3-Q30)
    }
    res.set('RateLimit-Limit', String(limit));
    if (!result.allowed) {
      res.set('Retry-After', String(Math.ceil(result.retryAfterMs / 1000)));
      return res.status(429).json({ error: { code: 'RATE_LIMITED' } });
    }
    res.set('RateLimit-Remaining', String(result.remaining ?? ''));
    next();
  };
}

module.exports = { rateLimit, MemorySlidingWindow, redisSlidingWindow };

// Quick self-test: node rate-limiter.js
if (require.main === module) {
  const rl = new MemorySlidingWindow(3, 1000);
  for (let i = 0; i < 5; i++) console.log(i, rl.check('user1'));
  setTimeout(() => console.log('after window', rl.check('user1')), 1100);
}
```

**Defense points:** sliding window vs fixed (edge bursts); sorted set = timestamps in window; `MULTI` for atomicity (upgrade path: single Lua script — fully race-free); memory Map fallback + the honest note that it under-limits with N replicas; fail-open/fail-closed as a _stated decision_; headers per draft RFC.

</details>

**MC2. Card-due-date reminder service.**
_Spec: daily 9 AM IST job; remind users with bills due in 3 days; no duplicate reminders; survives restarts; testable without waiting for 9 AM._

<details>
<summary>✍️ Full solution</summary>

```js
// reminder-service.js — npm i node-cron ; node reminder-service.js --now
const cron = require('node-cron');

// --- fake repos (in prod: MySQL via mysql2/promise) ---------------------
const db = {
  bills: [
    { billId: 'B1', userId: 'U1', cardLast4: '4242', duePaise: 1249900, dueDate: addDays(3) },
    { billId: 'B2', userId: 'U2', cardLast4: '9001', duePaise: 560000,  dueDate: addDays(3) },
    { billId: 'B3', userId: 'U3', cardLast4: '7777', duePaise: 89900,   dueDate: addDays(10) }, // not due yet
  ],
  remindersSent: new Set(),   // prod: UNIQUE(bill_id, remind_date) table — DB is the dedupe, not memory
};
function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }

async function findBillsDueOn(date) { return db.bills.filter(b => b.dueDate === date); }
async function alreadySent(billId, date) { return db.remindersSent.has(`${billId}:${date}`); }
async function markSent(billId, date) { db.remindersSent.add(`${billId}:${date}`); }
async function sendReminder(bill) {     // prod: push/SMS provider with idempotency key
  console.log(`📲 U:${bill.userId} card *${bill.cardLast4} — ₹${(bill.duePaise / 100).toLocaleString('en-IN')} due ${bill.dueDate}`);
}

// --- the job, idempotent & re-runnable -----------------------------------
async function runReminderJob(today = new Date()) {
  const target = new Date(today); target.setDate(target.getDate() + 3);
  const targetDate = target.toISOString().slice(0, 10);
  const bills = await findBillsDueOn(targetDate);
  console.log(`[job] ${bills.length} bill(s) due ${targetDate}`);

  let sent = 0, skipped = 0, failed = 0;
  for (const bill of bills) {                       // small batch; use §3-Q10 pool at scale
    try {
      if (await alreadySent(bill.billId, targetDate)) { skipped++; continue; }
      await sendReminder(bill);
      await markSent(bill.billId, targetDate);      // send-then-mark: crash ⇒ possible resend,
      sent++;                                        // never a silent miss (at-least-once choice)
    } catch (err) { failed++; console.error(`[job] ${bill.billId} failed:`, err.message); }
  }
  console.log(`[job] done sent=${sent} skipped=${skipped} failed=${failed}`);
  return { sent, skipped, failed };
}

// --- scheduling ----------------------------------------------------------
if (process.argv.includes('--now')) {
  runReminderJob().then(() => process.exit(0));     // testability: run on demand
} else {
  cron.schedule('0 9 * * *', () => runReminderJob(), { timezone: 'Asia/Kolkata' });
  console.log('Scheduled daily 09:00 IST. Ctrl+C to stop.');
}
```

**Defense points:** idempotency via a sent-ledger keyed `(billId, date)` — rerun-safe, crash-safe; **send-then-mark** = at-least-once (duplicate possible) vs mark-then-send = at-most-once (miss possible) — for reminders pick at-least-once and let the provider's idempotency key dedupe; explicit IST timezone; `--now` flag for testing; and the deployment caveat from §4.4 — with N replicas, either a Redis lock (§6-Q20) or move the trigger to Cloud Scheduler/K8s CronJob with `concurrencyPolicy: Forbid`.

</details>

**MC3. Paginated `GET /transactions` with Redis caching.**
_Spec: filter by status, cursor pagination, cache page-1 responses 60s, invalidate on new transaction._

<details>
<summary>✍️ Full solution</summary>

```js
// app.js — npm i express ioredis ; assumes mysql2 pool as `db`
const express = require('express');
const Redis = require('ioredis');
const app = express();
app.use(express.json());
const redis = new Redis(process.env.REDIS_URL);

const enc = c => Buffer.from(JSON.stringify(c)).toString('base64url');
const dec = s => { try { return JSON.parse(Buffer.from(s, 'base64url').toString()); } catch { return null; } };

async function queryPage({ userId, status, cursor, limit }) {
  const params = [userId];
  let where = 'WHERE user_id = ?';
  if (status) { where += ' AND status = ?'; params.push(status); }
  if (cursor) { where += ' AND (created_at, id) < (?, ?)'; params.push(cursor.t, cursor.id); }
  params.push(limit + 1);                              // fetch one extra → hasMore
  const [rows] = await db.execute(
    `SELECT id, txn_ref, amount_paise, status, created_at
     FROM transactions ${where}
     ORDER BY created_at DESC, id DESC LIMIT ?`, params);
  const hasMore = rows.length > limit;
  const page = hasMore ? rows.slice(0, limit) : rows;
  const last = page[page.length - 1];
  return { page, nextCursor: hasMore ? enc({ t: last.created_at, id: last.id }) : null };
}

app.get('/users/:userId/transactions', async (req, res, next) => {
  try {
    const { userId } = req.params;
    const status = req.query.status;                    // TODO zod-validate enum
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);   // cap it!
    const cursor = req.query.cursor ? dec(req.query.cursor) : null;
    if (req.query.cursor && !cursor)
      return res.status(400).json({ error: { code: 'BAD_CURSOR' } });

    // Cache ONLY page 1 (hot path: app opens → latest txns). Deep pages: low hit rate.
    const cacheKey = !cursor ? `txns:${userId}:${status || 'all'}:p1:${limit}` : null;
    if (cacheKey) {
      const hit = await redis.get(cacheKey);
      if (hit) { res.set('X-Cache', 'HIT'); return res.json(JSON.parse(hit)); }
    }

    const body = await queryPage({ userId, status, cursor, limit });
    if (cacheKey)
      await redis.set(cacheKey, JSON.stringify(body), 'EX', 55 + Math.floor(Math.random() * 10)); // jittered TTL (§6-Q18)
    res.set('X-Cache', 'MISS');
    res.json(body);
  } catch (err) { next(err); }
});

// Write path invalidates the user's page-1 variants (delete-on-write, §6-Q18)
app.post('/users/:userId/transactions', async (req, res, next) => {
  try {
    // ... INSERT INTO transactions ... (idempotency key per §5.2!)
    const keys = await redis.keys(`txns:${req.params.userId}:*`); // small per-user keyspace;
    if (keys.length) await redis.del(keys);                       // at scale: SCAN or versioned keys
    res.status(201).json({ ok: true });
  } catch (err) { next(err); }
});

app.use((err, req, res, next) => {                     // central error handler (§3-Q22)
  console.error(err);
  res.status(500).json({ error: { code: 'INTERNAL' } });
});
app.listen(3000, () => console.log('on :3000'));
```

**Defense points:** keyset pagination over OFFSET (§6-Q7) with the `(created_at, id)` tie-break; fetch-limit-plus-one for `hasMore`; opaque base64 cursor (clients can't fabricate offsets); cache page-1 only + jittered TTL + delete-on-write; limit cap (someone _will_ send `?limit=100000`); and where you'd add the rate limiter from MC1 and validation.

</details>

---

## 10. STAR Bank + Client Round

### 10.1 Eight STAR stories mapped to JD bullets

| # | Story | JD bullet it answers | Trigger questions |
|---|-------|---------------------|-------------------|
| S1 | VAPT/OWASP remediation (UTEC) | "modern security principles" | "security experience?", "hardest bug?" |
| S2 | 6M-user notification fan-out (UTEC) | "resilient code that performs and scales" | "scale story?", "production issue?" |
| S3 | EC2→Lambda migration (Vkonnect) | cloud deployment; cost awareness | "architecture decision you drove?" |
| S4 | Batch migration + idempotency (P&G) | **"batch/cron jobs"** ← your Python-gap shield | "batch experience?", "data integrity?" |
| S5 | GPT-4→5.1 re-architecture (EY) | innovation; Wisor relevance | "learning something new fast?" |
| S6 | Nested CloudFormation, 5 envs (UTEC) | "leverage DevOps across release cycles" | "CI/CD experience?" |
| S7 | Requirement clarification saves a sprint (UTEC) | "work with stakeholders to define requirements" | "conflict/ambiguity story?" |
| S8 | Mentoring + review culture (UTEC/Iprogrammer) | seniority without overqualification | "team contribution beyond code?" |

<details>
<summary>S1 — VAPT/OWASP remediation (your opener — rehearse until fluid)</summary>

- **S:** UltraTech's construction-commerce platform (6M+ users) went through a mandated VAPT audit; the report landed with findings across auth, injection, and information disclosure.
- **T:** As senior backend engineer, own remediation across the Node.js API surface and get a clean re-test — without freezing feature delivery.
- **A:** Triaged findings by exploitability; fixed IDOR by moving ownership checks into queries (`WHERE id = ? AND user_id = ?`); hardened JWT flow (expiry, rotation, algorithm pinning); added helmet, strict CORS allowlist, rate limiting on auth endpoints; killed stack-trace leakage with a central error envelope; added log scrubbing for sensitive fields; parameterized every dynamic query; then wired `npm audit` + dependency pinning into CI so classes of findings stayed fixed.
- **R:** Clean re-test on the following VAPT cycle; the practices became team defaults via the PR checklist I wrote. **Close with:** "That's why CheQ being PCI DSS certified is a plus for me — I've lived the audit-remediate-verify loop."

</details>

<details>
<summary>S2 — Scale: notification fan-out at 6M users</summary>

- **S:** UTEC notification bursts (order updates, campaigns) were degrading API latency — fan-out ran in-request.
- **T:** Restore p95 latency without dropping notifications.
- **A:** Moved fan-out behind SQS with batch consumers; DLQ + alarm for poison messages; Redis cache for hot template/user-pref lookups; tuned batch size and Lambda concurrency; added event-loop-lag and queue-depth dashboards so regressions surfaced as metrics, not tickets.
- **R:** API latency recovered (fan-out fully async), notification throughput scaled with queue depth instead of user traffic, and the DLQ pattern became standard for every async flow. **Bridge:** "Month-end bill-due spikes at CheQ have the same shape — burst absorption belongs in the queue, not the request path."

</details>

<details>
<summary>S3 — EC2→Lambda migration (Vkonnect telemedicine)</summary>

- **S:** MERN telemedicine platform on always-on EC2 — paying for idle at night, scaling manually for consult-hour peaks.
- **T:** Re-architect for elasticity and lower ops burden with a small team.
- **A:** Decomposed the Express monolith into Lambda handlers behind API Gateway; stateless-ified sessions (JWT + Redis); moved uploads to S3 presigned URLs; mitigated cold starts on hot paths (memory sizing, keep-warm pings); IaC'd the lot for repeatable deploys.
- **R:** Infra cost dropped meaningfully (idle eliminated), peak handling became automatic, deploys simplified. **Honest caveat to volunteer:** "I'd also tell you where serverless _isn't_ right — long-lived connections and steady high-throughput services — which is why K8s on GKE makes sense for a CheQ-style always-on payments core."

</details>

<details>
<summary>S4 — Batch migration + idempotency (P&G Olay) — your batch/cron shield</summary>

- **S:** BigCommerce→Shopify migration: ~100K products through batch functions calling Shopify's GraphQL API; duplicates appeared and the run fell behind schedule.
- **T:** Find the root cause, guarantee integrity, land the cutover window.
- **A:** Traced duplicates to overlapping batch ranges; added distributed lease-locks so ranges processed exactly once; made every mutation idempotent via per-product keys; built checkpointing so a crashed run resumed instead of restarting; wrote a reconciliation script proving source count == destination count before sign-off.
- **R:** Zero-duplicate final migration, on the revised schedule, with an auditable recon report. **The pivot line when Python comes up:** "Locking, idempotency, checkpointing, reconciliation — that's the entire batch-job discipline the JD's Python line is really asking about. Syntax is the easy part; I've done the hard part."

</details>

<details>
<summary>S5 — LLM re-architecture (EY Risk.ai) — your Wisor bridge</summary>

- **S:** Agentic risk-analysis platform built on GPT-4; GPT-5.1 migration broke prompt behavior and output quality drifted.
- **T:** Re-architect the prompt/agent layer and prove quality objectively.
- **A:** Rebuilt prompts into structured, testable units with an eval harness (golden sets, scoring); redesigned agent hand-offs; versioned prompts like code with regression gates in CI.
- **R:** ~20% measured quality improvement post-migration, and model upgrades became routine instead of scary. **Bridge:** "If CheQ's Wisor team ever needs backend engineers who treat prompts as tested, versioned artifacts — I've built exactly that muscle."

</details>

<details>
<summary>S6 — CI/CD ownership (UTEC) — full narrative already at §8.4</summary>

Use §8.4 verbatim: 245+ Lambdas, 5 environments, nested CloudFormation, change-set reviews, immutable artifact promotion, rehearsed rollback. **R:** deploy cadence held while the platform and team grew; prod incidents from bad deploys trended to ~zero.

</details>

<details>
<summary>S7 — Stakeholder story: the requirement that wasn't</summary>

- **S:** UTEC product owner requested "real-time" partner-inventory sync; engineering estimate ballooned (websockets, event infra, weeks of work).
- **T:** Clarify what the business actually needed before the sprint committed.
- **A:** Sat with the PO and traced the request to its source — a partner complaint about _day-old_ data. Asked "what staleness is acceptable?" Answer: minutes. Proposed a 5-minute scheduled sync + on-demand refresh button; wrote the trade-off note (cost/complexity/latency) the PO could carry upward.
- **R:** Shipped in days instead of weeks; the pattern ("interrogate the requirement, offer the cheapest thing that meets the real need") became how I engage POs. Maps to the JD's first bullet almost word-for-word.

</details>

<details>
<summary>S8 — Mentoring & review culture (seniority, safely framed)</summary>

- **S:** UTEC backend team mixed seniority; review quality was inconsistent, juniors were stuck on the same classes of bugs (async error handling, N+1 queries).
- **T:** Raise the floor without becoming a bottleneck.
- **A:** Wrote the PR checklist (error paths, indexes, idempotency, tests); ran short pairing sessions on recurring topics; pushed praise-in-public/fix-in-private review tone; delegated review ownership per domain so knowledge spread.
- **R:** Review turnaround improved, repeat-bug classes dropped, two juniors grew into independent module owners. **Band-safe framing:** "I don't need a 'lead' title to do this — it's just what senior ICs owe the team."

</details>

### 10.2 Ten likely CheQ client-round questions — model answers

- [ ] **1. "Walk me through the architecture of something you built end-to-end."** → S2 skeleton: React front → API Gateway → Node services → MySQL/Mongo split (§6-Q9 logic) → SQS async spine → Redis cache → CloudFormation CI/CD. Draw it; name the failure modes unprompted (queue backlog, cache stampede, replica lag). End: "and every mutation idempotent — I assume retries everywhere."
- [ ] **2. "Why fintech? Why CheQ?"** → §1.4 model answer (problem 2% of CC transactions → engineering bar → profitable = disciplined).
- [ ] **3. "How would you handle money amounts in our stack?"** → §5.9 in 60 seconds: integer paise end-to-end, `BIGINT`/`DECIMAL`, format at the edge, `0.1+0.2` demo if whiteboard available.
- [ ] **4. "Payment succeeded at the bank but your DB write failed. Now what?"** → The gold-star answer: this is _why_ state machines + recon exist. Webhook retries (PSP re-delivers) catch most; the status-poll sweeper (§5.1) catches stragglers; daily recon (§5.6) is the safety net; and the write itself should be transactional with the state transition so "partially recorded" can't exist. Never: "that can't happen."
- [ ] **5. "Design a bill-reminder system for 5M users."** → MC2 scaled up: nightly query builds the day's reminder set (indexed `(due_date, status)` scan) → SQS/Pub-Sub → worker pool with per-provider rate limits → idempotency via `(bill_id, date)` unique key → DLQ + retry with backoff → metrics on sent/failed/latency. Mention timezone batching (send at 9 AM _user's_ local hour) for bonus.
- [ ] **6. "How do you make an API safe to retry?"** → §5.2 end-to-end: client UUID key → atomic server claim (DB unique constraint for money) → stored response replay → same key passed to PSP. Distinguish GET (naturally idempotent) / PUT (idempotent by semantics) / POST (needs the key).
- [ ] **7. "Month-end: bill-due traffic 10×. What breaks first and what do you do?"** → Layer-by-layer: DB connection pool saturates (pool sizing, keyset pagination, read replicas for dashboards) → cache stampedes on hot billers (§6-Q18: jitter + mutex) → downstream PSP rate limits (client-side limiter + queue buffering + graceful degradation: accept-and-queue instead of reject) → autoscaling with pre-warm before known spikes ("month-end is _scheduled_ load — scale on the calendar, not just on CPU").
- [ ] **8. "What do you know about UPI / BBPS?"** → Two sentences each, honestly bounded: "UPI: NPCI's real-time account-to-account rails — VPA addressing, PSP apps, collect vs pay flows, and India's default payment UX. BBPS (Bharat Connect): NPCI's interoperable bill-payment system — standardized biller onboarding, fetch-bill and pay-bill operations, which is what makes any-bank credit-card bill payment possible for apps like CheQ. I haven't integrated either directly — my gateway experience is e-commerce PSPs — but the integration disciplines (webhooks, recon, idempotency) are the same."
- [ ] **9. "Why through Recro, and what's your commitment horizon?"** → "The role and client matter more to me than the paper the offer prints on — Recro got me to CheQ's problem space, that's the value. I'm looking for a multi-year run in fintech; if a conversion path exists I'd welcome it, but I'm signing up for the work either way." (Calm, zero defensiveness.)
- [ ] **10. "You're 5+ years — this band is 2–5. Comfortable with the scope?"** → §1.2 script, compressed: "Yes — I optimized for domain and problem quality, not title. You get someone who's already made the mistakes on someone else's platform: idempotency, queue hygiene, security audits. I'm productive in week one and I mentor by default without needing it on my card."

### 10.3 Five sharp questions to ask them

- [ ] 1. **(Recro round)** "What's the payroll and benefits entity for this deployment — Recro or CheQ — and how do appraisals work while deployed?" _(You need this answer anyway; asking it crisply signals experience with the model.)_
- [ ] 2. **(Recro round)** "What's the track record of Recro deployments at CheQ converting to full-time — is there a defined policy or timeline?"
- [ ] 3. **(CheQ round)** "How is engineering structured — pods by product area (bills, rewards, lending, Wisor)? Which pod is this seat in, and who reviews my code?"
- [ ] 4. **(CheQ round)** "How is the batch/reconciliation estate split between Node and Python today, and where do you want it to go?" _(Directly probes the JD's Python line — and tells you how much §4 will matter on the job.)_
- [ ] 5. **(CheQ round)** "What does on-call look like for payment-critical services — rotation size, incident volume, and what's the last incident the team did a post-mortem on?" _(Their answer tells you about engineering maturity more than any pitch.)_

---

## 11. 7-Day Plan (weighted to your gaps)

> Rhythm: ~3 focused hours/day (split 2 + 1). Every day ends with 15 minutes of §10.2 answers **spoken out loud** — fluency is a muscle.

### Day 1 — Python/Shell I + fintech vocabulary

- [ ] §4.1 framing script: write it in your own words, record yourself once
- [ ] §4.2 primer + §4.3 cheat sheet — type every line into a real `python3` session
- [ ] §4.5 Scripts 1–4 written by hand and run
- [ ] §5.1–5.4 read; redraw the bill-payment flow + state machine from memory

### Day 2 — Python/Shell II + fintech deep half

- [ ] §4.5 Scripts 5–8 written and run
- [ ] §4.4 cron: write the 5 example expressions from memory; say the node-cron-vs-scheduler answer aloud
- [ ] §5.5–5.9 read; rehearse the recon answer (Q: "PSP says ₹1Cr, you say ₹98L")
- [ ] Re-run Script 2 (reconciliation) — this one may literally be asked

### Day 3 — Node internals (Recro's confirmed topics)

- [ ] §3 Q1–Q12: predict every output snippet _before_ running it — run all
- [ ] §3 Q13–Q21: run the Transform-stream and worker-thread examples
- [ ] §3 Q22–Q30 read; rehearse the VAPT-flavored answers (Q26, Q28) aloud
- [ ] Encora prep skim: event loop + SQS/DLQ sections (don't re-study, just reactivate)

### Day 4 — Databases

- [ ] §6A MySQL Q1–Q8; §6B Mongo Q9–Q14; §6C Redis Q15–Q20
- [ ] All 6 SQL drills **hand-written before opening solutions** (D1–D6)
- [ ] Rerun D2 and D3 from a blank page (the two with classic traps)
- [ ] Speak the isolation-levels + lost-update answer aloud twice

### Day 5 — Coding drills

- [ ] §9 P1–P8 from a blank editor (target: ≤10 min each)
- [ ] §9 P9–P15 from a blank editor
- [ ] MC1 (rate limiter) built end-to-end in 45 min, timed
- [ ] Re-do whichever two problems felt shaky

### Day 6 — React/cloud + mock day

- [ ] HCLTech prep re-read (hooks, VDOM/Fiber, call/apply/bind, reduce)
- [ ] §7.2 Webpack: sketch the config skeleton from memory; say the 5 nouns
- [ ] §8.1 GCP↔AWS table: cover the GCP column, recall from the AWS side
- [ ] §8.2 Dockerfile from memory + the `CMD ["node"]`-not-npm reason
- [ ] **Mock:** 60-min self-run Recro round — 10 random §3 questions + P-problem + MC2, out loud, timed
- [ ] **Mock:** 30-min client round — §10.2 questions 1, 4, 5, 7 answered standing up

### Day 7 — STAR + weak-spot sweep

- [ ] All 8 STAR stories told aloud, ≤2 min each (time them)
- [ ] §10.3 questions memorized (asking crisp questions is a prepared move, not improv)
- [ ] Re-hit your 3 weakest checkboxes from the week
- [ ] §1.2 + §4.1 scripts one final pass — these two carry the most risk
- [ ] Logistics: interview link/venue, resume copies, quiet room, water, notebook

### Day-before checklist

- [ ] Re-read ⚡ Quick Start only (no new material after lunch — consolidation beats cramming)
- [ ] 20-second pitch ×3 aloud
- [ ] Python framing script ×2 aloud
- [ ] Sleep > revision. A rested "let me think for a second" beats a tired instant answer.

---

## Final word

The JD wants a Node engineer who can also babysit batch jobs, speak security, and not be scared of a React file. **You are that engineer on 11 of 13 bullets** — the prep above exists to make the other two (Python/Shell, GCP/K8s) cost you a shrug instead of an offer. Walk in leading with VAPT + 6M users + profitable-fintech alignment, be cheerfully honest about the gaps, and prove them closable in the same breath. Go get it. 🚀

<!-- nav:start -->

---

[← Previous](./03-databases-20-q-a-6-sql-to-cloud-devops-aws-nativ.md) · [Folder index](./README.md)

<!-- nav:end -->
