---
title: JavaScript output quiz — 24 questions to Node.js memory leaks
description: 'Part 2 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: JavaScript output quiz — 24 questions; TypeScript —; Node.js —; Node…'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 2/9
---

# JavaScript output quiz — 24 questions to Node.js memory leaks

## 9. JavaScript output quiz — 24 questions

**Purpose: timed self-testing, not teaching.** Cover the answers, allow yourself **45 seconds each**, write your answer down before expanding.

> **Not a duplicate of the repo bank.** [05-tricky-output-puzzles.md](../../01-JavaScript/05-output-puzzles.md) holds 50+ puzzles with full explanations and [06-answers.md](../../01-JavaScript/05-output-puzzles.md) holds the worked solutions. These 24 are a **different, assessment-shaped set** — shorter and faster, covering the traps that auto-graded platforms favour. Where one maps to a repo puzzle, the link is on the answer.

### Q1. var in a loop

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);
```

<details>
<summary>Answer</summary>

**Expected output:** `3 3 3 0 1 2`
**Reason:** `var` has one function-scoped binding shared by all three callbacks; by the time the timers fire the loop is finished and `i` is 3. `let` creates a fresh binding per iteration that each closure captures.
**Common wrong answer:** `0 1 2 0 1 2`
→ [Puzzle 5](../../01-JavaScript/05-output-puzzles.md)

</details>

### Q2. microtask vs macrotask

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

<details>
<summary>Answer</summary>

**Expected output:** `A D C B`
**Reason:** synchronous code first, then the microtask queue drains completely before any macrotask, so `C` beats `B` even at zero milliseconds.
**Common wrong answer:** `A D B C`, assuming 0 ms means immediate.

</details>

### Q3. nextTick vs promise vs setImmediate (Node)

```js
setImmediate(() => console.log(1));
process.nextTick(() => console.log(2));
Promise.resolve().then(() => console.log(3));
setTimeout(() => console.log(4), 0);
console.log(5);
```

<details>
<summary>Answer</summary>

**Expected output:** `5 2 3 4 1`
**Reason:** synchronous `5`, then the nextTick queue which sits ahead of promises, then microtasks, then the loop itself — timers phase `4`, check phase `1`.
**Common wrong answer:** placing `3` before `2`. The `4` before `1` part at top level is usually this but genuinely timing-dependent; the `2` before `3` part is not.
→ [event loop](../../03-NodeJS/01-event-loop.md)

</details>

### Q4. async function return value

```js
async function f() { return 1; }
f().then(v => console.log(v));
console.log(2);
```

<details>
<summary>Answer</summary>

**Expected output:** `2 1`
**Reason:** an async function always returns a promise, so `.then` is a microtask and runs after the current synchronous block.
**Common wrong answer:** `1 2`

</details>

### Q5. await ordering

```js
async function a() { console.log(1); await b(); console.log(2); }
async function b() { console.log(3); }
a();
console.log(4);
```

<details>
<summary>Answer</summary>

**Expected output:** `1 3 4 2`
**Reason:** `a` runs synchronously up to the `await`; `b` runs synchronously through its body printing `3`; the `await` then yields, so `4` runs before `a` resumes at `2`.
**Common wrong answer:** `1 3 2 4`, forgetting that `await` yields even on an already-resolved value.

</details>

### Q6. Promise.all rejection

```js
const p = (n, ok = true) => new Promise((res, rej) =>
  setTimeout(() => (ok ? res(n) : rej(n)), n * 10));

Promise.all([p(1), p(2, false), p(3)])
  .then(v => console.log('ok', v))
  .catch(e => console.log('err', e));
```

<details>
<summary>Answer</summary>

**Expected output:** `err 2`
**Reason:** `all` rejects on the first rejection. `p(3)` still runs to completion — nothing is cancelled — its result is simply discarded.
**Common wrong answer:** `err [2]` (it is the raw reason, not an array), or believing `p(3)` is aborted.

</details>

### Q7. allSettled shape

```js
Promise.allSettled([Promise.resolve(1), Promise.reject('x')])
  .then(r => console.log(JSON.stringify(r)));
