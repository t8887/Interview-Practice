---
title: Role Snapshot & Strategy to Node.js Deep Dive — 30 Q&A
description: 'Part 1 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Role Snapshot & Strategy; JD Skill Matrix; Node.js Deep Dive — 30 Q&A'
tags: [company, prep]
status: active
updated: 2026-08-19
part: 1/4
---

# Role Snapshot & Strategy to Node.js Deep Dive — 30 Q&A

## 1. Role Snapshot & Strategy

### 1.1 How the Recro model works (know this going in)

Recro is a **talent partner / staff augmentation platform**: they hire developers, deploy them at client sites (here: CheQ), and typically keep you on **Recro payroll** while you work day-to-day inside the client's team. Key implications:

1. **You clear two bars.** Recro's internal round is a genuine technical filter (they protect their reputation with clients); the CheQ round is about fit, domain sense, and "can this person ship in our codebase next week."
2. **Conversion is a thing.** Many Recro deployments convert to client FTE after 6–12 months — but policy varies per client. **Ask about it explicitly** (§10.3 has the wording).
3. **Speed matters to them.** Reported Recro hiring cycles average ~2 weeks. Be decisive about notice period, expected CTC, and availability — indecision reads as risk to an agency.
4. **The Recro interviewer is a generalist bar-raiser**, not a CheQ engineer. Expect textbook-correct Node.js questions (their published guidance emphasizes event loop, promises, streams, worker threads, timers) rather than payments-domain questions. Save the fintech depth for the client round.

### 1.2 Positioning 5+ YOE for a 2–5 band

The risk isn't "not good enough" — it's **"overqualified / too expensive / will leave in 6 months."** Neutralize all three proactively:

> **If asked "You're senior — why this role?":**
> "Two honest reasons. First, domain: I've done scale (6M+ users) and security (VAPT remediation), but I haven't done **money movement** — payments is the deepest backend domain in India right now and CheQ processes a meaningful slice of the country's credit card bills. I'd rather be a strong IC in a fintech that's actually profitable than a title-holder somewhere stagnant. Second, the JD is genuinely my stack — Node, React, Redis, MySQL/Mongo — so I can contribute from week one, not month three."

**Rules for the band:**

- Never say "this is a step down" or negotiate seniority in the technical rounds.
- Don't inflate answers with "when I led/managed…" on every question — lead with **hands-on** verbs (built, debugged, profiled, migrated). The JD says "hands-on development" twice in spirit.
- Keep CTC expectations aligned to the band before anchoring high; Recro margins are real. Anchor on **role + conversion path**, negotiate money with data (§13-Salary-Negotiation folder).

### 1.3 Your 3 differentiators (say each at least once)

| # | Differentiator | Where it lands | One-liner to deliver |
|---|----------------|----------------|----------------------|
| 1 | **Security/VAPT** | JD: "strong grasp of modern security principles"; CheQ is PCI DSS certified | "I led VAPT remediation for a 6M-user platform — fixed OWASP Top-10 findings across auth, injection, and rate limiting. I know what an auditor asks for." |
| 2 | **6M-user scale** | JD: "resilient code that performs and scales" | "I've operated Node services for 6M+ users — queue-backed notifications, Redis caching, OpenSearch for search offload. Scale isn't theoretical for me." |
| 3 | **LLM/agentic work** | CheQ's Wisor AI credit assistant | "At EY I re-architected an agentic LLM platform through a GPT-4→GPT-5.1 migration with ~20% quality gain. If Wisor's roadmap needs backend engineers who speak LLM, that's a bonus I bring." |

### 1.4 CheQ intel card (for "what do you know about us?")

- **Founded 2022, Bengaluru**, by **Aditya Soni** (ex-Flipkart payments leadership). Elevated Bipin Toro and Vished Banger to co-founders as the company scaled.
- **Products:** credit card bill payments (core), EMI payments, rewards (**CheQ Chips**), credit score dashboard, wallet, UPI, personal loans, LAMF (loans against mutual funds), **CheQ AU co-branded credit card**, **Wisor** — AI credit assistant.
- **Scale & health (FY26):** turned **profitable** (cash + P&L); exit-run-rate ≈ **$42M revenue**, ≈ **$7Bn annual payments** (CC + utility), ~$150M lending, ~$250M wallet. Handles ≈ **2% of India's retail credit card transactions monthly**. Raised ~$17.8M total (3one4 Capital, Y Combinator, Sherpalo).
- **Why this matters in your answers:** profitable fintech ⇒ they value **cost-aware engineering** (your EC2→Lambda cost story) and **correctness over feature-rush** (reconciliation, idempotency). PCI DSS certified ⇒ security answers must be concrete, not buzzwordy.

> **Model answer — "Why CheQ?"**
> "Three things. One, the problem: credit card bills are the highest-stakes recurring payment an Indian consumer makes, and CheQ owns that moment — roughly 2% of retail CC transactions monthly. Two, the engineering bar that implies: money movement needs idempotency, reconciliation, and audit-grade security — that's the kind of backend work I want. Three, you're a _profitable_ fintech, which is rare — it tells me engineering discipline and unit economics matter there, and that's the culture I work best in."

---

## 2. JD Skill Matrix

Legend: ✅ STRONG (lead with it) · ⚠️ PARTIAL (have a bridge answer ready) · ❌ GAP (prep section assigned)

