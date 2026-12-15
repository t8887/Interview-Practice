---
title: Particle41 Technical Interview Prep — Full Stack JavaScript Developer
description: 'Interview: Technical Interview\ Date: 21 September 2026\ Interview time: 4:00 PM IST\ Role: Full Stack JavaScript Developer\ Primary stack to prepare:…'
tags: [company, technical]
status: active
updated: 2026-12-15
series: {C: Coding problem}
---

# Particle41 Technical Interview Prep — Full Stack JavaScript Developer

**Interview:** Technical Interview\
**Date:** 21 September 2026\
**Interview time:** 4:00 PM IST\
**Role:** Full Stack JavaScript Developer\
**Primary stack to prepare:** JavaScript / TypeScript, Node.js, React.js, AWS, REST/GraphQL, SQL/NoSQL\
**Research updated:** 21 September 2026

---

## How to use this file today

Do **not** try to learn every answer word-for-word. Particle41's public interview reports suggest the technical rounds are collaborative and often expect you to **explain your reasoning while coding or designing**.

Use this priority:

- 🔴 **Reported at Particle41** — publicly reported by candidates.
- 🟠 **Directly implied by the current Particle41 Full Stack JavaScript JD.**
- 🟡 **High-probability question** for a 5-year Node + React + AWS developer.
- 🧠 **Live coding / problem solving.**
- ⭐ **Must revise before 4 PM.**

---

## 0. Priority Plan Before 4 PM

Assuming you start around **11:30 AM**:

| Time | Focus |
|---|---|
| 11:30–12:05 | JavaScript: event loop, promises, closures, async output |
| 12:05–12:45 | Node.js: architecture, libuv, worker threads, performance |
| 12:45–1:25 | React: hooks, rendering, performance, state management |
| 1:25–2:05 | AWS: Lambda/API Gateway/IAM/S3/RDS/SQS/CloudWatch |
| 2:05–2:50 | JavaScript coding problems in this file |
| 2:50–3:15 | API design, DB, authentication, system-design scenarios |
| 3:15–3:35 | Your project stories + Particle41/company questions |
| 3:35–3:50 | Review only starred items; no new topics |
| 3:50–4:00 | Join setup, water, audio/video check |

If time becomes short, revise these first:

1. Event loop + Promise/microtask output
2. Node event loop + libuv + thread pool
3. Worker Threads vs Cluster
4. Node API performance under concurrency
5. React `useEffect`, `useMemo`, `useCallback`, `React.memo`
6. React re-rendering and reconciliation
7. Lambda + API Gateway architecture
8. IAM / security groups / S3 / CloudWatch
9. REST API auth with JWT/OAuth
10. SQL indexing + MongoDB indexing
11. Two Sum / sliding window / grouping / async output
12. Explain one real project architecture end-to-end

---

## 1. What the Research Says About Particle41

## 1.1 Reported Particle41 developer interview questions

### Reported: React/CSS live-coding round

A Particle41 Software Developer candidate reported:

- HR screening
- One or more technical rounds
- **Live coding around React, CSS and frontend architecture**
- A short discussion with a team lead

Reported live problem:

> Arrange three images diagonally from the top-right to the bottom-left in a 3×3 matrix and code the layout while explaining the approach.

### Reported: Browser → HTTP request

A Senior Developer candidate reported two technical rounds followed by HR.

Reported question:

> Why/how is an HTTP request created when you enter a URL in a browser?

This is important because it tests whether you understand the system beyond framework APIs.

### Reported: Programming + SQL + architecture + project discussion

A Software Developer candidate reported:

- Telephonic interview
- Technical round on programming fundamentals
- MySQL queries
- Project architecture and candidate's role
- Programming round

Reported areas:

- OOP concepts
- Project architecture
- MySQL queries
- Programming concepts

### Important behavioral signal

Particle41 responded publicly to an older candidate review saying their questions are intended to evaluate both:

- the technical substance of the answer, and
- how the candidate deals with unknown information and works through it with the interviewer.

That means if you don't know something, don't freeze or bluff.

Use:

> "I haven't implemented that exact pattern in production, but here is how I understand it and how I would approach it..."

Then reason through it.

---

## 2. Current Particle41 Full Stack JavaScript Role — What They Can Test

The current public role specifically mentions:

### Frontend

- JavaScript / TypeScript
- React.js
- Next.js
- Angular
- HTML5 / CSS3
- Tailwind / Bootstrap
- Responsive interfaces

### Backend

- Node.js ecosystem and architecture
- REST APIs
- GraphQL
- Third-party integrations
- API documentation / OpenAPI
- Authentication and authorization
  - OAuth
  - JWT
  - API keys

### Database

- SQL
  - MySQL
  - PostgreSQL
- NoSQL
  - MongoDB

### Engineering

- Unit testing
- Integration testing
- Debugging
- Performance bottlenecks
- Security
- Scalability
- Maintainability
- Refactoring
- Design patterns
- Git / collaborative workflows

### Cloud

- AWS
- Azure
- GCP

Particle41's own public case studies also mention:

- AWS environments
- AWS Lambda
- serverless
- cloud-native microservices
- Docker / Kubernetes
- DevOps
- CI/CD
- security
- high traffic scalability
- production reliability

So AWS is worth serious preparation even though this exact role is not an "AWS Developer" title.

---

## 3. Your 60–90 Second Introduction

Use something close to this naturally:

> I'm a full-stack JavaScript developer with around five years of experience, with my strongest area being backend development using Node.js and AWS, along with React on the frontend.
>
> I've worked on production applications involving REST APIs, serverless AWS architectures, database optimization, OpenSearch, Redis caching, authentication, performance improvements and frontend development.
>
> In one of my major projects, UTEC, I worked heavily on Node.js and AWS services such as Lambda, EC2, S3 and OpenSearch, including backend performance improvements. I've also worked on EY Risk.ai, where I contributed across React, Node and AWS and worked on AI-agent related functionality.
>
> I enjoy troubleshooting performance issues and designing backend APIs, but I'm comfortable working end-to-end when a feature requires frontend, backend and cloud changes.

Keep it conversational. Do not spend 3–4 minutes on the introduction.

---

## 4. JavaScript — Must-Know Questions

### Q1. What is the JavaScript event loop?

<details>
<summary>Answer</summary>

JavaScript executes synchronous code on a call stack.

Async operations are handled by the runtime. When they complete, callbacks are queued. The event loop checks whether the call stack is empty and schedules queued work.

Important distinction:

- **Call stack** → executes JS
- **Microtask queue** → Promises, `queueMicrotask`
- **Task/macrotask queue** → timers, I/O callbacks depending on runtime
- Microtasks are generally drained before moving to the next task.

Example:

