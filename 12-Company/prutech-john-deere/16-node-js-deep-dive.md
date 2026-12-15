---
title: 6. Node.js deep dive
description: 'Part 16 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): Node.js deep dive'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 16/22
---

# 6. Node.js deep dive

> **Why this matters:** "strong knowledge on Node JS" is half the actual requirement, and the JD names "asynchronous programming" explicitly. You flagged event-loop internals as a weak area — it's also the single most common depth probe in a senior Node interview, because it separates people who _use_ async from people who _understand_ it. **Est. study time: 5 hours, of which 2 on §6.1.**

## 6.1 Event loop internals

**The one-paragraph model you should be able to say from memory:**

> _Node runs my JavaScript on a single thread. Anything that would block — a file read, a network call, DNS, crypto — is handed to libuv, which either uses the operating system's async facilities (that's how sockets work, via epoll/kqueue/IOCP) or, for things the OS has no async API for, a small pool of background threads. When that work finishes, libuv queues a callback. The event loop is a loop over phases, each with its own queue, and between every callback it drains the microtask queues — `process.nextTick` first, then promises. So "non-blocking" doesn't mean things happen in parallel; it means my thread never waits._

### The phases

_Figure: The phases._

```mermaid
flowchart TD
  accTitle: The phases
  accDescr: Diagram of the phases.
  S(["Loop iteration starts"]) --> T["<b>timers</b><br/>setTimeout / setInterval<br/>callbacks whose threshold elapsed"]
  T --> P["<b>pending callbacks</b><br/>some deferred system/TCP errors"]
  P --> I["<b>idle, prepare</b><br/>internal only"]
  I --> POLL["<b>poll</b><br/>retrieve new I/O events;<br/>execute I/O callbacks;<br/><i>blocks here if nothing else to do</i>"]
  POLL --> CH["<b>check</b><br/>setImmediate callbacks"]
  CH --> CL["<b>close callbacks</b><br/>socket.on('close'), etc."]
  CL --> E{"Anything left?<br/>(handles/requests pending)"}
  E -->|yes| S
  E -->|no| X(["Process exits"])

  MT["<b>Between EVERY callback:</b><br/>1. drain process.nextTick queue (fully)<br/>2. drain microtask queue — promises (fully)<br/><i>nextTick can starve the loop if it recurses</i>"]
```

**Phase notes that actually get asked:**

| Phase | What runs | The gotcha |
|---|---|---|
| **timers** | `setTimeout`/`setInterval` callbacks whose threshold has elapsed | The delay is a **minimum**, not a guarantee. A busy phase delays every timer |
| **pending callbacks** | Certain system-level callbacks deferred from the previous iteration (e.g. some TCP errors) | Rarely relevant; know it exists |
| **poll** | New I/O events and their callbacks | This is where the loop **blocks and waits** when there's nothing else to do. If there are `setImmediate` callbacks queued, it won't block |
| **check** | `setImmediate` callbacks | Runs **after** poll, which is why `setImmediate` beats `setTimeout(0)` inside an I/O callback, deterministically |
| **close** | `'close'` event handlers | Where cleanup lands |

### `process.nextTick` vs promise microtasks

Both are **not phases** — they're queues drained _between_ callbacks, and after each phase's callbacks.

- **`process.nextTick` queue drains first, completely**, before any promise microtask.
- **Then the promise microtask queue drains completely** — including microtasks queued by other microtasks.
- Only then does the loop continue.

This means **either queue can starve the event loop**: a `process.nextTick` that schedules another `process.nextTick` forever means no timer, no I/O, nothing else ever runs again, and the process pegs a core while appearing to hang. That's the real reason the Node docs recommend `setImmediate` over `nextTick` for deferring work — `setImmediate` yields to the loop, `nextTick` does not.

> **The exam answer:** _"`nextTick` is not part of the event loop — it's drained between phases, before promises, and it can starve the loop. `setImmediate` is the `check` phase and yields."_

### `setImmediate` vs `setTimeout(fn, 0)`

```js
// In the MAIN MODULE: order is NON-DETERMINISTIC.
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
// Either order, depending on how long process startup took relative to the timer threshold.

// Inside an I/O callback: setImmediate ALWAYS wins.
require('fs').readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});
// ALWAYS: immediate, then timeout.
```

**Why:** in the main module, whether the 0 ms (clamped to 1 ms) timer threshold has already elapsed by the time the loop first reaches the timers phase depends on machine speed and startup work — it's a race. Inside an I/O callback you are already in the **poll** phase, and `check` comes immediately after poll while `timers` requires a full trip around the loop. Deterministic.

### The libuv thread pool

- **Default size: 4 threads**, configurable via `UV_THREADPOOL_SIZE` (📌 verify the current maximum — it has been raised).
- **Uses the pool:** `fs` operations, `dns.lookup` (**not** `dns.resolve`), `zlib`, and CPU-heavy `crypto` (`pbkdf2`, `scrypt`, `randomBytes`).
- **Does NOT use the pool:** TCP/UDP sockets and HTTP — those use the OS's async I/O (epoll/kqueue/IOCP) and scale to thousands of connections without any threads.