| # | JD Requirement | Verdict | Your evidence / story | Prep action |
|---|----------------|---------|----------------------|-------------|
| 1 | Work with stakeholders (POs, PMs, scrum masters) to define/clarify requirements | ✅ | UTEC: 110-person program, sprint ceremonies, requirement grooming with product owners; EY: consulting-side stakeholder management | STAR-7 (§10) ready |
| 2 | Hands-on front-end + middle-tier + back-end | ✅ | MERN across all 4 projects; React front-ends at UTEC/Vkonnect, Node/Express APIs everywhere | Refresh React via HCLTech file (§7 pointers) |
| 3 | Leverage DevOps team; build/deploy/test across release cycles dev→prod | ✅ | UTEC: 5 environments, nested CloudFormation, SAM deploys, change sets | STAR-6 (§10); CI/CD narrative §8.4 |
| 4 | Strong grasp of modern security principles | ✅ 🌟 | **VAPT/OWASP remediation at UTEC — your #1 differentiator**; JWT hardening, rate limiting, injection fixes | STAR-1 (§10); §3 Q26–Q30 |
| 5 | Resilient code that performs & scales with usage | ✅ | 6M+ users UTEC; queue-backed fan-out; Redis caching; OpenSearch offload; Vkonnect EC2→Lambda | STAR-2, STAR-3 (§10) |
| 6 | 2+ yrs RESTful web services with NodeJS | ✅ | 5+ yrs Node/Express/TypeScript, serverless REST on API Gateway + Lambda | §3 all; §9 machine coding 3 |
| 7 | **2+ yrs batch/cron with Python and Shell** | ❌ 🔴 | Only Node-based jobs: EventBridge-scheduled Lambdas, SQS batch consumers (UTEC), Azure Functions batch migration (P&G) | **§4 entirely.** Framing script + 8 practice scripts. Do NOT claim 2 yrs |
| 8 | 2+ yrs web app dev with JS libraries + ReactJS | ✅ | React across UTEC/Vkonnect/P&G storefront work | HCLTech prep re-read (Day 6) |
| 9 | Basic TS, JS, HTML, CSS, JSON, REST | ✅ | TypeScript daily; REST design is home turf | Nothing extra |
| 10 | RDBMS + NoSQL: MySQL, MongoDB, Redis | ✅/⚠️ | MongoDB + Redis production-strong; MySQL solid but joins/isolation-levels rusty under interview pressure | §6 all 20 Q&A + 6 hand-written SQL drills |
| 11 | Git | ✅ | Branching strategy across 5 envs at UTEC; PR review culture | One-liner ready: trunk vs GitFlow trade-offs |
| 12 | Cloud on **GCP** or AWS + Docker + **Kubernetes** | ⚠️ | AWS deep (Lambda, API GW, SQS/SNS, CFN); Docker yes; **GCP ❌ conceptual only; K8s ⚠️ conceptual (Encora prep)** | §8 GCP↔AWS table + K8s objects + framing answer |
| 13 | JS build/package tools: Grunt, Gulp, Bower, **Webpack**, NPM | ⚠️ | NPM daily; Webpack used but never authored a config from scratch; Grunt/Gulp/Bower = legacy, never used | §7.2 Webpack core; §7.4 legacy one-liners |

### The three answers to script before anything else

**❌ Gap #7 — Python/Shell** → full script in [§4.1](#sec4). Short version: _never claim the 2 years; sell identical batch-job concepts from Node + demonstrated Python basics._

**⚠️ Gap #12 — GCP/K8s** →
> "I'm AWS-native — Lambda, API Gateway, SQS/SNS, CloudFormation at production scale. I haven't run GCP in production, but the mapping is mechanical: Cloud Run ↔ Fargate/Lambda, GKE ↔ EKS, Pub/Sub ↔ SNS+SQS, Cloud Scheduler ↔ EventBridge, Secret Manager ↔ Parameter Store. The architectural decisions — stateless services, queues, IaC, least-privilege IAM — are cloud-agnostic, and those I've made for years."

**⚠️ Gap #13 — build tools** →
> "Day to day I live in NPM scripts and have worked in Webpack-based apps — I understand entry/output, loaders vs plugins, and code splitting, though most configs I touched were established ones I extended rather than authored. Grunt and Gulp I know as the task-runner generation before bundlers; Bower was the pre-npm front-end package manager — I'd migrate all three toward npm + a modern bundler if I met them in a codebase."

---

## 3. Node.js Deep Dive — 30 Q&A

> Recro's confirmed focus: **async/await, streams, worker threads, promises, timers.** Every group below maps to one of those. Deeper than the Encora L1 basics — expect _output prediction_ and _"implement it"_ follow-ups.

**Groups:** [Event loop & timers Q1–6](#3a-event-loop--timers-q1q6) · [Promises & async Q7–12](#3b-promises--async-patterns-q7q12) · [Streams Q13–17](#3c-streams--backpressure-q13q17) · [Workers/cluster Q18–21](#3d-worker-threads-vs-cluster-vs-child-process-q18q21) · [Errors & memory Q22–25](#3e-error-handling--memory-q22q25) · [Express security Q26–30](#3f-securing-express-apis-q26q30--your-vapt-storys-home-turf)

### 3A. Event Loop & Timers (Q1–Q6)

#### Q1. Walk me through the phases of the Node.js event loop

<details>
<summary>Answer</summary>

**Why asked:** The #1 Node filter question. Recro interviewers use it to separate "used Node" from "understands Node."

The event loop (implemented by **libuv**, not V8) cycles through six phases; each phase has a FIFO queue of callbacks:

```text
   ┌─► 1. timers          — expired setTimeout / setInterval callbacks
   │   2. pending callbacks— deferred system-level callbacks (e.g. TCP errors)
   │   3. idle, prepare    — internal bookkeeping
   │   4. poll             — ★ retrieve new I/O events; run I/O callbacks;
   │                          may BLOCK here waiting for I/O if nothing else is due
   │   5. check            — setImmediate callbacks
   └── 6. close callbacks  — socket.on('close'), etc.
```

Key points to say:

1. **The poll phase is home base.** Node spends most time there. If the poll queue is empty, libuv checks: are there `setImmediate` callbacks? → jump to check. Are there timers due? → wrap to timers. Otherwise block on I/O.
2. **Microtasks are not a phase.** `process.nextTick` and resolved-promise callbacks run **between every callback**, before the loop continues (Node ≥ 11 semantics).
3. **JS is single-threaded; Node is not.** libuv keeps a thread pool (default 4) for fs, dns.lookup, crypto, zlib — see Q6.

_Verify-it-yourself snippet:_

```js
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');
// sync → nextTick → promise → then timeout/immediate (order of those two
// is non-deterministic at top level — see Q3)
```

</details>

#### Q2. Microtasks vs macrotasks — what exactly runs when?

<details>
<summary>Answer</summary>

**Why asked:** Output-prediction questions live here. Recro loves these in the 90-min round.

Two microtask queues in Node, drained **completely** after every callback, before the event loop moves on:

1. **`process.nextTick` queue** — highest priority, drained first.
2. **Promise microtask queue** — `.then/.catch/.finally`, `await` continuations, `queueMicrotask`.

Macrotasks = the phase queues themselves: timers, I/O callbacks, `setImmediate`, close callbacks.

**Drill this output:**

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => {
  console.log('3');
  process.nextTick(() => console.log('4'));
});
process.nextTick(() => console.log('5'));
queueMicrotask(() => console.log('6'));
console.log('7');
// Output: 1 7 5 3 6 4 2
```

Why: sync (`1`,`7`) → nextTick queue (`5`) → promise queue (`3`, then `6` which was queued earlier… careful: `6` was queued during sync phase so runs after `3`) → the nextTick `4` registered inside a microtask still runs **before** timers → macrotask `2`.

⚠️ **Trap to mention:** recursive `process.nextTick` **starves** the event loop (I/O never runs); recursive `setImmediate` does not — it yields each iteration. That's the interview-grade difference between them.

</details>

#### Q3. `setTimeout(fn, 0)` vs `setImmediate(fn)` vs `process.nextTick(fn)` — differences and when order is guaranteed?

<details>
<summary>Answer</summary>

- **`process.nextTick`** — not part of the event loop; fires before it continues, after the current operation. Use: emitting events right after construction, deferring a callback to stay async-consistent. Abuse: starvation (Q2).
- **`setTimeout(fn, 0)`** — timers phase; actual minimum is clamped to ~1 ms. Fires next loop iteration _if_ the timer heap says it's due.
- **`setImmediate`** — check phase; "run after the current poll phase completes."

**The classic ordering question:**

```js
// Top level (main module): ORDER NON-DETERMINISTIC
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
// Depends on whether the loop enters the timers phase <1ms after start.