```js
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Output:

```text
A
D
C
B
```

</details>

### Q2. Node.js event loop vs browser event loop?

<details>
<summary>Answer</summary>

Browser:

- browser runtime provides Web APIs
- timers, DOM events, fetch etc.
- microtask queue
- task queues

Node.js:

- V8 executes JS
- Node APIs + native bindings
- `libuv` drives async I/O
- event loop has phases
- libuv also manages a worker pool for certain operations

Node-specific mechanisms include:

- `process.nextTick()`
- `setImmediate()`
- filesystem APIs
- libuv thread pool

</details>

### Q3. `process.nextTick()` vs Promise vs `setImmediate()` vs `setTimeout()`

<details>
<summary>Answer</summary>

Simplified priority:

1. current synchronous code
2. `process.nextTick()` queue
3. Promise microtasks
4. event-loop phases such as timers / poll / check

`setImmediate()` executes in the **check** phase.

`setTimeout(fn, 0)` executes in the **timers** phase when its threshold has elapsed.

Do not claim `setImmediate` is _always_ before `setTimeout(0)`; ordering can depend on context.

</details>

### Q4. What is a closure?

<details>
<summary>Answer</summary>

A closure is when a function keeps access to variables from its lexical scope even after the outer function has returned.

```js
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
```

Uses:

- encapsulation
- private state
- callbacks
- factory functions
- memoization
- React hooks rely heavily on closures

Potential issue:

Closures can retain references longer than necessary and contribute to memory usage if large objects remain reachable.

</details>

### Q5. `var` vs `let` vs `const`

<details>
<summary>Answer</summary>

**`var`**

- function scoped
- declaration hoisted and initialized with `undefined`
- can be redeclared

**`let`**

- block scoped
- hoisted but inaccessible in TDZ before initialization
- can be reassigned

**`const`**

- block scoped
- must be initialized
- binding cannot be reassigned
- object contents can still mutate

</details>

### Q6. What is hoisting?

<details>
<summary>Answer</summary>

Declarations are processed before execution.

```js
console.log(a); // undefined
var a = 10;
```

Conceptually:

```js
var a;
console.log(a);
a = 10;
```

But:

```js
console.log(b); // ReferenceError
let b = 10;
```

`let` and `const` are hoisted but remain in the temporal dead zone until initialized.

</details>

### Q7. Explain `this`

<details>
<summary>Answer</summary>

`this` depends primarily on **how a function is called**.

```js
const user = {
  name: "Tyson",
  show() {
    console.log(this.name);
  }
};

user.show();
```

Arrow functions do not create their own `this`; they capture it lexically.

</details>

### Q8. `call`, `apply`, `bind`

<details>
<summary>Answer</summary>

```js
function introduce(city) {
  return `${this.name} from ${city}`;
}

const user = { name: "Onkar" };

introduce.call(user, "Pune");
introduce.apply(user, ["Pune"]);

const bound = introduce.bind(user);
bound("Pune");
```

- `call` → invoke immediately; args individually
- `apply` → invoke immediately; args as array
- `bind` → return a new function with bound context

</details>

### Q9. Promise methods

<details>
<summary>Answer</summary>

**`Promise.all`**

All must succeed. Rejects immediately if one rejects.

```js
const values = await Promise.all([p1, p2, p3]);
```

**`Promise.allSettled`**

Waits for all, regardless of rejection.

**`Promise.race`**

Settles as soon as the first promise settles.

**`Promise.any`**

Resolves when the first promise fulfills. Rejects with `AggregateError` if all reject.

</details>

### Q10. What happens when you use `await`?

<details>
<summary>Answer</summary>

`await` does not block the Node.js process.

It pauses execution of the **current async function** until the promise settles, allowing the event loop to continue handling other work.

</details>

### Q11. Sequential vs parallel async calls

<details>
<summary>Answer</summary>

Sequential:

```js
const user = await getUser();
const orders = await getOrders();
```

If independent, run concurrently:

```js
const [user, orders] = await Promise.all([
  getUser(),
  getOrders()
]);
```

This can significantly reduce latency.

</details>

### Q12. Shallow copy vs deep copy

<details>
<summary>Answer</summary>

Shallow:

```js
const copy = { ...original };
```

Nested references remain shared.

Structured deep clone for supported data:

```js
const copy = structuredClone(original);
```

Avoid using JSON stringify/parse as a general deep-clone solution because it loses several data types and cannot handle all structures.

</details>

### Q13. `==` vs `===`

<details>
<summary>Answer</summary>

`==` performs type coercion.

`===` compares type and value without coercion.

Prefer `===` unless coercion is deliberately required.

</details>

### Q14. Map vs Object

<details>
<summary>Answer</summary>

`Map`:

- keys can be any value
- predictable insertion order
- `size`
- convenient iteration
- better semantic choice for dynamic key-value collections

Object:

- ideal for structured records
- integrates naturally with JSON
- property keys are strings/symbols

</details>

### Q15. `map`, `filter`, `reduce`

<details>
<summary>Answer</summary>

```js
const nums = [1, 2, 3, 4];

nums.map(n => n * 2);
nums.filter(n => n % 2 === 0);
nums.reduce((sum, n) => sum + n, 0);
```

Know that `map()` should conceptually transform values, not be used just for side effects.

</details>

### Q16. Debounce vs throttle

<details>
<summary>Answer</summary>

**Debounce:** execute after calls stop for a period.

Use for:

- search box
- autosave
- resize calculation

**Throttle:** allow execution at most once in an interval.

Use for:

- scroll events
- mouse movement
- rate-controlled UI updates

</details>

### Q17. Prototype and prototype chain

<details>
<summary>Answer</summary>

JavaScript uses prototype-based inheritance.

If a property isn't found on an object, JS searches its prototype, then that prototype's prototype, until `null`.

```js
const animal = {
  speak() {
    return "sound";
  }
};

const dog = Object.create(animal);
dog.name = "Max";

