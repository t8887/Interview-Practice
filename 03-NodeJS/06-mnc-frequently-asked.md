---
title: Node.js — MNC & Product Company Frequently Asked Questions
description: Notes on Node.js — MNC & Product Company Frequently Asked Questions.
tags: [nodejs, notes]
level: intermediate
status: draft
updated: 2026-12-15
---

# Node.js — MNC & Product Company Frequently Asked Questions

> Sources: Glassdoor, AmbitionBox, GeeksforGeeks, GreatFrontend, LinkedIn interview experiences
> Companies: Amazon, Flipkart, Walmart, Atlassian, Razorpay, PayPal, PhonePe, Swiggy, Paytm, Microsoft

---

## Event Loop & Async (Most Asked Category)

### Q1. Is Node.js single-threaded? Explain

**Where asked:** Literally every Node.js interview.

<details>
<summary>Answer</summary>

The JS execution and event loop are single-threaded. But Node.js uses:

- **libuv thread pool** (default 4 threads) for blocking I/O (fs, crypto, dns.lookup, zlib)
- **OS kernel** async APIs for networking (epoll on Linux, kqueue on macOS)
So Node.js as a **platform** is multi-threaded. Only your **JS code** runs on one thread.

</details>

### Q31. What's the difference between V8 and Node.js?

**Where asked:** Senior rounds probing whether you actually understand the runtime vs. just knowing async/await syntax.

<details>
<summary>Answer</summary>