```

<details>
<summary>Answer</summary>

**Expected output:** `[{"status":"fulfilled","value":1},{"status":"rejected","reason":"x"}]`
**Reason:** `allSettled` never rejects; each entry is a status object. The key is `reason`, not `error`.
**Common wrong answer:** `[1,"x"]`

</details>

### Q8. this in a method vs an arrow

```js
const obj = {
  n: 42,
  reg() { return this.n; },
  arrow: () => this?.n,
};
console.log(obj.reg(), obj.arrow());
```

<details>
<summary>Answer</summary>

**Expected output:** `42 undefined`
**Reason:** `reg` is called as a method so `this` is `obj`. The arrow captured `this` from the enclosing module scope, where there is no `n`.
**Common wrong answer:** `42 42`

</details>

### Q9. losing this

```js
const counter = { n: 0, inc() { this.n++; return this.n; } };
const f = counter.inc;
console.log(f());
```

<details>
<summary>Answer</summary>

**Expected output:** `TypeError` in strict mode or an ES module; `NaN` in a sloppy-mode CommonJS file.
**Reason:** detaching the method loses the receiver. In strict mode `this` is `undefined`, so reading `.n` throws. In sloppy mode `this` becomes `globalThis`, `globalThis.n` is `undefined`, and `undefined++` is `NaN`.
**Why it matters:** this is the most common cause of "it works as `obj.method()` but breaks when passed as a callback." Fix with `bind` or an arrow wrapper.

</details>

### Q10. call vs apply vs bind

```js
function greet(a, b) { return `${this.name}${a}${b}`; }
const o = { name: 'X' };
console.log(greet.call(o, 1, 2), greet.apply(o, [3, 4]), greet.bind(o, 5)(6));
```

<details>
<summary>Answer</summary>

**Expected output:** `X12 X34 X56`
**Reason:** `call` takes arguments individually, `apply` takes an array, `bind` returns a new function with arguments partially applied.
**Common wrong answer:** expecting `bind` to invoke immediately. It returns a function.

</details>

### Q11. object reference

```js
const a = { v: 1 };
const b = a;
b.v = 2;
const c = { ...a };
c.v = 3;
console.log(a.v, b.v, c.v);
```

<details>
<summary>Answer</summary>

**Expected output:** `2 2 3`
**Reason:** `b` is the same reference, so the mutation is visible through `a`. Spread creates a new top-level object, so `c` is independent.
**Common wrong answer:** `1 2 3`

</details>

### Q12. shallow copy is shallow

```js
const orig = { user: { name: 'A' }, tags: ['x'] };
const copy = { ...orig };
copy.user.name = 'B';
copy.tags.push('y');
console.log(orig.user.name, orig.tags.length);
```

<details>
<summary>Answer</summary>

**Expected output:** `B 2`
**Reason:** spread copies one level; `user` and `tags` are still the same references.
**Fix:** `structuredClone(orig)`
**Common wrong answer:** `A 1`, assuming spread deep-copies. **This is the highest-frequency real bug on this list.**

</details>

### Q13. JSON round-trip losses

```js
const o = { a: undefined, b: () => 1, c: new Date(0), d: NaN, e: new Set([1]) };
console.log(JSON.parse(JSON.stringify(o)));
```

<details>
<summary>Answer</summary>

**Expected output:** `{ c: '1970-01-01T00:00:00.000Z', d: null, e: {} }`
**Reason:** `undefined` and functions are dropped from objects entirely, a `Date` serialises to a string and does not come back as a `Date`, `NaN` becomes `null`, and a `Set` has no JSON representation so it serialises as `{}`.
**Common wrong answer:** expecting `a` and `b` to survive, or `c` to still be a `Date`.

</details>

### Q14. destructuring defaults

```js
const { a = 1, b = 2, c = 3 } = { a: null, b: undefined };
console.log(a, b, c);
```

<details>
<summary>Answer</summary>

**Expected output:** `null 2 3`
**Reason:** destructuring defaults fire only for `undefined`, never for `null`. Same rule as default parameters.
**Common wrong answer:** `1 2 3`

</details>

### Q15. nested destructuring against null

```js
const res = { data: { items: [{ id: 7 }] }, meta: null };
const { data: { items: [{ id: first }] }, meta: { page } = {} } = res;
console.log(first, page);
```

<details>
<summary>Answer</summary>

**Expected output:** throws `TypeError: Cannot destructure property 'page' of 'res.meta' as it is null.`
**Reason:** the `= {}` default applies only when `meta` is `undefined`. It is `null`, so destructuring proceeds against `null` and throws.
**Common wrong answer:** `7 undefined`. This exact bug is why API contracts that use `null` for "absent" are painful to consume.

</details>

### Q16. ?? versus ||

```js
console.log(0 || 'd');
console.log(0 ?? 'd');
console.log('' || 'd');
console.log('' ?? 'd');
console.log(null ?? 'd');
```

<details>
<summary>Answer</summary>

**Expected output:** `d`, `0`, `d`, `` (empty string), `d`
**Reason:** `||` falls back on any falsy value — `0`, `''`, `false`, `NaN`. `??` falls back only on `null` and `undefined`.
**Why it matters:** `const port = cfg.port || 3000` silently ignores a legitimately configured port `0`, and `const limit = q.limit || 20` ignores `limit=0`.

</details>

### Q17. optional chaining short-circuit

```js
const o = null;
console.log(o?.a.b.c);
const p = { a: null };
console.log(p?.a?.b);
console.log(p.a.b);
```

<details>
<summary>Answer</summary>

**Expected output:** `undefined`, `undefined`, then throws `TypeError: Cannot read properties of null (reading 'b')`
**Reason:** `?.` short-circuits the _entire_ chain to its right, so the first line is safe despite `.b.c`. The third line has no guard.
**Common wrong answer:** expecting the first line to throw.

</details>

### Q18. coercion

```js
console.log([] + {});
console.log([] == false);
console.log('2' > '10');
console.log(2 > 10);
```

<details>
<summary>Answer</summary>

**Expected output:** `[object Object]`, `true`, `true`, `false`
**Reason:** `[]` stringifies to the empty string and `{}` to `[object Object]`. `[] == false` becomes `'' == 0` becomes `0 == 0`. Two strings compare **lexicographically**, so `'2' > '10'` because `'2' > '1'`. Numbers compare numerically.
**Where it bites for real:** sorting numeric strings from a database, and `arr.sort()` with no comparator, which sorts by string.

</details>

### Q19. equality table

```js
console.log(null == undefined, null === undefined);
console.log(NaN === NaN, Object.is(NaN, NaN));
console.log(0 === -0, Object.is(0, -0));
```

<details>
<summary>Answer</summary>

**Expected output:** `true false`, `false true`, `true false`
**Reason:** `null == undefined` is a special case of loose equality and they are loosely equal to nothing else. `NaN` is not equal to itself under `===`. `Object.is` treats `NaN` as equal to itself and distinguishes `+0` from `-0`.

</details>

### Q20. sort mutates, and sorts as strings

```js
const nums = [10, 9, 1];
const sorted = nums.sort();
sorted.push(99);
console.log(nums, sorted === nums);
```

<details>
<summary>Answer</summary>

**Expected output:** `[1, 10, 9, 99] true`
**Reason:** `sort` converts elements to strings by default, giving `'1' < '10' < '9'`, **and sorts in place**, returning the same array reference. So `sorted` _is_ `nums`.
**Fix:** `[...nums].sort((a, b) => a - b)`, or `nums.toSorted((a, b) => a - b)` on Node 20+.
**Common wrong answer:** `[10, 9, 1]` for `nums`, assuming `sort` returns a copy.

</details>

### Q21. reduce with no initial value

```js
console.log([1, 2, 3].reduce((a, b) => a + b));
console.log([].reduce((a, b) => a + b, 0));
console.log([].reduce((a, b) => a + b));
```

<details>
<summary>Answer</summary>

**Expected output:** `6`, `0`, then throws `TypeError: Reduce of empty array with no initial value`
**Reason:** with no initial value the first element seeds the accumulator; on an empty array there is nothing to seed with.
**Rule:** always pass the initial value. It also fixes the accumulator's type, which matters in TypeScript.

</details>

### Q22. array holes are not undefined

```js
const a = [1, , 3];
console.log(a.length, a.map(x => 2), 1 in a);
```

<details>
<summary>Answer</summary>

**Expected output:** `3`, `[2, <1 empty item>, 2]`, `false`
**Reason:** a hole is not `undefined` — the index genuinely does not exist. `map`, `forEach` and `filter` **skip holes** while preserving them in the output. `Array.from({length: 3})` produces real `undefined` values instead, which is why `new Array(3).map(...)` never works and `Array.from` does.

</details>

### Q23. class field versus prototype method

```js
class A {
  v = 1;
  m() { return 'proto'; }
  f = () => 'field';
}
const a = new A();
console.log(Object.keys(a), typeof A.prototype.m, typeof A.prototype.f);
```

<details>
<summary>Answer</summary>

**Expected output:** `[ 'v', 'f' ] function undefined`
**Reason:** class fields, including arrow-function fields, are own properties created per instance. Methods live on the prototype and are shared.
**Trade-off worth saying aloud:** arrow fields auto-bind `this`, which is handy for React callbacks, at the cost of one function object per instance — and they are invisible to prototype-level patching or spying in tests.

</details>

### Q24. the closer

```js
const arr = [1, 2, 3];
arr.forEach(async (n) => {
  await new Promise(r => setTimeout(r, 10));
  console.log(n);
});
console.log('done');
```

<details>
<summary>Answer</summary>

**Expected output:** `done`, then `1 2 3` about ten milliseconds later.
**Reason:** `forEach` ignores the returned promise entirely, so it does not wait — and **nothing can catch a rejection** from those callbacks. This is the number one async bug in real Node code.
**Fix:** `for (const n of arr) { await … }` for sequential, or `await Promise.all(arr.map(async n => …))` for parallel.
**Follow-up they will ask:** "Now do it with a concurrency limit of two." → §17 P25.

**Score yourself.** 20+ of 24 means ready. 15 to 19 means drill the misses against [05-tricky-output-puzzles.md](../../01-JavaScript/05-output-puzzles.md). Under 15 means JavaScript is your bottleneck and nothing else matters first.

- [ ] Ran all 24 cold, timed
- [ ] Re-ran the misses 48 hours later

</details>

## 10. TypeScript

🔵 Named in the JD as "modern JavaScript/TypeScript frameworks." Usually probed in conversation rather than auto-graded, but a TypeScript take-home is plausible.

**Revision:** [01-generics](../../02-TypeScript/01-generics.md) · [02-utility-types](../../02-TypeScript/02-utility-types.md) · [03-narrowing](../../02-TypeScript/03-narrowing.md) · [04-interfaces-vs-types](../../02-TypeScript/04-interfaces-vs-types.md) · [05-async-and-advanced](../../02-TypeScript/05-async-and-advanced.md) · [06-mnc-frequently-asked](../../02-TypeScript/06-mnc-frequently-asked.md)

### 10.1 The five worth rehearsing aloud

**1. interface versus type — 🔥🔥🔥🔥**

> "Interfaces are open. They support declaration merging, so a later declaration adds to an earlier one, which is how you augment third-party types. Type aliases are closed but far more expressive — unions, intersections, tuples, conditional and mapped types. My rule is interfaces for object shapes that might be extended or augmented, type aliases for everything else, unions especially, since an interface cannot express one."

**2. unknown versus any versus never — 🔥🔥🔥🔥**

> "`any` switches the checker off. `unknown` is the honest top type — it accepts anything but lets you do nothing until you narrow it, which is exactly what you want at a trust boundary like a request body or a third-party response. `never` is the bottom type: no value has it. It is what a function that always throws returns, and it is how you get compile-time exhaustiveness."

```ts
type Status = 'draft' | 'sent' | 'paid';