dog.speak();
```

</details>

## 5. Node.js — Highest Priority

### Q1. Explain Node.js architecture

<details>
<summary>Answer</summary>

A strong answer:

> Node.js runs JavaScript using V8. JavaScript normally executes on the main thread. Node uses libuv to provide the event loop and asynchronous I/O. Many network operations use OS-level asynchronous mechanisms, while certain operations such as filesystem calls, DNS `getaddrinfo`, crypto and compression can use libuv's worker-thread pool. When async work completes, callbacks are scheduled back to the event loop.

Components:

- V8
- call stack
- Node APIs
- libuv
- event loop
- OS async I/O
- libuv worker pool

</details>

### Q2. How can Node.js handle thousands of concurrent requests if JavaScript is single-threaded?

<details>
<summary>Answer</summary>

Because concurrency is not the same as parallel JavaScript execution.

For I/O-heavy workloads:

1. request enters Node
2. JS initiates database/network/filesystem work
3. I/O is handled asynchronously by OS/libuv
4. main JS thread remains available
5. when I/O completes, callback/promise continuation is queued
6. JS handles the result

Node performs well when handlers avoid blocking CPU-heavy synchronous work.

</details>

### Q3. Event loop vs libuv vs thread pool

<details>
<summary>Answer</summary>

**Event loop**

Schedules callbacks and controls async flow.

**libuv**

Native library implementing:

- event loop
- async I/O abstraction
- thread pool
- timers
- networking integration

**Thread pool**

Used for tasks including commonly:

- filesystem operations
- some DNS
- crypto
- zlib/compression

Do not say every async Node operation runs in the thread pool.

Network sockets usually rely on OS event notification mechanisms.

</details>

### Q4. Worker Threads vs Cluster

<details>
<summary>Answer</summary>

**Worker Threads**

Multiple threads inside one Node process.

Good for:

- CPU-intensive calculations
- image processing
- parsing/transformations
- cryptography-like CPU work
- data processing

Can share memory through `SharedArrayBuffer`.

**Cluster / multiple processes**

Multiple Node processes.

Useful to:

- use multiple CPU cores
- handle more incoming requests
- isolate processes

In modern production systems, process managers, containers and orchestration can also run multiple Node instances rather than relying exclusively on the `cluster` module.

**Interview sentence**

> Worker Threads are primarily for parallel CPU-bound work inside a process; multiple Node processes/cluster are primarily used to scale request handling across CPU cores with isolated memory.

</details>

### Q5. What happens if CPU-heavy work runs on the Node main thread?

<details>
<summary>Answer</summary>

It blocks the event loop.

While blocked:

- other requests wait
- timers are delayed
- latency increases
- throughput falls

Solutions:

- Worker Threads
- background jobs
- separate service
- queue + workers
- optimize algorithm
- native/service-level processing when appropriate

</details>

### Q6. A Node API becomes slow as concurrent users increase. How do you investigate?

<details>
<summary>Answer</summary>

Start by measuring, not guessing.

**1. Observe**

Check:

- p50 / p95 / p99 latency
- request throughput
- error rate
- CPU
- memory
- event-loop lag
- DB latency
- DB connection pool
- downstream API latency

**2. Identify layer**

Is time spent in:

- application code?
- database?
- external API?
- network?
- CPU?
- serialization?
- queueing?
- lock/contention?

**3. Node-specific investigation**

Look for:

- synchronous functions
- CPU-heavy loops
- large JSON parsing
- memory leaks / excessive GC
- event-loop blocking
- too many sequential awaits

**4. Database**

Check:

- slow queries
- missing indexes
- N+1 queries
- connection pool exhaustion
- full table scans
- unnecessary columns
- query plans

**5. Improvements**

Depending on root cause:

- indexes
- Redis cache
- pagination
- batching
- concurrent independent promises
- connection pooling
- Worker Threads for CPU work
- horizontal scaling
- load balancer
- queue for long-running work
- response compression where useful
- reduce payload
- timeout/retry/circuit-breaker strategy

**Strong ending**

> I would load-test again after every meaningful change and compare p95/p99 latency rather than assuming the optimization worked.

</details>

### Q7. What is event-loop lag?

<details>
<summary>Answer</summary>

The difference between when a callback should run and when the event loop can actually execute it.

High lag often indicates:

- CPU-heavy JS
- synchronous operations
- GC pressure
- excessive callbacks/work

It is useful as a Node health metric.

</details>

### Q8. How do you detect a Node memory leak?

<details>
<summary>Answer</summary>

Look at:

- process memory trend
- heap usage
- GC frequency
- heap snapshots
- allocation profiles

Typical causes:

- unbounded caches
- global arrays/maps
- dangling timers
- event listeners not removed
- closures retaining large objects
- connections/resources not released

Useful tools:

- Chrome DevTools heap snapshots
- Node inspector
- `process.memoryUsage()`
- APM tools
- heap profiles

</details>

### Q9. What are streams?

<details>
<summary>Answer</summary>

Streams process data incrementally rather than loading an entire payload into memory.

Types:

- Readable
- Writable
- Duplex
- Transform

Example:

```js
import fs from "node:fs";

const input = fs.createReadStream("large-file.txt");
const output = fs.createWriteStream("copy.txt");

input.pipe(output);
```

Good for:

- large files
- network data
- compression
- uploads/downloads

</details>

### Q10. What is backpressure?

<details>
<summary>Answer</summary>

Backpressure happens when a producer generates data faster than the consumer can process it.

Node streams provide mechanisms to slow the producer until the consumer catches up.

</details>

### Q11. Express middleware

<details>
<summary>Answer</summary>

Middleware can:

- parse data
- authenticate
- authorize
- validate
- log
- rate limit
- handle errors

Conceptually:

```js
app.use(authMiddleware);

app.get("/users", async (req, res, next) => {
  try {
    const users = await service.getUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
});
```

</details>

### Q12. How would you structure a production Node API?

<details>
<summary>Answer</summary>

One possible structure:

```text
src/
  controllers/
  services/
  repositories/
  routes/
  middlewares/
  validators/
  models/
  config/
  utils/
  errors/
  tests/
```

Principle:

```text
Route
  ↓
Controller
  ↓
Service / business logic
  ↓
Repository / data access
  ↓
Database
```

Keep controllers thin.

</details>

### Q13. Global error handling

<details>
<summary>Answer</summary>

Do not expose internal stack traces to clients.

Standardize errors:

```json
{
  "code": "USER_NOT_FOUND",
  "message": "User not found",
  "requestId": "..."
}
```

Log internal context separately.

</details>

### Q14. JWT authentication flow

<details>
<summary>Answer</summary>

1. user authenticates
2. server validates credentials
3. server issues signed token
4. client sends token on subsequent requests
5. server verifies signature and claims
6. authorization checks role/permission

Security concerns:

- short-lived access tokens
- secure refresh-token strategy
- HTTPS
- secret/key rotation
- do not put sensitive plaintext in JWT payload
- validate issuer/audience when relevant
- avoid trusting role claims blindly when permission state can change

</details>

### Q15. Authentication vs authorization

<details>
<summary>Answer</summary>

Authentication:

> Who are you?

Authorization:

> What are you allowed to do?

</details>

### Q16. Rate limiting

<details>
<summary>Answer</summary>

Common approach:

```text
Client
  ↓
API Gateway / Load Balancer
  ↓
Rate Limiter
  ↓
API
```

Algorithms:

- fixed window
- sliding window
- token bucket
- leaky bucket

Distributed implementation can use Redis.

</details>

### Q17. Graceful shutdown

<details>
<summary>Answer</summary>

On `SIGTERM`:

1. stop accepting new requests
2. allow in-flight requests to complete
3. close DB/Redis connections
4. flush logs if needed
5. exit

Critical in containers and orchestrated environments.

</details>

## 6. React.js — Highest Priority

### Q1. What causes a React component to re-render?

<details>
<summary>Answer</summary>

Common triggers:

- its state changes
- its parent re-renders
- consumed context value changes
- subscribed external state changes

A re-render means React calls the component function again; it does **not** necessarily mean the DOM changes.

React compares the new tree with the previous one and applies required DOM updates.

</details>

### Q2. Virtual DOM and reconciliation

<details>
<summary>Answer</summary>

React creates an in-memory representation of UI.

When state/props change:

1. React renders a new element tree
2. reconciliation compares it with previous tree
3. determines minimal necessary host/UI changes
4. commit phase updates the DOM

Keys help React identify list items across renders.

</details>

### Q3. Why are keys important?

<details>
<summary>Answer</summary>

Bad:

```jsx
items.map((item, index) => (
  <Row key={index} item={item} />
))
```

Index keys can create incorrect state association when items reorder/delete/insert.

Better:

```jsx
items.map(item => (
  <Row key={item.id} item={item} />
))
```

</details>

### Q4. `useEffect`

<details>
<summary>Answer</summary>

Used to synchronize a component with an external system.

Examples:

- API requests
- event subscriptions
- timers
- external libraries

```jsx
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/users", {
    signal: controller.signal
  });

  return () => controller.abort();
}, []);
```

Cleanup runs:

- before effect is re-run due to dependency change
- when component unmounts

</details>

### Q5. Common `useEffect` mistakes

<details>
<summary>Answer</summary>

- missing dependency
- infinite loop
- storing derived state unnecessarily
- forgetting cleanup
- performing pure calculations inside effects
- stale closure
- race conditions in data fetching

</details>

### Q6. `useMemo` vs `useCallback` vs `React.memo`

<details>
<summary>Answer</summary>

**`useMemo`**

Memoizes a calculated value.

```jsx
const filtered = useMemo(
  () => filterUsers(users, query),
  [users, query]
);
```

**`useCallback`**

Memoizes a function reference.

```jsx
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