**Why this matters in an interview:** it explains a real production symptom. If you fire 100 concurrent `crypto.pbkdf2` calls, only 4 run at a time and the rest queue — and because `dns.lookup` shares that pool, your HTTP requests' _hostname resolution_ gets stuck behind the crypto work, so "my outbound API calls got slow when we added password hashing" is a genuine and non-obvious bug. Raising `UV_THREADPOOL_SIZE` or moving the work to `worker_threads` are the fixes.

### Measuring event-loop lag

```ts
import { monitorEventLoopDelay, performance } from 'node:perf_hooks';

const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();

setInterval(() => {
  // Nanoseconds → milliseconds. p99 is the number that matters.
  console.log(JSON.stringify({
    msg: 'event_loop_delay',
    mean: h.mean / 1e6,
    p50: h.percentile(50) / 1e6,
    p99: h.percentile(99) / 1e6,
    max: h.max / 1e6,
  }));
  h.reset();
}, 10_000).unref();
```

**What the numbers mean:** a healthy service sits at single-digit milliseconds. A p99 of 200 ms means something is blocking the loop for 200 ms — every other request is waiting behind it, and your p99 latency has a floor you cannot optimise away in the handler. This is the metric that proves "we have a CPU-bound problem" instead of arguing about it. In Lambda it's less useful (one request per environment), but in a container it belongs on the dashboard.

---

### 12 output-prediction puzzles

> **How to use these:** cover the answer, write down your prediction, _then_ check. If you get one wrong, write out the queue state phase by phase — that's the exercise that actually builds the model.