function label(s: Status): string {
  switch (s) {
    case 'draft': return 'Draft';
    case 'sent':  return 'Sent';
    case 'paid':  return 'Paid';
    default: {
      const _exhaustive: never = s; // add a status → this line stops compiling
      return _exhaustive;
    }
  }
}
```

Show that snippet. Exhaustiveness checking is the most useful thing TypeScript does that most people never use.

**3. Utility types — know these cold**

| Type | Does |
|---|---|
| `Partial<T>` | all properties optional — PATCH bodies |
| `Required<T>` | all properties required |
| `Readonly<T>` | all properties readonly |
| `Pick<T, K>` | keep the named keys |
| `Omit<T, K>` | drop the named keys — **the API-response idiom, `Omit<User, 'passwordHash'>`** |
| `Record<K, V>` | dictionary type |
| `ReturnType<F>` / `Parameters<F>` | derive from a function |
| `Awaited<T>` | unwrap a promise |
| `NonNullable<T>` | strip `null` and `undefined` |

**4. Type guards and narrowing — 🔥🔥🔥**

```ts
type ApiOk<T> = { ok: true;  data: T };
type ApiErr   = { ok: false; error: string };
type ApiResult<T> = ApiOk<T> | ApiErr;

// discriminated union — narrowing on the literal `ok` field
function unwrap<T>(r: ApiResult<T>): T {
  if (r.ok) return r.data;   // narrowed to ApiOk<T>
  throw new Error(r.error);  // narrowed to ApiErr
}