**`React.memo`**

Can skip rendering when props compare equal.

```jsx
const Row = React.memo(function Row({ item }) {
  return <div>{item.name}</div>;
});
```

Do not use memoization blindly. It has its own overhead and complexity.

</details>

### Q7. `useRef`

<details>
<summary>Answer</summary>

Stores a mutable value that survives renders without causing a re-render.

Also used for DOM references.

```jsx
const inputRef = useRef(null);

inputRef.current?.focus();
```

</details>

### Q8. Controlled vs uncontrolled component

<details>
<summary>Answer</summary>

Controlled:

```jsx
<input value={name} onChange={e => setName(e.target.value)} />
```

React state is source of truth.

Uncontrolled:

```jsx
const ref = useRef();

<input ref={ref} />
```

DOM maintains state.

</details>

### Q9. Context vs Redux

<details>
<summary>Answer</summary>

Context is good for values that need to be shared through a subtree:

- theme
- auth
- locale
- modest shared state

Redux or another dedicated state system can help when:

- state is large/complex
- many independent components mutate/read it
- predictable update patterns matter
- debugging/devtools/middleware are useful

Also distinguish **server state** from client UI state. Tools such as TanStack Query are often a better fit for caching and synchronizing server data than putting all remote data into Redux.

</details>

### Q10. How would you improve React performance?

<details>
<summary>Answer</summary>

First profile.

Then possible improvements:

- prevent unnecessary parent re-renders
- split components
- memoize expensive calculations
- memoize stable callbacks only where useful
- `React.memo`
- virtualization for huge lists
- code splitting
- lazy loading
- reduce context blast radius
- cache server state
- optimize images
- avoid huge JS bundles

</details>

### Q11. Code splitting

<details>
<summary>Answer</summary>

```jsx
const Dashboard = React.lazy(() => import("./Dashboard"));

<Suspense fallback={<Loader />}>
  <Dashboard />
</Suspense>
```

Reduces initial bundle size.

</details>

### Q12. Stale closure

<details>
<summary>Answer</summary>

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(id);
  }, []);
}
```

The interval callback captures the `count` value from the render where the effect was created.

Fix depends on need:

- correct dependencies
- functional update
- ref
- redesign effect

</details>

### Q13. Error Boundary

<details>
<summary>Answer</summary>

Error boundaries catch rendering/lifecycle errors in descendants and show fallback UI.

Traditional error boundaries are implemented with class components.

They don't automatically catch every async/event-handler error.

</details>

### Q14. How do you prevent XSS in React?

<details>
<summary>Answer</summary>

React escapes strings rendered in JSX by default.

Be especially careful with:

```jsx
dangerouslySetInnerHTML
```

Use trusted sanitization when rendering untrusted HTML.

Also:

- validate URLs
- use CSP where appropriate
- avoid unsafe DOM APIs
- do not store secrets in frontend code

</details>

## 7. Particle41 Live Layout Problem

## Arrange 3 images diagonally from top-right → bottom-left in a 3×3 grid

Positions:

```text
[ ][ ][1]
[ ][2][ ]
[3][ ][ ]
```

React + CSS Grid:

```jsx
export default function DiagonalImages() {
  const images = [
    { id: 1, src: "/1.jpg", className: "img1" },
    { id: 2, src: "/2.jpg", className: "img2" },
    { id: 3, src: "/3.jpg", className: "img3" }
  ];

  return (
    <div className="grid">
      {images.map(image => (
        <img
          key={image.id}
          src={image.src}
          className={image.className}
          alt=""
        />
      ))}
    </div>
  );
}
```

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 120px);
  grid-template-rows: repeat(3, 120px);
  gap: 8px;
}

.grid img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.img1 {
  grid-column: 3;
  grid-row: 1;
}

.img2 {
  grid-column: 2;
  grid-row: 2;
}

.img3 {
  grid-column: 1;
  grid-row: 3;
}
```

What to explain while coding:

1. CSS Grid maps naturally to a 3×3 matrix.
2. Explicit row/column placement keeps the intent obvious.
3. `object-fit: cover` avoids image distortion.
4. In a real app, make cell size responsive.

---

## 8. AWS — Highest Priority

### Q1. EC2 vs Lambda

<details>
<summary>Answer</summary>

**EC2**

Use when:

- long-running processes
- custom OS/runtime requirements
- predictable sustained workloads
- full control required

You manage more infrastructure.

**Lambda**

Use when:

- event-driven workloads
- short/stateless execution
- variable traffic
- serverless architecture
- you want automatic scaling

Tradeoffs:

- cold starts
- execution limits
- runtime/memory constraints
- connection management
- less infrastructure control

</details>

### Q2. Design a serverless REST API

<details>
<summary>Answer</summary>

```text
Client
  ↓
CloudFront (optional)
  ↓
API Gateway
  ↓
Lambda
  ↓
Service/Data Layer
  ↓
DynamoDB / RDS / external APIs
```

Supporting services:

```text
IAM       → permissions
CloudWatch → logs/metrics/alarms
SQS       → async processing
S3        → object storage
Secrets Manager → secrets
X-Ray/OpenTelemetry → tracing
```

</details>

### Q3. What happens when API Gateway invokes Lambda?

<details>
<summary>Answer</summary>

1. client sends HTTP request
2. API Gateway validates/routs request depending on configuration
3. API Gateway invokes Lambda
4. Lambda execution environment runs handler
5. handler calls DB/services
6. handler returns response
7. API Gateway maps it to HTTP response

Be ready for:

- status codes
- timeouts
- CORS
- auth
- throttling
- validation
- observability

</details>

### Q4. Lambda cold start

<details>
<summary>Answer</summary>

A cold start occurs when AWS needs to initialize a new execution environment.

Work can include:

- runtime startup
- loading code/dependencies
- module initialization
- network setup depending on configuration

Reduce impact by:

- smaller deployment package
- fewer/heavier dependencies
- initialize reusable clients outside handler
- appropriate memory setting
- avoid unnecessary VPC dependency
- Provisioned Concurrency for latency-sensitive workloads

</details>

### Q5. Lambda concurrency

<details>
<summary>Answer</summary>

Each active invocation generally consumes concurrency.

Understand:

- account/regional concurrency quota
- reserved concurrency
- provisioned concurrency
- downstream systems can become bottlenecks even if Lambda scales

Important:

> Automatic Lambda scaling does not mean your database can accept unlimited simultaneous connections.

</details>

### Q6. Lambda + RDS connection problem

<details>
<summary>Answer</summary>

If many Lambda instances create DB connections simultaneously, RDS may become overloaded.

Mitigations:

- reuse connection between warm invocations where safe
- proper pool configuration
- RDS Proxy
- limit concurrency
- queue/buffer work
- optimize transactions
- use a database architecture appropriate to the access pattern

</details>

### Q7. IAM

<details>
<summary>Answer</summary>

IAM controls authentication and authorization for AWS resources.

Core entities:

- users
- roles
- policies

Best practice:

> Least privilege — grant only the actions/resources required.

Prefer roles over embedding static access keys in application code.

</details>

### Q8. IAM role vs user

<details>
<summary>Answer</summary>

User:

- usually represents a person or long-lived identity

Role:

- assumed temporarily
- commonly used by AWS services/applications
- provides temporary credentials

