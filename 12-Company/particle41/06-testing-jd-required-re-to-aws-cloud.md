---
title: Testing — JD-required repo gap to AWS / cloud
description: 'Part 6 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: Testing — JD-required repo gap; Debugging round — 12 find-the-bug ex…'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 6/9
series: {B: Bug hunt}
---

# Testing — JD-required repo gap to AWS / cloud

## 24. Testing — JD-required repo gap

> **Repo status: ❌** [04-React/08-testing.md](../../04-React/07-testing.md) is **72 lines, React-only**, and was itself salvaged out of another company's prep file. **There is no backend testing content in this repository at all.** 🔵 The JD names it twice, as a responsibility: _"write unit tests and validate the functionality of developed features, and write integration tests to ensure different elements function as intended."_
>
> **After the interview, create `03-NodeJS/08-testing-jest-supertest.md`** — it is already listed as a planned file in `_meta/state.json` and still unwritten.

### 24.1 The testing philosophy answer

> "I think in terms of confidence per unit of maintenance. Unit tests for logic with real branching — pricing, validation, state transitions — because they are fast and they pin behaviour precisely. Integration tests at the API boundary for the paths that actually matter, because they are what tell me the wiring works, and wiring is where things break. A thin end-to-end layer over the flows that lose money if they break.
>
> The rule I hold to is testing behaviour rather than implementation. If I refactor a service and the tests break while the behaviour did not, the tests were wrong. That is also why I mock at the edges — the database, the third-party HTTP call, the clock — and not at every internal function boundary. Over-mocked tests pass while production is broken, which is worse than no test at all because it is a false signal."

That paragraph answers "what's your testing strategy" at senior level. Rehearse it.

### 24.2 Unit versus integration versus end-to-end

| | Unit | Integration | E2E |
|---|---|---|---|
| Scope | one function or module | route → service → repository → test database | real browser, full stack |
| Dependencies | mocked | real database, mocked third parties | everything real |
| Speed | milliseconds | hundreds of milliseconds | seconds |
| Tells you | this logic is right | the pieces fit | the user can do the thing |
| Tools | Jest / Vitest | **Jest + Supertest** | Playwright / Cypress |

### 24.3 The API under test

```js
// src/routes/orders.js
router.post('/orders', authenticate, validate(createOrderSchema), async (req, res, next) => {
  try {
    const order = await orderService.create(req.user.id, req.body);
    res.status(201).location(`/v1/orders/${order.id}`).json(order);
  } catch (err) { next(err); }
});
```

### 24.4 Write these five tests

🔵 This is exactly the exercise the JD implies, and 🟠 it is a plausible take-home component.

```js
import request from 'supertest';
import app from '../src/app.js';
import { orderService } from '../src/services/order.service.js';

jest.mock('../src/services/order.service.js');

const auth = (t = 'valid.jwt.here') => ['Authorization', `Bearer ${t}`];

describe('POST /v1/orders', () => {
  afterEach(() => jest.resetAllMocks());   // isolation: no test may depend on another

  // 1 — SUCCESS
  it('creates an order and returns 201 with a Location header', async () => {
    orderService.create.mockResolvedValue({ id: 'o1', total: 100 });

    const res = await request(app)
      .post('/v1/orders').set(...auth())
      .send({ items: [{ productId: 'p1', qty: 2 }] });

    expect(res.status).toBe(201);
    expect(res.headers.location).toBe('/v1/orders/o1');
    expect(res.body).toEqual({ id: 'o1', total: 100 });
    // assert the boundary too — that the service got what the route promised
    expect(orderService.create).toHaveBeenCalledWith('u1', {
      items: [{ productId: 'p1', qty: 2 }],
    });
  });

  // 2 — INVALID INPUT
  it('rejects an empty items array with 400 and a field-level error', async () => {
    const res = await request(app).post('/v1/orders').set(...auth()).send({ items: [] });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
    expect(res.body.error.details[0].field).toBe('items');
    expect(orderService.create).not.toHaveBeenCalled();   // ← proves it failed at the edge
  });

  // 3 — UNAUTHORIZED
  it('returns 401 when the Authorization header is missing', async () => {
    const res = await request(app).post('/v1/orders').send({ items: [{ productId: 'p1', qty: 1 }] });
    expect(res.status).toBe(401);
    expect(orderService.create).not.toHaveBeenCalled();
  });

  // 4 — NOT FOUND
  it('returns 404 when a referenced product does not exist', async () => {
    orderService.create.mockRejectedValue(
      Object.assign(new Error('product not found'), { statusCode: 404, code: 'PRODUCT_NOT_FOUND' })
    );
    const res = await request(app).post('/v1/orders').set(...auth())
      .send({ items: [{ productId: 'ghost', qty: 1 }] });

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('PRODUCT_NOT_FOUND');
  });

  // 5 — DATABASE FAILURE
  it('returns 500 without leaking internals when the database fails', async () => {
    orderService.create.mockRejectedValue(new Error('ECONNREFUSED 10.0.0.5:3306'));
    const res = await request(app).post('/v1/orders').set(...auth())
      .send({ items: [{ productId: 'p1', qty: 1 }] });

    expect(res.status).toBe(500);
    expect(res.body.error.message).toBe('Internal server error');
    expect(JSON.stringify(res.body)).not.toContain('10.0.0.5');   // ← a SECURITY assertion
  });
});
```