// user-defined type guard at an untrusted boundary
const isUser = (v: unknown): v is { id: string } =>
  typeof v === 'object' && v !== null &&
  'id' in v && typeof (v as { id: unknown }).id === 'string';
```

**Say this:** _"A type guard is a runtime check the compiler agrees to trust. Which means if I lie in the predicate, TypeScript believes me — so at a real trust boundary I would rather use Zod and get validation and the type from one source of truth."_ At UTEC you used Joi for exactly this, which is the real-experience version of that answer.

**5. Generics over an API layer — the practical one 🟠**

```ts
async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} → ${res.status}`);
  return res.json() as Promise<T>;
}

const user = await apiGet<{ id: string; email: string }>('/api/users/1');
```

**The follow-up that separates seniors:** "What is dishonest about that function?" The `as Promise<T>` is an unchecked assertion. The runtime shape is whatever the server sent; `T` is a hope. The fix is to parse with a schema and derive `T` from it.

**Also know:** `keyof`, `typeof`, mapped types, conditional types, function overloads, `satisfies`, and why an `enum` is often better replaced by a `const` object plus a union type, since enums emit runtime code and `const enum` behaves oddly across build tools.

- [ ] interface vs type, with the merging example
- [ ] unknown vs any vs never, plus the exhaustiveness snippet ✍️
- [ ] All nine utility types above
- [ ] Discriminated union and a user-defined type guard ✍️
- [ ] The honest answer about generically typed API responses