// Inside an I/O callback: ORDER GUARANTEED
const fs = require('fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});
// ALWAYS: immediate → timeout
// We're in the poll phase; check (setImmediate) comes right after poll,
// while timers must wait for the next loop iteration.
```

Saying "inside an I/O callback, `setImmediate` always wins because check follows poll" is a senior-level answer that lands well.

</details>

#### Q4. How do Node timers actually work? Why is `setTimeout` not exact? `setInterval` pitfalls?

<details>
<summary>Answer</summary>

- Timers live in a **min-heap** keyed by expiry time; each loop iteration, libuv computes "time until the nearest timer" and uses it as the poll-phase timeout.
- `setTimeout(fn, 100)` means "**not before** ~100 ms" — never "exactly at." Delay sources: a busy poll phase, long synchronous callbacks ahead of you, CPU contention.
- **`setInterval` pitfall:** it fires on schedule regardless of whether the previous run finished — if your job takes longer than the interval, runs **overlap or bunch up**. For jobs (fintech: pollers, batch triggers), use a **recursive `setTimeout`** so the next run schedules only after the current one completes:

```js
async function poll() {
  try {
    await checkPaymentStatus();     // may take longer than 5s sometimes
  } finally {
    setTimeout(poll, 5000);         // fixed GAP between runs, no overlap
  }
}
poll();
```

- Bonus points: `timeout.unref()` — a timer that won't keep the process alive (perfect for periodic cache refresh in a short-lived script); `timeout.refresh()` — reset without re-allocating (idle-session timeouts).

</details>

#### Q5. What blocks the event loop, how do you detect it, and how do you fix it?

<details>
<summary>Answer</summary>

**Why asked:** Maps 1:1 to the JD's "resilient code that performs and scales."

**Blockers:** synchronous fs (`readFileSync`), `JSON.parse/stringify` on multi-MB payloads, sync crypto (`pbkdf2Sync`, `bcrypt.hashSync`), catastrophic regex (ReDoS), tight CPU loops (report generation, image processing), huge array sorts.

**Detection:**

```js
// Poor-man's event-loop lag monitor — production-safe
let last = process.hrtime.bigint();
setInterval(() => {
  const now = process.hrtime.bigint();
  const lagMs = Number(now - last) / 1e6 - 1000;
  if (lagMs > 100) console.warn(`Event loop lag: ${lagMs.toFixed(0)}ms`);
  last = now;
}, 1000).unref();
```

Production: `perf_hooks.monitorEventLoopDelay()`, clinic.js (`clinic doctor`), APM (Datadog/New Relic event-loop metrics).

**Fixes, in order of preference:**

1. Use the async API variant (`fs.promises`, async bcrypt/argon2).
2. **Chunk** the work — process N items, then `setImmediate(nextChunk)` to yield.
3. Move CPU-bound work to a **worker thread** (Q19) or a separate job service/queue.
4. Stream instead of buffering (Q17).

**Your story hook:** "At UTEC our notification fan-out briefly blocked the loop serializing large payloads; we moved fan-out behind SQS and processed in batches — p95 latency recovered immediately."

</details>

#### Q6. What is the libuv thread pool? Which operations use it — and which don't?

<details>
<summary>Answer</summary>

- Default **4 threads** (tune with `UV_THREADPOOL_SIZE`, max 1024, set **before** startup).
- **Uses the pool:** `fs.*` (file I/O), `dns.lookup()` (because it calls the OS resolver), `crypto.pbkdf2/scrypt/randomBytes` (async forms), `zlib` async.
- **Does NOT use the pool:** network sockets! TCP/HTTP use the OS's non-blocking notification mechanism (epoll/kqueue/IOCP) directly on the loop thread. This is why Node handles 10k sockets with 1 thread but chokes on 5 concurrent bcrypt calls with the default pool.
- **Interview gotcha:** 4 slow `fs` reads + 1 `dns.lookup` = the DNS lookup **waits**. Symptom: mysterious latency spikes in services doing heavy fs + outbound HTTP (dns). Fix: raise `UV_THREADPOOL_SIZE`, or use `dns.resolve()` (c-ares, no pool), or cache lookups / use keep-alive agents.

---

</details>

### 3B. Promises & Async Patterns (Q7–Q12)

#### Q7. Explain promise states and how error propagation works in chains vs async/await

<details>
<summary>Answer</summary>

A promise is a state machine: **pending → fulfilled | rejected** (settled states are final). `.then()` returns a _new_ promise, which is how chaining works — each handler's return value (or thrown error) settles the next link.

```js
fetchBill(id)
  .then(bill => computeDues(bill))        // return value → next then
  .then(dues => { throw new Error('x'); })// throw → skips to nearest catch
  .catch(err => fallbackDues())           // recovers: chain continues fulfilled
  .then(dues => render(dues))
  .finally(() => metrics.done());         // runs either way, gets no value

// async/await is the same machine with sync-looking syntax:
async function getDues(id) {
  try {
    const bill = await fetchBill(id);     // await = .then + suspension
    return computeDues(bill);
  } catch (err) {                          // catches BOTH sync throws and rejections
    return fallbackDues();
  } finally {
    metrics.done();
  }
}
```

Points that score: a `.catch` **recovers** the chain (what it returns becomes a fulfilled value); a missing `return`/`await` inside `.then` breaks the chain silently (floating promise); `async` functions **always** return a promise; throwing inside one = rejecting that promise.

</details>

#### Q8. `Promise.all` vs `allSettled` vs `race` vs `any` — and a real use for each

<details>
<summary>Answer</summary>

| Combinator | Resolves when | Rejects when | Fintech use |
|---|---|---|---|
| `all` | every promise fulfills → array of values | **first** rejection (fail-fast; others keep running but are ignored) | Load user + cards + reward balance for dashboard — all required |
| `allSettled` | always — array of `{status, value\|reason}` | never | Fan out bill-fetch to 8 banks; show whatever succeeded, retry failures |
| `race` | first to **settle** (fulfil or reject) | first settle if it's a rejection | **Timeout pattern** (below) |
| `any` | first to **fulfil** | all rejected (`AggregateError`) | Query primary + fallback status API; take whichever answers first |

```js
// The timeout pattern — memorize, it's a favorite live-coding ask:
function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
// await withTimeout(gatewayStatusCheck(txnId), 3000);
```

⚠️ Mention: `Promise.all` rejection does **not cancel** the losers — they still run and may still charge/write. For payments, pair fan-out with `AbortController` or idempotency (§5.2).

</details>

#### Q9. Sequential vs parallel async iteration — `for..of await` vs `map` + `Promise.all`

<details>
<summary>Answer</summary>

```js
// SEQUENTIAL — one at a time. Use when: order matters, rate limits,
// each step depends on the previous, or you must not hammer a downstream bank API.
for (const bill of bills) {
  await payBill(bill);              // total time = sum of calls
}

// PARALLEL — all at once. Use when: independent work, downstream can take it.
const results = await Promise.all(bills.map(bill => payBill(bill)));
// total time ≈ slowest call

// ⚠️ TRAP: forEach ignores promises entirely — this "finishes" immediately:
bills.forEach(async bill => { await payBill(bill); });  // ❌ floating promises
```

Senior nuance: unbounded `Promise.all` on 10,000 items = self-inflicted DDoS on your own DB/downstream. The right answer is **bounded concurrency** → Q10.

</details>

#### Q10. Implement a promise pool (concurrency limiter). — frequent live-coding ask

<details>
<summary>✍️ Full solution + how to talk through it</summary>

```js
/**
 * Run `tasks` (functions returning promises) with at most `limit` in flight.
 * Results keep input order. One worker-loop per slot — no external deps.
 */
async function promisePool(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;

  async function worker() {
    while (next < tasks.length) {
      const i = next++;               // claim an index (single-threaded ⇒ safe)
      results[i] = await tasks[i]();
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}

// Demo:
const jobs = Array.from({ length: 10 }, (_, i) => () =>
  new Promise(res => setTimeout(() => { console.log('done', i); res(i); }, 300)));
promisePool(jobs, 3).then(r => console.log('results', r));
```

Talk-through: "I spawn `limit` worker loops; each grabs the next unclaimed index. Because JS is single-threaded, `next++` can't race. Order is preserved by writing into `results[i]`. In production I'd add per-task try/catch so one failure doesn't kill a worker — or use `p-limit`."

</details>

#### Q11. What happens to unhandled promise rejections in Node? How do you handle them properly?

<details>
<summary>Answer</summary>

- Since **Node 15**, an unhandled rejection **crashes the process** by default (`--unhandled-rejections=throw`), same as an uncaught exception. Before that it was just a warning — know both because legacy services differ.
- Handling hierarchy: (1) catch where you can act on it; (2) central Express error middleware for request-scoped code (Q22); (3) last-resort process hook — **log + flush + exit**, never "log and continue":

```js
process.on('unhandledRejection', (reason) => {
  logger.fatal({ reason }, 'Unhandled rejection — exiting');
  process.exit(1);            // let PM2/K8s restart us into a clean state
});
```

- Why exit? After an unknown failure your process state is suspect — in a payments service, continuing risks **corrupt writes**, which is worse than a restart blip. (Same logic as Q23.)
- Common source to name: `async` handler passed to Express (rejections bypass Express's sync error handling) — fixed by an `asyncHandler` wrapper (Q22) or Express 5's built-in async support.

</details>

#### Q12. How do you propagate request context (request ID, user ID) through async code? — `AsyncLocalStorage`

<details>
<summary>Answer</summary>

**Why asked:** Traceability is table stakes in payments — every log line must tie to a transaction.

```js
const { AsyncLocalStorage } = require('async_hooks');
const { randomUUID } = require('crypto');
const als = new AsyncLocalStorage();

// Express middleware — one line at the top of the app:
app.use((req, res, next) => {
  const store = { requestId: req.get('x-request-id') || randomUUID() };
  als.run(store, next);                     // everything downstream sees the store
});

// Anywhere deep in service code — no parameter drilling:
function log(msg) {
  const store = als.getStore();
  console.log(JSON.stringify({ requestId: store?.requestId, msg }));
}
```

`AsyncLocalStorage` (stable, built on `async_hooks`) keeps the store across `await`s, timers, and callbacks in the same async chain — the Node equivalent of thread-local storage. Use cases: request-ID logging, per-request DB transaction handles, auth context. Cost is small but nonzero; keep the store minimal. This pairs with your fintech story: "at CheQ-scale I'd attach `requestId` + `txnId` to every log line via ALS so reconciliation and support can trace a payment end-to-end."

---

</details>

### 3C. Streams & Backpressure (Q13–Q17)

#### Q13. What are the four types of streams? Give a built-in example of each

<details>
<summary>Answer</summary>

| Type | Direction | Built-in examples | Fintech example |
|------|-----------|-------------------|-----------------|
| **Readable** | source → you | `fs.createReadStream`, `http.IncomingMessage` (req), `process.stdin` | Reading a 500 MB settlement file from the bank |
| **Writable** | you → sink | `fs.createWriteStream`, `http.ServerResponse` (res), `process.stdout` | Writing the reconciliation report |
| **Duplex** | both, independent sides | `net.Socket`, `tls.TLSSocket` | Persistent connection to a payment switch |
| **Transform** | Duplex where output = f(input) | `zlib.createGzip`, `crypto.createCipheriv` | Parse/normalize each settlement record in flight |

Extras that score: streams are `EventEmitter`s; everything is chunks (`Buffer`/string, or any JS value in **objectMode**); two reading modes — flowing (`.on('data')`) vs paused (`.read()`); modern code can consume readables with `for await (const chunk of stream)`.

</details>

#### Q14. Explain backpressure. What is `highWaterMark`? What does `write()` returning `false` mean?

<details>
<summary>Answer</summary>

**Backpressure = the slower consumer pushing back on a faster producer** so memory doesn't blow up. Without it: fast disk read → slow network write → chunks pile up in RAM → OOM.

Mechanics:

1. Every stream has an internal buffer with a threshold: **`highWaterMark`** (default 64 KB for byte streams, 16 objects in objectMode). It's a _soft_ limit — a courtesy line, not a wall.
2. `writable.write(chunk)` returns **`false`** when the internal buffer has crossed `highWaterMark` → "I'll take it, but please stop."
3. A well-behaved producer **pauses** and resumes on the `'drain'` event:

```js
// Manual backpressure — know it to explain it (pipe/pipeline do this for you):
function writeMillionRows(writable) {
  let i = 0;
  function writeChunk() {
    let ok = true;
    while (i < 1_000_000 && ok) {
      ok = writable.write(`row-${i++}\n`);   // false = buffer full
    }
    if (i < 1_000_000) writable.once('drain', writeChunk); // resume later
    else writable.end();
  }
  writeChunk();
}
```

The interview one-liner: _"`pipe()` and `pipeline()` implement exactly this pause/drain dance automatically — that's their whole job."_

</details>

#### Q15. `pipe()` vs `stream.pipeline()` — why does everyone say "use pipeline"?

<details>
<summary>Answer</summary>

```js
// ❌ pipe: backpressure yes, but error handling is a trap
src.pipe(gzip).pipe(dest);
// - an error on ANY stream is NOT propagated to the others
// - streams aren't destroyed on failure → fd/memory leaks
// - you'd need .on('error') on every single stream

// ✅ pipeline: backpressure + error propagation + cleanup
const { pipeline } = require('stream/promises');
const fs = require('fs');
const zlib = require('zlib');

await pipeline(
  fs.createReadStream('settlement-2026-07-14.csv'),
  zlib.createGzip(),
  fs.createWriteStream('settlement-2026-07-14.csv.gz')
);  // throws on first error, destroys all streams either way
```

`pipeline` (esp. the `stream/promises` version) gives: single error path, guaranteed `destroy()` on all streams, await-ability, and optional `AbortSignal`. `pipe()` remains fine for quick REPL work and is what `pipeline` uses internally — but in production code, `pipeline` is the answer.

</details>

#### Q16. Write a Transform stream — e.g. parse a CSV of transactions line by line

<details>
<summary>✍️ Runnable solution — line splitter + CSV-to-JSON transform</summary>

```js
const { Transform, pipeline } = require('stream');

// 1) Chunks don't respect line boundaries — buffer the partial last line.
class LineSplitter extends Transform {
  constructor() { super({ readableObjectMode: true }); this.tail = ''; }
  _transform(chunk, _enc, cb) {
    const lines = (this.tail + chunk).split('\n');
    this.tail = lines.pop();                 // maybe-incomplete final piece
    for (const line of lines) if (line.trim()) this.push(line);
    cb();
  }
  _flush(cb) { if (this.tail.trim()) this.push(this.tail); cb(); }
}

// 2) objectMode transform: CSV line → txn object
class CsvToTxn extends Transform {
  constructor() { super({ objectMode: true }); this.header = null; }
  _transform(line, _enc, cb) {
    const cols = String(line).split(',');
    if (!this.header) { this.header = cols; return cb(); }
    const txn = Object.fromEntries(this.header.map((h, i) => [h.trim(), cols[i]]));
    txn.amount_paise = Math.round(parseFloat(txn.amount) * 100); // money as integers!
    this.push(txn);
    cb();
  }
}

// Demo with an in-memory readable:
const { Readable, Writable } = require('stream');
const csv = 'txn_id,amount,status\nT1,999.50,SUCCESS\nT2,120.00,FAILED\n';
pipeline(
  Readable.from([csv.slice(0, 20), csv.slice(20)]),  // simulate arbitrary chunking
  new LineSplitter(),
  new CsvToTxn(),
  new Writable({ objectMode: true, write(txn, _e, cb) { console.log(txn); cb(); } }),
  err => err ? console.error('failed:', err) : console.log('done')
);
```

Talking points: the `tail` buffer (chunk boundaries ≠ line boundaries — the classic bug), `_flush` for the last line, objectMode switch mid-pipeline, and **storing money in paise as integers** (floating-point money is a fintech red flag — §5.9).

</details>

#### Q17. When would you stream instead of `readFile` / `res.json`? Prove the difference

<details>
<summary>Answer</summary>

Rule of thumb: **buffer if small & needed whole; stream if large, unbounded, or forwardable.**

```js
// ❌ Loads the entire file into memory — 2 GB file = ~2 GB RSS, per request!
app.get('/report', async (req, res) => {
  const data = await fs.promises.readFile('big-report.csv');
  res.send(data);
});

// ✅ Constant ~64KB memory regardless of file size; download starts instantly
app.get('/report', (req, res) => {
  res.setHeader('content-type', 'text/csv');
  const stream = fs.createReadStream('big-report.csv');
  stream.on('error', () => res.destroy());   // or use pipeline(stream, res, cb)
  stream.pipe(res);
});
```

Where you'd use it at CheQ: statement/report downloads, ingesting bank settlement files, request-body uploads to S3/GCS (pipe through, never buffer), log shipping. Watch-out to mention: JSON is a poor streaming format (needs the whole document) — use NDJSON or CSV for streamed exports.

---

</details>

### 3D. Worker Threads vs Cluster vs Child Process (Q18–Q21)

#### Q18. Compare `worker_threads`, `cluster`, and `child_process`. When do you pick each?

<details>
<summary>Answer</summary>

| | `worker_threads` | `cluster` | `child_process` |
|---|---|---|---|
| Unit | Thread in same process | Forked **processes** of your app | Any process (incl. non-Node) |
| Memory | Own V8 isolate + loop; **can share** via `SharedArrayBuffer` | Fully separate | Fully separate |
| Communication | `postMessage` (structured clone), shared memory | IPC channel | IPC / stdio pipes |
| Port sharing | N/A | ✅ built-in (master distributes connections, round-robin) | manual |
| Startup cost | Light-ish (~ms, still a full isolate) | Heavy (full process) | Heavy |
| Crash isolation | Crash can be contained per worker | Excellent — one worker dies, others serve | Excellent |
| **Use for** | **CPU-bound work** inside a service (hashing, parsing, PDF/report gen) | **Scaling HTTP across cores** on a VM | Running **other programs** (ffmpeg, python scripts!, git), or fully isolated jobs |

Decision script: _"CPU-bound task inside my API? → worker thread. Use all 8 cores for HTTP? → cluster or PM2 cluster mode — though in Docker/K8s I'd usually run 1 process per container and scale replicas instead (Q20). Need to shell out to Python for a batch job? → child_process.spawn."_ (That last one is a neat bridge to the JD's Python requirement.)

</details>

#### Q19. Show me worker_threads code — offload a CPU-heavy task from an API

<details>
<summary>✍️ Runnable single-file example (worker + main via isMainThread)</summary>

```js
// cpu-worker.js — run: node cpu-worker.js
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

function heavyHash(iterations) {          // stand-in for statement PDF gen / crypto
  const { pbkdf2Sync } = require('crypto');
  let out;
  for (let i = 0; i < iterations; i++)
    out = pbkdf2Sync('card-data', 'salt', 50_000, 64, 'sha512');
  return out.toString('hex').slice(0, 16);
}

if (isMainThread) {
  console.time('worker');
  const worker = new Worker(__filename, { workerData: { iterations: 20 } });
  worker.on('message', (msg) => { console.log('result:', msg); console.timeEnd('worker'); });
  worker.on('error', (err) => console.error('worker failed:', err));
  worker.on('exit', (code) => { if (code !== 0) console.error('exit code', code); });

  // PROOF the event loop stays free while the worker burns CPU:
  const t = setInterval(() => console.log('event loop alive ✓'), 200);
  worker.on('exit', () => clearInterval(t));
} else {
  parentPort.postMessage(heavyHash(workerData.iterations));
}
```

Talking points: the same file acts as main + worker via `isMainThread`; messages are **structured-cloned** (copied — no shared state bugs by default); the interval keeps printing → HTTP requests would still be served. Production notes: pre-warm a **pool** (`piscina` library) instead of spawning per request; spawning a worker costs milliseconds + memory for a new isolate, so it only pays off for genuinely heavy work.

</details>

#### Q20. How does the cluster module share one port across processes? Is cluster still relevant in Docker/K8s?

<details>
<summary>Answer</summary>

- `cluster.fork()` spawns N copies of your app. On Linux, the **primary process accepts connections and round-robins them** to workers over IPC (default since Node 0.12 — avoids OS-level accept imbalance). Workers _think_ they're listening on the port; actually the primary owns the socket (alternate mode: `SO_REUSEPORT`-style shared handle on some platforms).
- Each worker = separate process = separate memory (no shared in-memory cache! — push shared state to Redis).
- **PM2** wraps this: `pm2 start app.js -i max` gives clustering + restarts + zero-downtime `pm2 reload` without you writing cluster code.
- **The modern answer interviewers want:** in K8s/Docker, prefer **one process per container, small CPU request, scale horizontally with replicas + HPA**. The orchestrator does what cluster did, plus spreading across _machines_, plus health-check-driven restarts. Cluster still makes sense on a big bare VM/EC2 box you want to saturate. — This positions your K8s conceptual knowledge (§8) nicely.

</details>

#### Q21. How do workers communicate? What's transferred vs copied vs shared?

<details>
<summary>Answer</summary>

Three data-movement modes — knowing all three = senior signal:

1. **Copy (default):** `postMessage(obj)` uses the **structured clone** algorithm — deep copy, handles cycles/Maps/Dates/Buffers; functions and class instances' prototypes don't survive.
2. **Transfer:** `postMessage(buf, [buf.buffer])` — moves an `ArrayBuffer` zero-copy; the sender's reference becomes unusable (neutered). Use for big payloads (parsed file contents) to avoid double memory.
3. **Share:** `SharedArrayBuffer` — truly shared memory; both sides see writes. Requires **`Atomics`** (`Atomics.add`, `Atomics.wait/notify`) to avoid races. Use sparingly — a counter/flag between a main thread and a worker pool; anything complex, prefer message passing.

`MessageChannel` gives you extra port pairs to wire worker↔worker directly instead of routing through main. Honest close: "In practice I default to message passing — shared memory in JS needs the same discipline as C, and payments code should be boring."

---

</details>

### 3E. Error Handling & Memory (Q22–Q25)

#### Q22. How do you structure error handling in an Express API?

Core distinction first: **operational errors** (expected failures: validation, 404, downstream timeout, insufficient balance) vs **programmer errors** (bugs: undefined is not a function). Handle the first gracefully; crash-and-restart on the second (Q23).

<details>
<summary>✍️ The full pattern — AppError class + asyncHandler + central middleware</summary>

```js
// errors.js
class AppError extends Error {
  constructor(statusCode, code, message, details) {
    super(message);
    this.statusCode = statusCode;   // HTTP status
    this.code = code;               // machine-readable: 'BILL_NOT_FOUND'
    this.details = details;
    this.isOperational = true;      // "expected" failure — safe to keep serving
  }
}

// asyncHandler — without this, rejections in async routes bypass Express (≤v4)
const asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// routes
app.get('/bills/:id', asyncHandler(async (req, res) => {
  const bill = await billService.get(req.params.id);
  if (!bill) throw new AppError(404, 'BILL_NOT_FOUND', `No bill ${req.params.id}`);
  res.json(bill);
}));

// central error middleware — LAST app.use, 4 args exactly
app.use((err, req, res, next) => {
  const operational = err.isOperational === true;
  logger.error({ err, requestId: req.id, path: req.path });
  res.status(operational ? err.statusCode : 500).json({
    error: {
      code: operational ? err.code : 'INTERNAL',
      message: operational ? err.message : 'Something went wrong', // never leak stack
      requestId: req.id,     // support/debugging handle — fintech essential
    },
  });
  if (!operational) process.emit('SIGTERM'); // trigger graceful shutdown (Q25)
});
```

Score points: consistent error envelope (`code` + `requestId`), never leaking stack traces to clients (a VAPT finding class you actually fixed at UTEC), and the `asyncHandler` explanation.

</details>

#### Q23. `uncaughtException` and `unhandledRejection` — what's the right production policy?

<details>
<summary>Answer</summary>

**Log, flush, exit(1). Never keep serving.** After an uncaught error, closures, connections, and in-flight state are all suspect. In a payments service the worst outcome isn't downtime — it's a _half-applied write_ (customer debited, ledger not updated). A crash-restart costs seconds behind a load balancer; corrupted state costs a reconciliation incident.

```js
process.on('uncaughtException', (err) => {
  logger.fatal({ err }, 'Uncaught exception');
  // give the logger ~1s to flush, then die; PM2/K8s restarts us clean
  setTimeout(() => process.exit(1), 1000).unref();
  server.close(() => process.exit(1));   // stop taking new work meanwhile
});
process.on('unhandledRejection', (reason) => {
  throw reason;   // funnel into the same path (also Node 15+ default behavior)
});
```

Complete the answer with the recovery half: the restart is done by **PM2 / systemd / K8s restartPolicy**, health checks keep traffic away until ready, and alerting fires on restart-rate. "Crash-only software": design so that _any_ restart is safe — which circles back to idempotent handlers (§5.2).

</details>

#### Q24. What causes memory leaks in Node? How do you find one in production?

<details>
<summary>Answer</summary>

**Usual suspects:**

1. **Unbounded in-process caches/Maps** — the #1 real-world leak (fix: LRU with max size, or Redis).
2. **Event listeners never removed** — re-registering `on('data')` per request on a shared emitter; watch for the `MaxListenersExceededWarning` (default threshold 10 — it's a leak detector, not a nuisance).
3. **Closures capturing big objects** in long-lived callbacks/timers.
4. **Forgotten timers/intervals** holding references (and keeping the process alive — `unref()`).
5. **Global accumulation** — arrays used for "temporary" bookkeeping that only grow.

**Hunting process (tell it as a story):**

1. Confirm: plot `process.memoryUsage().heapUsed` / container RSS over hours — sawtooth-that-trends-up = leak.
2. Reproduce under load (autocannon/k6) locally with `node --inspect`.
3. Chrome DevTools → Memory → **two heap snapshots** N minutes apart → "Objects allocated between snapshot 1 and 2" → sort by retained size → follow the retainer chain to the culprit variable.
4. No local repro? `heapdump`/`v8.writeHeapSnapshot()` on a canary pod, or `clinic heapprofiler`.
5. Regression-proof it: memory assertion in a soak test.

Quick hygiene wins: `WeakMap`/`WeakRef` for metadata keyed by objects, bounded queues, `res.on('close')` cleanup for aborted requests.

</details>

#### Q25. How do you shut a Node service down gracefully? (SIGTERM, K8s)

<details>
<summary>Answer</summary>

The sequence — order matters:

```js
const server = app.listen(PORT);
let shuttingDown = false;

process.on('SIGTERM', async () => {         // K8s/PM2/docker stop sends SIGTERM
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info('SIGTERM: draining');

  healthz.setNotReady();                    // 1. fail readiness → LB stops routing
  server.close(async () => {                // 2. stop accepting; wait for in-flight
    await queueConsumer.stop();             // 3. finish/ack current messages
    await db.pool.end();                    // 4. close DB/Redis connections
    logger.info('Clean exit'); process.exit(0);
  });
  setTimeout(() => {                        // 5. hard deadline < K8s grace (30s)
    logger.warn('Forced exit'); process.exit(1);
  }, 25_000).unref();
});
```

K8s specifics that impress: pod deletion sends SIGTERM **and** removes the pod from endpoints _concurrently_ — so a short `preStop: sleep 5` plus failing readiness first prevents "connection refused" blips; `terminationGracePeriodSeconds` (default 30s) is your hard budget, then SIGKILL. Fintech angle: draining matters most for **queue consumers mid-payment** — stop pulling, finish the message, _then_ exit; never SIGKILL a handler between "debit" and "record."

---

</details>

### 3F. Securing Express APIs (Q26–Q30) — your VAPT story's home turf

#### Q26. How do you harden an Express API for production? (Walk your checklist)

<details>
<summary>Answer</summary>

Frame it: _"This is exactly what I did during UTEC's VAPT remediation — I'll walk the layers."_

```js
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const app = express();

app.disable('x-powered-by');                      // don't advertise the stack
app.use(helmet());                                // security headers: HSTS, nosniff, frame-deny…
app.use(express.json({ limit: '100kb' }));        // body-size DoS guard
app.use(cors({ origin: ['https://app.cheq.one'], credentials: true })); // allowlist, never '*'+creds
app.use(rateLimit({ windowMs: 60_000, max: 100, standardHeaders: true }));
```

Then the non-middleware layers: **validate every input at the edge** (zod/joi schema per route — types, ranges, allowlisted fields); **parameterized queries only** (`mysql2` placeholders / Mongoose — no string-built SQL); **authn/authz split** (JWT verifies who, route-level checks verify may — IDOR was a classic VAPT finding: user A fetching user B's bill by ID); **secrets out of code** (Q29); **audit logging** with requestId (Q12); dependency hygiene (`npm audit`, lockfiles, Dependabot); HTTPS/TLS termination + HSTS. Close with: "and we re-ran the VAPT scan to verify each finding closed."

</details>

#### Q27. JWT auth — best practices and common mistakes

<details>
<summary>Answer</summary>

- **Two tokens:** short-lived access token (5–15 min) + refresh token (days) with **rotation** — each refresh issues a new refresh token and invalidates the old; a reused old one signals theft → kill the session family.
- **Algorithm:** HS256 (shared secret) fine within one service; **RS256/ES256** (private sign, public verify) once multiple services verify — verifiers can't mint tokens. Always pin expected algorithms in `jwt.verify(token, key, { algorithms: ['RS256'] })` — the `alg: none` / algorithm-confusion attack is a named VAPT classic.
- **Storage (browser):** access token in memory; refresh token in `httpOnly; Secure; SameSite=Strict` cookie — never `localStorage` (XSS-readable).
- **Revocation:** JWTs are stateless, so logout/ban needs a **Redis denylist of jti** (TTL = remaining token life) or short expiry + refresh-check against DB. For a fintech, per-device session records are worth the statefulness.
- **Claims hygiene:** minimal payload (`sub`, `roles`, `exp`, `jti`) — no PII/card data; JWTs are only _encoded_, not encrypted.

</details>

#### Q28. OWASP Top 10 — give me the Node-specific versions you've actually handled

<details>
<summary>Answer</summary>

Pick 5–6 and be concrete (matches your remediation story):

1. **Injection — NoSQL flavor:** `db.users.find({ email: req.body.email, pass: req.body.pass })` with body `{"pass": {"$gt": ""}}` → auth bypass. Fix: validate types (zod), `mongo-sanitize`, never pass raw objects into queries.
2. **Broken access control (IDOR):** `/bills/:id` fetching by ID without an owner check. Fix: `WHERE id = ? AND user_id = ?` — ownership in the query itself.
3. **Broken authentication:** long-lived JWTs, no rotation, tokens in localStorage → Q27 fixes.
4. **SSRF:** any endpoint fetching a user-supplied URL (webhook testers, image fetch) → attacker reads cloud metadata (`169.254.169.254`). Fix: URL allowlist, block private IP ranges, egress proxy.
5. **Prototype pollution (Node-specific):** deep-merge of user JSON setting `__proto__.isAdmin = true`. Fix: `Object.create(null)` maps, patched merge libs, freeze prototypes, validate keys.
6. **Vulnerable dependencies:** lockfile + `npm audit` in CI + rapid patching (name a real one you handled if probed).
7. **Security misconfiguration:** stack traces in prod responses, permissive CORS, missing headers → Q22/Q26.

</details>

#### Q29. How do you manage secrets and configuration?

<details>
<summary>Answer</summary>

- **Never in git** — including "just for now." `.env` is for local dev only, gitignored, with a committed `.env.example` of keys-without-values.
- **Production:** a secret manager — AWS Parameter Store/Secrets Manager (my stack at UTEC: SAM injected Parameter Store refs into Lambda env), GCP Secret Manager, or K8s Secrets (base64 ≠ encryption — pair with encryption-at-rest/External Secrets Operator).
- **Pattern:** validate config at boot with a schema so a missing var fails fast at startup, not at 2 AM mid-request:

```js
const { cleanEnv, str, num, url } = require('envalid');
const env = cleanEnv(process.env, {
  DATABASE_URL: url(),
  JWT_PRIVATE_KEY: str(),
  REDIS_URL: url(),
  PORT: num({ default: 3000 }),
});
```

- **Rotation:** secrets have TTLs; design for hot-reload or rolling restarts. **Blast-radius:** per-service credentials, least-privilege DB users (the API user can't `DROP TABLE`). PCI angle: key management/rotation is an explicit PCI DSS requirement family — one sentence of awareness lands well (§5.8).

</details>

#### Q30. Design rate limiting for a payments API. In-memory vs Redis? What do you limit on?

<details>
<summary>Answer</summary>

- **In-memory (`express-rate-limit` default):** fine for one process; useless across replicas — each pod has its own counters, so N pods = N× the intended limit. State it; it's the trap.
- **Distributed:** counters in **Redis**. Two algorithms to know:
  - **Fixed window** (INCR + EXPIRE): cheap, but bursts at window edges (2× limit straddling the boundary).
  - **Sliding window log** (sorted set of timestamps): accurate, slightly costlier — right for payment endpoints. Full implementation = machine-coding task §9-MC1.
- **What to key on (layered):** per-IP (bot floods), per-user/token (abuse), per-endpoint class (login/OTP get the tightest limits — credential stuffing & OTP-bombing are fintech-specific threats), plus per-downstream (protect the bank/biller API you call — a _client-side_ limiter/circuit breaker).
- **Responses:** `429` + `Retry-After` + `RateLimit-*` headers; **fail-open vs fail-closed** decision if Redis is down — for login/OTP fail-closed (security), for reads fail-open (availability). Naming that trade-off unprompted is a senior marker.

---
</details>

<!-- nav:start -->

---

[Folder index](./README.md) · [Next →](./02-python-shell-crash-cou-to-fintech-domain-primer.md)

<!-- nav:end -->
