---
title: Node.js Event Loop — Deep Dive
description: Notes on Node.js Event Loop — Deep Dive.
tags: [nodejs, event, loop]
level: expert
status: solid
updated: 2026-12-15
last_reviewed: 2026-09-08
next_review: 2026-09-22
---

# Node.js Event Loop — Deep Dive

> **What this file answers:** what actually happens from the moment your JavaScript executes until an asynchronous operation completes and its callback/Promise continuation runs — built as one connected mental model, not a list of isolated definitions.

> **2026-09-08 audit:** This file previously modeled the event loop as "6 callback queues checked in global priority order" and claimed timers are "checked at the START of each event loop iteration" unconditionally. Both are corrected below against current Node.js/libuv documentation — the queue model was a teaching oversimplification that breaks the moment you treat it literally, and the timer claim is genuinely outdated for Node 20+ (libuv ≥ 1.45). The worked code examples were not wrong — their _outputs_ are unchanged — only the explanations of _why_ were rewritten. See **Common Misconceptions** (§23) for the full list of what changed and why.

## Recommended Video — Watch First

[![Watch: This is how the Node.js Event Loop really works](https://img.youtube.com/vi/paI6J8my3Yw/hqdefault.jpg)](https://www.youtube.com/watch?v=paI6J8my3Yw)

**This is how the Node.js Event Loop really works** — Software Developer Diaries
**Level:** 🟡 Intermediate · **Watch:** before or right after §1–§8 · **Key topics:** `V8` · `libuv` · `call stack` · `task queue` · `microtask queue`

**Why watch:** A visual walkthrough of the same architecture this file builds section by section — V8 and the call stack, libuv handing work off, the event loop picking completions back up. Seeing it animated once makes the ASCII diagrams below click faster.
**Watch after:** §1–§8, so the terms (call stack, libuv, phases) already mean something concrete when you hear them.

---

## 0. Read in this order

1. §1 JavaScript vs. its runtime
2. §2 V8
3. §3 Browser runtime vs. Node.js runtime
4. §4 Node.js architecture (the big picture)
5. §5 libuv
6. §6 Synchronous vs. asynchronous execution
7. §7 A full async operation, step by step (`fs.readFile`)
8. §8 The event loop's phases
9. §9 `process.nextTick()` and microtasks
10. §10 The libuv thread pool
11. §11 Network I/O is not thread-pool I/O
12. §12 How Node handles thousands of concurrent requests
13. §13 Concurrency vs. parallelism
14. §14 The waiter mental model
15. §15 CPU-heavy JavaScript blocks everything
16. §16 libuv thread pool vs. Worker Threads
17. §17 The real limits of "thousands of requests"
18. §18 Detecting and fixing event-loop blocking
19. §19 `setTimeout` / `setImmediate` / `nextTick` / Promises — the comparison
20. §20 Browser vs. Node — the interview table
21. §21 Mental model summary (memorize this)
22. §22 The canonical interview answer
23. §23 Common misconceptions (what this file corrected, and why)
24. §24 Practice — predict the output
25. Interview Questions (hardest first) · Exercises · My Real-World Usage · Common Mistakes

A developer who reads §1–§12 in order should be able to correctly explain the full lifecycle of an async operation without memorizing anything. §13 onward builds the senior-interview layer on top of that.

---

## 1. JavaScript, separated from its runtime

**Avoid this sentence, even though it's everywhere:** _"JavaScript has `setTimeout`, `fetch`, and filesystem APIs built in."_ It does not. Those are **host/runtime APIs** — provided by whatever runs the JavaScript (a browser, Node.js) — not part of the ECMAScript language specification. The language spec defines syntax, types, closures, `Promise` semantics, and the execution model; it does not define I/O.

**Also avoid the absolute claim** "JavaScript is single-threaded" as a language-spec fact. The spec doesn't mandate threading at all — it's a property of how a given host chooses to run the engine. The interview-safe version:

> "In a typical Node.js process, JavaScript for one V8 isolate executes on a single main JS thread by default."

That's a statement about the _runtime's configuration_, not a law of the language — which is why Worker Threads (§16) can run genuinely parallel JavaScript inside the very same Node.js process.

**What ordinary synchronous JavaScript execution looks like:**

```js
function double(n) {
  return n * 2;
}

console.log('start');
console.log(double(21));
console.log('end');
// start
// 42
// end
```

Each statement runs to completion, in order, on the **call stack** — a LIFO structure of execution contexts — before the next one begins. Objects and closures live on the **heap**. Nothing here is asynchronous, and nothing here needs a runtime to explain — this is pure language-level execution.

---

## 2. V8 — the JavaScript engine

**V8 is the JavaScript engine** used by both Node.js and Chromium-based browsers (Chrome, Edge, Brave). An engine's job:

- **parse** JavaScript source into an AST,
- **compile/interpret** it (V8's Ignition interpreter, with TurboFan JIT-compiling hot code paths to optimized machine code),
- **execute** it on the call stack,
- own the **memory heap** (objects, closures) and run **garbage collection** over it.

```text
JavaScript source
      │
      ▼
      V8  (parse → interpret/JIT-compile → execute; owns heap + GC)
      │
      ▼
 native/machine execution
```

**V8 ≠ Node.js.** V8 only knows how to run JavaScript — it has no idea what a file, a socket, or an HTTP request is. Node.js _embeds_ V8 and bolts an entire runtime around it:

```text
         V8
        /  \
  Browser    Node.js
(+ DOM,      (+ node: APIs,
 Web APIs,    native bindings,
 rendering)   libuv)
```

Same engine, two completely different surrounding runtimes — which is exactly §3's point. (Not every browser uses V8, either: Chrome/Chromium use V8, Firefox uses SpiderMonkey, Safari uses JavaScriptCore. "Browser JavaScript" and "V8" are not synonyms.)

---

## 3. Browser runtime vs. Node.js runtime

Same language, same _kind_ of engine question, structurally different hosts:

**Browser:**

```text
JavaScript
    │
    ▼
JS engine (V8 in Chrome, SpiderMonkey in Firefox, JavaScriptCore in Safari)
    │
    ▼
Browser runtime  →  DOM, events, timers, fetch, storage, browser networking
    │
    ▼
Event loop + task queue + microtask queue  (spec'd by HTML/WHATWG, not by Node)
```

**Node.js:**

```text
JavaScript
    │
    ▼
V8
    │
    ▼
Node.js core APIs + native (C/C++) bindings  →  node:fs, node:http, node:crypto, node:zlib, process, timers
    │
    ▼
libuv  →  event loop, thread pool, cross-platform async I/O
    │
    ▼
Operating system
```

The DOM, `fetch`, and browser storage are **not JavaScript language features** — they're the browser host's contribution, the same way `node:fs` is Node's contribution. Two specifics worth stating precisely because they get asked directly:

- **`process.nextTick()` is Node-specific.** No standard browser API matches it.
- **`setImmediate()` is a Node API**, not a standard browser scheduling primitive. (A few browsers shipped non-standard partial equivalents historically; don't rely on it existing.)

**Do not treat the browser's event loop and Node's event loop as the same implementation wearing a different label.** They share the _concept_ — don't block the main thread, drain microtasks between units of work — but the browser's is spec'd by HTML/WHATWG and driven by the browser's own task-source model, while Node's is implemented by **libuv** (§5) with its own phase structure (§8). Reasoning about one by assuming it's the other is a common, avoidable mistake.

---

## 4. Node.js architecture — the big picture

Node.js is usefully modeled as four layers. (In literal implementation terms Node.js is more than "V8 + libuv" glued together — there's a substantial C++ layer, `Environment`/`Isolate` bookkeeping, and more — but this four-layer model is what you reason with, and it's what an interviewer is actually checking for.)

```text
Node.js
 │
 ├── V8                     executes JavaScript, owns the heap, runs GC
 │
 ├── Node core APIs          node:fs, node:http, node:crypto, timers, process, ...
 │
 ├── native (C/C++) bindings the glue between JS-level APIs and native code
 │
 ├── libuv                   event loop + thread pool + cross-platform async I/O
 │
 └── operating system        epoll / kqueue / IOCP, filesystem, network stack
```

Node.js is a **runtime**, not "JavaScript outside the browser" — that phrase is popular but hides the actual architecture. The rest of this file walks down through libuv, the event loop, the thread pool, and the OS, then builds back up to "how does this serve 10,000 requests."

The same four layers, as a diagram — GitHub renders this natively, no extra tooling needed:

_Figure: 4. Node.js architecture — the big picture._

```mermaid
flowchart TD
    accTitle: 4. Node.js architecture — the big picture
    accDescr: Diagram of 4. node.js architecture — the big picture.
    JS["Your JavaScript"] --> V8["V8 — executes JS, owns heap, runs GC"]
    V8 --> CoreAPI["Node core APIs — node:fs, node:http, node:crypto, timers, process"]
    CoreAPI --> Native["Native (C/C++) bindings"]
    Native --> Libuv["libuv"]
    Libuv --> EL["Event Loop"]
    Libuv --> TP["Thread Pool — 4 threads (default)"]
    Libuv --> OSIO["OS async I/O — epoll / kqueue / IOCP"]
```

This is the map for the rest of the file: §5 zooms into libuv, §8 into the Event Loop box, §10 into the Thread Pool box, §11 into OS async I/O.

---

## 5. libuv — Node's async I/O engine

**libuv is the native, cross-platform C library that provides the bulk of Node's asynchronous I/O infrastructure.** It is not three separate systems bolted together — "event loop," "thread pool," and "OS I/O" are all _facilities libuv provides and coordinates_, not independent competitors:

```text
Node.js
   │
   ▼
  libuv
   │
   ├── Event Loop           orchestrates phases, timers, callback dispatch
   ├── Thread Pool          native worker threads for select blocking operations (§10)
   └── OS async I/O         epoll/kqueue/IOCP integration for network sockets (§11)
```

libuv also supplies cross-platform abstractions for filesystem access, DNS-adjacent lookups, and process/signal handling — the point of libuv existing at all is that Node's JavaScript-facing APIs don't need a different implementation per operating system.

---

## 6. Synchronous vs. asynchronous execution

**Synchronous** — blocks the JS thread until it returns:

```js
const fs = require('node:fs');
const data = fs.readFileSync('config.json', 'utf8'); // JS thread is stuck here
console.log(data);
```

**Asynchronous** — returns immediately; the result arrives later via callback/Promise:

```js
const fs = require('node:fs');
fs.readFile('config.json', 'utf8', (err, data) => {
  console.log(data); // runs later, when the file is ready
});
console.log('this logs first');
```

**One thing not to say:** _"every async operation gets its own thread."_ It does not. Some async operations use libuv's thread pool (§10); most network-facing async operations use OS-level readiness notification and no dedicated thread at all (§11). Which mechanism an operation uses is decided by what the operation _is_, not by the fact that it's async.

---

## 7. A full async operation, step by step — `fs.readFile`

```js
console.log('Start');

fs.readFile('file.txt', (err, data) => {
  console.log('File data');
});

console.log('End');
```

```text
   JavaScript (V8, main JS thread)
        │
        │  fs.readFile('file.txt', cb) is called
        ▼
   Node core API (node:fs)
        │
        ▼
   native binding
        │
        ▼
   libuv  →  queues the read onto the thread pool (fs is thread-pool-backed, §10)
        │
        │  ... main JS thread is FREE here — it does not wait ...
        │
        ▼
   worker thread performs the actual file read
        │
        ▼
   completion is handed back to libuv
        │
        ▼
   event loop places the completion in the appropriate phase's queue,
   and invokes it when that phase is reached and the call stack is empty
        │
        ▼
   V8 executes cb(err, data) on the main JS thread
```

The same flow, as a diagram — the gap in the middle is the important part, not decoration: that's where the main JS thread is free to do other work.

_Figure: 7. A full async operation, step by step — fs.readFile._

```mermaid
flowchart TD
    accTitle: 7. A full async operation, step by step — fs.readFile
    accDescr: Diagram of 7. a full async operation, step by step — fs.readfile.
    A["JS: fs.readFile('file.txt', cb)"] --> B["Node core API — node:fs"]
    B --> C["Native binding"]
    C --> D["libuv queues the read onto the Thread Pool"]
    D -.->|"main JS thread is FREE here — it does not wait"| E["Worker thread performs the actual file read"]
    E --> F["Completion handed back to libuv"]
    F --> G["Event Loop places the completion in the right phase's queue"]
    G --> H["V8 executes cb(err, data) on the main JS thread"]
```

Walking the same example against the call stack directly:

```text
1. console.log('Start')      → call stack → executes → popped        → prints "Start"
2. fs.readFile(...)          → call stack → recognized as async
                                → handed to libuv/thread pool → popped off immediately
                                (the file read now proceeds in the background)
3. console.log('End')        → call stack → executes → popped        → prints "End"
4. Call stack is now EMPTY. Synchronous script execution is done.
5. (later) file read finishes → libuv schedules the callback for the appropriate phase
6. Event loop: call stack empty → moves callback onto the call stack
7. cb(err, data) executes    → prints "File data"
```

`Start`, `End`, `File data` — in that order, always, regardless of how fast or slow the disk is, because the callback can only run once the synchronous script has finished and the call stack is empty. **This is the one idea underneath every "what does this log" event-loop question**: synchronous code always finishes first; async continuations are scheduled, never immediate.

(Real filesystem behavior varies slightly by OS and by exactly which syscall libuv uses underneath — that detail almost never matters at the level this file operates at, and claiming identical behavior across every platform/filesystem would overstate what's true.)

---

## 8. The event loop's phases

The event loop is best understood as **an orchestrator of readiness and completion**, not as the thing that runs your synchronous code. V8 runs your synchronous JavaScript directly, top to bottom, the moment the script starts — the event loop's job begins once that initial script finishes and something asynchronous needs to be dispatched into JS.

libuv's event loop cycles through six phases, in this fixed order, verified against Node's own documentation:

```text
   ┌───────────────────────────┐
┌─▶│          timers            │  setTimeout / setInterval callbacks whose threshold has elapsed
│  ├───────────────────────────┤
│  │     pending callbacks      │  deferred callbacks for some system operations (e.g. certain TCP errors)
│  ├───────────────────────────┤
│  │       idle, prepare        │  internal use only
│  ├───────────────────────────┤
│  │           poll             │  retrieve new I/O events; run I/O callbacks (the "wait here" phase)
│  ├───────────────────────────┤
│  │           check            │  setImmediate() callbacks
│  ├───────────────────────────┤
│  │      close callbacks       │  e.g. socket.on('close', ...)
│  └───────────────────────────┘
└────────────── loop ───────────┘
```

**Poll is the phase to understand carefully.** It does two things: it calculates how long to block waiting for I/O, and it runs the I/O callbacks that are ready. If the poll queue empties out:

- if `setImmediate()` callbacks are already scheduled, the loop moves on to **check** rather than waiting;
- otherwise, it waits for new callbacks to arrive (subject to timers due to fire), then runs them.

**Timers are a threshold, not a promise.** `setTimeout(fn, 100)` means "don't run this before 100ms have elapsed" — not "run this at exactly 100ms." The actual fire time depends on what else is queued ahead of it and how long that takes.

### The part that changed: timers vs. poll, Node 20+ / libuv ≥ 1.45

Repositories, blog posts, and older diagrams (this file included, before this audit) commonly state a blanket rule: **"timers are checked at the start of every event-loop iteration."** That was true, and it is the behavior a huge amount of existing content assumes — but it stopped being the whole story starting with **libuv 1.45.0**, which Node.js 20 ships:

- **Before libuv 1.45:** timers ran _before_ the poll phase, every iteration.
- **From libuv 1.45 (Node 20+):** timers run _after_ the poll phase in each iteration.
- **Backward-compatibility carve-out:** libuv 1.45+ still runs timers once _before_ entering the loop the first time, preserving old behavior for that first pass.

The practical consequence is subtle rather than dramatic — it mainly affects the fine-grained interleaving of timers against I/O and `setImmediate()` in edge cases — but a senior interviewer who has read the current docs will notice a candidate reciting the old absolute rule. The safe, current answer:

> "Timers execute once their threshold has elapsed and the loop reaches the timers-processing point in its cycle. On current libuv (1.45+, i.e. Node 20+), that point comes after the poll phase rather than before it, with one compatibility exception on the very first loop iteration. The exact phase ordering has shifted across versions; the one thing that hasn't changed is that a timer's delay is a minimum, not a guarantee."

**What has not changed, and is safe to state unconditionally:** inside an I/O callback, `setImmediate()` reliably fires before a `setTimeout(fn, 0)` scheduled in that same callback — because from poll, the very next phase is **check** (where `setImmediate` lives), while **timers** only comes around on the _next_ full loop cycle.

```js
const fs = require('node:fs');

fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});
// Always: "immediate" then "timeout" — poll → check happens before poll → ... → timers (next cycle)
```

Outside any I/O callback (i.e. comparing `setTimeout(fn, 0)` against `setImmediate()` at the top level of your script), the order is **genuinely non-deterministic** — it depends on process startup cost and how long it takes to reach the timers phase versus the check phase for the first time. Don't memorize an order for that case; state that it's non-deterministic and explain why.

---

## 9. `process.nextTick()` and microtasks

This is the section that most often gets flattened into an inaccurate "6 queues, ranked" model. Correcting that precisely, quoting Node's own documentation:

> **`process.nextTick()` is not technically part of the event loop.** Instead, the `nextTickQueue` is processed after the current operation completes, regardless of which phase the event loop is currently in.

So `process.nextTick()` is not the "highest-priority phase" sitting alongside timers/poll/check — it isn't a phase at all. It's a Node-specific mechanism that drains **immediately after whatever JavaScript is currently running finishes**, before the event loop is allowed to proceed to its next step, no matter what that next step would have been.

**Three separate mechanisms, often confused:**

| Mechanism | What schedules it | When it runs |
|---|---|---|
| `process.nextTick(fn)` | Node-specific | Immediately after the current operation, before the event loop continues to _any_ other work — not a libuv phase |
| Promise `.then()`/`.catch()`/`.finally()`, `await` continuations | Standard JS (ECMAScript microtask queue) | At a microtask checkpoint — after the current synchronous execution completes |
| `queueMicrotask(fn)` | Standard JS/Web API, also available in Node | Same microtask queue as Promises |

In current Node.js, **the nextTick queue is fully drained, then the Promise/microtask queue is fully drained**, before execution moves on — and this whole nextTick-then-microtask drain repeats at _every_ checkpoint (after the initial script, and after every subsequent callback), not once globally.

```js
console.log('A');

process.nextTick(() => console.log('nextTick'));
Promise.resolve().then(() => console.log('promise'));
setTimeout(() => console.log('timer'), 0);

console.log('B');

// A
// B
// nextTick   ← nextTick queue drains first
// promise    ← then the Promise/microtask queue
// timer      ← then the event loop reaches the timers phase — a macrotask, a full phase later
```

Reasoning it through rather than memorizing it: `A` and `B` are synchronous, so they print immediately, in order, before anything else can run — the call stack has to empty before _any_ queued callback, micro or macro, gets a turn. Once the stack is empty, Node drains **all** of `nextTick`, then **all** of the Promise microtask queue, and only after both are fully empty does the event loop move into the timers phase to run the `setTimeout` callback.

**Starvation:** because `process.nextTick()` drains completely before the loop is allowed to proceed, calling it recursively never lets the loop reach poll — no I/O, no timers, nothing else runs, ever:

```js
// Starves the event loop — poll/timers/check never get a turn
function bad() {
  process.nextTick(bad);
}

// Yields to the event loop between calls — check phase, poll gets serviced in between
function good() {
  setImmediate(good);
}
```

Excessive `queueMicrotask`/Promise recursion has the same starvation effect on the microtask queue, for the same reason: the loop won't proceed past draining it.

### Optional Deep Dive — nextTick and the Microtask Queue

[![Watch: Node.js Tutorial - 42 - Event Loop](https://img.youtube.com/vi/L18RHG2DwwA/hqdefault.jpg)](https://www.youtube.com/watch?v=L18RHG2DwwA&t=206s)

**Node.js Tutorial - 42 - Event Loop** — Codevolution
**Level:** 🟢 Beginner–🟡 Intermediate · **Watch after:** this section (§9) · **Key topics:** `process.nextTick` · `microtask queue` · `execution order`

**Why watch:** Part 42 of Codevolution's long-running Node series, timestamped to skip past the introductory setup and land where it works through nextTick-vs-microtask execution order with its own traced examples — a second worked walkthrough alongside this file's own trace above.
**⚠️ Note on the timestamp:** the `t=206s` mark was supplied as a meaningful entry point into this specific explanation; the exact on-screen content at that second could not be independently transcript-verified, so treat it as "start roughly here," not a citation of an exact claim.

---

## 10. The libuv thread pool

**Defined separately from the event loop, on purpose:** the thread pool is a fixed set of native OS worker threads that libuv uses for operations that are either blocking at the OS level (with no non-blocking syscall available) or genuinely CPU-intensive at the native-code level.

- **Default size: 4 threads.**
- **Max: 1024** (raised from 128 in libuv 1.30.0).
- Configured via the `UV_THREADPOOL_SIZE` environment variable, and it **must be set before the pool initializes** — in practice, at process startup:

  ```bash
  UV_THREADPOOL_SIZE=8 node app.js
  ```

  Setting `process.env.UV_THREADPOOL_SIZE = 8` from inside a running script is unreliable and easy to get wrong, because the pool may already be sized by the time your code runs (any thread-pool-backed call before that line locks it in). Treat this as a startup-time deployment setting, not something to tune dynamically mid-process. Don't reach for a larger pool reflexively either — more threads means more OS-level memory and scheduling overhead, and the right fix for saturation is often to move genuinely CPU-heavy work to Worker Threads (§16) instead of just widening this pool.

**What actually uses it** (per Node's own guidance, not folklore):

- **All `node:fs` async APIs** (`readFile`, `writeFile`, `stat`, …) — except synchronous variants and `fs.FSWatcher`.
- **`dns.lookup()`** and **`dns.lookupService()`** — these call the OS's `getaddrinfo`/`getnameinfo`, which is blocking, so libuv routes it through the pool.
- **Select `node:crypto` operations** — `pbkdf2`, `scrypt`, `randomBytes`, `randomFill`, `generateKeyPair` — the CPU-intensive ones.
- **`node:zlib`** compression/decompression (async variants).
- Anything a native addon explicitly queues onto the pool via libuv's work-queuing API.

**What does _not_ use it — and this is the distinction interviewers actually probe:** `dns.resolve()` and the other `dns.resolve*()` variants go through **c-ares**, a library that does its own async DNS resolution over the network without touching the thread pool at all. `dns.lookup()` and `dns.resolve()` sound like the same thing and behave completely differently under load — that's a genuinely good interview answer, not a technicality.

```js
// Demonstrates saturation: 4 threads free by default, a 5th job queues and waits
const crypto = require('node:crypto');
const start = Date.now();

for (let i = 0; i < 5; i++) {
  crypto.pbkdf2('secret', 'salt', 100_000, 64, 'sha512', () => {
    console.log(`job ${i}: ${Date.now() - start}ms`);
  });
}
// The first 4 finish at roughly the same time.
// The 5th waits for one of the 4 threads to free up, then runs — noticeably later.
```

---

## 11. Network I/O is not thread-pool I/O

This is the single most consequential correction to internalize, because it's the reasoning underneath "how does Node serve 10,000 connections":

**An ordinary HTTP or database socket does not occupy a libuv worker thread while it waits.** Network sockets are handled by the event loop talking directly to OS-level readiness-notification mechanisms — not by handing each connection to a thread pool worker to babysit.

```text
10,000 open sockets
        │
        ▼
  Operating System
        │
        ▼
 epoll (Linux) / kqueue (macOS, BSD) / IOCP (Windows)
        │        ← platform-specific implementations of the SAME architectural idea:
        │           "tell me which of these many sockets is ready, without me polling each one"
        ▼
 libuv's event-loop integration with that OS mechanism
        │
        ▼
  a socket becomes readable/writable
        │
        ▼
  Node schedules the corresponding callback
        │
        ▼
  V8 executes that (small) piece of JavaScript on the main JS thread
```

As a diagram — deliberately drawn to fork at the top, because the wrong version of this diagram (every async operation flowing through one box labeled "Thread Pool") is the single most common Node misconception this file corrects:

_Figure: 11. Network I/O is not thread-pool I/O._

```mermaid
flowchart TD
    accTitle: 11. Network I/O is not thread-pool I/O
    accDescr: Diagram of 11. network i/o is not thread-pool i/o.
    A["Async operation requested"] --> B{"What kind of operation?"}
    B -->|"network: HTTP, DB sockets, dns.resolve*()"| C["OS async I/O — epoll / kqueue / IOCP"]
    B -->|"fs, select crypto, zlib, dns.lookup()"| D["libuv Thread Pool — 4 threads default"]
    C --> E["Completion / readiness"]
    D --> E
    E --> F["Event Loop schedules the callback"]
    F --> G["V8 executes the JavaScript"]
```

10,000 open sockets all take the **left** branch — none of them occupy a Thread Pool worker while waiting.

epoll, kqueue, and IOCP are not the same mechanism wearing different names — they have real implementation differences (readiness-based vs. completion-based, for one: IOCP is fundamentally a completion-notification model, while epoll/kqueue are readiness-notification models) — but they serve the identical architectural role here: let one thread monitor thousands of file descriptors/handles cheaply, instead of dedicating a thread per connection.

This is why §10's thread pool (4 threads by default) has nothing to do with how many concurrent sockets Node can hold open — those two numbers answer completely different questions.

---

## 12. How Node handles thousands of concurrent requests

**What Node does _not_ do:**

```text
Request 1  →  Thread 1
Request 2  →  Thread 2
...
Request 10,000  →  Thread 10,000        ✗ NOT THIS
```

**What it actually does — one thread, many sockets, work processed as it becomes ready:**

```text
Clients
   │
   many open sockets
   ▼
Operating System  (epoll/kqueue/IOCP tracks readiness for all of them — §11)
   ▼
libuv / event loop
   ▼
a socket is ready  →  Node invokes the handler  →  V8 runs a small burst of JS
   ▼
that handler starts an I/O operation (DB query, downstream API call, ...) and returns/suspends
   ▼
main JS thread is now free — it services whatever ELSE is ready
   ▼
(later) that I/O completes  →  continuation becomes eligible  →  V8 runs it  →  response sent
```

Walking a realistic handler through this model:

```js
app.get('/users/:id', async (req, res) => {
  const user = await db.getUser(req.params.id);
  res.json(user);
});
```

1. The socket for this request becomes ready; Node invokes the route handler.
2. V8 executes the synchronous JS up to the `await` — parsing params, calling `db.getUser`.
3. `db.getUser` issues a query and returns a pending Promise; the underlying DB driver's socket I/O is, itself, event-driven the same way (§11) — it does not block a thread either.
4. Execution hits `await`; **this async function's continuation is suspended** and control returns to the event loop. Nothing about the process is blocked by this suspension.
5. The main JS thread is now free to run other ready callbacks — other requests' handlers, other continuations, timers, whatever else is due.
6. Later, the database socket becomes readable; the driver's internal callback fires, resolving the Promise `db.getUser` returned.
7. The resolution schedules this function's continuation as a microtask.
8. At the next microtask checkpoint, V8 resumes this function exactly where it left off, executes `res.json(user)`, and the response goes out.

**The line to say out loud, because it's the one most candidates get slightly wrong under pressure:**

> `await` pauses that async function's continuation; it does not block the entire Node.js process while genuinely asynchronous I/O is pending.

Nothing about steps 3–7 required a dedicated OS thread per request. That's the entire mechanism, and it's why one event-loop thread can plausibly juggle thousands of in-flight requests — as long as the JS executed at each step stays short (§15, §17).

---

## 13. Concurrency vs. parallelism

Two words that get used interchangeably and shouldn't be:

- **Concurrency:** many operations are _in progress_ during overlapping time windows. Nothing says they're executing at the same literal instant.
- **Parallelism:** multiple computations are executing at the _same instant_, on multiple actual processing resources (cores, threads).

**Node's main-thread execution model achieves enormous I/O _concurrency_ without JavaScript executing in _parallel_.** Picture four requests in flight, each waiting on a different external resource, with short JS bursts interleaved between the waits:

```text
Request A: [JS]──wait on DB──────────────────[JS: respond]
Request B:      [JS]──wait on external API──────────[JS: respond]
Request C:            [JS]──wait on Redis──[JS: respond]
Request D: [JS]──wait on DB──────────────────────────────[JS: respond]

time ─────────────────────────────────────────────────────────▶
```

All four are concurrently in flight. At any single instant, at most one of those `[JS]` bracket segments is actually executing on the main thread — that part is _not_ parallel.

**This is also where `Promise.all()` gets mis-described.** [`02-async-patterns.md`](./02-async-patterns.md) uses it correctly in practice, but the label "parallel execution" attached to it is worth being precise about:

> `Promise.all()` aggregates already-started Promises and lets independently-initiated asynchronous operations be in flight _concurrently_. It does not, by itself, create threads, and it does not guarantee that any JavaScript runs in parallel — the operations it aggregates may themselves be I/O (genuinely concurrent, not parallel) or CPU work (which stays serial on the main thread unless explicitly offloaded, §16).

Worker Threads (§16) are the mechanism that gets you actual parallel JavaScript execution inside a Node process. Ordinary async/await and Promise combinators get you concurrency, not parallelism — and for I/O-bound work, concurrency is the thing that was ever needed.

---

## 14. The waiter mental model

Useful for building first intuition — **explicitly a mental model, not an implementation detail**:

| Restaurant | Node.js |
|---|---|
| Customer | HTTP request |
| Waiter | main JS thread |
| Waiter taking an order, doing math, writing a ticket | V8 executing your JavaScript |
| The order/ticket system deciding who gets served next | event-loop scheduling |
| The restaurant's whole operation (kitchen, tickets, tables) | Node.js + libuv + the runtime |
| A kitchen station handling one dish | a libuv thread-pool worker (§10) |
| An outside supplier, delivery, or another restaurant's kitchen | a database, an external API, the OS network stack |
| "Order 14 is ready" | I/O completion/readiness |
| Bringing the finished plate to the table | the callback/Promise continuation actually running |

**Core idea:** Node is one extremely fast waiter serving many tables, who never stands at one table waiting for food to cook — they take the next order while the kitchen works.

**The correction worth making explicitly, because the analogy is often oversold:** the waiter does real work too, not just delegation. The main JS thread parses requests, validates input, runs business logic, transforms data, serializes JSON responses, and executes every callback and continuation — none of that is handed off to anyone. The analogy fails if you extend it to "the waiter never does anything" — a more honest one-liner:

> One very fast waiter, lots of orders in flight — don't make the waiter cook a three-hour meal (§15).

---

## 15. CPU-heavy JavaScript blocks everything

Node **can** execute CPU-heavy JavaScript — nothing stops you from writing a huge loop in a request handler. The problem is what it costs everyone else:

```js
app.get('/heavy', (req, res) => {
  let result = 0;
  for (let i = 0; i < 20_000_000_000; i++) {
    result += i;
  }
  res.json({ result });
});
```

```text
Request 1 (/heavy)  →  huge synchronous CPU loop, occupies the only JS thread
Request 2           →  waiting — the thread is busy running Request 1's loop
Request 3           →  waiting
Request 4           →  waiting
```

**Critical misconception to close off:** libuv does **not** inspect your JavaScript and decide to move a hot loop onto its thread pool. Nothing does that automatically. The thread pool only runs the _specific native operations_ listed in §10 — arbitrary application JavaScript never lands there unless you explicitly move it, via Worker Threads (§16).

---

## 16. libuv thread pool vs. Worker Threads

Two different mechanisms, solving two different problems — conflating them is one of the most common mistakes in this area:

| | Main JS thread / event loop | libuv thread pool | `node:worker_threads` |
|---|---|---|---|
| Runs your application JS | Yes | No | Yes — in its own V8 isolate |
| Primary purpose | Orchestrate callbacks + run your JS | Offload select native, blocking/CPU-bound operations (§10) | Run **your** CPU-heavy JS in parallel |
| Created automatically by the runtime | Yes | Yes (on first use) | No — the application creates and manages them |
| Default size | one main JS thread per isolate | 4 | application-defined |
| Good fit for networking | event-driven handling, via OS mechanisms (§11) | not used for ordinary sockets | not normally used for this either |
| Good fit for CPU-heavy JS | no — it blocks this thread (§15) | no — it only runs the specific native ops in §10, not arbitrary JS | yes — this is what it's for |
| Executes JS in parallel with the main thread | — | no (native code only, not JS) | yes |
| Shares memory with the main thread | — | n/a | can, via `SharedArrayBuffer` + `Atomics`, or `MessagePort` transfer |

[`03-NodeJS/03-streams-workers.md`](./03-streams-workers.md) has the working implementation — worker pool pattern, `SharedArrayBuffer`, message passing — and is the canonical home for that code; this table exists to make sure the _conceptual_ distinction from the libuv thread pool is unambiguous before you go read the implementation.

Briefly, and only to place them on the map without turning this into a scaling chapter (that material lives in [`07-System-Design/02-queues-scaling-observability.md`](../07-System-Design/02-queues-scaling-observability.md)):

- **Worker Threads** — parallel JS inside one process, for CPU-bound work.
- **Child processes** — separate OS processes, separate memory, used for isolating unrelated workloads or running non-Node programs.
- **Cluster** — multiple Node _processes_ sharing one listening port, for scaling a server across CPU cores (implemented in [`03-NodeJS/03-streams-workers.md`](./03-streams-workers.md)).
- **Horizontal scaling** — multiple machines/containers behind a load balancer — a deployment/infrastructure concern, not a runtime one.

---

## 17. The real limits of "thousands of requests"

**Resist marketing language.** "Node can handle millions of requests" is not an unconditional performance guarantee — it's a statement about _architecture_, and the architecture only buys you cheap I/O concurrency. Actual capacity in production depends on all of:

CPU · memory · OS file-descriptor/socket limits · event-loop latency per callback · the size/complexity of the JS each callback runs · database connection-pool size · downstream DB/cache capacity · external service latency · libuv thread-pool saturation (§10) · network bandwidth · TLS/crypto cost per connection · response payload size · GC pressure · application architecture · load-balancing strategy · the number of processes/containers actually running.

"10,000 concurrent connections" is a well-known **conceptual interview number** illustrating that Node doesn't need 10,000 threads to hold 10,000 sockets open — it is not a benchmark result for any particular application, and treating it as one in an interview answer is a tell that the concept wasn't fully absorbed.

---

## 18. Detecting and fixing event-loop blocking

**What blocks it** (all of these occupy the one JS thread synchronously, denying every other ready callback a turn — including other requests):

```js
// Giant synchronous loop
function blockingWork() {
  const start = Date.now();
  while (Date.now() - start < 5000) {} // 5 seconds, nobody else runs
}

// Synchronous filesystem calls
fs.readFileSync('huge-file.csv'); // blocks until the whole read completes

// Synchronous crypto
crypto.pbkdf2Sync('password', 'salt', 100_000, 64, 'sha512');

// Huge JSON parse/stringify — O(n), but n can be large enough to matter
JSON.parse(hugeString);

// Catastrophic regex backtracking (ReDoS) — nested quantifiers are the classic trigger
/^(a+)+$/.test('aaaaaaaaaaaaaaaaaa!');

// Excessive process.nextTick()/microtask recursion — starves the loop (§9)
```

The underlying idea in one sentence: **a callback running "too long" for one request denies every other ready request — and every timer, and every I/O completion — a turn on that same thread**, because there is only one main JS thread to share.

### Measuring it — `monitorEventLoopDelay`, with correct units

`perf_hooks.monitorEventLoopDelay()` is the right tool, but its `Histogram` reports **nanoseconds**, not milliseconds — a detail worth getting right, since logging raw nanosecond values with an `ms` label is a real bug, not a style choice:

```js
const { monitorEventLoopDelay } = require('node:perf_hooks');

const h = monitorEventLoopDelay({ resolution: 20 }); // resolution is in ms; readings are NOT
h.enable();

const nsToMs = (ns) => ns / 1e6;

setInterval(() => {
  console.log({
    minMs: nsToMs(h.min),
    maxMs: nsToMs(h.max),
    meanMs: nsToMs(h.mean),
    p99Ms: nsToMs(h.percentile(99)),
  });
  h.reset();
}, 5000);
```

### Fixing it

```js
// 1. Move genuinely CPU-heavy work to a Worker Thread (§16) — not the thread pool, §10/§15
const { Worker } = require('node:worker_threads');

// 2. Break a large synchronous loop into chunks, yielding between them
async function processLargeArray(items) {
  for (let i = 0; i < items.length; i++) {
    process(items[i]);
    if (i % 1000 === 0) {
      await new Promise((resolve) => setImmediate(resolve)); // yield to the event loop
    }
  }
}

// 3. Prefer async APIs over their *Sync counterparts
// BAD:  fs.readFileSync(path)
// GOOD: await fs.promises.readFile(path)
```

---

## 19. `setTimeout` / `setImmediate` / `nextTick` / Promises — the comparison

| | Scheduled by | Runs when | Notes |
|---|---|---|---|
| `setTimeout(fn, 0)` | timers phase | Once its (minimum) threshold has elapsed and the loop reaches the timers-processing point — after poll on Node 20+/libuv ≥1.45, with a first-iteration exception (§8) | "0ms" is a floor, not a promise; ordering vs. `setImmediate` at the top level is non-deterministic |
| `setImmediate(fn)` | check phase | Right after the current poll phase completes | Node-specific; deterministically fires before a same-tick `setTimeout(fn, 0)` when both are scheduled from inside an I/O callback (§8) |
| `process.nextTick(fn)` | not a libuv phase at all | Immediately after the current operation, before the loop is allowed to proceed to anything else | Node-specific; recursive use starves the loop (§9) |
| `.then()` / `.catch()` / `.finally()` / `await` continuation | ECMAScript microtask queue | At a microtask checkpoint, after current sync execution — drains after the nextTick queue | Standard JS, not Node-specific; doesn't imply a worker thread |
| `queueMicrotask(fn)` | ECMAScript microtask queue | Same queue and timing as Promises | Standard scheduling primitive |

Practice questions that force reasoning instead of memorization are in §24.

---

## 20. Browser vs. Node — the interview table

| | Browser | Node.js |
|---|---|---|
| JS engine | V8 in Chromium browsers; SpiderMonkey (Firefox), JavaScriptCore (Safari) | V8 |
| DOM | Yes | No, by default |
| Web APIs (`fetch`, DOM events, storage) | Yes | Not as a general category — Node has its own core APIs instead |
| Node core APIs (`node:fs`, `node:http`, …) | No | Yes |
| `process.nextTick()` | No | Yes |
| `setImmediate()` | Not a standard browser API | Yes |
| Filesystem access | Sandboxed, browser-specific APIs — no `node:fs` | `node:fs` |
| Event-loop spec/implementation | HTML/WHATWG task-queue model, implemented per browser | libuv-implemented phase model (§8) |
| libuv | No | Yes |
| Parallel-execution model | Web Workers | Worker Threads (§16) |

---

## 21. Mental model summary — memorize this

```text
V8                     → executes JavaScript; owns the heap; runs GC
Main JS thread         → runs your application code and every callback/continuation
Node core APIs         → the JS-facing surface (node:fs, node:http, timers, process, ...)
Native bindings        → the bridge from JS-facing APIs to native/C++ code
libuv                  → cross-platform async I/O + event-loop infrastructure (§5)
Event Loop             → orchestrates phases, readiness, completions, callback dispatch (§8)
libuv Thread Pool      → 4 native worker threads (default) for select blocking ops (§10)
OS (epoll/kqueue/IOCP) → scalable readiness notification for network sockets (§11)
Worker Threads         → separate JS execution contexts for real parallel CPU work (§16)
Browser Web APIs       → host/browser features — not JavaScript language features (§1, §3)
```

---

## 22. The canonical interview answer

**"Node.js is single-threaded. How does it handle thousands of requests?"**

> Node.js normally executes JavaScript for one isolate on a single main event-loop thread, but it does not create one thread per request. It uses event-driven, non-blocking I/O: network sockets are monitored through operating-system readiness mechanisms — epoll, kqueue, or IOCP depending on platform — exposed to Node through libuv, so thousands of connections can stay open while JavaScript only runs for the work that's currently ready. Certain operations — filesystem access, select crypto and compression work, and `dns.lookup()` specifically — go through libuv's thread pool, which defaults to 4 threads; ordinary network sockets don't use that pool at all. When an asynchronous operation completes, Node schedules the matching callback or Promise continuation, and JavaScript executes it on the main thread. That architecture is what makes Node especially effective at I/O-bound concurrency — but it means CPU-heavy synchronous JavaScript blocks that one thread and stalls every other request until it finishes, which is the real trade-off, not a footnote.

---

## 23. Common misconceptions (what this file corrected, and why)

| ❌ Misconception | ✅ Corrected version |
|---|---|
| "The event loop executes all synchronous JavaScript." | V8 executes JavaScript, directly, on the call stack. The event-loop/runtime orchestrates _asynchronous_ progress and invokes callbacks/continuations when it's their turn — it isn't the thing running your synchronous statements (§6, §8). |
| "Every async operation goes through the libuv thread pool." | Some do (§10). Network I/O generally does **not** — it uses OS readiness mechanisms directly (§11). |
| "Async means parallel." | Concurrency ≠ parallelism (§13). Async/await gets you I/O concurrency on one thread; it doesn't imply JavaScript running at the same instant on multiple threads. |
| "`await` blocks Node.js." | `await` suspends _that function's_ continuation. It does not block the process while genuinely async work is pending (§12). |
| "Node automatically moves CPU-heavy JavaScript to the thread pool." | It does not. Arbitrary JS stays on the main thread unless you explicitly move it — e.g. to Worker Threads (§15, §16). |
| "10,000 requests means 10,000 threads." | Many sockets are multiplexed by the OS via one event-driven thread (§11, §12). |
| "The libuv thread pool and Worker Threads are the same thing." | Different problems, different execution models — see the table in §16. |
| "`setTimeout(fn, 0)` runs immediately." | It schedules execution after a minimum threshold, once the loop reaches the right point in its cycle (§8, §19) — "0" is a floor, not "now." |
| "`process.nextTick()` is just the highest-priority queue among six equal ones." | It isn't a libuv phase at all — it's a distinct mechanism that drains after every operation, ahead of the entire phase cycle (§9). This file's own previous "6 queues, ranked" diagram was exactly this mistake, corrected 2026-09-08. |
| "Timers are always checked at the start of every event-loop iteration." | True before libuv 1.45; since libuv 1.45 (Node 20+), timers run _after_ poll each iteration, with a first-iteration compatibility exception (§8). |

---

## 24. Practice — predict the output

For each, predict the output **and** name the mechanism responsible before checking. Where an ordering is genuinely non-deterministic, say so instead of guessing a fixed order.

**1. Synchronous baseline**

```js
console.log('one');
function two() { console.log('two'); }
two();
console.log('three');
```

<details>
<summary>Answer</summary>

one, two, three — no async involved; the call stack simply runs to completion.

</details>

**2. Promise ordering**

```js
console.log('A');
Promise.resolve().then(() => console.log('B'));
console.log('C');
```

<details>
<summary>Answer</summary>

A, C, B — synchronous code always finishes before any microtask gets a turn (§9).

</details>

**3. `process.nextTick` vs. Promise**

```js
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
```

<details>
<summary>Answer</summary>

nextTick, promise — the nextTick queue fully drains before the Promise/microtask queue is drained (§9). Which mechanism: Node's nextTick queue is checked ahead of the standard ECMAScript microtask queue at every checkpoint.

</details>

**4. `setTimeout` and microtasks interleaved**

```js
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
console.log('sync');
```

<details>
<summary>Answer</summary>

sync, promise, timeout — sync code first, then the full microtask drain, then the loop reaches the timers phase (a full phase later than the microtask checkpoint) (§8, §9).

</details>

**5. `setImmediate` inside I/O — deterministic case**

```js
const fs = require('node:fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});
```

<details>
<summary>Answer</summary>

immediate, then timeout — always, because from poll (where the readFile callback runs) the next phase is check (setImmediate), while timers only comes around on the next full loop cycle (§8). This is the one setTimeout-vs-setImmediate ordering that IS safe to memorize.

</details>

**6. `setImmediate` vs. `setTimeout` at the top level — non-deterministic case**

```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
```

<details>
<summary>Answer</summary>

Either order is possible — this is genuinely non-deterministic at the top level of the main module, because it depends on how long process startup took relative to the timer threshold before the loop's first pass (§8). The correct interview answer states the non-determinism and explains why, rather than guessing a fixed order.

</details>

**7. Nested microtasks**

```js
Promise.resolve().then(() => {
  console.log('first');
  Promise.resolve().then(() => console.log('nested'));
});
Promise.resolve().then(() => console.log('second'));
```

<details>
<summary>Answer</summary>

first, second, nested — microtasks scheduled during the drain are appended to the SAME queue being drained, so 'second' (already queued) runs before the newly-queued 'nested' one gets its turn. Mechanism: the microtask queue is processed to exhaustion, including entries added mid-drain, in FIFO order.

</details>

**8. CPU-blocking**

```js
setTimeout(() => console.log('timer'), 0);
const start = Date.now();
while (Date.now() - start < 2000) {} // synchronous block
console.log('after loop');
```

<details>
<summary>Answer</summary>

after loop, then timer — roughly 2+ seconds late. The synchronous while-loop occupies the only JS thread; the timer's callback cannot run no matter how long ago its threshold elapsed, because the event loop can't get a turn until the call stack empties (§15, §18). Mechanism: single JS thread, no preemption.

</details>

**9. Two thread-pool jobs vs. the pool size**

```js
const crypto = require('node:crypto');
const start = Date.now();
for (let i = 0; i < 5; i++) {
  crypto.pbkdf2('x', 'y', 100_000, 64, 'sha512', () => {
    console.log(`${i}: ${Date.now() - start}ms`);
  });
}
```

<details>
<summary>Answer</summary>

The first 4 complete at roughly the same elapsed time; the 5th completes noticeably later, because it has to wait for one of the 4 default thread-pool workers to free up (§10). Mechanism: libuv thread pool, default size 4.

</details>

**10. `await` and concurrency**

```js
async function slow(id, ms) {
  await new Promise((r) => setTimeout(r, ms));
  console.log(`${id} done`);
}
slow('A', 100);
slow('B', 50);
console.log('main continues');
```

<details>
<summary>Answer</summary>

"main continues" prints immediately (§13) — calling an async function runs it synchronously up to its first `await`, then returns control; it does not block the caller. Then "B done" (50ms) before "A done" (100ms) — both timers are running concurrently, and B's threshold elapses first. Mechanism: `await` suspends only that function's continuation (§12); the two timers are independent, concurrent, not parallel, operations.

</details>

---

## Interview Questions & Answers

### Q1. Is Node.js single-threaded?

<details>
<summary>Answer</summary>

JavaScript for one isolate runs on a single main thread by default (§1). But Node.js as a _platform_ is not single-threaded end to end: libuv maintains a thread pool (4 threads by default) for select blocking operations (§10), and the OS handles network readiness outside any thread pool at all (§11). "Single-threaded" describes where your JS runs, not everything Node does on your behalf.

</details>

### Q2. What's the difference between `process.nextTick()` and `setImmediate()`?

<details>
<summary>Answer</summary>

`process.nextTick()` isn't a libuv phase — it drains immediately after the current operation, before the loop does anything else, and can starve I/O if called recursively. `setImmediate()` runs in the check phase, which comes right after poll — it's the recommended choice for "run this soon but yield to the loop" precisely because it can't starve anything the way recursive `nextTick` can (§9, §19).

</details>

### Q3. How does Node.js handle 10,000 concurrent connections?

<details>
<summary>Answer</summary>

See §22 verbatim — that's this exact question.

</details>

### Q4. What happens if a Promise is never resolved?

<details>
<summary>Answer</summary>

It stays pending in memory. If nothing holds a reference to it, it's eventually garbage collected; no error is thrown just for staying pending. Use `--unhandled-rejections` and timeouts on critical promises to catch cases that matter.

</details>

### Q5. Walk me through what happens when you call `setTimeout(cb, 0)`

<details>
<summary>Answer</summary>

1. The call executes synchronously, registering the timer with libuv, then returns immediately (§7's model, applied to timers). 2. libuv starts an internal timer (there's a minimum floor, effectively ~1ms). 3. Once the current synchronous script and the full nextTick+microtask drain finish (§9), the event loop proceeds through its phases. 4. When the loop reaches its timers-processing point and the threshold has elapsed, `cb` runs. On Node 20+/libuv ≥1.45, that point is after poll rather than before it (§8) — worth stating if asked for version-specific detail.

</details>

### Q6. Why does `process.nextTick()` run before Promise callbacks?

<details>
<summary>Answer</summary>

Because Node fully drains the nextTick queue, then fully drains the standard microtask (Promise) queue, at every checkpoint (§9) — nextTick isn't "a faster Promise," it's a separate, Node-specific queue that's checked first by design, for "run this right after the current operation" use cases distinct from standard microtask scheduling.

</details>

### Q7. Can you starve the event loop with `process.nextTick()`?

<details>
<summary>Answer</summary>

Yes — recursively calling it never lets the nextTick queue empty, so the loop never proceeds past that checkpoint into poll, timers, or check. Nothing else runs: no I/O, no timers, nothing (§9). `setImmediate()` is the fix for genuinely recursive patterns, because it yields through the check phase instead.

</details>

## Prerequisites

None — this is the repo's foundational Node.js file. Read this before `02-async-patterns.md`, `03-streams-workers.md`.

## Related

[`03-NodeJS/02-async-patterns.md`](./02-async-patterns.md) (Promise combinators build on the microtask model taught here — §9, §13) · [`03-NodeJS/03-streams-workers.md`](./03-streams-workers.md) (the working Worker Threads/Cluster implementation for the distinction introduced in §16) · [`01-JavaScript/04-mnc-frequently-asked.md`](../01-JavaScript/04-mnc-frequently-asked.md) Q22 (a condensed cram-companion restatement, consistent with this file's corrected model) · [`07-System-Design/02-queues-scaling-observability.md`](../07-System-Design/02-queues-scaling-observability.md) (horizontal scaling and Cluster sit at the edge of this file's scope — that's their canonical home) · `17-CS-Fundamentals/os/01-processes-threads.md` (❌ not yet created — the natural "how does this map to OS threads" extension, per `_meta/MASTER_ROADMAP.md` Phase 1)

## Interview Questions (hardest first)

1. Trace the exact output order for a snippet mixing `process.nextTick`, a `.then()`-nested `process.nextTick`, `queueMicrotask`, and `setTimeout(fn, 0)` — explain why nextTick queues are drained in a `do...while` around the full V8 microtask drain, not interleaved job-by-job. (Verified correct against this exact scenario in `12-Company/recro-cheq-nodejs-prep.md` during `/prep-gaps` — worth cross-checking your answer against that file's traced explanation.)
2. Why is `setTimeout(fn, 0)` vs. `setImmediate(fn)` ordering non-deterministic at the top level of the main module, but deterministic (`setImmediate` always first) inside an I/O callback? (§8 has the phase-order reasoning for both halves of this.)
3. Which Node APIs use the libuv thread pool (default size 4) and which don't — and why does `dns.lookup()` use it while `dns.resolve()` doesn't? (§10.)
4. What's the practical failure mode of 4 slow `fs.readFile` calls plus 1 `dns.lookup()` call happening concurrently?
5. Name three ways to detect that the event loop is blocked in production, without guessing from user complaints. (§18.)
6. Implement `monitorEventLoopDelay`-based alerting: what threshold, over how many consecutive checks, before you'd page someone — and in which unit are you actually comparing (§18's nanosecond correction matters here)?
7. **New:** libuv 1.45 moved timer processing to after the poll phase. Construct a scenario where that ordering change could plausibly alter observed behavior versus pre-1.45 Node, and explain why most existing code never notices (§8).
8. **New:** Explain why `Promise.all()` is not "parallel execution" in the threading sense, using a concrete example where all the aggregated operations are I/O-bound (§13).

## Exercises

1. Add an `AsyncLocalStorage` example carrying a correlation ID through an async call chain without manually passing `req`; compare directly against `03-NodeJS/05-express-design.md`'s manual middleware (the exercise this file's own `_meta/REPOSITORY_ANALYSIS.md` entry names).
2. Find or construct a second real ReDoS-vulnerable regex beyond the one given here, and explain why it backtracks exponentially.
3. Implement `monitorEventLoopDelay`-based alerting for real: fire a log line if `h.mean` (converted to ms!) exceeds a threshold for N consecutive checks.
4. **New:** Using `node:worker_threads`, move a CPU-heavy JSON-transform step out of a request handler and measure event-loop delay (§18) before and after with `monitorEventLoopDelay`. This is the fastest way to make §15/§16 stop being theoretical.

## My Real-World Usage

UTEC's 245+ Lambda architecture and the Vkonnect EC2→Lambda migration both depend on this model directly — Lambda's execution environment is a single Node event loop per invocation, and understanding blocking/backpressure here is why the notification fan-out (moved behind SQS after a blocking incident, per `10-Interview-Prep/01-stories-behavioral.md`) needed fixing in the first place. The corrected §11/§12 model (network sockets never occupy the thread pool) is also the direct justification for why API Gateway → Lambda → downstream-API fan-out scales the way it does without thread exhaustion — it's the same architecture, one layer up.

## Common Mistakes

- Assuming `setTimeout(fn, 0)` vs. `setImmediate(fn)` has one fixed order everywhere — it doesn't at the top level (§8, and `12-Company/capgemini-L2-interview-prep.md` was flagged during `/prep-analyze` for stating this as deterministic without the caveat).
- Treating `process.nextTick` as "just a faster setTimeout" instead of understanding it isn't a phase at all, and can starve I/O if called recursively (§9).
- Forgetting that `dns.lookup()` (thread-pool-bound) and `dns.resolve()` (c-ares, not thread-pool-bound) behave differently under thread-pool contention (§10).
- **Modeling the event loop as "6 globally-ranked FIFO queues"** — this file did exactly that before 2026-09-08. The phases are real (§8); nextTick and microtasks are real and drain between every operation (§9) — but they aren't six peers of equal kind, and treating them that way breaks the moment you're asked _why_ the ordering is what it is.
- **Reporting `monitorEventLoopDelay()` values with an `ms` label without converting from nanoseconds** — a real unit bug, not a style nit (§18).
- **Claiming ordinary network sockets consume a libuv thread-pool worker while idle/waiting** — they don't; that's the OS readiness-notification path, not the thread pool (§11).
- **Believing a wider `UV_THREADPOOL_SIZE` is a free performance lever** — it's a startup-time setting with real memory/scheduling cost, and it does nothing for network I/O or arbitrary CPU-heavy JS, both of which are outside its scope entirely (§10, §15).

<!-- nav:start -->

---

[Folder index](./README.md) · [Next →](./02-async-patterns.md)

<!-- nav:end -->
