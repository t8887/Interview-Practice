---
title: The Five Finalised Answers to Technical Deep-Dive
description: 'Part 1 of 5 of Managerial & Technical-Managerial Round Prep: The Five Finalised Answers; Technical Deep-Dive'
tags: [interview-prep, prep]
level: intermediate
status: active
updated: 2026-12-15
part: 1/5
series: {F: Finalised answer, T: Technical}
---

# The Five Finalised Answers to Technical Deep-Dive

## §0 — The Five Finalised Answers

These are **yours, verbatim**. I have only reformatted them. Substance untouched.

---

### F1. Explain your hands-on experience with Node.js backend development. What type of applications and APIs have you developed?

**Keyword flow:** Node → REST → AWS → DB → Redis/OpenSearch → Production

<details>
<summary>Answer</summary>

"I have around 5 years of software development experience, with strong hands-on experience in Node.js for backend development.

I've worked mainly on enterprise applications where I developed REST APIs, business logic, database integrations, authentication and authorization, and integrations with AWS services.

For example, in the UTEC project, I worked extensively with Node.js along with AWS Lambda, API Gateway, MySQL, Redis, and OpenSearch. I developed APIs for application features and optimized data retrieval. We used Redis caching to reduce repeated database calls, and OpenSearch for search-heavy functionality, which significantly improved query performance.

In the VKonnect Health project, I worked on migrating backend workloads from EC2-based services toward AWS Lambda using the Serverless Framework. I also worked on database schema improvements, indexes, reducing unnecessary DB connections, and API performance optimization.

More recently, on the EY Risk AI platform, I worked with Node.js and React in an enterprise AI application, including backend changes required for AI-agent integrations.

So my Node.js experience covers REST APIs, serverless architecture, authentication, database integration, caching, search, performance optimization, AWS integrations, and production application support."

> ⚠️ **Change "around 5 years" to "around 6 years"** before you rehearse this — see risk #1 at the top of the file.

**Likely follow-ups:**

- "You said you _optimised_ data retrieval — by how much, and how did you measure it?"
- "What exactly did you cache in Redis, and how did you invalidate it?"
- "Which parts of that were yours versus your team's?"

</details>

### F2. If a Node.js API starts experiencing high response times as concurrent users increase, how would you investigate and improve it?

**Keyword flow:** Metrics → Event Loop → CPU → DB → Cache → External APIs → Scale → Load Test

<details>
<summary>Answer</summary>

"I would first avoid assuming that Node.js itself is the bottleneck. I would identify exactly where the latency is coming from.

First, I would monitor metrics such as API response time, CPU utilization, memory usage, event-loop lag, database latency, connection-pool utilization, and external service response times.

Then I would check the Node.js application for blocking operations. Since Node.js runs JavaScript on the main event-loop thread, CPU-intensive or synchronous operations can block other requests. I would look for synchronous filesystem operations, large loops, expensive JSON processing, encryption, image processing, or other CPU-heavy tasks.

For CPU-intensive work, depending on the requirement, I could use Worker Threads or move the processing to asynchronous background workers through a queue.

Next, I would analyze the database. I would check slow queries using EXPLAIN, verify indexes, look for N+1 queries, unnecessary joins, large result sets, and connection-pool exhaustion.

If the application repeatedly retrieves the same data, I would introduce caching using something like Redis.

I would also inspect external APIs because sometimes our Node API is fast but is waiting on another downstream service. I would use proper timeouts, retries with exponential backoff where appropriate, and potentially circuit-breaker patterns.

Finally, if individual instances are healthy but traffic itself is too high, I would horizontally scale the application behind a load balancer. In AWS, depending on the architecture, that could mean multiple containers/EC2 instances or scaling Lambda concurrency.

So my approach would basically be: Measure → identify the bottleneck → optimize → load test → scale.

I wouldn't immediately add more servers because if the real problem is an inefficient database query or blocked event loop, scaling just hides the underlying problem."

**Likely follow-ups:**