Example:

Lambda assumes an execution role to access S3.

</details>

### Q9. Security Group vs NACL

<details>
<summary>Answer</summary>

Security Group:

- resource/ENI level
- stateful
- allow rules

NACL:

- subnet level
- stateless
- allow and deny rules

</details>

### Q10. Public vs private subnet

<details>
<summary>Answer</summary>

Public subnet:

- route to Internet Gateway

Private subnet:

- no direct inbound route from internet
- outbound internet may use NAT Gateway

Typical:

```text
ALB → public subnets
App/EC2 → private subnets
RDS → private subnets
```

</details>

### Q11. S3 use cases

<details>
<summary>Answer</summary>

- static assets
- uploads
- backups
- logs
- data lakes
- event source

Important features:

- versioning
- lifecycle policies
- encryption
- bucket policies
- presigned URLs
- event notifications

</details>

### Q12. Presigned URL

<details>
<summary>Answer</summary>

Allows a client temporary permission to upload/download a specific S3 object without exposing AWS credentials.

Good for direct browser/mobile uploads to S3.

</details>

### Q13. CloudFront

<details>
<summary>Answer</summary>

CDN that caches/distributes content through edge locations.

Benefits:

- lower latency
- offload origin
- TLS
- can front S3/API origins
- integrates with AWS WAF

</details>

### Q14. SQS vs SNS vs EventBridge

<details>
<summary>Answer</summary>

**SQS**

Queue.

Use when:

- buffering
- asynchronous processing
- consumer pulls messages
- decoupling

**SNS**

Pub/sub notification fan-out.

One published message can reach multiple subscribers.

**EventBridge**

Event bus/routing.

Useful for:

- event-driven architectures
- routing by event pattern
- SaaS/AWS integrations
- decoupled domain events

Quick sentence:

> SQS stores work for consumers, SNS broadcasts messages to subscribers, and EventBridge routes events based on rules.

</details>

### Q15. Standard vs FIFO SQS

<details>
<summary>Answer</summary>

Standard:

- very high throughput
- at-least-once delivery
- best-effort ordering

FIFO:

- ordering guarantees within message groups
- deduplication support
- useful when order matters

Still design consumers idempotently.

</details>

### Q16. CloudWatch

<details>
<summary>Answer</summary>

Use for:

- logs
- metrics
- dashboards
- alarms
- log queries
- application/infrastructure monitoring

For a slow API, correlate:

- API latency
- Lambda duration
- error count
- throttles
- DB metrics
- CPU/memory if relevant
- request IDs/traces

</details>

### Q17. Multi-AZ vs read replica in RDS

<details>
<summary>Answer</summary>

Multi-AZ:

- high availability / failover

Read replica:

- read scaling
- can also support reporting/read-heavy workloads

Do not describe a read replica as primarily an HA replacement for Multi-AZ.

</details>

### Q18. Alb

<details>
<summary>Answer</summary>

Application Load Balancer works at Layer 7 and routes HTTP/HTTPS based on:

- host
- path
- headers and other supported rules

Use to distribute traffic across application targets.

</details>

### Q19. Auto Scaling

<details>
<summary>Answer</summary>

Automatically changes instance/task capacity based on:

- CPU
- request load
- custom metrics
- schedules

Design stateless application instances when possible.

</details>

### Q20. Secrets

<details>
<summary>Answer</summary>

Do not hard-code:

```js
const password = "prod-password";
```

Use:

- AWS Secrets Manager
- SSM Parameter Store where appropriate
- IAM roles
- encryption
- secret rotation strategy

</details>

## 9. REST / GraphQL / API Design

## REST principles to discuss

A good REST API should have:

- resource-oriented URLs
- correct methods
- meaningful status codes
- validation
- consistent errors
- authentication
- authorization
- pagination/filtering
- idempotency where needed
- versioning strategy
- logs/tracing
- rate limiting

Example:

```text
GET    /users
GET    /users/:id
POST   /users
PATCH  /users/:id
DELETE /users/:id
```

---

## HTTP methods and idempotency

Usually:

- GET → idempotent
- PUT → idempotent
- DELETE → expected to be idempotent semantically
- POST → generally not idempotent
- PATCH → depends on operation

For payment/order creation, use an **idempotency key** to prevent duplicates during retries.

---

## Common status codes

```text
200 OK
201 Created
204 No Content
400 Bad Request
401 Unauthorized / unauthenticated
403 Forbidden
404 Not Found
409 Conflict
422 Unprocessable Content
429 Too Many Requests
500 Internal Server Error
502 Bad Gateway
503 Service Unavailable
```

---

## REST vs GraphQL

REST:

- simple
- HTTP semantics/caching straightforward
- multiple resource endpoints

GraphQL:

- client requests exactly the fields it needs
- single graph/schema
- flexible for complex client data requirements
- requires careful resolver performance, authorization, query-complexity controls and caching strategy

Possible GraphQL issue:

### N+1 query

A resolver executes one DB query per child item.

Mitigate with:

- batching
- DataLoader pattern
- joins/aggregations
- optimized resolver/data access

---

## 10. Databases

### Q1. What is an index?

<details>
<summary>Answer</summary>

An index is an additional data structure that helps locate rows/documents without scanning everything.

Benefits:

- faster reads/search/sort depending on query

Costs:

- extra storage
- slower writes
- maintenance overhead

An index must match the real query pattern.

</details>

### Q2. Composite index

<details>
<summary>Answer</summary>

Suppose:

```sql
CREATE INDEX idx_orders_user_status_created
ON orders(user_id, status, created_at);
```

Good for queries beginning with the leftmost indexed columns, depending on DB and predicates.

Know the concept of the **leftmost prefix**.

</details>

### Q3. How do you investigate a slow SQL query?

<details>
<summary>Answer</summary>

1. reproduce
2. check query plan / `EXPLAIN`
3. look for table scans
4. verify indexes
5. reduce selected columns
6. optimize joins
7. check cardinality
8. remove unnecessary sort
9. paginate
10. evaluate schema/data model

</details>

### Q4. Normalization

<details>
<summary>Answer</summary>

Normalization reduces duplication and update anomalies.

Common forms:

- 1NF
- 2NF
- 3NF

In performance-sensitive systems, selective denormalization can be reasonable if tradeoffs are understood.

</details>

### Q5. Transaction / ACID

<details>
<summary>Answer</summary>

- Atomicity
- Consistency
- Isolation
- Durability

Be ready to explain where transactions matter:

- money transfers
- inventory update
- multi-table related writes

</details>

### Q6. SQL vs MongoDB

<details>
<summary>Answer</summary>

SQL:

- relational
- structured schema
- joins
- strong transactional capabilities
- good when relationships/constraints are important

MongoDB:

- document model
- flexible nested structures
- useful when aggregate/document access patterns fit naturally
- horizontal scaling options

Do not answer "Mongo is faster." Performance depends on workload, schema and indexes.

</details>

### Q7. MongoDB indexing

<details>
<summary>Answer</summary>

Same principle:

- index fields used in queries/sorts
- use compound indexes for common patterns
- inspect execution plans
- too many indexes hurt writes and storage

</details>

## 11. System Design Scenarios They Could Ask

## Scenario 1: Design a scalable Node REST API

```text
Client
  ↓
CloudFront / WAF
  ↓
API Gateway or ALB
  ↓
Multiple Node services / Lambda
  ↓
Service layer
  ↓
RDS / MongoDB
  ↓
Redis
```