---

## 11. Node.js

🔵 The JD asks for "a strong understanding of server-side languages" and names the Node.js ecosystem. Your repo is strong here — [03-NodeJS/](../../03-NodeJS/01-event-loop.md) is six files, and the event-loop file alone runs about a thousand audited lines.

**Revision:** [01-event-loop](../../03-NodeJS/01-event-loop.md) · [02-async-patterns](../../03-NodeJS/02-async-patterns.md) · [03-streams-workers](../../03-NodeJS/03-streams-workers.md) · [04-error-handling](../../03-NodeJS/04-error-handling.md) · [05-express-design](../../03-NodeJS/05-express-design.md) · [06-mnc-frequently-asked](../../03-NodeJS/06-mnc-frequently-asked.md)

### 11.1 The architecture answer — say it with this precision

🔵 Highly likely in any Node round. **Never** answer with "Node is single-threaded so it can only do one thing." That single sentence marks you as mid-level, and §55 of your own brief calls it out.

**The layers, kept distinct:**

```text
┌─────────────────────────────────────────────────────────────┐
│  Your JavaScript                                            │
│  ONE thread. Your code never runs concurrently with itself. │
├─────────────────────────────────────────────────────────────┤
│  V8            compiles + runs JS, owns the heap and GC     │
├─────────────────────────────────────────────────────────────┤
│  libuv         the event loop + the thread pool             │
│    • event loop: phases, polls for completed I/O            │
│    • thread pool (default 4): fs, crypto, zlib, dns.lookup  │
├─────────────────────────────────────────────────────────────┤
│  OS async I/O  epoll / kqueue / IOCP                        │
│  Network sockets live HERE — NOT in the thread pool         │
└─────────────────────────────────────────────────────────────┘
```

**The 45-second spoken version:**

> "There is one thread running my JavaScript, so my code never races with itself and I get no data races for free. But the process is not single-threaded. V8 runs the JavaScript and owns the heap. libuv runs the event loop and also owns a small thread pool, four threads by default. The critical distinction people get wrong is what uses that pool: filesystem operations, `crypto.pbkdf2` and `scrypt`, `zlib`, and `dns.lookup`. **Network I/O does not** — sockets are handled by the operating system's own async mechanism, epoll or kqueue or IOCP, and the loop just polls for readiness. That is why one Node process can hold tens of thousands of open connections on four threads: the sockets were never occupying threads in the first place. When I genuinely need parallel CPU, that is worker threads, and when I need to use all the cores for the same server, that is cluster or multiple containers."

**Follow-ups you should expect:**

| Question | Answer |
|---|---|
| "So Node can't use multiple cores?" | One _event loop_ uses one core. `cluster` forks a process per core sharing a listening socket; in containers I would rather run N replicas and let the orchestrator schedule them, since a crashed replica is easier to reason about than a crashed fork |
| "What is `UV_THREADPOOL_SIZE`?" | Raises the pool above four. Worth doing for fs- or crypto-heavy workloads. **Story hook:** at Vkonnect, bcrypt logins queued behind file operations, and tuning the pool was part of that fix |
| "Why is bcrypt async better than sync?" | The sync version blocks the one JS thread for the entire cost factor. The async version goes to the thread pool, so other requests keep being served |
| "Event loop phases, in order?" | timers → pending callbacks → idle/prepare → **poll** → **check** (`setImmediate`) → close callbacks. `process.nextTick` and the microtask queue drain **between every phase**, not once per loop turn |

### 11.2 Concurrency vocabulary

- **Concurrency** is interleaving progress on many tasks. Node does this superbly with one thread.
- **Parallelism** is literally simultaneous execution on multiple cores. Node needs worker threads, cluster or multiple processes.
- **I/O-bound** work waits on something else — a database, an API, a disk. Node is excellent at it.
- **CPU-bound** work occupies the processor — hashing, image resizing, big JSON serialisation, parsing a huge CSV. This is where Node hurts, because it blocks the one thread and every other request queues behind it.
- **Thread-pool exhaustion** is the subtle one: fire fifty concurrent `fs.readFile` calls with four pool threads and requests 5 through 50 queue, even though the event loop looks idle. It presents as latency with low CPU, which is the confusing symptom.