**Four things in that file are what an interviewer is actually looking for:** asserting the call _into_ the service, not only the response; asserting the service was **not** called on a rejected request; asserting the `Location` header rather than only the status; and asserting that internals do not leak on a 500. That last one is a security test disguised as an error test, and almost nobody writes it.

### 24.5 The techniques worth naming

- **Testing async:** always `await` or return the promise. A forgotten `await` makes a test pass while asserting nothing — the single most common false-green in JavaScript testing.
- **Rejections:** `await expect(fn()).rejects.toThrow(AppError)`.
- **Time:** `jest.useFakeTimers()` and `jest.advanceTimersByTime(300)` — this is how you test the debounce from §17 P13 without a real 300 ms wait.
- **HTTP mocking:** `nock` or `msw`. Do not hit a third party in a test suite.
- **Test isolation:** each test sets up its own data and cleans up. Tests that must run in a given order are broken tests. Use a transaction rolled back per test, or truncate between tests.
- **Test data:** factory functions with overrides, `makeOrder({ status: 'paid' })`, so a schema change is one edit rather than forty.
- **Coverage:** useful as a _floor_ on critical paths, actively harmful as a target — chasing 100% produces tests written to touch lines rather than to assert behaviour. Say that; it reads as experience.
- **React Testing Library:** query by role and label, the way a user finds things, not by test id or class. `userEvent` over `fireEvent`. Wrap network in `msw`. → [04-React/08-testing.md](../../04-React/07-testing.md)

- [ ] The philosophy answer, rehearsed aloud
- [ ] The five tests typed and run against a real Express app ✍️
- [ ] Fake timers used to test debounce ✍️
- [ ] Can explain why over-mocking is worse than no test

---

## 25. Debugging round — 12 find-the-bug exercises

🟠 Predicted, but strongly implied: 🔵 the JD names "identify and resolve software defects, code smells, and performance bottlenecks," and 🟢 live coding is reported. Being handed broken code is the cheapest way to test debugging.

**Read each, find the bug, then expand.**

### B1. async/await in a loop

```js
async function getAll(ids) {
  const out = [];
  ids.forEach(async (id) => out.push(await fetchUser(id)));
  return out;   // always []
}
```

<details>
<summary>Bug + fix</summary>

`forEach` does not await its callback, so `getAll` returns before any push happens — and rejections are unhandleable. Fix: `return Promise.all(ids.map(fetchUser))`, or a `for…of` loop with `await` if sequencing matters. Add bounded concurrency (§17 P15) when `ids` can be large.

</details>

### B2. the promise that never rejects visibly

```js
app.get('/u/:id', async (req, res) => {
  const user = await db.findUser(req.params.id);   // throws when the DB is down
  res.json(user);
});
```