V8 is the JavaScript _engine_ — it parses, compiles/JIT-executes JS, and owns the heap/GC. It has no concept of a file, a socket, or an HTTP request. Node.js _embeds_ V8 and builds an entire runtime around it: Node core APIs (`node:fs`, `node:http`, ...), native bindings, and **libuv** for async I/O and the event loop. Chrome also embeds V8, with a completely different surrounding runtime (DOM, Web APIs) bolted on instead. Full architecture: [`01-event-loop.md` §2–§4](./01-event-loop.md#2-v8--the-javascript-engine).

</details>

### Q2. Explain the event loop phases in order

<details>
<summary>Answer</summary>

timers → pending callbacks → idle/prepare → **poll** → check → close callbacks
Microtasks (nextTick, Promises) drain **after every operation**, not just between phases — and `process.nextTick()` is technically not one of these phases at all; it's a separate queue Node drains before letting the loop proceed. Full derivation: [`01-event-loop.md` §8–§9](./01-event-loop.md#8-the-event-loops-phases).
**Version note:** on Node 20+ (libuv ≥1.45), timers run _after_ poll each iteration rather than before — a change from older Node versions most existing write-ups (this one included, before 2026-09-08) don't mention.
**Follow-up:** What is the difference between nextTick and setImmediate?

- `nextTick`: runs after current operation, before event loop continues (can starve I/O)
- `setImmediate`: runs in check phase (after poll), yields to event loop

</details>

### Q3. What is the output?

```js
setTimeout(() => console.log('A'), 0);
setImmediate(() => console.log('B'));
process.nextTick(() => console.log('C'));
Promise.resolve().then(() => console.log('D'));
```

**Where asked:** Flipkart, Razorpay, Amazon

<details>
<summary>Answer</summary>

`C`, `D`, `A`, `B` (A/B order may vary in main module)

</details>

### Q4. How does Node.js handle 10,000 concurrent connections without threads?

<details>
<summary>Answer</summary>

Non-blocking I/O + event loop + OS kernel multiplexing (epoll/kqueue). Each connection doesn't need a dedicated thread. The event loop delegates I/O to the kernel, which notifies Node.js when data is ready. This is why Node.js excels at I/O-heavy workloads but struggles with CPU-bound tasks.

</details>

## Streams (Senior Level Filter)

### Q5. What are the 4 types of streams in Node.js?

<details>
<summary>Answer</summary>

1. **Readable** — `fs.createReadStream()`, `http request`
2. **Writable** — `fs.createWriteStream()`, `http response`
3. **Duplex** — `net.Socket`, TCP sockets (read + write)
4. **Transform** — `zlib.createGzip()`, modify data as it passes through

</details>

### Q6. What is backpressure? How does Node.js handle it?

**Where asked:** Walmart, Amazon, Atlassian

<details>
<summary>Answer</summary>

When a writable stream can't consume data as fast as the readable produces it. Node.js handles via:

- `readable.pipe(writable)` — handles automatically
- Manual: `writable.write()` returns `false` → pause reading → wait for `'drain'` event

</details>

### Q7. When would you use streams vs reading entire file into memory?

<details>
<summary>Answer</summary>

Streams for: large files (>100MB), real-time data, video/audio processing, CSV imports. Buffer for: small files, when you need entire content at once.

</details>

## Worker Threads & Clustering

### Q8. When would you use Worker Threads vs Cluster mode?

<details>
<summary>Answer</summary>

| | Worker Threads | Cluster |
|--|---------------|---------|
| Level | Thread-level | Process-level |
| Memory | Shared via SharedArrayBuffer | Separate memory per process |
| Use case | CPU-intensive tasks (image processing, crypto) | Scaling HTTP servers across CPU cores |
| IPC | `postMessage`, `MessageChannel` | IPC via `process.send()` |

**Where asked:** Flipkart, Razorpay, senior-level rounds

</details>

### Q9. How do you prevent the event loop from blocking?

<details>
<summary>Answer</summary>

1. Use `worker_threads` for CPU-heavy work
2. Break loops with `setImmediate()` to yield
3. Use async versions of all APIs (`fs.promises.readFile` not `readFileSync`)
4. Offload to external services (Redis, message queues)

</details>

## Express.js & API Design (Practical Rounds)

### Q10. What is middleware in Express? Explain the middleware chain

<details>
<summary>Answer</summary>

Functions with `(req, res, next)` signature that execute in order. Each can:

- Modify `req`/`res`
- End the request-response cycle
- Call `next()` to pass to next middleware
Order matters. Error middleware has 4 args: `(err, req, res, next)`.

</details>

### Q11. How do you handle errors in Express?

<details>
<summary>Answer</summary>

```js
// Async handler wrapper
const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

// Centralized error handler (must be LAST middleware)
app.use((err, req, res, next) => {
    const status = err.statusCode || 500;
    res.status(status).json({
        status: 'error',
        message: err.isOperational ? err.message : 'Internal server error',
    });
});
```

> **Where asked:** Every Node.js backend interview

</details>

### Q12. How would you structure a production Express app?

<details>
<summary>Answer</summary>

Feature-based (not file-type-based):

```text
src/
  features/
    users/
      user.controller.js
      user.service.js
      user.model.js
      user.routes.js
      user.validation.js
  middleware/
  utils/
  app.js        ← Express app (no listen)
  server.js     ← HTTP server (listen here)
```

</details>

### Q13. What is the difference between `app.js` and `server.js`?

<details>
<summary>Answer</summary>

Separation of concerns. `app.js` defines Express middleware and routes (testable). `server.js` creates HTTP server, connects DB, and calls `listen()`. This way you can import `app` in tests without starting the server.

</details>

## Security (Always Asked in Senior Rounds)

### Q14. How do you secure a Node.js application?

<details>
<summary>Answer</summary>

1. **Helmet** — sets security HTTP headers
2. **CORS** — whitelist trusted origins
3. **Rate limiting** — `express-rate-limit`
4. **Input validation** — Joi / Zod / express-validator
5. **SQL injection prevention** — parameterized queries
6. **XSS prevention** — sanitize user input, CSP headers
7. **JWT best practices** — short expiry, httpOnly cookies, refresh tokens
8. **HTTPS** everywhere
9. **Dependency auditing** — `npm audit`
**Where asked:** Amazon, PayPal, Razorpay, every fintech

</details>

### Q15. What is CORS? How do you configure it?

<details>
<summary>Answer</summary>

Cross-Origin Resource Sharing. Browser blocks requests from different origins by default. Configure:
>
> ```js
> app.use(cors({
>     origin: ['https://myapp.com'],
>     credentials: true,
>     methods: ['GET', 'POST', 'PUT', 'DELETE'],
> }));
> ```

</details>

## Error Handling & Debugging

### Q16. What is the difference between operational and programmer errors?

<details>
<summary>Answer</summary>

| Operational Errors | Programmer Errors |
|-------------------|-------------------|
| Expected failures at runtime | Bugs in code |
| DB connection failed, API timeout | TypeError, null reference |
| Handle gracefully, retry | Fix the code, crash & restart |
| Communicate to user | Log and alert developers |

</details>

### Q17. How do you handle uncaught exceptions and unhandled rejections?

<details>
<summary>Answer</summary>

```js
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    // Graceful shutdown: close server, flush logs, then exit
    process.exit(1); // MUST exit — state is unreliable
});

process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Rejection:', reason);
    // In production: log and exit
});
```

> **Key point:** After `uncaughtException`, process state is unreliable. Always exit.

</details>

### Q18. How do you implement graceful shutdown?

<details>
<summary>Answer</summary>

```js
process.on('SIGTERM', () => {
    server.close(() => {
        // Close DB connections
        // Flush logs
        // Then exit
        process.exit(0);
    });
    // Force kill after timeout
    setTimeout(() => process.exit(1), 10000);
});
```

> **Where asked:** Amazon, Walmart, senior-level rounds

</details>

## Database Integration

### Q19. How does connection pooling work in Node.js?

<details>
<summary>Answer</summary>

Instead of opening a new DB connection per request, a pool maintains a set of reusable connections. When a query needs a connection, it borrows one from the pool. After the query, the connection returns to the pool.
>
> ```js
> const pool = mysql.createPool({ connectionLimit: 10 });
> ```
>
Prevents connection exhaustion under high traffic.

</details>

### Q20. What is the N+1 query problem? How to solve it?

<details>
<summary>Answer</summary>

Loading a list of items (1 query), then loading related data for each item individually (N queries). Fix: use JOINs, eager loading, or batched queries (DataLoader pattern).

</details>

## Performance & Optimization

### Q21. How do you scale a Node.js application?

<details>
<summary>Answer</summary>

1. **Cluster mode** — fork workers per CPU core
2. **Reverse proxy** — Nginx for load balancing
3. **Caching** — Redis for frequently accessed data
4. **Horizontal scaling** — multiple servers + load balancer
5. **Message queues** — offload async work to Bull/BullMQ
6. **Microservices** — split by domain
7. **PM2** — process manager with auto-restart & load balancing

</details>

### Q22. What is memory leak in Node.js? How to detect?

<details>
<summary>Answer</summary>

**Common causes:** global variables, closures holding references, event listeners not removed, unclosed streams/timers
**Detection:**

- `process.memoryUsage()` — check heapUsed growing over time
- `--inspect` flag + Chrome DevTools heap snapshots
- `clinic.js` for profiling

</details>

### Q23. What is the `UV_THREADPOOL_SIZE` and when would you change it?

<details>
<summary>Answer</summary>

Default is 4 threads in the libuv thread pool (max 1024). Increase it for apps genuinely bottlenecked on `fs`, select `crypto` ops, `zlib`, or `dns.lookup()` — the operations that actually use this pool ([`01-event-loop.md` §10](./01-event-loop.md#10-the-libuv-thread-pool)). Set it as a **startup-time environment variable**, before the process starts: `UV_THREADPOOL_SIZE=8 node app.js`. Setting `process.env.UV_THREADPOOL_SIZE = 8` from inside a running script is unreliable — the pool may already be sized by the time that line runs. It also does nothing for network I/O (§11 — sockets never touch this pool) or for arbitrary CPU-heavy JavaScript (§15 — that needs Worker Threads, not a bigger pool). Don't set it too high regardless — more threads costs real memory and scheduling overhead.

</details>

### Q32. Does every async operation use the libuv thread pool?

<details>
<summary>Answer</summary>

No — this is one of the most common wrong assumptions. Only specific operations do: `fs` (async variants), select `crypto` (`pbkdf2`, `scrypt`, `randomBytes`, ...), `zlib`, and `dns.lookup()`/`dns.lookupService()`. Ordinary network sockets (HTTP, database connections, `dns.resolve()`) are handled by the event loop talking directly to OS readiness mechanisms — epoll/kqueue/IOCP — and never occupy a thread-pool worker. Full list and the reasoning: [`01-event-loop.md` §10–§11](./01-event-loop.md#10-the-libuv-thread-pool).
**Follow-up:** What happens if all 4 default thread-pool workers are busy? A 5th `fs`/`crypto`/`dns.lookup()` job queues and waits for one to free up — it doesn't get its own thread, and it doesn't block the main JS thread either, just its own completion.

</details>

### Q33. What's the difference between the libuv thread pool and Worker Threads?

<details>
<summary>Answer</summary>

The thread pool runs a _fixed set of native operations_ (above) and never executes your application's JavaScript. `node:worker_threads` spins up a separate V8 isolate that _does_ run your JS, in parallel with the main thread — that's the tool for offloading a CPU-heavy computation, not a bigger `UV_THREADPOOL_SIZE`. Full comparison table: [`01-event-loop.md` §16](./01-event-loop.md#16-libuv-thread-pool-vs-worker-threads) · implementation: [`03-streams-workers.md`](./03-streams-workers.md).

</details>

### Q34. Does `await` block Node.js?

<details>
<summary>Answer</summary>

No — `await` suspends only the continuation of _that async function_; it returns control to the event loop immediately rather than blocking the process. Other requests, timers, and I/O completions keep being serviced on the same thread while this function's continuation waits to be resumed. What actually blocks Node is synchronous CPU-bound work with no `await` in it at all — a tight loop, `JSON.parse` on a huge string, a `*Sync` API call. Full walkthrough: [`01-event-loop.md` §12](./01-event-loop.md#12-how-node-handles-thousands-of-concurrent-requests).

</details>

## Authentication & Sessions

### Q24. How does JWT authentication work in Node.js?

<details>
<summary>Answer</summary>

1. User logs in → server creates JWT with payload + secret → sends to client
2. Client stores JWT (httpOnly cookie preferred over localStorage)
3. Client sends JWT with each request (Authorization: Bearer token)
4. Server verifies JWT signature → extracts user info → authorizes
**Follow-up:** Refresh tokens, token rotation, blacklisting

</details>

### Q25. Session-based auth vs JWT auth?

<details>
<summary>Answer</summary>

| | Session | JWT |
|--|---------|-----|
| State | Server-side (DB/Redis) | Stateless (token has data) |
| Scalability | Needs shared session store | Easy horizontal scaling |
| Revocation | Easy (delete session) | Hard (need blacklist) |
| Size | Small cookie | Large token |
| Best for | Traditional web apps | APIs, microservices, mobile |

</details>

## Quick Fire (Rapid Round)

### Q26. CommonJS vs ES Modules?

<details>
<summary>Answer</summary>

CJS: `require()` / `module.exports` — synchronous, dynamic. ESM: `import` / `export` — async, static, tree-shakeable. Node.js supports both. Use `.mjs` or `"type": "module"` in package.json for ESM.

</details>

### Q27. What is `package-lock.json`?

<details>
<summary>Answer</summary>

Locks exact dependency versions (including transitive) for reproducible installs. Should be committed to git. `npm ci` uses it for deterministic installs.

</details>

### Q28. What is the difference between `dependencies` and `devDependencies`?

<details>
<summary>Answer</summary>

`dependencies` — needed in production (express, mongoose). `devDependencies` — only for development (jest, eslint, nodemon). `npm install --production` skips devDependencies.

</details>

### Q29. What is middleware chaining pattern?

<details>
<summary>Answer</summary>

```js
const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);
    error ? res.status(400).json({ error: error.message }) : next();
};

const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    req.user = jwt.verify(token, SECRET);
    next();
};

app.post('/api/orders', authenticate, validate(orderSchema), createOrder);
```

</details>

### Q30. What are environment variables and how to manage them?

<details>
<summary>Answer</summary>

Runtime config values (`DB_HOST`, `JWT_SECRET`). Use `dotenv` package. Never commit `.env` to git. Use `.env.example` for template. In production, use platform env vars (AWS Parameter Store, Docker env, etc.).
</details>

<!-- nav:start -->

---

[← Previous](./05-express-design.md) · [Folder index](./README.md)

<!-- nav:end -->