Async:

```text
API → SQS → Worker → DB / third party
```

Observability:

```text
CloudWatch / logs / metrics / traces
```

Discuss:

- horizontal scaling
- stateless API
- caching
- indexing
- auth
- rate limiting
- retries
- timeouts
- idempotency
- queues
- graceful degradation
- monitoring

---

## Scenario 2: File upload system

Bad:

```text
Browser → Node server → entire file in memory → S3
```

Better for large files:

```text
Browser
   ↓ request presigned URL
Node API
   ↓
S3 presigned URL
   ↓
Browser uploads directly to S3
```

Then:

```text
S3 event → Lambda/SQS → processing
```

---

## Scenario 3: Notification system

```text
API
 ↓
EventBridge / SNS
 ↓
SQS queues
 ↓
Email worker
SMS worker
Push worker
```

Why queues:

- retry
- decoupling
- absorb traffic spikes
- isolate failures

---

## 12. Browser Question: What Happens When You Enter a URL?

Particle41 has reportedly asked a variation of this.

Strong sequence:

1. Browser parses URL.
2. Checks caches/service worker depending on setup.
3. Resolves hostname using DNS if needed.
4. Establishes connection:
   - TCP for HTTP/1.1 or HTTP/2
   - QUIC/UDP for HTTP/3
5. HTTPS performs TLS handshake.
6. Browser sends HTTP request.
7. Request may pass through:
   - CDN
   - WAF
   - load balancer
   - reverse proxy
   - application server
8. Server processes request:
   - auth
   - business logic
   - cache/database/downstream calls
9. Server returns HTTP response.
10. Browser parses HTML.
11. Discovers CSS/JS/images and requests dependencies.
12. DOM and CSSOM are built.
13. rendering/layout/paint occurs.
14. JavaScript can modify the page and initiate further requests.

If asked "why is an HTTP request created?", explain that a URL identifies a resource via a scheme such as HTTP/HTTPS; the browser uses the protocol defined by the scheme to request that resource from the resolved host.

---

## 13. JavaScript Coding Problems

Do these **without looking at the answer first**.

---

### C1. Group users by age

<details>
<summary>Answer</summary>

Input:

```js
const users = [
  { name: "A", age: 25 },
  { name: "B", age: 30 },
  { name: "C", age: 25 }
];
```

Expected:

```js
{
  25: [
    { name: "A", age: 25 },
    { name: "C", age: 25 }
  ],
  30: [
    { name: "B", age: 30 }
  ]
}
```

Solution:

```js
function groupByAge(users) {
  return users.reduce((groups, user) => {
    (groups[user.age] ??= []).push(user);
    return groups;
  }, {});
}
```

Complexity:

```text
Time: O(n)
Space: O(n)
```

</details>

### C2. Two Sum

<details>
<summary>Answer</summary>

```js
function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];

    if (seen.has(needed)) {
      return [seen.get(needed), i];
    }

    seen.set(nums[i], i);
  }

  return [];
}
```

Complexity:

```text
Time: O(n)
Space: O(n)
```

</details>

### C3. Valid Anagram

<details>
<summary>Answer</summary>

```js
function isAnagram(a, b) {
  if (a.length !== b.length) return false;

  const freq = new Map();

  for (const ch of a) {
    freq.set(ch, (freq.get(ch) ?? 0) + 1);
  }

  for (const ch of b) {
    const count = freq.get(ch);

    if (!count) return false;

    if (count === 1) {
      freq.delete(ch);
    } else {
      freq.set(ch, count - 1);
    }
  }

  return freq.size === 0;
}
```

</details>

### C4. Longest substring without repeating characters

<details>
<summary>Answer</summary>

```js
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];

    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }

    lastSeen.set(ch, right);

    maxLength = Math.max(
      maxLength,
      right - left + 1
    );
  }

  return maxLength;
}
```

Complexity:

```text
Time: O(n)
Space: O(k)
```

</details>

### C5. Minimum subarray length ≥ target

<details>
<summary>Answer</summary>

```js
function minSubArrayLen(nums, target) {
  let left = 0;
  let sum = 0;
  let minLength = Infinity;

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];

    while (sum >= target) {
      minLength = Math.min(
        minLength,
        right - left + 1
      );

      sum -= nums[left];
      left++;
    }
  }

  return minLength === Infinity ? 0 : minLength;
}
```

Only valid for the standard version where numbers are positive.

</details>

### C6. Remove duplicates

<details>
<summary>Answer</summary>

Primitive array:

```js
function unique(arr) {
  return [...new Set(arr)];
}
```

Objects by `id`:

```js
function uniqueById(items) {
  return [...new Map(
    items.map(item => [item.id, item])
  ).values()];
}
```

</details>

### C7. Flatten nested array

<details>
<summary>Answer</summary>

Built-in:

```js
const result = arr.flat(Infinity);
```

Manual:

```js
function flatten(arr) {
  const result = [];

  function visit(value) {
    for (const item of value) {
      if (Array.isArray(item)) {
        visit(item);
      } else {
        result.push(item);
      }
    }
  }

  visit(arr);
  return result;
}
```

</details>

### C8. Implement debounce

<details>
<summary>Answer</summary>

```js
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
```

Be ready to explain why `function` rather than arrow can be useful here: it preserves dynamic `this`.

</details>

### C9. Implement throttle

<details>
<summary>Answer</summary>

```js
function throttle(fn, interval) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= interval) {
      lastExecution = now;
      fn.apply(this, args);
    }
  };
}
```

Mention there are more advanced trailing/leading implementations.

</details>

### C10. Promise output

<details>
<summary>Answer</summary>

What is output?

```js
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("3");
  })
  .then(() => {
    console.log("4");
  });

console.log("5");
```

Answer:

```text
1
5
3
4
2
```

</details>

### C11. Async/await output

```js
console.log("A");

async function test() {
  console.log("B");
  await Promise.resolve();
  console.log("C");
}

test();

console.log("D");
```

<details>
<summary>Answer</summary>

Output:

```text
A
B
D
C
```

Reason:

Execution before `await` is synchronous. Continuation after fulfilled promise runs as a microtask.

</details>

### C12. Frequency count

<details>
<summary>Answer</summary>

Find first non-repeating character:

```js
function firstUniqueChar(str) {
  const freq = new Map();

  for (const ch of str) {
    freq.set(ch, (freq.get(ch) ?? 0) + 1);
  }

  for (const ch of str) {
    if (freq.get(ch) === 1) return ch;
  }

  return null;
}
```

</details>

### C13. Reverse words

<details>
<summary>Answer</summary>

Input:

```text
"hello world from node"
```

Output:

```text
"node from world hello"
```

```js
function reverseWords(str) {
  return str
    .trim()
    .split(/\s+/)
    .reverse()
    .join(" ");
}
```

</details>

### C14. Find duplicates

<details>
<summary>Answer</summary>

```js
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const value of arr) {
    if (seen.has(value)) {
      duplicates.add(value);
    } else {
      seen.add(value);
    }
  }

  return [...duplicates];
}
```

</details>

### C15. Merge intervals

<details>
<summary>Answer</summary>

```js
function mergeIntervals(intervals) {
  if (intervals.length <= 1) return intervals;

  intervals.sort((a, b) => a[0] - b[0]);

  const result = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const last = result[result.length - 1];

    if (current[0] <= last[1]) {
      last[1] = Math.max(last[1], current[1]);
    } else {
      result.push(current);
    }
  }

  return result;
}
```