- "How do you actually _measure_ event-loop lag in production?" → know `perf_hooks.monitorEventLoopDelay()` and the fact that a simple `setInterval` drift check is the poor-man's version.
- "You said circuit breaker — have you implemented one, or read about one?" Be honest; describe the state machine (closed → open → half-open) either way.
- "Scaling Lambda concurrency — what breaks first when you do that?" → the database connection pool. This is the trap. See [T9](#t9-explain-your-ec2-to-lambdaserverless-experience).

</details>

### F3. What practical experience do you have with React or Angular?

**Keyword flow:** Hooks → Components → State → REST → Auth → Performance

<details>
<summary>Answer</summary>

"My primary frontend experience is with React.js rather than Angular.

I've worked with functional components, React Hooks such as useState, useEffect, useMemo, useCallback, and useContext, along with state management and API integrations.

One example is VKonnect Health, where I worked on migrating older React class components to functional components and Hooks. I also worked on performance improvements by reducing unnecessary renders and using memoization where appropriate.

On enterprise applications, the React frontend communicated with Node.js backend services through REST APIs. The frontend would handle presentation and client-side state, while Node.js handled business logic, authentication/authorization, database access, and integrations with services such as AWS and OpenSearch.

For authenticated requests, the frontend would send the authentication token with API requests, while authorization checks were enforced on the backend rather than relying on the UI.

I've also worked on loading states, error handling, reusable components, forms, API-driven screens, and frontend performance optimization.

So although I consider backend Node.js my stronger area, I am comfortable working end-to-end with React + Node.js applications."

> **Say the Angular line plainly, once:** _"My primary framework is React. I understand Angular concepts, but my production hands-on experience is mainly React."_ Don't expand on it unless asked.

**Likely follow-ups:**

- "Class to functional — what did you do with `componentDidMount` and `componentWillUnmount`?" → `useEffect` with a cleanup return, and the dependency array is the real answer.
- "How did you _know_ renders were unnecessary?" → React DevTools Profiler. If you didn't use it, say what you did use.
- "When does `useMemo` actively hurt?" → cheap computations where the comparison costs more than the recompute.

</details>

### F4. Which scripting language have you used professionally, and what automation or development tasks have you performed with it?

**Keyword flow:** JavaScript/Node → Migration → Data Processing → AWS → Automation

<details>
<summary>Answer</summary>

"My primary scripting language is JavaScript/Node.js, and I also use shell commands/scripts where required in development and deployment workflows.

I've used Node.js scripts for tasks such as data transformation, database operations, migration activities, API integrations, file processing, and automating repetitive development tasks.

For example, I have worked on migration-related scripts where data needed to be extracted from one source, transformed into the required structure, validated, and inserted or indexed into another system, including MySQL-to-OpenSearch-related work.

I also use scripting around AWS and deployment workflows — for example, working with Serverless Framework, AWS CLI, environment configuration, Lambda deployments, and CI/CD processes.

My general preference is JavaScript or TypeScript because I can reuse the same ecosystem and libraries that I already use in backend development."

**Likely follow-ups:**

- "Your migration script — how did you handle it failing halfway through?" → checkpointing / resumability / idempotent re-index by `userId` or `orderId`. You _have_ this; say it. See [T8](#t8-why-did-your-project-use-opensearch-instead-of-querying-mysql).
- "Why Node and not Python for data work?" → ecosystem reuse, same models/validation code as the API, team familiarity. Don't claim Python parity.

</details>

### F5. If you had to automate a repetitive deployment or server-related task, how would you approach it?

**Keyword flow:** Manual steps → Script → Config/Secrets → Error Handling → AWS → CI/CD → Health Check → Rollback

<details>
<summary>Answer</summary>

"First, I would understand the manual deployment process and break it into deterministic steps.

For example, suppose every deployment requires building the application, running tests, packaging it, uploading artifacts, deploying AWS resources, updating configuration, and verifying application health.

I could create a Node.js or TypeScript script to automate those steps.

I would keep environment-specific values outside the source code using environment variables or a configuration system, and sensitive credentials would come from a secure mechanism such as AWS Secrets Manager, Parameter Store, or CI/CD secrets rather than being hardcoded.

The script would execute each operation sequentially where dependencies exist, validate the result of each step, and stop the deployment if a critical step fails.

I would add structured logging and proper error handling so that if deployment fails, we can identify exactly which stage failed.

For AWS operations, instead of manually logging into the AWS console, I could use the AWS SDK, AWS CLI, Serverless Framework, or infrastructure-as-code depending on the project.

Then I would integrate that automation into a CI/CD pipeline so deployments aren't dependent on someone manually running the script from their laptop.

For production systems, I would also consider rollback strategy, health checks, deployment permissions, auditability, and deployment approaches such as blue-green or canary deployments.

The overall goal would be to make deployment repeatable, idempotent, observable, secure, and recoverable."

> **Upgrade available:** this answer is hypothetical ("I could…"), but you have actually _done_ it twice — the Reapmind CodeCommit + Amplify pipeline and the iProgrammer post-deploy Postman pipeline that emailed a sign-off report. Add one line of real evidence: _"I've built this twice — at Reapmind with CodeCommit and Amplify, and at iProgrammer where the pipeline ran a Postman collection after every deploy and emailed the pass/fail report to the client."_ That single sentence moves this from "sounds senior" to "has done it".

**Likely follow-ups:**

- "What makes a deployment script _idempotent_?" → re-running produces the same end state; IaC gives you this largely for free, hand-rolled scripts don't.
- "How do you roll back a Lambda deployment?" → versions + alias shifting, not redeploying old code.
- "Who is allowed to approve a production deploy in your pipeline?" — they're probing whether you've worked with real change control.

</details>

### The pattern to memorise

Don't memorise all five word-for-word. Remember the flow:

| Q | Flow |
|---|---|
| **F1 — Node experience** | Node → REST → AWS → DB → Redis/OpenSearch → Production |
| **F2 — Slow API** | Metrics → Event Loop → CPU → DB → Cache → External APIs → Scale → Load Test |
| **F3 — React** | Hooks → Components → State → REST → Auth → Performance |
| **F4 — Scripting** | JavaScript/Node → Migration → Data Processing → AWS → Automation |
| **F5 — Deployment** | Manual steps → Script → Config/Secrets → Error Handling → AWS → CI/CD → Health Check → Rollback |

---

## §1 — Technical Deep-Dive

---

### T1. Walk me through a Node.js backend you've built, from request to database response

**Keyword flow:** API Gateway → Auth → Validate → Service → Cache → DB/OpenSearch → Shape → Log

<details>
<summary>Answer</summary>

"Let me use UTEC, which is the construction SaaS platform I worked on at UltraTech. It's a serverless backend on AWS, so the path is a bit different from a classic Express server — I'll walk through it as it actually runs.

A request comes in from the React frontend to API Gateway. API Gateway is the front door — it terminates TLS, matches the route, and does the first layer of validation. Authentication happens here rather than inside every function: the request carries a bearer token, and an authorizer validates it and passes the identity through to the function. So by the time my code runs, I already know who the caller is.

Then the Lambda handler runs. The first thing I do is validate input — I don't trust anything that came over the wire, and that mattered a lot on UTEC because the APIs went through VAPT, so input validation and authorization checks were audited, not optional. Authentication tells you who they are; authorization tells you whether this particular user is allowed to touch this particular record, and that check is done server-side against the data, not inferred from the token alone.

After validation, the handler calls into a service layer that holds the business logic. I try to keep the handler thin — parse, validate, delegate, format the response — because that's what makes the logic testable without invoking Lambda.

The service layer decides where the data comes from. If it's something we read constantly and that changes rarely — configuration, master data, lookup lists — we check Redis first. On a cache hit we're done. On a miss we go to MySQL, then populate the cache with a TTL. If it's a search-heavy read — filtering, partial matches, faceted listing — it doesn't go to MySQL at all, it goes to OpenSearch, because that's the whole reason we introduced OpenSearch.

For writes, MySQL is the source of truth. The write goes to MySQL, and then OpenSearch is kept in sync separately rather than in the same request — I'll come back to that if you want, because that sync path is something I worked on directly.

On the way out, I shape the response — the API returns only the fields the client needs, not the raw database row, which also keeps you from accidentally leaking columns. Errors are mapped to proper status codes, with the full detail going to CloudWatch logs and a safe message going to the client.

And around all of that: structured logging with a request identifier so you can trace one request end-to-end, and CloudWatch metrics and alarms. The infrastructure itself was defined in nested CloudFormation stacks, so the API Gateway, the functions, the permissions and the alarms were all version-controlled rather than clicked together in the console."

**Likely follow-ups:**

- "You said writes go to MySQL and OpenSearch syncs separately — so your search results can be stale. How stale, and does that matter?" → This is the _real_ question. Answer: eventually consistent, seconds-level lag, acceptable for listing/search, and anything needing read-your-own-write goes to MySQL directly.
- "Where does the database connection live in a Lambda? Inside or outside the handler?" → Outside, so it's reused across warm invocations; but then say the honest caveat — that's also how you exhaust a connection pool at high concurrency.
- "How do you test the service layer?" If your test coverage was thin, say so and say what you'd do now. Don't invent a test suite.

</details>

### T2. How would you troubleshoot a Node.js API slowing down under load?

**Keyword flow:** Reproduce → Edge → Runtime → Data → Downstream → Fix → Re-test → Scale

<details>
<summary>Answer</summary>

"My first principle is that I don't guess, and I don't start by adding servers. Adding capacity to a system whose real problem is a missing index just makes the same problem more expensive.

I'd start by asking: is it slow for everyone, or slow for some requests? Is it slow all the time, or only at peak? Did it start after a deploy? That last one solves a surprising number of incidents in thirty seconds.

Then I go to metrics, and I want four layers separately, because 'the API is slow' is not a location:

First, the edge — p50, p95 and p99 latency per route, and error rate. I care about p99 much more than the average, because the average hides exactly the users who are having a bad time.

Second, the runtime — CPU, memory, and event-loop lag. Event-loop lag is the specifically-Node signal. If lag is climbing, something is blocking the single thread that runs my JavaScript, and no amount of database tuning will help.

Third, the data layer — query latency, slow-query log, and connection-pool saturation. Pool exhaustion presents as 'the API is slow' but the queries themselves look fine, which is a classic misdiagnosis.

Fourth, downstream — every third-party or internal service call, with its own timing. Sometimes my API is perfectly fast and it's sitting waiting on someone else.

Once I know which layer it is, the fixes are fairly standard. Blocking work on the event loop — move it off, either to Worker Threads or to a queue. Slow queries — EXPLAIN, index, kill the N+1, stop selecting columns nobody reads. Repeated identical reads — cache them in Redis. Slow downstream — timeouts, bounded retries with backoff and jitter, and a circuit breaker so one sick dependency doesn't take my whole service down with it.

And then the part people skip: I re-run the load test to prove the fix actually did something, rather than declaring victory because the graph looked better for an hour.

Only once the instances are genuinely healthy do I scale out — and then it's horizontal scaling behind a load balancer, or in a serverless setup, raising concurrency, while watching what that does to the database."

**Likely follow-ups:**

- "Concretely, which tool tells you the event loop is blocked?" → `perf_hooks.monitorEventLoopDelay()`, a custom CloudWatch metric from it, and `--prof` / `clinic.js` / `0x` for a flame graph locally. Know at least one by name properly. [Honest note: if you've only read about these, say "I've used X, I've read about Y" — an interviewer can tell.]
- "Why do you care about p99 rather than the mean?" — they want to hear tail latency, retries, and that one slow shared dependency shows up in the tail first.
- "What if metrics show nothing is saturated but latency is still high?" → queuing somewhere: connection pool, upstream concurrency limits, DNS, TLS handshakes, cold starts.

</details>

### T3. Explain the Node.js event loop in the context of an actual HTTP request

**Keyword flow:** Connection → Poll → Handler → Hand-off → Microtask resume → Respond → What blocks

<details>
<summary>Answer</summary>

"I'll walk through a single request rather than list the phases abstractly, because the phases only make sense once you see what's actually waiting.

Say a request hits my Node service asking for an order. The operating system accepts the connection and Node's networking layer, libuv, raises that as a readable event. The event loop picks it up in the poll phase and calls my JavaScript callback — my route handler.

Now here's the part that matters: my handler runs on the one thread that runs all JavaScript. While my code is executing, nothing else in that process progresses. Not another request, not a timer, nothing.

My handler validates the input, then calls the database. That call doesn't block. Node hands the work off — the query goes out over a socket, libuv registers interest in the response, and my function returns. The event loop is immediately free to pick up the next request. That's the entire reason a single-threaded runtime can hold thousands of concurrent connections: they're nearly all just _waiting_, and waiting costs almost nothing here.

When the database responds, the socket becomes readable, the loop picks it up in the poll phase, and my `await` resumes — technically as a microtask, which is why promise continuations run before the loop moves on to the next phase rather than being queued behind timers.

Then I serialise the response and write it out, which is again non-blocking, and the request is done.

Two nuances I'd add because they're where this bites in production.

One — network I/O is not done on the thread pool; it's OS-level event notification. But file system operations, DNS lookups with the default resolver, and crypto like bcrypt or zlib _do_ use libuv's thread pool, which defaults to four threads. So if you're hashing passwords under load, you can saturate that pool and see latency for everything else even though the CPU looks fine.

Two — the danger isn't I/O, it's CPU. A big synchronous loop, a huge `JSON.parse`, building a giant report in memory — that blocks the loop, and every other in-flight request just sits there. That's what event-loop lag is measuring, and that's what pushes work to Worker Threads or a queue.

I'll be honest that my mental model is at the level of 'which phase, what blocks, why' rather than reading libuv source — I've been deliberately deepening this area."

**Likely follow-ups:**

- "Order these: `setTimeout(fn, 0)`, `setImmediate(fn)`, `process.nextTick(fn)`, `Promise.resolve().then(fn)`." → `nextTick` first, then promise microtasks, then timers/immediate — and the timers-vs-immediate order at top level is genuinely non-deterministic, but inside an I/O callback `setImmediate` always wins. **Rehearse this out loud; it's asked constantly.** See [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md).
- "What's `UV_THREADPOOL_SIZE` and when would you change it?"
- "If the event loop is single-threaded, how does `cluster` help?" → separate processes, not threads; each has its own loop.

</details>

### T4. How would you detect and fix a memory leak?

**Keyword flow:** Rising floor after GC → Snapshots → Diff → Find retainer → Bound/clear → Alarm

<details>
<summary>Answer</summary>

"Detection first, because most 'memory leaks' reported to me turn out to be something else — a cache with no eviction, or just a service that legitimately needs more memory than it was given.

The signal I look for is a sawtooth that doesn't come back down. Memory rises, garbage collection runs, and the floor after each collection is higher than the last. Flat-rising memory that survives GC is a leak. Memory that spikes and recovers is just load.

In practice, on a long-running service I'd watch RSS and heap-used over days, not minutes, and correlate with restarts and deploy times. If a service is fine for six hours and then gets OOM-killed, that's a leak with a clock on it.

To actually find it, I'd take heap snapshots at two points under similar load and compare them — what grew, and what's holding a reference to it. `--inspect` with Chrome DevTools gives you that, and the comparison view is the useful part, not the single snapshot. Alternatively `process.memoryUsage()` logged periodically to get the shape cheaply in production.

The causes I actually watch for in Node code: module-level objects and Maps that only ever get written to — someone's 'cache' that has no TTL and no size limit; event listeners added per request on a long-lived emitter and never removed, which also shows up as the max-listeners warning; timers or intervals that are never cleared; closures capturing large buffers; and streams or connections that aren't closed on the error path — the happy path closes them, the error path forgets.

The fixes follow the cause: bound the cache — LRU with a max size and a TTL, or move it to Redis where it's someone else's problem to evict; remove listeners on cleanup; clear timers; and make sure the error path releases resources, usually with `finally`.

Two honest notes. In a Lambda-based architecture, which is most of what I've worked on, a slow leak often gets masked because containers get recycled — so I'd be looking at this differently on a long-running container or EC2 process. And I'd add that I'd want a memory alarm and a restart policy in place regardless, so a leak degrades gracefully rather than paging someone at 3 a.m.

[ASSUMPTION] I've written this as my approach rather than a war story because you haven't given me a real leak you debugged — **if you've actually chased one, replace this whole answer with that story; a real one outscores a good method every time.**"

**Likely follow-ups:**

- "What's the difference between a leak and high memory usage?" — this is the actual discriminator they're testing.
- "Why doesn't garbage collection just handle it?" → GC frees _unreachable_ objects; a leak is an object that's still reachable but no longer needed.
- "What's `--max-old-space-size` and would raising it fix a leak?" → No. It buys time and hides the problem.

</details>

### T5. When would you use Worker Threads?

**Keyword flow:** CPU-bound only → Avoid → Queue it → Then worker pool → Not for I/O

<details>
<summary>Answer</summary>

"Worker Threads are for CPU-bound work, and that's basically the whole rule. They are not for making I/O faster — I/O is already asynchronous and already off the main thread.

The decision I actually make is: is this task going to occupy the JavaScript thread for long enough that other requests suffer? If a function runs for a couple of hundred milliseconds of pure computation, every other in-flight request on that instance is stalled for a couple of hundred milliseconds. That's when I move it.

Concrete candidates I'd move off the main thread: heavy data transformation over a large in-memory set, image or PDF processing, compression, parsing or generating a very large payload, or building an export or report in-process.

But before reaching for Worker Threads, I ask a different question first: does this need to happen _inside the request at all?_ Usually it doesn't. If the user is generating a report or an export, the better design is to accept the request, put a job on a queue — SQS in the AWS setups I've worked in — return a job ID immediately, and let a separate worker do the processing and notify when it's ready. That scales independently, survives a crash, and gives you retries and a dead-letter queue, none of which you get from a thread inside the same process.

So my ordering is: first, can I avoid the computation — cache it, precompute it, push it to the database or to OpenSearch which are built for that. Second, can I make it someone else's job — a queue and a worker. Third, if it genuinely must happen inside this request and it's genuinely CPU-bound, then a Worker Thread, ideally a small pool of them rather than spawning one per request, because spawning a worker isn't free.

And I'd note Worker Threads are threads in one process, so they share a process's fate and memory limit — for anything that needs real isolation or independent scaling, separate processes or separate services are the better answer.

[ASSUMPTION] I've framed this as judgment rather than 'here's where I shipped one', because I don't have a production Worker Threads deployment I can point to — **be honest about that if pressed; the decision framework is what a senior interviewer is actually grading.**"

**Likely follow-ups:**

- "How do workers communicate, and what's expensive about it?" → `postMessage` with structured clone (a copy), vs `SharedArrayBuffer` / transferable buffers for zero-copy. Copying a huge object to a worker can cost more than the work.
- "Worker Threads vs `cluster` vs child processes — pick one and justify." → cluster = multiple processes sharing a port, for using all cores on an I/O-bound service; workers = CPU work inside one process.
- "How would this look in Lambda?" → Lambda gives you a whole (short-lived) container per concurrent request, so the scaling argument is different — usually you split the work into a separate function instead.

</details>

### T6. How would you optimise a slow MySQL query?

**Keyword flow:** Find real query → EXPLAIN → Rows examined vs returned → Index/rewrite → Right datastore → Re-measure → Write cost

<details>
<summary>Answer</summary>

"I'd start by making sure I'm optimising the right thing. 'The page is slow' often turns out to be twenty fast queries rather than one slow one, so first I'd confirm from the slow-query log or the application traces which statement is actually expensive, and whether it's expensive once or expensive a thousand times.

Assuming it's a genuinely slow single query, I run `EXPLAIN` on it. The things I'm reading for: is it doing a full table scan, which index did the optimiser actually pick, how many rows does it estimate it's examining versus how many the query returns, and is there a filesort or a temporary table in there.

That rows-examined-versus-rows-returned ratio is the thing I care about most. If it's reading 500,000 rows to give back 20, the index is wrong or missing, full stop.

Then the usual suspects. Is there an index on the columns in the WHERE clause and the JOIN condition? If it's a composite index, is the column order right — leftmost prefix matters, an index on (a, b) helps a query filtering on `a`, and doesn't help one filtering only on `b`. Am I wrapping an indexed column in a function or doing an implicit type conversion, because that silently kills index usage. Am I selecting columns nobody uses, when a covering index could answer the query from the index alone. Is the sort using an index or falling back to a filesort. And is pagination done with a huge OFFSET, which gets slower the deeper you page — keyset pagination is the fix there.

Then I'd look at whether the query should exist in that form at all. On UTEC that was the real answer for a whole class of queries — the search and filter workloads weren't a query-tuning problem, they were the wrong datastore, and they moved to OpenSearch. Similarly, if the same result is being fetched repeatedly and doesn't change often, the fastest query is the one you don't run, so Redis.

After a change I re-run EXPLAIN and re-measure, and I'd check the effect on writes too, because every index you add is a cost on every insert and update. Adding indexes isn't free, and I've seen 'add an index' become the reflex answer to everything.

On Vkonnect I did schema and index work like this — reviewing where indexes were missing, and also reducing the number of database connections we were opening unnecessarily, which was its own source of latency."

**Likely follow-ups:**

- "You have a query filtering on `status` and sorting on `created_at`. What index do you create?" → composite `(status, created_at)`, and explain why that avoids the filesort. Be ready to draw it.
- "Why is `OFFSET 100000` slow?" → the server still walks and discards those rows.
- "When would adding an index make things worse?" → write-heavy tables, low-cardinality columns, and indexes the optimiser never picks but you still pay to maintain. Also see [06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) and the runnable playground in [06-SQL-MySQL-MongoDB/playground/](../../06-SQL-MySQL-MongoDB/playground/README.md).

</details>

### T7. Explain how and why you've used Redis

**Keyword flow:** Cache-aside → Hit/Miss → TTL + invalidate on write → What not to cache → Fewer DB round trips

<details>
<summary>Answer</summary>

"On UTEC we used Redis as a cache in front of MySQL, and the reason was simple: we were making the same reads over and over for data that barely changed.

The pattern was cache-aside. The API asks Redis first. On a hit, we return and never touch MySQL. On a miss, we query MySQL, write the result into Redis with a TTL, and return it. So the cache fills itself from real traffic rather than needing a warm-up job.

What I'd cache is the part that requires judgment, and it's what I'd want to talk about. Good candidates are read-heavy, expensive to compute, and tolerant of being slightly stale — configuration and master data, lookup lists, reference data, anything that's read on nearly every request and changes rarely. Bad candidates are anything where stale data is actually wrong: balances, permissions, anything the user just edited and expects to see immediately.

Invalidation is where caching goes wrong, so I'd say plainly: TTL is the safety net, not the strategy. TTL means a bug in your invalidation logic expires on its own instead of persisting forever. On top of that, explicit invalidation on write — when the underlying record changes, the write path deletes the relevant key. I prefer deleting the key over updating it in place, because delete-then-repopulate-on-read has fewer ways to go subtly wrong than trying to keep two copies in step.

Beyond caching, Redis is also useful for things that aren't a cache at all — rate limiting with a counter and an expiry, distributed locks, session storage, and as a lightweight queue — though what I've done hands-on is primarily the caching side. [ASSUMPTION] **Correct this sentence if you also used Redis for sessions, rate limiting or locks on UTEC — it's a stronger answer if you did, and a liability if you claim it and didn't.**

The measurable effect was fewer database round trips on hot paths and lower, more predictable response times, especially under concurrent load, because the database wasn't repeatedly answering identical questions."

**Likely follow-ups:**

- "What happens when a hot key expires and a thousand requests miss at once?" → cache stampede / thundering herd. Answer: lock or single-flight so one request repopulates, jittered TTLs, or serve-stale-while-revalidate. **This is the senior differentiator on this question — know it.**
- "Cache-aside vs write-through vs write-behind — why did you pick yours?"
- "How do you keep the cache consistent if two requests write at the same time?" → you mostly don't, you bound the staleness; be honest rather than claiming strong consistency.

</details>

### T8. Why did your project use OpenSearch instead of querying MySQL?

**Keyword flow:** Wrong workload for B-tree → Inverted index → MySQL stays truth → Sync pipeline → Targeted re-index → Eventual consistency

<details>
<summary>Answer</summary>

"Because they're solving different problems. MySQL is excellent at 'give me this exact row, or these rows by this indexed key'. It's not built for 'find me everything roughly matching this text, filtered six ways, sorted by relevance, with counts per category'.

On UTEC the search-heavy screens were doing exactly that — text matching across fields, multiple optional filters applied in combinations, and pagination over the result. In MySQL that ends up as leading-wildcard LIKE queries and multi-column filters where no single index helps, because the user might filter on any subset of the fields. You can't index every combination. So those queries were scanning, and they got worse as data grew. That workload moved to OpenSearch and query time went from roughly two seconds to around two hundred milliseconds.

The reason OpenSearch wins there is the inverted index — it's indexed by term pointing at documents, which is the opposite of what a relational B-tree gives you, and it's exactly the shape that text search and filtering needs. You also get relevance scoring and aggregations for facet counts effectively for free, which would each be another expensive query in MySQL.

Now, the honest part: MySQL stayed the source of truth. We did not move the data out — we projected it. Orders and the rest are still written to MySQL with transactions and constraints; OpenSearch holds a denormalised copy optimised for reading.

Which means the real engineering problem isn't 'search is fast now', it's keeping the two in sync. I worked on that directly. There was a suite of Node.js migration scripts: an initial migrate to backfill everything from MySQL and MongoDB into OpenSearch, a sync path, and a manual re-index that could be targeted at a specific `userId` or `orderId` — which is the tool you actually want at 2 a.m. when one customer says their record looks wrong and you need to repair that one document without re-indexing the world. And then a Lambda watching for changes that kept OpenSearch updated as data changed, so the sync wasn't a nightly batch.

The trade-off I'd state openly: this is eventual consistency. There's a lag between the write landing in MySQL and it being searchable. For listing and search screens that's fine. For anything where the user must immediately see their own write, we'd read from MySQL. And you accept the operational cost — another cluster to run, and a re-index path you must keep working, because a sync mechanism you've never tested is a sync mechanism that doesn't work."

**Likely follow-ups:**

- "How do you detect that the two have drifted?" → reconciliation job comparing counts/checksums per bucket; if you didn't have one, say "we relied on the targeted re-index reactively, and a drift-detection job is what I'd add".
- "Why not MySQL full-text search?" → it exists, but no relevance tuning of the same quality, weaker faceting, and it puts the search load back on the transactional database.
- "What happens if the sync Lambda fails silently for a day?" → DLQ, alarm on age-of-oldest-message, and the backfill script as the recovery path.
- "Did you tune the mapping/analyzers?" — be honest about how deep you went here.

</details>

### T9. Explain your EC2-to-Lambda/serverless experience

**Keyword flow:** Why (idle cost, ops) → Incremental cutover → Connection storm → Cold starts → Stateless → IaC

<details>
<summary>Answer</summary>

"The main one is Vkonnect Health, a MERN telemedicine platform. The backend was an Express application running on EC2, and we moved it to Lambda behind API Gateway using the Serverless Framework.

The motivation was operational as much as technical: traffic was uneven, we were paying for instances sitting idle, and deployments meant managing servers and taking downtime. Serverless gave us per-request scaling and no instances to patch.

The migration was done endpoint by endpoint rather than as a big bang. Express routes became handlers; shared logic — validation, database access, auth — moved into modules that both could use, which is what made the incremental approach possible. We could move a group of routes, run them alongside the old ones, and shift traffic. [ASSUMPTION] **Confirm how you actually cut traffic over — API Gateway stage/route-level routing, or a load balancer in front, or a straight DNS cutover. Interviewers dig here.** That suite ended up being a large number of functions — the figure I use is 245-plus Lambdas across the platform.

The things that actually bit us, which is what I'd want to talk about:

Database connections. This is the big one. On EC2 you have one process with one connection pool. With Lambda, every concurrent execution is its own environment with its own connection, so concurrency that the old architecture handled inside a pool now arrives at the database as raw connection count. That's a real risk of exhausting MySQL's connections. The mitigations are keeping the client outside the handler so warm invocations reuse it, setting sane concurrency limits, keeping connections short-lived, and RDS Proxy if it's available to you. Part of the database work I did on that project was about reducing unnecessary connections for exactly this reason.

Cold starts. Real, but mostly a tail-latency problem rather than a steady-state one — smaller bundles help, and provisioned concurrency if a specific endpoint genuinely can't tolerate it.

Statelessness. Anything the Express app kept in process memory — in-memory sessions, caches, upload temp state — has nowhere to live. It moves to Redis, or to S3, or to the database.

And local development and debugging got harder; you lean much more on structured logs and CloudWatch because you can't just attach to the running process.

On UTEC, the serverless architecture was there from the start rather than migrated, with the infrastructure defined as nested CloudFormation stacks — which I'd call out as the thing that makes a large serverless estate manageable. Once you have a couple of hundred functions, clicking things in the console isn't a strategy; the stack structure is what keeps it reviewable and reproducible."

**Likely follow-ups:**

- "245 Lambdas — how do you stop that becoming unmanageable?" → nested stacks, shared layers/modules, consistent structure, and honestly: it _is_ a cost, name it.
- "How do you run a transaction across multiple Lambdas?" → you don't; you keep the transaction inside one function, or you go to a saga/compensating pattern with a queue. Don't bluff this.
- "What would have made you _not_ migrate?" → steady high-throughput traffic (EC2/containers get cheaper), long-running jobs over the timeout, heavy WebSocket use, or strict connection-limited databases.

</details>

### T12. Explain your React frontend to Node backend flow, including authentication

**Keyword flow:** Login → Token → Interceptor → Gateway validates → Server-side authorization → Hooks/3 states → 401 handling

<details>
<summary>Answer</summary>

"I'll describe it as it worked on the enterprise apps I've been on — the React frontend is a presentation layer that talks to Node services over REST.

Login: the user submits credentials, that hits a Node endpoint, the backend verifies against the user store, and on success issues a token. The frontend stores that token and attaches it to subsequent API calls as a bearer token — I'd normally centralise that in an axios interceptor rather than sprinkle it through components, so there's one place that attaches auth and one place that handles a 401 by kicking the user back to login.

Then every protected request carries the token, and the backend validates it before doing anything else. On UTEC that validation sat at API Gateway with an authorizer, so a request with a bad token never reached my function at all.

The point I always make explicitly, because it's the one that separates a frontend answer from a backend answer: **authorization is enforced on the server, not in the UI.** Hiding a button in React is a user-experience decision, not a security control. Anyone can call the API directly. So even if the UI never shows the delete button to a viewer-role user, the backend still checks, on every request, whether this user is allowed to act on this specific record. On UTEC that mattered concretely because the APIs went through VAPT, and 'the UI doesn't show it' is not an answer that survives a penetration test.

On the frontend side the components are functional with Hooks — `useState` for local state, `useEffect` for the fetch and its cleanup, `useContext` for things like the authenticated user so it isn't drilled through every level, and `useMemo`/`useCallback` where re-renders were actually costing something. Each API-driven screen handles three states, not one — loading, error, and data — because the failure state is what users actually hit.

Token expiry: an expired token comes back as a 401, and the interceptor handles it in one place. [ASSUMPTION] **Confirm whether you used refresh tokens and silent refresh, or just re-login on expiry — and whether tokens were in localStorage or httpOnly cookies. If it was localStorage, be ready to discuss XSS honestly rather than defensively; 'that's what the project used, and httpOnly cookies with CSRF protection is the stronger option' is a perfectly good senior answer.**"

**Likely follow-ups:**

- "Where do you store the token, and why is that safe?" → the localStorage/XSS vs httpOnly-cookie/CSRF trade-off. Have a position, know the counter-argument.
- "How do you invalidate a JWT before it expires?" → you can't, really — short expiry plus a refresh token, or a server-side deny-list. Saying "you can't easily, here's what you do instead" scores better than pretending.
- "What's in the token payload?" → claims, not secrets; it's signed, not encrypted — anyone can read it.

</details>

### T13. Describe a real performance optimisation you've implemented

**Keyword flow:** Degrading with growth → Diagnose wrong datastore → Project to OpenSearch → Sync + re-index → 2s→200ms → Own the trade-off

<details>
<summary>Answer</summary>

"The one I'd pick is the OpenSearch work on UTEC, because it's the clearest and the numbers are real.

The situation was that the search and listing screens were slow — the kind of slow users complain about, around two seconds — and it was getting worse as data grew, which is the part that made it urgent rather than annoying. A slow thing that stays equally slow is a nuisance; a slow thing that degrades with data volume has a deadline attached to it.

The first thing I did was establish it wasn't a tuning problem. We looked at the actual queries — text matching across fields with several optional filters in arbitrary combinations. There's no index strategy that fixes that in MySQL, because you'd need an index per filter combination. So the diagnosis was that this was the wrong datastore for this workload, not a badly written query.

The change was to project the searchable data into OpenSearch and serve those screens from there, while MySQL stayed the system of record. I worked on the Node.js side of that — the migration scripts that backfilled from MySQL and MongoDB, the sync path, a targeted re-index by `userId` or `orderId` for repairing individual documents, and the change-watching Lambda that kept OpenSearch current rather than relying on a nightly batch.

The result was search dropping from about two seconds to about two hundred milliseconds — roughly a tenfold improvement — and, just as importantly, the load came off MySQL, which made the rest of the application steadier because the database wasn't spending its time on scans.

The trade-offs I'd own: we now run another cluster, and we accepted eventual consistency between the two stores. Anything that needed read-your-own-write still read from MySQL.

The second, smaller one I'd mention if they want another: Redis caching on repeated reads, which removed a large number of identical database round trips on hot paths.

[ASSUMPTION] **Reconcile the number before you say it — this repo currently records this improvement three different ways (5s→50ms, 2s→200ms, and '30% faster'). Pick the true one. If an interviewer ever cross-references, inconsistency reads as fabrication.**"

**Likely follow-ups:**

- "How did you measure before and after — synthetic or real traffic?"
- "What did you _not_ move to OpenSearch, and why?"
- "Was there a simpler option you rejected?" → a good answer names one (MySQL full-text, or denormalised summary tables) and says why it lost.

</details>

<!-- nav:start -->

---

[Folder index](./README.md) · [Next →](./02-system-design.md)

<!-- nav:end -->