<details>
<summary>Bug + fix</summary>

In Express 4 a rejection inside an async handler is not caught, so `next(err)` is never called, the response is never sent, and **the request hangs until the client times out**. Fix: the `asyncHandler` wrapper from §11.3, or Express 5. Also: no 404 handling when the user does not exist.

</details>

### B3. error middleware that never runs

```js
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));
app.get('/health', (req, res) => res.send('ok'));
```

<details>
<summary>Bug + fix</summary>

Error middleware is registered **before** the routes, so it never sees their errors — Express matches in registration order. Move it last. Second bug: `err.message` is returned to the client on a 500, leaking internals. Return a generic message and log the detail with a request id.

</details>

### B4. the memory leak

```js
const cache = {};
app.get('/report/:id', async (req, res) => {
  const { id } = req.params;
  if (!cache[id]) cache[id] = await buildExpensiveReport(id);
  res.json(cache[id]);
});
```

<details>
<summary>Bug + fix</summary>

An unbounded module-scope cache that nothing evicts — heap grows until the process dies, and reports are served stale forever. Fix: an LRU with a max size and a TTL, or Redis with an explicit expiry, plus an invalidation rule. **Second, subtler bug:** two concurrent requests for a cold `id` both run the expensive build. Cache the _promise_ rather than the resolved value to deduplicate in-flight work.

</details>

### B5. the stale closure

```jsx
function Timer() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN(n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>{n}</p>;
}
```

<details>
<summary>Bug + fix</summary>

The interval closes over `n` from the first render, so it forever computes `0 + 1`, and the display sticks at 1. Fix: the functional update `setN(c => c + 1)`, which needs no dependency at all. Alternative fixes: add `n` to the deps and accept the interval being recreated, or hold the latest value in a ref (§15.1).

</details>

### B6. the useEffect race

```jsx
useEffect(() => {
  fetch(`/api/search?q=${q}`).then(r => r.json()).then(setResults);
}, [q]);
```

<details>
<summary>Bug + fix</summary>

Three bugs. No cleanup, so a slow earlier response can land after a faster later one and overwrite it with stale data — a correctness bug. No error handling, so a failed fetch rejects unhandled. And `q` is not URL-encoded, so a query containing `&` or `#` breaks the request. Fix: `AbortController` plus an `alive` flag, a `.catch`, and `encodeURIComponent` (§15.1).

</details>

### B7. the SQL bug

```js
const q = `SELECT * FROM users WHERE name LIKE '%${req.query.name}%' ORDER BY ${req.query.sort}`;
const rows = await db.query(q);
```

<details>
<summary>Bug + fix</summary>

**SQL injection on both interpolations.** Fix the `LIKE` with a parameter: `WHERE name LIKE ?` with `` `%${name}%` `` passed as a value. **The `ORDER BY` cannot be parameterised** — placeholders bind values, not identifiers — so it must be whitelisted: `const sort = ALLOWED.includes(req.query.sort) ? req.query.sort : 'created_at'`. That second half is the part most candidates miss, because they only think about the `WHERE` clause. Also: `SELECT *` will happily return the password hash, and there is no `LIMIT`.

</details>

### B8. the MongoDB bug

```js
const user = await User.findOne({ email: req.body.email, password: req.body.password });
if (user) return res.json({ token: sign(user) });
```

<details>
<summary>Bug + fix</summary>

**NoSQL injection.** A JSON body of `{"email":{"$gt":""},"password":{"$gt":""}}` matches the first user in the collection and logs the attacker in as them. Two independent failures: the body is not type-validated, and **the password is stored and compared in plaintext**. Fix: validate that both fields are strings, look up by email alone, then `bcrypt.compare` the password against a stored hash. Also return the same generic error for unknown email and wrong password, so the endpoint does not enumerate accounts.

</details>

### B9. the race condition

```js
async function withdraw(accountId, amount) {
  const acct = await db.get(accountId);
  if (acct.balance < amount) throw new Error('insufficient funds');
  await db.update(accountId, { balance: acct.balance - amount });
}
```