### 11.3 Express and API design

**Revision:** [05-express-design.md](../../03-NodeJS/05-express-design.md) · [04-error-handling.md](../../03-NodeJS/04-error-handling.md)

The Particle41 cut — the things a full-stack interviewer actually probes:

**Middleware order is behaviour, not style.** Middleware runs in registration order. Auth must precede the route, error middleware must come last, and body parsing must precede anything reading `req.body`. A common bug is registering a 404 handler before routes that are declared later.

**Async errors do not propagate on their own.** In Express 4, a rejection inside an async handler is _not_ caught, and the request hangs until it times out.

```js
// ❌ Express 4: this rejection is never caught, the request hangs
app.get('/u/:id', async (req, res) => {
  const u = await db.find(req.params.id);
  res.json(u);
});

// ✅ wrap it
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
app.get('/u/:id', ah(async (req, res) => { res.json(await db.find(req.params.id)); }));

// ✅ centralized error middleware — four arguments, registered LAST
app.use((err, req, res, _next) => {
  const status = err.statusCode ?? 500;
  req.log?.error({ err, reqId: req.id }, 'request failed');
  res.status(status).json({
    error: {
      code: err.code ?? 'INTERNAL',
      // never leak internals on a 500
      message: status === 500 ? 'Internal server error' : err.message,
      requestId: req.id,
    },
  });
});
```

**Worth saying:** _"Express 5 finally forwards rejections from async handlers to the error middleware, so the wrapper becomes unnecessary — but I would still keep an explicit operational-versus-programmer-error distinction, because those two deserve different responses."_

**The rest of the API checklist**, each of which is a plausible follow-up:

| Concern | The senior answer |
|---|---|
| Validation | Schema at the edge — Zod or Joi. Reject early, never trust a client. **You did exactly this at UTEC across 245+ endpoints during the VAPT work** |
| Centralized errors | One `AppError` class with `statusCode` and `isOperational`; the middleware above; a stable machine-readable error code |
| Logging | Structured JSON (pino), one correlation id per request propagated to downstream calls, never log tokens or PII |
| Versioning | `/v1` in the path for a public API, because it is the most cacheable and debuggable. Header versioning is cleaner in theory and harder to operate |
| Pagination | Cursor-based for anything large or live; offset only for small, stable admin tables (§21) |
| Idempotency | An `Idempotency-Key` header on POST, stored with the response, so a retry replays rather than duplicates. Essential for payments — you used PayU at UTEC |
| Retries | Exponential backoff plus jitter, only on idempotent operations, with a circuit breaker so a slow dependency does not cascade |
| Rate limiting | Token bucket in Redis, keyed by user or API key rather than raw IP, returning `429` with `Retry-After` (§28.1) |
| Graceful shutdown | On `SIGTERM`, stop accepting connections, drain in-flight requests, close pools, then exit. Without this, every deploy drops requests |

- [ ] Architecture answer, spoken, without the single-threaded cliché
- [ ] Event loop phases in order, plus what uses the thread pool
- [ ] Async error wrapper and error middleware written from blank ✍️
- [ ] The nine API concerns above, one sentence each

---

## 12. Node.js performance — the 10,000-user scenario

🟡 **High probability at your level.** The JD explicitly names identifying "performance bottlenecks," and a scenario question is the cheapest way for an interviewer to test whether experience is real.

> **"A Node API is fine with 100 users. At 10,000 concurrent users response time explodes. How do you investigate?"**

### 12.1 The shape of a good answer

The mistake almost everyone makes is jumping straight to a fix. **Lead with the method, not the guess.** The point you are being scored on is that you measure before you change anything.

```text
        Reproduce under load (autocannon / k6)
                     │
              Look at the metrics
                     │
      ┌──────┬───────┼────────┬──────────┬─────────┐
     CPU   Memory  Event-  Database  External   Network
                   loop lag           APIs
                     │
             Isolate ONE bottleneck
                     │
              Fix the one thing
                     │
           Load test again — did it move?
                     │
           Repeat, or stop when the SLO is met
```

### 12.2 The spoken answer

> "First I would reproduce it, because a report is not a measurement. I would put load on a staging environment with autocannon or k6 at a level where the problem appears, so I have something I can rerun after each change.
>
> Then I read four numbers before touching any code. **CPU** — if it is pinned at 100%, I have compute in the request path. **Event-loop lag** — this is the one that is specific to Node, and it is the one I look at first. If lag is high while CPU is low, something is blocking the loop. If both are high, I have genuine CPU work. **Memory and the GC** — RSS climbing across the test without settling means a leak, and heavy old-space collection shows up as periodic latency spikes. **Downstream timing** — the p95 of every database query and every third-party call, because in my experience the API is usually innocent and something behind it is slow.
>
> That fork determines everything after it, so let me take the branches."