**Puzzle 1 🔴 — the classic**

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
process.nextTick(() => console.log('4'));
console.log('5');
```

<details>
<summary>Answer</summary>

**`1 5 4 3 2`**

Synchronous code first (`1`, `5`). Then the current operation completes and queues drain in order: **nextTick** (`4`), then **microtasks/promises** (`3`), then the loop reaches the **timers** phase (`2`).

</details>

**Puzzle 2 🔴 — nested queues**

```js
process.nextTick(() => {
  console.log('tick 1');
  process.nextTick(() => console.log('tick 2'));
});
Promise.resolve().then(() => {
  console.log('promise 1');
  Promise.resolve().then(() => console.log('promise 2'));
});
```

<details>
<summary>Answer</summary>

**`tick 1, tick 2, promise 1, promise 2`**

The nextTick queue is drained **to exhaustion** — including ticks queued _by_ ticks — before promises get a turn at all. Then the microtask queue is likewise drained to exhaustion. This is the mechanism behind starvation.

</details>

**Puzzle 3 🟠 — main module race**

```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
```

<details>
<summary>Answer</summary>

**Non-deterministic.** Run it ten times and you may see both orders. The 0 ms timer is clamped to 1 ms, and whether that millisecond has elapsed when the loop first reaches the timers phase depends on process startup timing. **The correct interview answer is "it's non-deterministic, and here's why"** — saying "immediate first" confidently is wrong.

</details>

**Puzzle 4 🔴 — inside I/O**

```js
const fs = require('node:fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});
```

<details>
<summary>Answer</summary>

**Always `immediate, timeout`.**

The callback runs in the **poll** phase. `check` (setImmediate) is the very next phase; `timers` requires completing the loop and coming back around. Deterministic, and this is the canonical demonstration of why the phase order matters.

</details>

**Puzzle 5 🟠 — async/await is microtasks**

```js
async function a() {
  console.log('a start');
  await b();
  console.log('a end');
}
async function b() { console.log('b'); }

console.log('start');
a();
console.log('end');
```

<details>
<summary>Answer</summary>

**`start, a start, b, end, a end`**

`await` suspends the function and queues the continuation as a **microtask**. So `a end` runs after the synchronous code finishes. The key realisation: `async` function bodies run **synchronously up to the first `await`**.

</details>

**Puzzle 6 🟠 — await a non-promise**

```js
console.log('1');
(async () => {
  console.log('2');
  await null;             // awaiting a non-promise
  console.log('3');
})();
Promise.resolve().then(() => console.log('4'));
console.log('5');
```

<details>
<summary>Answer</summary>

**`1 2 5 3 4`**

`await null` still yields to the microtask queue — awaiting _anything_ suspends. `3` was queued before `4` (the async function ran to its `await` before the `.then` was registered), so it runs first.

</details>

**Puzzle 7 🟠 — the loop mistake**

```js
const ids = [1, 2, 3];
async function work(id) {
  await new Promise(r => setTimeout(r, 1000));
  return id * 2;
}
(async () => {
  console.time('sequential');
  const out = [];
  for (const id of ids) out.push(await work(id));
  console.timeEnd('sequential');       // ?

  console.time('parallel');
  const out2 = await Promise.all(ids.map(work));
  console.timeEnd('parallel');         // ?
})();
```

<details>
<summary>Answer</summary>

**sequential ≈ 3000 ms, parallel ≈ 1000 ms.**

`await` inside a `for` loop serialises. `Promise.all` over a `map` starts all three immediately. This is **the single most common real performance bug in Node code** — and the nuance to add: unbounded `Promise.all` over 10,000 items will open 10,000 connections and fall over, which is why you need a **concurrency limiter** (§11.2), not just `Promise.all`.

</details>

**Puzzle 8 🔴 — `forEach` and async**

```js
const ids = [1, 2, 3];
async function save(id) {
  await new Promise(r => setTimeout(r, 100));
  console.log('saved', id);
}
(async () => {
  ids.forEach(async (id) => { await save(id); });
  console.log('all done');
})();
```

<details>
<summary>Answer</summary>

**`all done` prints FIRST**, then `saved 1/2/3` in some order.

`forEach` ignores the returned promise entirely — it does not await anything. In Lambda this is catastrophic: the handler returns, the environment **freezes** (§4.2 Q22), and the saves may never complete. Fix: `for...of` with `await`, or `await Promise.all(ids.map(save))`.

</details>

**Puzzle 9 🟠 — starvation**

```js
let n = 0;
function spin() {
  if (++n < 1e6) process.nextTick(spin);
}
setTimeout(() => console.log('timer fired'), 0);
spin();
```

<details>
<summary>Answer</summary>

**`timer fired` is delayed until all one million ticks complete.**

The nextTick queue drains to exhaustion before the loop advances, so the timers phase never gets a turn. Replace `process.nextTick` with `setImmediate` and the timer interleaves normally. This is the starvation demonstration — and the reason a "recursive nextTick to process a queue" pattern will hang your service.

</details>

**Puzzle 10 🟠 — the blocked loop**

```js
setTimeout(() => console.log('timer'), 100);
const end = Date.now() + 500;
while (Date.now() < end) { /* synchronous work */ }
console.log('sync done');
```

<details>
<summary>Answer</summary>

**`sync done` (at ~500 ms), then `timer` (immediately after).**

The timer was _ready_ at 100 ms but nothing can run while the thread is busy. `setTimeout(fn, 100)` means "not before 100 ms", never "at 100 ms". In a server, that 500 ms block delays **every** concurrent request — which is precisely what event-loop lag monitoring detects.

</details>

**Puzzle 11 🔴 — unhandled rejection + finally**

```js
async function risky() { throw new Error('boom'); }

(async () => {
  try {
    await risky();
  } catch (e) {
    console.log('caught:', e.message);
  } finally {
    console.log('finally');
  }
  console.log('after');
})();

risky();   // no await, no catch
console.log('sync end');
```

<details>
<summary>Answer</summary>

**`sync end, caught: boom, finally, after`** — and then an **unhandled rejection** from the second `risky()` call.

On modern Node the default is to **crash the process** on an unhandled rejection (`--unhandled-rejections=throw` is the default since Node 15). The lesson: a fire-and-forget async call is a latent process crash, which in Lambda means an invocation failure with a confusing stack trace.

</details>

**Puzzle 12 🔴 — full ordering**

```js
console.log('A');

setTimeout(() => {
  console.log('B');
  process.nextTick(() => console.log('C'));
  Promise.resolve().then(() => console.log('D'));
}, 0);

setImmediate(() => {
  console.log('E');
  process.nextTick(() => console.log('F'));
});

process.nextTick(() => console.log('G'));
Promise.resolve().then(() => console.log('H'));

console.log('I');
```

<details>
<summary>Answer</summary>

**`A I G H B C D E F`**

Phase by phase:

1. Synchronous: `A`, `I`.
2. Current operation ends → drain nextTick: `G`. Drain microtasks: `H`.
3. **timers** phase → `B`. The callback ends → drain nextTick: `C`; drain microtasks: `D`.
4. **check** phase → `E`. Callback ends → drain nextTick: `F`.

(Steps 3 and 4 could swap in principle — the main-module `setTimeout(0)` vs `setImmediate` race from puzzle 3 — but with the synchronous work above them the timer threshold has typically elapsed, so timers usually wins. **Saying that caveat out loud is the senior answer.**)

</details>

---

## 6.2 CPU-bound work

**The problem:** one thread runs your JavaScript. A 500 ms CPU-bound operation blocks _every_ concurrent request for 500 ms. Async/await does not help — it's for waiting, not for computing.

| Option | What it gives you | When to use it | Cost |
|---|---|---|---|
| **`worker_threads`** | Real threads in the same process, sharing memory via `SharedArrayBuffer`/transferable objects | CPU work inside one service: parsing, image/data transforms, crypto | Startup cost per worker (use a pool); data must be serialised or shared explicitly |
| **`child_process`** | A separate process | Running another program; isolating something that may crash | Heavier; IPC serialisation |
| **`cluster`** | N processes sharing a listening socket, one per core | Scaling a _server_ across cores on one machine | Doesn't help a single slow request; state can't be shared |
| **Offload to a queue** | Work happens elsewhere entirely | Anything slow, bursty, or that shouldn't block a response | Complexity, eventual consistency |
| **Fargate/ECS task** | A whole container for the job | Minutes-long, memory-heavy processing | Orchestration (§5.3) |

**The decision:** if the work is short (tens of ms) and frequent, a **worker pool** is right. If it's long or bursty, **offload it** — 202 Accepted plus a job status (§4.3 Q24). `cluster` is about using all cores for throughput, not about making one request faster — and in containers you usually run one process per container and scale containers instead, so `cluster` matters less than it used to.

**Inside Lambda specifically — this is the question they'll ask:**

- A Lambda execution environment handles **one request at a time**, so blocking the loop doesn't hurt other requests the way it does in a container. But you're billed for the duration, so it's still money.
- `worker_threads` **do** work in Lambda, and they genuinely help **only if you have more than one vCPU** — which means **memory above roughly 1.8 GB** 📌. At 512 MB you have a fraction of a core and threads just add overhead. That nuance is the good answer.
- `cluster` is pointless in Lambda: there's no concurrency to distribute within an environment.
- For anything beyond 15 minutes or genuinely heavy, the answer is **Fargate**, not a cleverer Lambda.

```ts
// A minimal worker for CPU-bound parsing. Pool these; don't spawn per request.
// worker.ts
import { parentPort, workerData } from 'node:worker_threads';
const result = expensiveParse(workerData.payload);
parentPort!.postMessage(result);

// caller.ts
import { Worker } from 'node:worker_threads';
export function runInWorker<T>(payload: unknown): Promise<T> {
  return new Promise((resolve, reject) => {
    const w = new Worker(new URL('./worker.js', import.meta.url), { workerData: { payload } });
    w.once('message', resolve);
    w.once('error', reject);
    w.once('exit', (code) => { if (code !== 0) reject(new Error(`worker exited ${code}`)); });
  });
}
```

---

## 6.3 Async patterns

**Q🔴 What are the common async/await mistakes you look for in a code review?**
<details>
<summary>Answer</summary>

Five, and I look for them in this order because that's roughly their frequency:

1. **`await` inside a loop** when the iterations are independent (puzzle 7). Sequential when it should be parallel — an easy 3–10× latency win.
2. **`forEach` with an async callback** (puzzle 8). Silently doesn't wait. In Lambda, the work may never complete.
3. **A missing `await`** on a call whose result you don't use — the function returns before the work finishes, and if it rejects you get an unhandled rejection that can crash the process.
4. **Unbounded `Promise.all`** over a large array — 5,000 concurrent requests will exhaust connections, trigger throttling, or OOM. Needs a concurrency limiter.
5. **`try/catch` that swallows** — catching, logging, and continuing as if nothing happened, so a failed write becomes a silent data loss.

**The combinators, precisely:**

| | Resolves when | Rejects when | Use for |
|---|---|---|---|
| `Promise.all` | **All** fulfil | **Any** rejects (immediately) | All-or-nothing: if one fails, the result is useless |
| `Promise.allSettled` | All settle | Never | Independent work where partial success is fine — batch processing, fan-out notifications |
| `Promise.any` | **First** fulfils | All reject (`AggregateError`) | Racing redundant sources; first good answer wins |
| `Promise.race` | **First settles** (either way) | First settles as a rejection | Timeouts — though `AbortController` is better |

  The trap with `Promise.all`: a rejection means you stop _waiting_, but the other promises **keep running** — they aren't cancelled. If they have side effects, you now have work happening that nobody is tracking. That's a genuinely good detail to raise.

**Cancellation with `AbortController`** — the modern answer, and it works with `fetch`, `fs` promises, and anything that accepts a signal:

```ts
export async function fetchWithTimeout(url: string, ms = 3_000): Promise<Response> {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(new Error(`timeout after ${ms}ms`)), ms);
  try {
    return await fetch(url, { signal: ac.signal });
  } finally {
    clearTimeout(t);   // without this, the timer keeps the loop alive
  }
}
```

  Why this beats `Promise.race` with a timeout promise: `race` leaves the original request running and its socket open — you've stopped waiting but you haven't stopped the work, so under load you leak connections. `AbortController` actually cancels.

**Async iterators** are the right tool for streaming a paginated API or a queue without loading everything into memory:

```ts
async function* allReadings(machineId: string) {
  let cursor: string | undefined;
  do {
    const page = await readingsForMachine(machineId, from, to, 100, cursor);
    yield* page.items;
    cursor = page.cursor;
  } while (cursor);
}