Complexity:

```text
O(n log n)
```

because of sorting.

</details>

### C16. Retry async operation

<details>
<summary>Answer</summary>

```js
async function retry(fn, maxAttempts = 3) {
  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}
```

In production discuss:

- exponential backoff
- jitter
- retry only transient failures
- idempotency
- maximum deadline

</details>

### C17. Concurrency with independent APIs

<details>
<summary>Answer</summary>

Bad:

```js
const a = await getA();
const b = await getB();
const c = await getC();
```

Better if independent:

```js
const [a, b, c] = await Promise.all([
  getA(),
  getB(),
  getC()
]);
```

</details>

### C18. Count words

<details>
<summary>Answer</summary>

```js
function wordFrequency(text) {
  const words = text
    .toLowerCase()
    .match(/\b[\w']+\b/g) ?? [];

  return words.reduce((freq, word) => {
    freq[word] = (freq[word] ?? 0) + 1;
    return freq;
  }, {});
}
```

</details>

## 14. Coding Interview Method

Particle41's wording says the technical interview is collaborative.

When given a coding problem:

### 1. Restate

> "So I need to return the minimum length of a contiguous subarray whose sum is at least the target, correct?"

### 2. Ask constraints only if required

Examples:

- Are values positive?
- Can input be empty?
- Do we return indices or values?
- Can duplicates exist?

### 3. Explain brute force briefly

> "The straightforward solution is O(n²), but because all values are positive, I can use a sliding window in O(n)."

### 4. Code

Keep names clear.

### 5. Dry run

Use one example manually.

### 6. Complexity

Always give time and space complexity.

### 7. Edge cases

- empty input
- one item
- duplicates
- no solution
- large data

---

## 15. Production / Real-World Questions

### Q1. An API works locally but fails in production. What do you check?

<details>
<summary>Answer</summary>

- logs/request ID
- env variables
- secret/config differences
- network/security groups
- IAM
- CORS
- DNS
- reverse proxy/API Gateway config
- DB connectivity
- migration/schema version
- timeout
- memory/CPU
- external dependency
- build/runtime version

Start with evidence.

</details>

### Q2. Third-party API becomes slow

<details>
<summary>Answer</summary>

Protect your service with:

- timeout
- retry only when appropriate
- exponential backoff + jitter
- circuit breaker
- cache when safe
- queue async work
- fallback/degraded response
- metrics/alerts

Never allow an uncontrolled downstream request to block indefinitely.

</details>

### Q3. A request is getting duplicated

<details>
<summary>Answer</summary>

Check:

- frontend double submission
- retries
- load balancer/client retry
- message redelivery
- React StrictMode confusion in development
- duplicate events
- missing idempotency

Use idempotency keys for sensitive create operations.

</details>

### Q4. How do you secure a Node API?

<details>
<summary>Answer</summary>

- HTTPS
- input validation
- parameterized DB queries
- auth + authorization
- least privilege
- rate limiting
- secure headers
- CORS policy
- secret management
- dependency scanning
- logging/auditing
- output encoding where relevant
- protect against injection
- timeouts/payload limits

</details>

## 16. Testing

## Unit test

Tests one unit in isolation.

Example:

```js
describe("calculateTotal", () => {
  it("returns item sum", () => {
    expect(calculateTotal([10, 20])).toBe(30);
  });
});
```

## Integration test

Tests interactions between components:

```text
HTTP route
 → middleware
 → service
 → repository/database
```

## E2E

Tests complete behavior from client boundary through running system.

---

## 17. TypeScript Questions

### Q1. `interface` vs `type`

<details>
<summary>Answer</summary>

Both can describe object shapes.

`type` is flexible for:

- unions
- intersections
- primitives
- tuples

`interface` is natural for object contracts and supports declaration merging.

Neither is universally "better."

</details>

### Q2. `any` vs `unknown`

<details>
<summary>Answer</summary>

`any` disables type safety.

`unknown` requires narrowing before use.

```ts
function handle(value: unknown) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  }
}
```

Prefer `unknown` for truly unknown values.

</details>

### Q3. Generics

<details>
<summary>Answer</summary>

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}
```

Preserves type information while keeping code reusable.

</details>

### Q4. Union + discriminated union

<details>
<summary>Answer</summary>

```ts
type Result =
  | { status: "success"; data: string }
  | { status: "error"; error: Error };

function handle(result: Result) {
  if (result.status === "success") {
    console.log(result.data);
  } else {
    console.error(result.error);
  }
}
```

</details>

## 18. High-Probability Rapid-Fire Questions

Try answering each in **30–60 seconds**.

## JavaScript

1. What is lexical scope?
2. What is a closure?
3. Explain hoisting.
4. Difference between `var`, `let`, `const`.
5. Explain `this`.
6. Arrow vs normal function.
7. `call`, `apply`, `bind`.
8. `==` vs `===`.
9. Promise lifecycle.
10. `Promise.all` vs `allSettled`.
11. What is microtask queue?
12. Async/await internals.
13. Event bubbling and capturing.
14. Debounce vs throttle.
15. Shallow vs deep copy.
16. Map vs Object.
17. Set use cases.
18. Prototype chain.
19. Garbage collection basics.
20. Common memory leak causes.

## Node.js

 1. What is V8?
 2. What is libuv?
 3. Explain Node event loop.
 4. What uses libuv thread pool?
 5. Cluster vs Worker Threads.
 6. How does Node handle concurrent requests?
 7. Why avoid sync APIs in request handlers?
 8. Streams and backpressure.
 9. Buffer.
10. Middleware.
11. Error handling.
12. Graceful shutdown.
13. Process vs thread.
14. How to profile Node API.
15. How to fix high response time.
16. How to detect memory leak.
17. REST API best practices.
18. Authentication vs authorization.
19. JWT.
20. OAuth 2.0 concept.
21. Rate limiting.
22. Redis caching.
23. How do you invalidate cache?
24. How do you prevent cache stampede?
25. Logging strategy.

## React

 1. Virtual DOM.
 2. Reconciliation.
 3. Why keys?
 4. `useState`.
 5. `useEffect`.
 6. effect cleanup.
 7. stale closure.
 8. `useMemo`.
 9. `useCallback`.
10. `React.memo`.
11. `useRef`.
12. controlled/uncontrolled.
13. Context API.
14. Context vs Redux.
15. custom hook.
16. React rendering performance.
17. code splitting.
18. lazy loading.
19. Error Boundary.
20. React security.
21. CSS Grid vs Flexbox.

## AWS

 1. EC2 vs Lambda.
 2. API Gateway.
 3. Lambda cold start.
 4. Lambda concurrency.
 5. Lambda + RDS connections.
 6. IAM.
 7. role vs user.
 8. S3.
 9. presigned URL.
10. CloudFront.
11. security group vs NACL.
12. public/private subnet.
13. ALB.
14. Auto Scaling.
15. CloudWatch.
16. SQS.
17. SNS.
18. EventBridge.
19. Step Functions.
20. RDS Multi-AZ vs replica.
21. Secrets Manager.
22. VPC.
23. serverless architecture.
24. CI/CD on AWS.

## Db / API

1. SQL index.
2. composite index.
3. transactions.
4. ACID.
5. normalization.
6. query optimization.
7. SQL vs MongoDB.
8. Mongo indexes.
9. pagination.
10. REST vs GraphQL.
11. GraphQL N+1.
12. API versioning.
13. idempotency.
14. optimistic vs pessimistic locking.
15. connection pooling.

---

## 19. Project Questions — Prepare These From Your Experience

Particle41 has historically asked candidates about project architecture and their actual role.

You should be ready to draw this verbally:

```text
Frontend
  ↓