<details>
<summary>Bug + fix</summary>

Classic read-then-write race. Two concurrent withdrawals both read a balance of 100, both pass the check, and both write 50 — the account has paid out 100 twice. The `await` between the read and the write is precisely where another request interleaves.

Three fixes, and naming more than one is the senior answer: do it in **one atomic statement**, `UPDATE accounts SET balance = balance - ? WHERE id = ? AND balance >= ?` and check the affected-row count; or take a **pessimistic lock** with `SELECT … FOR UPDATE` inside a transaction; or use **optimistic concurrency** with a version column and retry on conflict. The atomic single statement is usually best because it needs no lock held across a round-trip.

</details>

### B10. the authentication bug

```js
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  const payload = jwt.decode(token);
  if (!payload) return res.status(401).json({ error: 'unauthorized' });
  req.user = payload;
  next();
}
```

<details>
<summary>Bug + fix</summary>

**`jwt.decode` does not verify the signature.** It just base64-decodes. Anyone can hand-craft `{"sub":"admin","role":"admin"}`, base64 it, and be an administrator. Fix: `jwt.verify(token, key, { algorithms: ['RS256'], issuer, audience })` inside a try/catch — and **pin the algorithm explicitly** to close the `alg: none` attack. Secondary issues: no expiry check (which `verify` handles), and the whole token payload is trusted as `req.user` rather than extracting the claims you need.

</details>

### B11. the performance bug

```js
app.get('/orders', async (req, res) => {
  const orders = await Order.find({});
  for (const o of orders) {
    o.customer = await Customer.findById(o.customerId);
    o.items    = await Item.find({ orderId: o._id });
  }
  res.json(orders);
});
```

<details>
<summary>Bug + fix</summary>

Three compounding problems. **No pagination** — `find({})` loads every order in the collection into memory. **N+1, twice over** — two extra queries per order, so 1,000 orders means 2,001 queries, executed **sequentially** because each is awaited in the loop. And the whole thing is serialised into one enormous JSON response.

Fix: paginate with a cursor and a limit; replace the loop with one `$lookup` aggregation, or batch with `Customer.find({_id: {$in: ids}})` and `Item.find({orderId: {$in: ids}})` and stitch in memory; and return only the fields the client needs. This single example touches §12, §18 and §22 — it is the best all-round rehearsal on this list.

</details>

### B12. the blocked event loop

```js
app.get('/report', (req, res) => {
  const raw = fs.readFileSync('./big.json', 'utf8');
  const rows = JSON.parse(raw);
  const hash = crypto.pbkdf2Sync(req.query.k, 'salt', 100000, 64, 'sha512');
  res.json({ n: rows.length, hash: hash.toString('hex') });
});
```

<details>
<summary>Bug + fix</summary>

Every operation here is synchronous, so the one JavaScript thread is blocked for the whole duration and **no other request is served** — including health checks, which is how this takes an instance out of the load balancer. Symptom: event-loop lag through the roof while CPU may look moderate.

Fix: `fs.promises.readFile`, or better, stream and parse incrementally so a large file does not enter the heap whole; `crypto.pbkdf2` in its async form, which uses the libuv thread pool; and if the parsing is genuinely heavy, a worker thread or a queued job returning `202` (§14). Note the honest nuance: async `pbkdf2` does not make it free, it moves it to the pool — with four pool threads, five concurrent requests still queue.

- [ ] All 12 diagnosed without expanding the answer
- [ ] B9 — can name all three race fixes
- [ ] B10 — can explain decode versus verify
- [ ] B11 — can name all three problems

</details>

## 26. Code review round — 5 exercises

🟡 **This section carries extra weight for Particle41 specifically.** 🔵 The JD names design patterns, best practices, code smells and maintainability, and ✅ the company's own positioning is an "Agentic Software Factory" where engineers **review AI-generated output** rather than typing every line. Judging code is close to the centre of the job as they describe it. §29 continues this theme.