for await (const reading of allReadings('m-123')) {
  // constant memory regardless of total size; backpressure is natural
}
```

</details>

---

## 6.4 Streams & backpressure

**Q🔴 What is backpressure and how do streams handle it?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Backpressure is what happens when a producer is faster than a consumer. Without it, data piles up in memory until the process dies. Node streams handle it with the **`highWaterMark`** buffer and the return value of `write()`: when `writable.write()` returns `false`, the buffer is full and the producer should stop and wait for the `'drain'` event. `pipe()` and — better — `pipeline()` do this for you automatically, which is the main reason to use them rather than wiring `data` events by hand.
- **Deep dive:** Four stream types: **Readable** (source), **Writable** (sink), **Duplex** (both, e.g. a TCP socket), **Transform** (a Duplex where output is derived from input, e.g. gzip). Always use **`pipeline()`** rather than `.pipe()`: `pipe()` does **not** forward errors or clean up the other streams when one fails, so a failed pipe leaks file descriptors and sockets. `stream/promises`'s `pipeline` returns a promise, propagates errors, and destroys every stream in the chain on failure.
- **Trap / red flag:** Reading a whole file or S3 object into a Buffer with `await response.Body.transformToByteArray()` "because it's simpler". That works until someone uploads a 3 GB file and the Lambda OOMs.
- **My hook:** UTEC/Vkonnect data-sync scripts — migrating MySQL/MongoDB data into OpenSearch is exactly a bounded-memory streaming problem: read in pages, transform, bulk-write, never hold the dataset.

</details>

**Code — process a multi-GB S3 object in a Lambda with bounded memory:**

```ts
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';
import { createInterface } from 'node:readline';
import { createGunzip } from 'node:zlib';
import type { Readable } from 'node:stream';