### 12.3 The branches — know each cause and its fix

| Symptom | Likely cause | Fix |
|---|---|---|
| High event-loop lag, low CPU | A sync call in the request path: `fs.readFileSync`, `JSON.parse` on a huge payload, `crypto.pbkdf2Sync`, a regex with catastrophic backtracking | Move to the async variant; stream large payloads; fix the regex. **This is the single most common cause** |
| High event-loop lag, high CPU | Genuine CPU work — image processing, PDF generation, big aggregations in JavaScript | Worker threads (§14), or move it out to a queue and return `202 Accepted` |
| CPU pinned across all cores | Under-provisioned, or one process on a multi-core box | `cluster`, or scale replicas horizontally behind a load balancer |
| Latency rises with concurrency, CPU low, DB CPU low | **Connection-pool exhaustion.** Requests are queuing for a connection | Size the pool deliberately; add timeouts; find the query that holds connections too long. **Story hook: this is precisely the Vkonnect evening-peak incident** |
| One endpoint slow, DB CPU high | Missing index, or a full table scan | `EXPLAIN`, then index (§19) |
| Query count scales with result count | **N+1** | Eager join, an `IN` batch, or DataLoader in GraphQL (§22) |
| Slow only for large result sets | No pagination; serialising tens of thousands of rows | Cursor pagination; stream the response |
| Repeated identical reads | No caching | Redis with a deliberate TTL and an explicit invalidation story (§27) |
| Latency tracks a third party | External API is the bottleneck | Timeouts, circuit breaker, cache, or make it asynchronous behind a queue |
| Latency grows over the test, memory climbing | Leak (§13) | Heap snapshots, diff them |
| Many small outbound calls | New TCP and TLS handshake each time | HTTP keep-alive: a shared `Agent` with `keepAlive: true` |
| Large JSON responses | Bandwidth and serialisation | gzip/brotli compression, field selection, pagination |

### 12.4 The close — what earns the senior mark

> "Then I would fix **one** thing and rerun the same load test, because if I change five things I learn nothing about which one mattered. And I would separate the two questions that get conflated here: is the service slow, or is it merely saturated? If a single request is slow at low load, that is an optimisation problem. If a single request is fast but p95 degrades under concurrency, that is a capacity or queueing problem, and the answer is more likely pool sizing, caching or horizontal scaling than clever code.
>
> Finally I would leave behind whatever was missing that made this hard to diagnose — event-loop lag on a dashboard, per-dependency latency, and an alert on the leading indicator instead of the customer complaint."

That last sentence is worth memorising. It is a _lead_ answer, and 🟢 a lead round is reported in this loop.

- [ ] Can deliver §12.2 unprompted in about ninety seconds
- [ ] Can name a cause and its fix for every row of §12.3
- [ ] Know one command to measure event-loop lag (`perf_hooks.monitorEventLoopDelay`, or Clinic.js)

---

## 13. Node.js memory leaks

🟡 A natural follow-up to §12, and a favourite for separating people who have run production from people who have not. **You have a real story here** — the Lambda stale-connection bug in [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md).

### 13.1 The nine sources

| Source | How it leaks |
|---|---|
| Module-scope / global state | A `const cache = {}` at module scope lives for the process's lifetime. Nothing evicts it |
| Uncleared timers | `setInterval` that is never cleared keeps its closure, and everything the closure references, alive forever |
| Event listeners | Adding a listener per request without removing it. The classic warning is `MaxListenersExceededWarning` |
| Closures | A callback closing over a large request or buffer keeps it alive as long as the callback is reachable |
| Unbounded caches | A `Map` used as a cache with no size limit and no TTL is a memory leak with a friendly name |
| Retained references | Keeping the whole parent object when you only needed one field. Very common with `Buffer.slice`, which shares the parent's memory |
| Large buffers | Reading a whole file into memory instead of streaming |
| Growing arrays | An in-memory queue, or an in-memory log or metrics array that is appended to and never drained |
| Connections | Pools that are created per request instead of once, or never closed |

### 13.2 How you investigate — the tool ladder