**For each: what problems can you identify?** Try to find them before expanding. **Review in a fixed order** — correctness, then security, then performance, then maintainability — so you never freeze wondering what to say first.

<details>
<summary>**R1 — the user registration endpoint**</summary>

```js
app.post('/register', async (req, res) => {
  const { email, password, role } = req.body;
  const existing = await db.query(`SELECT * FROM users WHERE email = '${email}'`);
  if (existing.length) return res.status(400).send('User exists');
  const id = await db.query(
    `INSERT INTO users (email, password, role) VALUES ('${email}', '${password}', '${role}')`
  );
  console.log('registered', email, password);
  res.json({ id, email, role, apiKey: 'sk_live_4eC39H' });
});
```

**Security** — SQL injection on every interpolation. **The password is stored in plaintext**; it must be bcrypt or argon2id. **`role` comes from the request body**, so anyone can register as an administrator: this is a privilege-escalation vulnerability and it is the most serious defect here. The password is written to the logs. A live secret key is hardcoded and returned to the client.
**Correctness** — a race between the existence check and the insert means two concurrent registrations both pass; the real defence is a unique constraint on `email` plus catching the duplicate-key error. No input validation on email format or password strength.
**API design** — 400 for an existing user should probably be 409 Conflict. The response body is a bare string rather than the error envelope. No rate limiting on a public endpoint invites enumeration and abuse.
**Maintainability** — data access, business logic and HTTP are all in one handler; none of this is unit-testable without an HTTP server (§21.6).
**The line to say:** _"I'd block this on the role assignment and the plaintext password before we even discuss style."_ Leading with severity is how a senior reviews.

</details>

<details>
<summary>**R2 — the data-processing service**</summary>

```js
class ReportService {
  async generate(userId) {
    const user = await db.users.findById(userId);
    const orders = await db.orders.find({ userId });
    let total = 0;
    for (const o of orders) {
      const items = await db.items.find({ orderId: o.id });
      for (const i of items) total += i.price * i.qty;
    }
    const csv = orders.map(o => `${o.id},${o.date},${total}`).join('\n');
    fs.writeFileSync(`/tmp/${userId}.csv`, csv);
    await sendEmail(user.email, 'Report', csv);
    return { total };
  }
}
```

**Performance** — N+1 on items, executed sequentially. Unbounded: a user with 100,000 orders builds the whole CSV in memory. `writeFileSync` blocks the event loop (§12).
**Correctness** — `total` is accumulated across all orders but written into **every CSV row**, so each row shows the grand total rather than that order's total. That is a real, shipped-looking bug and finding it is the point of the exercise.
**Security** — `userId` is interpolated into a filesystem path, so a crafted value is a path-traversal risk. There is no check that the caller is allowed to read this user's data.
**Reliability** — if `sendEmail` fails the work is lost with no retry. The temp file is never cleaned up. Nothing is transactional.
**Design** — the class does four unrelated things: query, compute, render, deliver. Split it, and move the whole thing to a queued job that writes to object storage and emails a presigned link — which is exactly the UTEC pattern you built.

</details>

<details>
<summary>**R3 — the React component**</summary>

```jsx
function UserList({ filter }) {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch('/api/users').then(r => r.json()).then(setUsers);
  });
  const visible = users.filter(u => u.name.includes(filter));
  return (
    <ul>
      {visible.map((u, i) => (
        <li key={i} onClick={() => alert(u.id)}
            dangerouslySetInnerHTML={{ __html: u.bio }} />
      ))}
    </ul>
  );
}
```

**The critical bug** — `useEffect` has **no dependency array**, so it runs after _every_ render. It fetches, sets state, re-renders, fetches again: an infinite request loop that will hammer the API. This is the one to lead with.
**Security** — `dangerouslySetInnerHTML` with a user-supplied bio is stored XSS. Either render it as text or sanitise with DOMPurify.
**Correctness** — the index as a key breaks when the filtered list reorders. `u.name.includes(filter)` throws if `name` is null, and it is case-sensitive, which is probably not intended.
**Performance** — no cleanup, so unmounting mid-flight sets state on a dead component and a slow response can overwrite a newer one. Filtering runs on every render.
**Accessibility** — a click handler on a non-interactive `li` with no keyboard equivalent and no role.