const s3 = new S3Client({});

export const handler = async (event: { bucket: string; key: string }) => {
  const res = await s3.send(new GetObjectCommand({ Bucket: event.bucket, Key: event.key }));
  const body = res.Body as Readable;   // a Node Readable in the Node runtime

  let processed = 0;
  const batch: unknown[] = [];

  // Transform in constant memory: never materialise the whole object.
  const toRecords = new Transform({
    objectMode: true,
    async transform(line: string, _enc, cb) {
      try {
        batch.push(JSON.parse(line));
        if (batch.length >= 500) {
          await flush(batch.splice(0, batch.length));   // backpressure: we await here
        }
        processed++;
        cb();
      } catch (err) { cb(err as Error); }
    },
    async flush(cb) {
      try { if (batch.length) await flush(batch); cb(); } catch (e) { cb(e as Error); }
    },
  });

  // pipeline(): propagates errors AND destroys every stream on failure. .pipe() does neither.
  await pipeline(
    body,
    createGunzip(),
    // readline turns bytes into lines without buffering the file
    async function* (source) { for await (const line of createInterface({ input: source as any })) yield line; },
    toRecords,
    async function* (source) { for await (const _ of source) { /* sink */ } },
  );

  return { processed };
};

async function flush(records: unknown[]): Promise<void> {
  // BatchWriteItem (25/request) or an OpenSearch bulk request. Check per-item errors (§4.9).
}
```

**The two things an interviewer looks for here:** `pipeline` instead of `pipe`, and the fact that you `await` inside the transform so the upstream is actually throttled.

---

## 6.5 Errors, memory & performance

**Q🔴 Operational vs programmer errors — and what do you do with each?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Operational errors** are expected failures of a correctly-written program: a network timeout, a 429 from a downstream, a validation failure, a record not found. You handle them — retry, return a 4xx/5xx, fail the message to a DLQ. **Programmer errors** are bugs: reading a property of undefined, passing the wrong type. You do _not_ handle them — you let the process crash and restart, because the process is in an unknown state and continuing risks corrupting data.
- **Deep dive:** The practical shape: a custom error hierarchy (`AppError` with `isOperational`, `statusCode`, `code`) so an error-handling middleware can map operational errors to responses and let everything else bubble. Then at the process level: `process.on('uncaughtException')` and `process.on('unhandledRejection')` **log and exit**, not "log and continue" — the whole point is that you can't trust the process any more. In a container, the orchestrator restarts it; in Lambda, the environment is replaced.
- **Graceful shutdown** (the §4.8 Q72 counterpart):

```ts
let shuttingDown = false;
async function shutdown(signal: string, server: import('node:http').Server) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(JSON.stringify({ msg: 'shutdown_start', signal }));
  healthy = false;                          // fail readiness FIRST so the LB stops sending traffic
  server.close(async () => {                // stop accepting, finish in-flight
    try { await Promise.all([db.end(), redis.quit()]); } finally { process.exit(0); }
  });
  // Don't hang forever if a connection won't close.
  setTimeout(() => process.exit(1), 25_000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM', server));
process.on('SIGINT',  () => shutdown('SIGINT', server));
```

- **Trap / red flag:** `process.on('uncaughtException', () => {})` to "keep the service up". That's how you get a service that's alive and silently wrong.
- **My hook:** UTEC — handling MySQL "server has gone away" is a textbook operational error: expected, retryable, handled with reconnect.

</details>

**Q🟠 How do you find a memory leak in Node?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Confirm it's actually a leak — RSS growing monotonically across restarts-free hours, not just growing to a plateau, since V8 will happily grow the heap until GC pressure makes it collect. Then take **heap snapshots** at two points under steady load and diff them: the objects whose retained size grew are the leak, and the retainer path tells you what's holding them. `--inspect` with Chrome DevTools, or `v8.writeHeapSnapshot()` from inside the process.
- **Deep dive:** The leak patterns I look for first, because they cover most real cases: (1) **module-scope collections that only grow** — a `Map` used as a cache with no eviction, which in Lambda is especially nasty because the environment persists; (2) **event listeners added per request** and never removed (the "MaxListenersExceededWarning" is the early warning); (3) **closures capturing large objects** — a callback that closes over a whole request body and is stored in a long-lived timer or queue; (4) **un-cleared `setInterval`**; (5) **streams not destroyed** on error, holding buffers and sockets. V8 basics worth knowing: generational GC with a small **new space** (scavenger, cheap, frequent) and a large **old space** (mark-sweep-compact, expensive); objects surviving two scavenges are promoted. So a leak is really "objects being promoted to old space and never becoming unreachable".
- **Likely follow-ups:** _"Profiling CPU?"_ — `node --cpu-prof` produces a `.cpuprofile` you load in DevTools; `clinic doctor`/`clinic flame` gives a guided diagnosis and a flame graph. In Lambda, the equivalent is looking at `@duration` distribution and `@maxMemoryUsed`.
- **Trap / red flag:** "We restart the pods nightly." That's a mitigation, not a diagnosis — say it as a stopgap, never as the answer.
- **My hook:** `[Fill in: any real memory issue you debugged. If none, say so and describe the method — that's honest and still demonstrates competence.]`

</details>

---

## 6.6 Node on Lambda

**The condensed version of §4.2 Q20, from the Node side:**

| Concern | Answer |
|---|---|
| **What survives** | Everything at module scope: SDK clients, connections, caches. Nothing in flight — the environment freezes |
| **SDK client reuse** | Construct once at module scope. Per-invocation construction re-does credential resolution and TLS |
| **Keep-alive** | SDK v3's Node HTTP handler keeps connections alive by default; `AWS_NODEJS_CONNECTION_REUSE_ENABLED` was the **v2** fix 📌 |
| **Bundling** | **esbuild** — one minified file. Biggest single cold-start lever for Node |
| **ESM vs CJS** | ESM works on modern runtimes and enables **top-level `await`** for init (fetching config before the first invocation, cleanly). Check that your dependencies and bundler config agree — mixed ESM/CJS is where the build breaks |
| **Top-level await** | Great for init; remember it runs during **INIT**, which gets a CPU boost but also counts toward init duration |
| **Handler style** | `async` handlers. With callback-style handlers you may need `context.callbackWaitsForEmptyEventLoop = false` to stop the invocation hanging on a pending timer |
| **Don't** | `console.log(JSON.stringify(event))` on a high-volume function — that's a CloudWatch Logs bill and a PII leak |

---

## 6.7 API design

**Q🔴 How do you design a REST API that won't embarrass you in two years?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Resources as nouns with plural collections, HTTP verbs doing what they say, status codes used honestly, **cursor pagination** everywhere, filtering and sorting via query parameters with server-side caps, explicit versioning, **idempotency keys** on unsafe operations, `ETag`/`If-None-Match` for conditional requests, and errors in a consistent machine-readable shape — **RFC 9457 problem details** (`application/problem+json`) rather than everyone inventing their own error envelope.
- **Deep dive:**

| Decision | My answer | Why |
|---|---|---|
| Pagination | **Cursor** (opaque, base64) | Offset is O(n), duplicates/skips rows when data shifts, and doesn't map to DynamoDB at all |
| Versioning | Path (`/v1`) for partner APIs | Visible, cacheable, easy to route. Header versioning is more "correct" and harder for integrators |
| Errors | RFC 9457: `type`, `title`, `status`, `detail`, `instance` + a stable `code` | Clients can branch on `code` without parsing prose |
| Idempotency | `Idempotency-Key` header on POST | §5.6 B |
| Partial update | `PATCH` with a well-defined semantic (merge-patch), documented | "PATCH with whatever the client sends" becomes ambiguous fast |
| Bulk | A dedicated bulk endpoint returning **per-item results**, not all-or-nothing | Otherwise clients loop and you get N× the traffic |
| Status codes | 201 + `Location` on create; **202** for accepted-async; 409 for conflict; 422 for semantically invalid; **429 with `Retry-After`** | Each means something specific to a well-written client |

- **Trap / red flag:** Returning `200 {"success": false}`. It breaks every retry, alerting and caching mechanism that reads status codes.
- **My hook:** UTEC APIs + the VAPT pass — validation on every endpoint, consistent error handling, rate limiting. That's the security-and-design combination this question is really asking about.

</details>

**Q🔴 GraphQL: what's the N+1 problem and how do you protect a public GraphQL API?**
<details>
<summary>Answer</summary>

- **30-sec answer:** N+1 happens because resolvers run per field per object: a query for 100 machines each with their dealer fires 1 query for machines and then 100 for dealers. **DataLoader** fixes it by batching and deduplicating within a request tick — the 100 dealer resolvers become one batched lookup. Protecting a public GraphQL API needs more: **query depth limits**, **complexity/cost analysis** rejecting expensive queries before execution, **persisted queries** so only known queries are accepted, and **per-resolver authorization** because every nested field is its own access path.
- **Deep dive:** DataLoader works by collecting keys requested during the current microtask tick and calling your batch function once — which is a neat, concrete application of §6.1's microtask model, and saying that connection is a nice touch. On caching: GraphQL is harder to cache than REST because every query is a POST to one URL with a different body, so HTTP caching doesn't apply; you cache at the **resolver/data-source** level or use persisted queries with GET so the CDN can cache by query ID. On pagination, use the **cursor connection** pattern (`edges`/`node`/`pageInfo`) — it's verbose and it's the convention every GraphQL client expects.
- **Likely follow-ups:**
  - _"When would you not use GraphQL?"_ — A public partner API where you can't control the client (§5.5), or a simple CRUD service where the flexibility buys nothing and costs you a resolver layer.
  - _"Errors in GraphQL?"_ — A 200 with an `errors` array is the default, which fights with every HTTP-level tool you own. Either adopt it consistently or use typed error results in the schema — but decide, don't drift.
- **Trap / red flag:** Claiming GraphQL removes over-fetching without mentioning that it _adds_ the ability for a client to demand something ruinously expensive.
- **My hook:** ✅ **P&G Olay** — the BigCommerce → Shopify migration moved the data layer to Shopify's GraphQL API. You've dealt with GraphQL as a _client_: pagination cursors, rate limits (Shopify's cost-based throttling is a real-world complexity limiter — a great concrete example), and over-fetching.

</details>

---

## 6.8 Frameworks & structure

**Q🟠 Express vs Fastify vs NestJS.**
<details>
<summary>Answer</summary>

| | Express | Fastify | NestJS |
|---|---|---|---|
| Style | Minimal, middleware chain | Minimal, plugin/encapsulation model | Opinionated, decorators, DI, modules |
| Performance | Baseline | Faster (schema-based serialisation is the big win) | Depends on the underlying adapter (Express or Fastify) |
| Validation | Bring your own | **JSON Schema built in** | class-validator / pipes |
| TypeScript | Adequate | Good | **Excellent, it's TS-first** |
| Best for | Small services, familiarity, huge ecosystem | Performance-sensitive APIs | Large codebases, multiple teams, enforced structure |

- **My position:** Express for small services and Lambda handlers where I mostly don't want a framework at all; **Fastify** for a container-hosted API where throughput matters and I value the built-in schema validation (which also generates the OpenAPI doc); **NestJS** when the team is large enough that enforced structure is worth the ceremony — and I'd be honest that its learning curve and magic are a real cost for a small team.
- **Middleware order matters and it's a common bug:** request ID → logger → security headers (helmet) → CORS → body parser → rate limiter → auth → routes → 404 → **error handler last**. Error handlers registered before routes never fire; body parsers after routes mean `req.body` is undefined.
- **Structure:** layered (routes → services → repositories) with the repository behind an interface, so tests substitute a fake and swapping DynamoDB for something else doesn't touch business logic. Config validated at startup with zod so a missing environment variable fails fast at boot rather than at 3 a.m. on an uncommon code path — that's 12-factor's "config in the environment", done properly.

</details>

---

## 6.9 Security in Node

**Q🔴 What does hardening a Node API actually involve? (the VAPT answer)**
<details>
<summary>Answer</summary>

- **30-sec answer:** I've been through this under an external pentest, so I'd answer from the findings rather than from a checklist. The classes that came up: **injection** (fixed with parameterised queries everywhere, no string-built SQL), **missing input validation** (a schema validation layer on every endpoint — nothing reaches a handler unvalidated), **missing security headers and loose CORS** (helmet, CSP, an origin allow-list, secure cookie flags), **no rate limiting**, and **vulnerable dependencies** (`npm audit` gated in CI). We cleared the audit with zero critical and zero high findings.
- **Deep dive — the Node-specific things beyond the OWASP list:**

| Risk | What it is | Defence |
|---|---|---|
| **JWT pitfalls** | `alg: none`, algorithm confusion (HS256 verified with an RSA public key), no expiry check, decode-vs-verify | Pin the algorithm explicitly, verify with JWKS, check `iss`/`aud`/`exp`, never `jwt.decode` for auth |
| **Prototype pollution** | `JSON.parse` of `{"__proto__": {...}}` merged into an object poisons `Object.prototype` globally | Never deep-merge untrusted input; `Object.create(null)` for maps; schema validation that strips unknown keys |
| **ReDoS** | A regex with catastrophic backtracking on attacker-supplied input hangs the **whole event loop** | Avoid nested quantifiers; bound input length; test regexes against pathological inputs |
| **SSRF** | User-supplied URL fetched server-side reaches internal services or the metadata endpoint | Allow-list destinations, resolve and check the IP (block link-local, private ranges), enforce IMDSv2, restrict egress |
| **Supply chain** | A dependency (or a transitive one) ships malicious code | Lockfiles committed, `npm ci` in CI, `npm audit`/Dependabot, minimise dependencies, review new ones |
| **Secrets in logs** | Tokens and PII in `console.log(req.body)` | A redacting logger with a deny-list of field names; never log whole request bodies |

- **OAuth2/OIDC flows, briefly:** **Authorization Code + PKCE** for anything with a user — web SPA and mobile alike; the implicit flow is deprecated. **Client credentials** for machine-to-machine. Know that the **ID token** is for the client and the **access token** is for the API (§4.1 Q7).
- **My hook:** 🎯 **UTEC VAPT.** This is your strongest security answer and it's real. Lead with the process (scan → triage by severity → fix → regression-gate in CI), not just the list.

</details>

---

## 6.10 Testing

**Q🟠 What do you actually test in a Lambda handler, and how?**
<details>
<summary>Answer</summary>

- **30-sec answer:** I keep the handler thin and test the logic underneath it. The handler's job is parse → validate → call a service → shape the response, so it gets a few tests for the mapping and the error cases. The business logic is tested as plain functions with no AWS in sight. AWS interactions get tested with **`aws-sdk-client-mock`** for unit tests and **LocalStack or a real deployed stack** for integration tests — because mocks prove your code calls the SDK correctly, not that the IAM policy is right.
- **Deep dive:**

| Level | Tool | What it proves | What it can't |
|---|---|---|---|
| Unit | Jest / Vitest / `node:test` | Logic correctness | Nothing about AWS |
| Handler | Above + fixture events | Parsing, validation, error mapping | That the wiring works |
| SDK interaction | **`aws-sdk-client-mock`** | The right commands with the right params | That permissions exist |
| Integration | **LocalStack** / Testcontainers / an ephemeral deployed stack | Real service behaviour, IAM | Production scale |
| Contract | Pact or a shared schema | Consumers won't break | Runtime performance |
| Smoke (post-deploy) | Newman / supertest against a stage | The **deployed** thing works | — |

```ts
import { mockClient } from 'aws-sdk-client-mock';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

const ddbMock = mockClient(DynamoDBDocumentClient);
beforeEach(() => ddbMock.reset());

it('treats a conditional check failure as already-processed, not an error', async () => {
  const err = new Error('exists'); err.name = 'ConditionalCheckFailedException';
  ddbMock.on(PutCommand).rejects(err);

  const res = await handler(sqsEventWith(['msg-1']));

  expect(res.batchItemFailures).toEqual([]);   // NOT a failure — this is the idempotency path
});
```

- **The rule I'd state:** the test pyramid still holds, but for serverless the **integration layer is thicker than usual**, because so much of the system's behaviour lives in configuration — IAM, event source mappings, timeouts — that unit tests cannot see. Which is exactly why §4.13's post-deploy smoke test exists.
- **My hook:** ✅ **iProgrammer** — the post-deploy Postman collection is the smoke-test row of that table, running in production, emailed as sign-off.

</details>

---

## 6.11 TypeScript

**Q🟠 Which TypeScript features do you actually use in backend code?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Discriminated unions with exhaustiveness checks, `unknown` at every boundary, generics with constraints for repository interfaces, `satisfies` for config objects, and types inferred from zod schemas so validation and types cannot drift apart. `strict: true` always — `strictNullChecks` alone eliminates a whole class of production bugs.
- **Deep dive — the patterns that matter, in code:**

```ts
// 1. Discriminated union + exhaustive check. Adding a variant becomes a COMPILE error.
type Event =
  | { type: 'reading'; machineId: string; fuelPct: number }
  | { type: 'fault'; machineId: string; code: string; severity: 'LOW' | 'HIGH' }
  | { type: 'heartbeat'; machineId: string };

function handle(e: Event): string {
  switch (e.type) {
    case 'reading':   return `fuel ${e.fuelPct}`;
    case 'fault':     return `fault ${e.code}`;
    case 'heartbeat': return 'ok';
    default: {
      const _exhaustive: never = e;   // adding a new variant fails the build here
      throw new Error(`unhandled: ${JSON.stringify(_exhaustive)}`);
    }
  }
}

// 2. unknown at the boundary + a zod schema as the single source of truth.
import { z } from 'zod';
const ReadingSchema = z.object({
  machineId: z.string().min(1),
  occurredAt: z.string().datetime(),
  fuelPct: z.number().min(0).max(100),
  faultCodes: z.array(z.string()).default([]),
});
type Reading = z.infer<typeof ReadingSchema>;   // the type IS the validator

function parse(input: unknown): Reading {
  return ReadingSchema.parse(input);            // throws ZodError → 422
}

// 3. Generic repository with a constraint — swappable, testable, tenant-safe by construction.
interface Repository<T extends { id: string }> {
  get(tenantId: string, id: string): Promise<T | undefined>;
  put(tenantId: string, item: T): Promise<void>;
}
// Note: there is no overload without tenantId. That's the §5.5 rule, enforced by the compiler.

// 4. satisfies — keeps the literal types AND checks the shape.
const config = {
  region: 'us-east-1',
  retries: 3,
} satisfies { region: string; retries: number };
config.region;   // type is 'us-east-1', not string — inference preserved
```

| Feature | Why I use it |
|---|---|
| `unknown` vs `any` | `unknown` forces a check before use; `any` silently disables the compiler and spreads |
| Type guards / predicates | `function isFault(e: Event): e is Extract<Event, {type:'fault'}>` narrows cleanly |
| Utility types | `Pick`, `Omit`, `Partial`, `Readonly`, `Record` — derive DTOs from the domain type so they can't drift |
| Conditional/mapped types | Sparingly. Clever types are a maintenance cost; I use them in library code, not handlers |
| `strict` flags | `strict: true`, plus `noUncheckedIndexedAccess` — that one catches real bugs with array access |

- **Trap / red flag:** `as` casts everywhere. A cast is telling the compiler "trust me", which is exactly what you can't do at a system boundary.
- **My hook:** TypeScript is your daily language; answer from habit, not from a list.

</details>

---

<!-- nav:start -->

---

[← Previous](./15-system-design-aws-centric-part-2.md) · [Folder index](./README.md) · [Next →](./17-react.md)

<!-- nav:end -->