1. **Confirm it is a leak, not just a big heap.** Run steady load and watch `process.memoryUsage()` — specifically `heapUsed` and `rss` — across a long window. A leak _does not come back down after garbage collection_; a busy service simply plateaus higher. Without this step you will optimise something that was never broken.
2. **Reproduce under load**, so the growth is fast enough to see.
3. **Take two heap snapshots** with `node --inspect`, then Chrome DevTools → Memory → Heap snapshot: one at steady state, one after a few minutes of load.
4. **Diff them.** The Comparison view sorted by delta tells you which constructor grew. That single view solves most leaks.
5. **Follow the retainer path** on the largest offender. It shows you exactly what is holding the object, which is nearly always the actual answer.
6. **In production**, watch RSS and heapUsed in your APM (CloudWatch, Datadog, New Relic) with an alert on sustained growth, not on a single threshold breach.

**Vocabulary to use correctly:** RSS is the total resident memory of the process, which includes buffers and native memory. `heapUsed` is only V8's JavaScript heap. A leak in `Buffer`s shows in RSS while the heap looks calm — a distinction that impresses precisely because most candidates conflate them.

### 13.3 Five debugging scenarios

<details>
<summary>**Scenario 1 — memory climbs steadily, restarts fix it for a day**</summary>

**Findings:** heapUsed grows monotonically under constant traffic and never recovers after GC.
**Diagnosis path:** two snapshots and a diff. Growth concentrated in one constructor.
**Most likely culprits:** a module-scope `Map` cache with no eviction, or a `setInterval` accumulating.
**Fix:** bound the cache — an LRU with a max size and a TTL. You have an LRU implementation to reference at [16-DSA-Practice/design/lru-cache.js](../../16-DSA-Practice/design/01-lru-cache.md), which makes this a nice interview bridge from data structures to production.
**The line that scores:** "an unbounded cache is a memory leak with better marketing."

</details>

<details>
<summary>**Scenario 2 — MaxListenersExceededWarning after some hours**</summary>

**Findings:** the warning names an emitter and a count that crosses eleven.
**Diagnosis:** something registers a listener per request on a long-lived emitter — a shared database client, a socket, `process`.
**Fix:** register once at startup, or pair every `on` with an `off` in a `finally`. Raising `setMaxListeners` hides the symptom and is the wrong answer.
**Follow-up they may ask:** "when _is_ raising the limit correct?" When you genuinely have a known, bounded, larger number of subscribers, and you set it deliberately rather than to silence a warning.

</details>

<details>
<summary>**Scenario 3 — RSS is huge, heapUsed looks normal**</summary>

**Findings:** the JavaScript heap is calm, the process is enormous.
**Diagnosis:** native memory — `Buffer`s, or a native addon. Typically a file upload or an image pipeline reading whole files into memory.
**Fix:** stream instead of buffering — `pipeline(readStream, transform, writeStream)`. Also check `Buffer.slice`, which **shares** the parent buffer's memory, so slicing 10 bytes out of a 50 MB buffer can retain all 50 MB. `Buffer.from(slice)` copies and releases the parent.
**Story hook:** the UTEC S3 thumbnail and watermarking Lambdas are exactly this shape of workload.

</details>

<details>
<summary>**Scenario 4 — memory spikes only during the nightly report**</summary>

**Findings:** a sawtooth, correlated with a cron job. Sometimes an out-of-memory kill.
**Diagnosis:** the job loads an entire result set into an array before writing it.
**Fix:** stream the query and process in batches; write output as a stream rather than building one giant string. If it must be in memory, give the job its own process so it cannot take the API down with it.
**The senior point:** an API process and a batch process have opposite memory profiles and should not share a container.

</details>

<details>
<summary>**Scenario 5 — a serverless function degrades across invocations**</summary>

**Findings:** cold invocations are fine, warm containers get slower and occasionally return stale data.
**Diagnosis:** module-scope state persisting across invocations on a reused container — a growing array, or a pooled connection that the database has since closed.
**Fix:** treat module scope as deliberately shared. Cache only what is safe to share (configuration, a client), never per-request state. For connections, validate before reuse and handle the server-gone-away error with a reconnect.
**This is your real story.** Per your behavioural notes, the UTEC Lambdas were returning intermittently stale data because Lambda reused MySQL connections that had already timed out; the fix was pooling with keep-alive checks, a health-check query before reuse, and automatic reconnection, taking intermittent errors from roughly 5% to near zero. Tell it in that order: symptom, hypothesis, evidence, fix, measurement.

</details>

- [ ] All nine leak sources
- [ ] The RSS-versus-heapUsed distinction
- [ ] Taken an actual heap snapshot at least once ✍️
- [ ] Scenario 5 told out loud in under two minutes

---

<!-- nav:start -->

---

[← Previous](./01-do-not-enter-the-asses-to-javascript.md) · [Folder index](./README.md) · [Next →](./03-worker-threads-vs-clus-to-html-css-the-reported.md)

<!-- nav:end -->