</details>

<details>
<summary>**R4 — the API client with a retry**</summary>

```js
const API_KEY = 'sk_live_51H8xK2eZvKYlo2C';

export async function callPaymentApi(payload) {
  for (let i = 0; i < 5; i++) {
    try {
      const res = await fetch('https://api.payments.com/charge', {
        method: 'POST',
        headers: { 'X-Api-Key': API_KEY },
        body: JSON.stringify(payload),
      });
      return await res.json();
    } catch (e) {
      console.log('retrying');
    }
  }
}
```

**Security** — a live payment key hardcoded in source, which is now in git history forever. Move it to a secrets manager and **rotate the key**, because deleting the line does not un-leak it.
**Correctness, and this is the severe one** — retrying a **non-idempotent charge** can bill the customer up to five times. It needs an idempotency key so the provider deduplicates (§21). Worse, `fetch` **does not throw on a 4xx or 5xx**; it only rejects on a network failure. So `res.ok` is never checked, an error body is returned as if it were success, and the retry loop does not even fire for the cases you wanted to retry.
**Reliability** — no backoff, so five immediate retries amplify load against a struggling dependency; no jitter; no timeout, so a hung connection hangs the caller forever; no circuit breaker. Falling out of the loop returns `undefined` rather than throwing, so the caller cannot tell success from failure.
**Observability** — `console.log('retrying')` records nothing useful: no attempt number, no status, no request id, no correlation to the payload.
**Fix:** §17 P16 plus an explicit timeout, an `res.ok` check, retry only on 429 and 5xx, and an idempotency key.

</details>

<details>
<summary>**R5 — the "clever" utility**</summary>

```js
export const p = (a, b, c) => a ? (b ? a[b] ? a[b] : c : a) : c;

export function process(data) {
  var result = [];
  for (var i = 0; i < data.length; i++) {
    if (data[i].type == 'A') { result.push({ ...data[i], v: data[i].val * 1.1 }); }
    else if (data[i].type == 'B') { result.push({ ...data[i], v: data[i].val * 1.2 }); }
    else if (data[i].type == 'C') { result.push({ ...data[i], v: data[i].val * 1.3 }); }
  }
  return result;
}
```

**Maintainability** — `p` is unreadable and untestable, and its name conveys nothing. The nested ternary should be `a?.[b] ?? c`. `process` shadows a Node global, which is a genuine hazard.
**Design** — the multiplier chain is a lookup table pretending to be control flow: `const RATES = { A: 1.1, B: 1.2, C: 1.3 }` turns three branches into one line, and adding a type becomes a data change rather than a code change. Unknown types are silently dropped, which hides bad data instead of surfacing it. Floating-point multiplication on what look like monetary values will produce rounding errors — money should be integer minor units.
**Style** — `var` instead of `const`; `==` instead of `===`; an index loop where `map` or `flatMap` expresses the intent.
**The review point that matters most:** these are not style nits, they are a maintenance cost. **But say the constructive version:** "the multiplier table would make this a data change rather than a code change" lands far better than "this is bad code." 🔵 The JD explicitly names collaboration and mentoring, and how you deliver a review is being assessed alongside what you find.

</details>

### 26.1 The review framework — use this out loud

1. **Correctness** — does it do what it claims? Edge cases, error paths, races.
2. **Security** — injection, authentication, authorisation, secrets, data exposure.
3. **Performance** — N+1, unbounded queries or memory, blocking calls, missing pagination.
4. **Reliability** — retries, timeouts, idempotency, partial failure, cleanup.
5. **Maintainability** — naming, structure, testability, duplication.
6. **Tests** — what is missing, and what would you require before merging?

**Then rank by severity and say so:** "blockers, then things I'd want changed, then preferences." A reviewer who does not distinguish between a privilege-escalation bug and a `var` is not yet a senior reviewer, and that distinction is precisely what §29 says Particle41 is hiring for.