API
  ↓
Node service / Lambda
  ↓
DB / OpenSearch / Redis
  ↓
AWS infrastructure
```

## Your UTEC story

Prepare:

- What problem did UTEC solve?
- Why Lambda vs EC2 for specific workloads?
- Where was S3 used?
- Where was OpenSearch used?
- How did you improve OpenSearch query performance?
- Why Redis?
- How did caching reduce latency?
- How did you secure APIs?
- What was your contribution as backend lead?
- How did you handle VAPT/security issues?
- What monitoring/debugging did you use?

### Strong performance structure

> We first measured where latency was coming from. For search-heavy APIs, I reviewed the OpenSearch query pattern and mapping/query structure rather than just adding infrastructure. We optimized the query path and reduced unnecessary work. For repeated reads, we introduced/optimized Redis caching so requests didn't repeatedly hit the database for the same data. I would explain the exact before/after metric only where I can defend how it was measured.

---

## Your VKonnect Health story

Prepare:

- Why migrate EC2 workloads to Lambda?
- How did serverless change scalability/cost/operations?
- How did you structure CloudFormation/serverless stacks?
- What were Lambda Layers used for?
- How did DB connection handling change?
- What indexes/schema changes improved performance?
- How did React class → hooks migration work?
- How was Amplify used in CI/CD?

---

## EY Risk.ai story

Prepare:

- Overall architecture
- Your Node responsibilities
- Your React responsibilities
- AWS components
- How AI agents were integrated
- How prompt changes were tested/evaluated
- How you handled reliability or errors from AI services
- What changed when model versions changed
- How you measured improvement instead of relying on intuition

---

## 20. Real-World Scenario Questions

## Scenario: "Users complain the application is slow."

Answer in layers:

```text
Browser/frontend
↓
CDN/network
↓
API gateway/load balancer
↓
Node service
↓
Cache
↓
DB
↓
External services
```

Measure each layer.

---

## Scenario: "Your Lambda times out."

Check:

- CloudWatch logs
- duration trend
- downstream API
- DB connection
- DNS/network
- VPC/NAT
- cold start
- memory allocation
- payload
- code path
- timeout configuration

Then redesign if workload fundamentally does not fit Lambda.

---

## Scenario: "Database CPU is 90%."

Check:

- slow queries
- missing indexes
- N+1
- connection count
- locks
- full scans
- expensive sorts
- read/write ratio

Potential:

- indexes
- caching
- read replicas
- query optimization
- batching
- schema changes
- scale instance only after understanding workload

---

## 21. Questions You Can Ask Particle41

Pick 2–3.

### Technical

> What type of architecture is the team currently using for the project this role would join — serverless, containerized services, or a mix?

> For this role, is the backend work primarily Node.js REST/GraphQL development, or is the expectation more evenly split between React and Node?

> What are the biggest technical challenges the team is solving right now: scaling, modernization, performance, integrations, or new product development?

### Engineering culture

> How are architectural decisions usually made when Particle41 engineers are embedded with a client team?

> What does strong performance look like for someone in the first 90 days?

### AI-augmented development

Particle41 publicly emphasizes AI-assisted engineering, so this is a particularly relevant question:

> I noticed Particle41 is using AI-augmented development workflows. How does the engineering team use AI tools while still maintaining code review, testing, security and ownership standards?

---

## 22. If You Don't Know an Answer

Do **not** bluff.

Use one of these:

> "I haven't used that service directly in production, but I understand where it fits. Let me walk through how I would design it."

> "I know the high-level concept, but I don't want to invent an implementation detail. My understanding is..."

> "I haven't faced that exact failure mode, but I would start by measuring X, Y and Z before choosing an optimization."

This matches the collaborative/problem-solving signal from Particle41's public interview feedback.

---

## 23. Last 20-Minute Revision

Read only this.

## JavaScript quick list

```text
Call stack
→ nextTick (Node)
→ Promise microtasks
→ event-loop phase callbacks
```

Know:

- closure
- Promise.all
- async/await
- debounce
- map/reduce
- sliding window

## Node quick list

```text
V8
+
libuv event loop
+
OS async I/O
+
libuv worker pool for selected operations
```

Know:

- worker thread = CPU parallelism
- process/cluster = multi-core request scaling
- CPU work blocks main event loop
- diagnose before optimizing
- cache + index + pool + scale only based on bottleneck

## React quick list

Know:

- render != DOM mutation
- useEffect = external synchronization
- cleanup
- memo only when useful
- keys
- context vs Redux
- stale closure

## AWS quick list

Know:

```text
API Gateway → Lambda → DB
```

and:

```text
IAM
S3
RDS
SQS
SNS
EventBridge
CloudWatch
ALB
VPC
Security Groups
```

## Coding

Be able to write without reference:

- Two Sum
- groupBy
- longest substring
- min subarray length
- debounce
- Promise output

---

## 24. Research Sources

These are the sources used to distinguish **reported Particle41 questions** from general preparation.

1. Particle41 — Current Full Stack JavaScript Developer job\
   <https://job-boards.greenhouse.io/particle41llc/jobs/5055990008>

2. Particle41 — Careers\
   <https://particle41.com/careers/>

3. Glassdoor — Particle41 interview reports\
   <https://www.glassdoor.com/Interview/Particle41-Interview-Questions-E1500384.htm>

4. Glassdoor — Particle41 interview reports page 2\
   <https://www.glassdoor.com/Interview/Particle41-Interview-Questions-E1500384_P2.htm>

5. Glassdoor — Particle41 interview reports page 3\
   <https://www.glassdoor.com/Interview/Particle41-Interview-Questions-E1500384_P3.htm>

6. Particle41 — Company / technology overview\
   <https://particle41.com/>

7. Particle41 — Process and engineering tools\
   <https://particle41.com/process>

8. Particle41 — Preemptive Love case study (AWS/DevOps/microservices)\
   <https://particle41.com/case-studies/preemptive_love/>

9. Particle41 — COBOL-to-cloud case study (AWS Lambda / microservices / containers)\
   <https://particle41.com/case-studies/rto/>

10. Particle41 — High Traffic Event Management case study\
    <https://particle41.com/case-studies/particle41cs/>

11. Particle41 — Page Design case study (React/JavaScript/API)\
    <https://particle41.com/case-studies/pagedesign/>

12. Coderbyte — Candidate assessment guide\
    <https://help.coderbyte.com/knowledge/candidate-guide-to-taking-an-assessment>

---

## Final reminder

Particle41's public evidence points more toward:

```text
Can you reason?
Can you explain?
Can you code?
Can you connect frontend → backend → database → cloud?
Can you handle a question you did not memorize?
```

rather than:

```text
Can you recite 100 definitions?
```

During a problem, talk through:

```text
Requirement
→ assumptions
→ simple solution
→ better solution
→ code/design
→ complexity/tradeoffs
→ edge cases
```

That is the mode to stay in throughout the interview.

<!-- nav:start -->

---

[← Previous](./09-top-50-questions-to-pr-to-post-interview-close-t.md) · [Folder index](./README.md)

<!-- nav:end -->