- [ ] All five reviewed before expanding
- [ ] Found the role-assignment bug in R1
- [ ] Found the running-total bug in R2
- [ ] Found the missing dependency array in R3
- [ ] Found the double-charge risk and the `res.ok` bug in R4
- [ ] Can deliver a review constructively, ranked by severity

---

## 27. AWS / cloud

🔵 The JD names AWS, Azure and GCP together, which is services-company phrasing for "some cloud, we will place you." AWS is your strongest platform, so lead with it and be brief and honest about the other two.

**Revision:** [15-AWS-Services/00-cheatsheet.md](../../15-AWS-Services/00-cheatsheet.md) · [compute](../../15-AWS-Services/01-compute.md) · [databases](../../15-AWS-Services/03-databases.md) · [messaging-integration](../../15-AWS-Services/05-messaging-integration.md) · [networking](../../15-AWS-Services/04-networking.md) · [security](../../15-AWS-Services/07-security.md) · [storage](../../15-AWS-Services/02-storage.md) · [iac-devops](../../15-AWS-Services/06-iac-devops.md)

**Your credibility here is unusually high:** UTEC ran 245+ Lambda functions across five nested CloudFormation stacks. Very few candidates at this level have operated serverless at that size. Do not undersell it.

### 27.1 The four practical questions

<details>
<summary>**"When would you choose Lambda over EC2?"**</summary>

> "It comes down to the traffic shape and who I want operating the thing. Lambda when the workload is spiky or unpredictable, when the work is genuinely event-driven, and when I would rather not own patching, scaling and capacity — I pay per invocation and idle costs nothing. EC2, or a container on ECS or EKS, when the load is steady, when I need long-running processes or WebSocket connections, when I have specific runtime or memory requirements, or when the per-request price at high steady volume makes Lambda more expensive than a reserved instance.
>
> The honest costs of Lambda that people skip: cold starts, especially in a VPC; the fifteen-minute execution ceiling; and the database connection problem, because a thousand concurrent Lambdas will exhaust a relational connection pool, which is why RDS Proxy exists. We ran into exactly that at UTEC and used RDS Proxy plus connection reuse.
>
> UTEC was the right call for Lambda — bursty traffic driven by campaigns, hundreds of small independent handlers, and no server management for a 110-person team. If it had been one steady high-throughput service, I would have containerised it."

Volunteering the drawbacks is what makes this answer land.

</details>

<details>
<summary>**"SNS versus SQS versus EventBridge?"**</summary>

| | SNS | SQS | EventBridge |
|---|---|---|---|
| Model | pub/sub fan-out, push | queue, pull | event bus with content-based routing |
| Consumers | many, each gets a copy | one consumer per message | many, filtered by rule |
| Retention | none — no consumer means the message is gone | up to 14 days | archive and replay |
| Ordering | FIFO topics available | FIFO queues available | no ordering guarantee |
| Use for | one event, several reactions | decoupling and buffering work | routing by event content, third-party and SaaS integration |

> "The pattern I actually used at UTEC is SNS fan-out into SQS per consumer, which is the standard combination — SNS gives you one-to-many so the publisher doesn't need to know its subscribers, and the SQS queue in front of each consumer gives you buffering, retries and a dead-letter queue. In the notification engine, one publish reached push, SMS, email and WhatsApp independently, so a failure in the email path could not block SMS, and adding a channel was a new subscription rather than a code change.
>
> EventBridge is the one I would reach for when routing depends on the _content_ of the event, or when integrating a SaaS provider, and it gives you archive and replay, which SNS does not. For high-throughput internal fan-out, SNS plus SQS is cheaper and simpler."

</details>

<details>
<summary>**"How would you make a Node API highly available on AWS?"**</summary>

> "Multi-AZ at every layer, because a single availability zone is a single point of failure.
>
> Containers on ECS Fargate across at least two availability zones, behind an Application Load Balancer doing health checks and draining unhealthy targets. Auto-scaling on a signal that reflects the real bottleneck — for a Node API that is usually request count or latency rather than CPU, since an I/O-bound service can be saturated at 30% CPU. RDS Multi-AZ with automatic failover, and read replicas if reads dominate. ElastiCache for sessions and hot reads so the database is not the hot path. Anything slow or failure-prone goes behind SQS so a spike queues instead of timing out.
>
> Then the parts people forget: graceful shutdown on SIGTERM so a deploy does not drop in-flight requests; rolling or blue-green deploys; CloudWatch alarms on p95 latency, error rate and queue depth rather than only on CPU; and a tested runbook. Availability is an operational property, not an architecture diagram — if failover has never been rehearsed, you do not know that you have it.
>
> The serverless variant of the same thing is API Gateway plus Lambda, which is multi-AZ by default. That is what UTEC ran, and it is why availability was largely someone else's problem — but the trade is cold starts and the connection-pool issue, so it is a choice, not a free win."

</details>

<details>
<summary>**"How do you handle secrets and least privilege?"**</summary>

> "Secrets Manager or SSM Parameter Store with encryption, never environment variables committed anywhere, and rotation where the service supports it. For IAM, a role per function or service with only the actions and resources it needs — the failure mode I have actually seen is a shared execution role that accumulates permissions until every function can do everything, which is how one compromised handler becomes total compromise. At UTEC we had a shared Lambda execution role, and that is genuinely the thing I would change if I rebuilt it: scoping per stack would have cost little and bought real blast-radius reduction."

Naming a weakness in your own architecture, with the fix, is one of the strongest senior signals available. Interviewers remember it.

</details>

### 27.2 The service map worth having ready

| Need | Service | The one thing to say |
|---|---|---|
| Compute | Lambda / ECS Fargate / EC2 | Event-driven vs containerised vs full control |
| API front door | API Gateway / ALB | Gateway gives auth, throttling and validation for free; ALB is cheaper at very high volume |
| Object storage | S3 | Presigned URLs so uploads bypass your API; lifecycle rules to Infrequent Access and Glacier |
| Relational | RDS (MySQL/Postgres) | Multi-AZ for availability, replicas for read scale, **RDS Proxy for Lambda** |
| NoSQL | DynamoDB | Design from access patterns; the partition key decides everything; beware hot partitions |
| Cache | ElastiCache Redis | Sessions, hot reads, rate-limit counters |
| Queue / events | SQS, SNS, EventBridge | See the table above |
| Search | OpenSearch | **Your UTEC migration — a genuine differentiator** |
| Observability | CloudWatch, X-Ray | Metrics, logs, alarms; X-Ray traces to find the slow hop |
| Identity | IAM, Cognito | IAM for services, Cognito for end users. **UTEC used Cognito with custom OTP triggers** |
| CDN | CloudFront | Static assets and caching at the edge |
| IaC | CloudFormation / SAM / CDK | **You hit the 500-resource stack limit and designed nested stacks around it** |

### 27.3 Azure and GCP — the honest 30 seconds

> "My depth is AWS. The mapping transfers cleanly though — Lambda to Azure Functions or Cloud Functions, SQS to Service Bus or Pub/Sub, S3 to Blob Storage or Cloud Storage, RDS to Azure SQL or Cloud SQL, CloudWatch to Monitor or Cloud Logging. What actually transfers is not the service names, it is the reasoning: managed versus self-run, how you decouple with a queue, how you scale reads, how you do least-privilege identity. I would be productive on Azure or GCP within a couple of weeks; I would not claim to have run production on either."

That is exactly the right register for a consultancy that places engineers across all three.

- [ ] The four practical answers, spoken
- [ ] SNS versus SQS versus EventBridge table
- [ ] The Lambda drawbacks, volunteered
- [ ] The nested-stack and RDS Proxy stories
- [ ] The honest Azure/GCP framing

---

<!-- nav:start -->

---

[← Previous](./05-database-performance-t-to-authentication-securit.md) · [Folder index](./README.md) · [Next →](./07-system-design-to-behavioral-the-elite-v.md)

<!-- nav:end -->
