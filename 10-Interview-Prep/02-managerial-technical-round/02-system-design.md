---
title: §2 — System Design
description: 'Part 2 of 5 of Managerial & Technical-Managerial Round Prep: System Design'
tags: [interview-prep, prep]
level: intermediate
status: active
updated: 2026-12-15
part: 2/5
series: {T: Technical, M: Managerial}
---

# §2 — System Design

> **Honest framing for this whole section.** System design depth is on your own list of weak areas, and you should handle that by _scoping_ rather than by bluffing. The move that works: design confidently at the scale you've actually operated — millions of users, single region, AWS managed services — and when the question goes beyond it, say so and reason out loud. _"I haven't operated a multi-region active-active system; here's how I'd think about it and here's what I'd want to validate."_ That is a senior answer. Confidently describing a global system you've never run is how you fail the follow-up.

---

## T10. How would you design asynchronous processing using SQS?

**Keyword flow:** Decouple → Publish event → Idempotent consumer → Visibility timeout → DLQ + alarm → Fan-out → Age-of-oldest

<details>
<summary>Answer</summary>

"The trigger for reaching for a queue is always the same for me: the work doesn't need to finish before the user gets a response, or the work is expensive enough that doing it inline puts the request at risk.

A good example from the UTEC side is notifications. When something happens in the system that should notify users, doing that synchronously inside the request is a bad idea — you're now dependent on an email or push provider being up and fast, inside a request the user is waiting on.

So the shape is: the API does the thing that must be durable — write to the database — and then publishes a message describing what happened, and returns. The consumer picks the message up and does the slow part.

The design decisions I'd walk through:

**Message content.** I'd put an identifier and enough context in the message, not the whole payload, and let the consumer read current state. That avoids stale data and avoids fighting the message size limit.

**Idempotency.** This is the one I'd lead with, because SQS standard queues are at-least-once — the same message _will_ be delivered twice eventually, and any design that doesn't account for that will one day send a customer the same notification twice or double-charge them. So the consumer must be safe to run twice: a deduplication key, or a conditional write, or checking state before acting. FIFO queues give exactly-once processing within the queue, at lower throughput and with ordering constraints, and I'd only take that if ordering genuinely matters.

**Visibility timeout.** Has to be longer than the worst-case processing time, or the message becomes visible again while you're still working on it and a second consumer picks it up — which is the most common way people accidentally build duplicate processing.

**Failure handling.** Bounded retries, then a dead-letter queue. The DLQ is not optional — without it a poison message retries forever and either blocks progress or burns money silently. And the DLQ needs an alarm, because a dead-letter queue nobody looks at is just a place where failures go to be forgotten.

**Scaling.** With Lambda as the consumer, SQS drives concurrency for you, with batch size and batching window as the tuning knobs — and again I'd watch what that concurrency does to the database.

**Monitoring.** The metric I'd alarm on is age of the oldest message, more than queue depth. Depth tells you volume; age tells you whether you're falling behind, which is the thing that actually hurts.

If the event needs to go to several independent consumers, I'd put SNS or EventBridge in front and fan out to multiple queues, so each consumer has its own buffer, its own retries and its own DLQ, and one slow consumer doesn't affect the others."

**Likely follow-ups:**

- "Your consumer writes to the database, then crashes before deleting the message. What happens?" → redelivery; this is exactly why the write must be idempotent. They are testing whether you actually internalised at-least-once.
- "What if you need ordering?" → FIFO with a message group ID, and the throughput/partitioning cost that comes with it.
- "SQS vs SNS vs EventBridge — one line each." → queue (buffer, one consumer group, retries) vs pub/sub fan-out vs routed event bus with filtering and schemas.
- "How do you handle a message that's failed 5 times but is actually a code bug, not bad data?" → fix, redrive from DLQ; know that redrive exists.

</details>

## T11. How would you scale your Node.js backend to 10× current traffic?

**Keyword flow:** Define 10× → Load test → Stateless app → Cache/replicas/pool → Queue the async work → CDN + rate limit → Observability

<details>
<summary>Answer</summary>

"First I'd want to know what 10× means, because 10× on read-heavy traffic and 10× on writes are completely different projects. So my first question is: 10× of what — requests, users, data volume? And is it a steady ramp or a spike, like a campaign launch?

Then I'd find the actual constraint, because a system has one bottleneck at a time. Under 10× load, the thing that breaks is almost never the Node process — it's the database, or a connection limit, or a third party's rate limit.

I'd load-test to find it rather than guess. Ramp up, watch which resource saturates first, fix that, repeat. You do this iteratively because fixing the first bottleneck just reveals the second.

Working through the layers as I'd expect them to fail:

**The application tier is the easy part** if the service is stateless. Nothing in process memory, no local session state, no local file storage — then you just run more of it behind a load balancer, or in the serverless case raise concurrency. Making the service stateless is the prerequisite; if it isn't, that's the first piece of work.

**The database is where it actually breaks.** Reads I'd address with caching first, because 10× traffic on data that barely changes shouldn't be 10× database load at all — Redis in front of the hot reads flattens most of it. Beyond that, read replicas for read scaling, accepting replication lag and routing anything that needs read-your-own-write to the primary. Connection count is a constraint in its own right, especially in the serverless setup — that's where a proxy or pooler matters. Writes are the hard part: batching, then partitioning or sharding by a key like tenant or user, and I'd be honest that sharding is a significant undertaking and not where I'd start.

**Move work out of the request.** Anything that doesn't need to happen before the response goes to a queue. That alone takes a lot of pressure off the synchronous path.

**Shed the traffic you don't need to serve.** CDN for static and cacheable responses, so a large fraction never reaches the origin. Rate limiting so one client can't consume the capacity you added for everyone.

**Search and reporting off the primary.** That's the OpenSearch argument from UTEC — heavy read workloads shouldn't be competing with transactional traffic for the same database.

And I'd want the observability in place before the traffic arrives, not after: per-route latency percentiles, error rates, saturation on every dependency, plus alarms. Scaling without visibility means you find out from customers.

I'd also say plainly — the largest system I've worked on is in the millions-of-users range, single-region on AWS. I haven't run a globally distributed active-active system, so if the question is really about that scale I'd be reasoning from principles rather than experience."

**Likely follow-ups:**

- "You said add read replicas. A user updates their profile and immediately reads it back from a replica. What do they see?" → possibly the old value; route read-after-write to the primary, or use a sticky window.
- "What's the _first_ thing that breaks at 10×?" — they want a specific, confident guess with reasoning. Say connection limits / the database, and justify it.
- "How much of this have you personally done versus designed?" — answer honestly and split it explicitly.

</details>

## T14. Describe a production incident and how you would troubleshoot it

**Keyword flow:** Scope → What changed → Communicate → Mitigate → Then root cause → Blameless postmortem → Owned actions

<details>
<summary>Answer</summary>

"Let me give the framework and then a concrete case.

The framework is: **stop the bleeding first, understand it second.** In an incident the goal is restoring service, not being right. Diagnosis that takes an hour while users are down is a worse outcome than a rollback that takes five minutes and explains nothing yet.

So the sequence I follow. Confirm the scope — is it everyone or a subset, which endpoints, when did it start. Check what changed, because most incidents correlate with a deploy, a config change, a migration, or a traffic event; 'what did we change in the last hour' resolves a large share of them immediately. Communicate early — tell the stakeholders it's being looked at before they ask, because silence gets escalated. Mitigate: roll back, disable the feature flag, scale up, fail over. Then and only then, root cause.

Concretely, take a scenario I'm well set up for: the API starts returning errors and timeouts, and it lines up with a traffic increase.

I'd check the layers in order of how quickly they can be ruled out. Error rate and latency per route, to see if it's one endpoint or everything — one endpoint points at a code path, everything points at a shared dependency. Then the shared dependencies: database CPU and connection count, cache availability, the downstream services. Then the logs for the actual error, not the symptom — 'timeout' is a symptom, 'too many connections' is a cause.

In a serverless architecture specifically, a pattern I'd be alert to is a spike in concurrency exhausting the database's connections. The API layer scales beautifully and takes the database down with it. The immediate mitigation is capping concurrency — deliberately serving a bit slower rather than failing — and the real fix is connection pooling or a proxy.

Afterwards: a blameless write-up. What happened, the timeline, why it wasn't caught, and what changes. And the part I care about most — the follow-up actions must be tickets with owners, or the incident repeats. 'We'll be more careful' is not an action item.

[ASSUMPTION] **I've written this as method plus a plausible scenario because you haven't given me a specific incident you owned. Replace the concrete case with a real one — see [M39](./04-ownership-delivery.md#m39-tell-me-about-a-production-incident-you-were-responsible-for-what-changed-afterward), which needs the same story. A real incident with real numbers is worth far more than a well-structured hypothetical, and interviewers can tell the difference instantly.**"

**Likely follow-ups:**

- "You rolled back and it fixed it. Are you done?" → No. You've mitigated; the cause is still there and the next deploy reintroduces it.
- "How do you decide between rolling back and fixing forward?"
- "Who did you tell, and when?" — incident communication is a genuine senior signal; don't skip it.

</details>

## T15. Design a production-grade Node.js API using AWS from scratch

**Keyword flow:** Requirements → Edge/WAF → Gateway auth → Thin Lambda → Right store per workload → Queue → IAM/secrets → Observability → IaC/CI-CD → Defer multi-region

<details>
<summary>Answer</summary>

"I'll design it the way I've actually built these, on serverless, and I'll call out where I'd choose differently.

**Start with requirements, not services.** What's the read/write ratio, expected traffic and its shape, latency target, data model, consistency needs, compliance constraints. The design follows those. I'd rather ask four questions than design the wrong system confidently.

**Entry.** Route 53 for DNS, CloudFront in front for TLS termination at the edge and caching anything cacheable, WAF attached for the standard protections and rate-based rules, then API Gateway. API Gateway handles routing, request validation, throttling and authentication via an authorizer, so invalid or unauthenticated requests are rejected before they cost me a compute invocation.

**Compute.** Lambda per route or per bounded group of routes. Handlers stay thin — validate, delegate to a service layer, format the response — so the business logic is testable outside AWS. I'd say explicitly that if traffic is steady and high, containers on ECS or Fargate behind an ALB become more cost-effective than Lambda, and that's a calculation, not a religion.

**Data.** A relational store as the source of truth where the data is relational and transactional — RDS MySQL, multi-AZ, with a proxy in front to handle the connection-count problem that serverless creates. DynamoDB where the access patterns are known and simple and the scale is high. Redis/ElastiCache for caching hot reads and for rate limiting. OpenSearch for search and faceted filtering, fed from the source of truth, not queried as the source of truth. S3 for files, with uploads going direct via presigned URLs rather than through my API.

**Async.** SQS for work that shouldn't block the response, with a DLQ on every queue. EventBridge or SNS where an event needs to fan out to multiple consumers.

**Security.** This is where I'd spend real time, because on UTEC the APIs went through VAPT and that changes how you build. Secrets in Secrets Manager or Parameter Store, never in environment variables in source control. IAM roles per function, scoped to exactly what that function touches — not one shared admin role. Input validation on every endpoint. Authorization checked server-side per record, not inferred from the UI. Encryption in transit and at rest. Private subnets for the data tier. And the security-relevant logging you'd need to actually investigate something.

**Observability.** Structured JSON logs with a correlation ID threaded through, CloudWatch metrics including custom business metrics, X-Ray or equivalent for tracing across services, alarms on error rate and p99 latency and queue age, routed somewhere a human sees them.

**Delivery.** Everything in infrastructure-as-code — on UTEC that was nested CloudFormation stacks, which is what keeps a large estate reviewable. CI/CD that runs lint, tests and build, deploys to a staging environment, runs a smoke or contract test against it — at iProgrammer I built a pipeline that ran a Postman collection after deploy and emailed the report, and that idea generalises well — then promotes to production with rollback available via Lambda versions and aliases.

**What I'd explicitly defer:** multi-region. I'd design for multi-AZ, which covers the realistic failure modes, and only take on multi-region if there's a stated requirement, because the consistency and cost implications are substantial. I haven't run active-active multi-region myself and I'd say so."

**Likely follow-ups:**

- "Why API Gateway + Lambda rather than ALB + Fargate?" → have a cost/traffic-shape answer ready; "it's what I've used" is a weak answer on its own.
- "Draw the request path for an authenticated write that also triggers a notification." Practise this on paper — it's the most likely whiteboard follow-up.
- "Where's the single point of failure in your design?"
- "How does a new developer run this locally?" — serverless local dev is a genuine weakness; answer it honestly (serverless-offline, LocalStack, or "we tested against a dev stack in AWS").

</details>

## M22. When would you create a microservice instead of adding functionality to an existing service?

**Keyword flow:** Default = extend → Domain boundary → Independent scaling → Availability isolation → Team/cadence → Module boundary first

<details>
<summary>Answer</summary>

"My default is to add to the existing service, and I'd want to say that first, because the instinct to reach for a new service on every feature is how teams end up with a distributed system they can't operate.

The reasons that genuinely justify a separate service, in the order I weigh them:

**It's a different domain with a real boundary.** If the new functionality has its own data, its own lifecycle, and interacts with the existing service through a handful of well-defined operations rather than sharing tables and models, it's a separate thing. If I can't draw that boundary cleanly on a whiteboard, it isn't one yet.

**It has different scaling or resource needs.** A CPU-heavy processing component that needs to scale independently from a chatty CRUD API is a good split, because you're currently forced to scale both together.

**It has a different availability requirement.** If one part must stay up when the other is degraded — or conversely, if a risky, fast-changing component shouldn't be able to take down a stable critical one — separating them buys real isolation.

**Different release cadence or a different team owning it.** If two areas are always blocked on each other's releases, that's an organisational reason, and it's a legitimate one.

And the reasons I'd push back on: 'microservices are best practice', 'the service is getting big', or 'it'd be cleaner'. A big service with clear internal module boundaries is much easier to operate than four small services with unclear ones. Size alone isn't a reason.

The thing I'd say to a team proposing a split is: you're not just adding a service, you're adding a network call that can fail, a deployment, a pipeline, monitoring, an on-call surface, and a distributed-transaction problem where you used to have a local one. So the benefit has to be worth that bill.

My pragmatic preference is to enforce the boundary _inside_ the codebase first — separate modules, no reaching into each other's data, communication through a defined interface. If that boundary holds for a few months, extracting it later is mostly mechanical. If it doesn't hold, you just learned that it was the wrong boundary, cheaply."

**Likely follow-ups:**

- "You've split the service. Now a single user action needs to update data in both. How?" → saga / outbox / eventual consistency with compensation. Do not say "distributed transaction".
- "How do you decide where the boundary goes?" → data ownership; each service owns its data and nobody else reads its tables.
- "Have you actually extracted a service, or is this from reading?" — answer honestly and pivot to what you _have_ done.

</details>

## M23. What problems have you seen with microservices?

**Keyword flow:** Distributed debugging → Network failure modes → Lost transactions → Shared DB anti-pattern → Distributed monolith → Ops multiplied

<details>
<summary>Answer</summary>

"The honest headline is that microservices trade a hard code problem for a hard operations problem, and teams usually underestimate the second one.

The problems I'd call out:

**Debugging stops being local.** A request now crosses several services, and without a correlation ID threaded through every log line and some form of distributed tracing, you're grepping logs in four places trying to reconstruct one request. Teams almost always add tracing _after_ the first painful incident rather than before.

**Every call is now a network call.** Which means it can be slow, it can fail, and it can fail _partially_. Code that was a function call and could not fail now needs timeouts, retries and a fallback. And retries without backoff and jitter turn a blip into a retry storm that keeps the struggling service down.

**Transactions.** You lose the database transaction across a boundary. What was one atomic commit becomes a sequence of steps that can fail halfway, so you need sagas and compensating actions, or an outbox pattern. That's a big step up in complexity for something that used to be free.

**Shared databases undo the whole thing.** The very common failure mode where services are 'separate' but all read the same tables — now you have all the operational cost of microservices and none of the independence, because nobody can change a schema.

**Versioning and coupling.** If deploying service A requires deploying service B at the same time, they aren't independent, they're a distributed monolith — the worst of both designs.

**Operational multiplication.** Every service needs a pipeline, monitoring, alerting, secrets, access control and someone who knows how to operate it. Ten services is ten of those.

**Local development.** Running the whole system on a laptop becomes hard, which quietly slows everyone down every day.

My honest positioning: I've worked in service-oriented and serverless architectures where these concerns are very live — a large serverless estate has a lot of the same distributed characteristics, especially around tracing and partial failure. I haven't personally led a monolith-to-microservices decomposition end to end, and I'd rather say that than present the textbook list as scar tissue."

**Likely follow-ups:**

- "What's a distributed monolith and how do you spot one?" → services that must be deployed together; shared database; a change to one always requires a change to another.
- "How would you introduce tracing to a system that has none?" → correlation ID at the edge, propagate through headers and message attributes, then a tracing tool.
- "Which of these have you personally hit?" — answer specifically and don't inflate.

</details>

## M24. When would you choose a monolith instead?

**Keyword flow:** Unknown domain → Small team → Transactions → Latency → No ops foundation → Modular monolith → Split on pressure

<details>
<summary>Answer</summary>

"Most of the time, honestly — especially at the start.

The cases where a monolith, or what I'd call a well-structured modular monolith, is the right call:

**The domain isn't understood yet.** Early on, you don't know where the boundaries are. Splitting before you know means you'll draw them wrong and then pay to move them across a network, which is dramatically more expensive than moving them inside a codebase. Deferring that decision is a genuine engineering advantage, not procrastination.

**Small team.** If you have five engineers and twelve services, you're spending a large share of your capacity on operations rather than product. Microservices solve a team-coordination problem that a small team doesn't have.

**Strong transactional consistency matters.** If the core flows need to update several things atomically, a single database and real transactions are worth a great deal. Recreating that across services is a large, bug-prone investment.

**Latency-sensitive internal calls.** In-process calls are effectively free; network calls aren't. If a request would fan out to six services, you've added six chances to be slow and six chances to fail.

**You don't have the operational foundation yet.** If there's no CI/CD maturity, no centralised logging, no tracing, no on-call structure, microservices will amplify that gap rather than fix it.

The important qualifier is that 'monolith' shouldn't mean 'unstructured'. A good monolith has clear internal module boundaries, each module owning its data, talking through defined interfaces and not reaching into each other's tables. That's what keeps it maintainable, and it's what makes later extraction cheap when there's a real reason for it.

So my position is: start modular, split when there's a specific pressure — a scaling need, an availability boundary, a team boundary — and let that pressure justify the operational cost, rather than paying it up front on principle."

**Likely follow-ups:**

- "You're describing a modular monolith. What stops it decaying into a big ball of mud?" → enforced boundaries — module ownership, lint/architecture rules, code review, and no cross-module table access. Discipline plus tooling, not discipline alone.
- "How would you know it's time to split?" → name the concrete signal: deploys blocked on each other, one component's scaling forcing the rest, one area's incidents taking down everything.

</details>

## M28. How do you estimate whether an API design will scale?

**Keyword flow:** Cost per request → Does it grow with data → Bounded responses → Cacheable? → Stateless → Rate limit → Multiply and test

<details>
<summary>Answer</summary>

"I try to answer it with arithmetic rather than opinion, because 'will it scale' is unanswerable but 'what does it cost per request, and what does that become at the expected rate' is answerable.

The questions I work through:

**What does one request actually cost?** How many database queries, how many network calls, how much data moved. An endpoint that does three queries is a very different animal at scale from one that does thirty, and people are frequently surprised by their own number once they count — especially when an ORM is generating them.

**Does that cost grow with data?** This is the one that decides it. An endpoint whose work is constant per request is fine. An endpoint that scans more rows as the table grows, or fans out one query per item in a list, has a deadline on it — it's fine in staging and fails in a year. The N+1 pattern is the classic case: fine with 10 items, fatal with 10,000.

**Is the response bounded?** Any endpoint that can return an unbounded collection is a future incident. Pagination should be mandatory and enforced server-side with a maximum page size — a client asking for 10,000 records should not be able to make that happen. And I'd prefer keyset pagination over deep OFFSET for large datasets, because OFFSET degrades the deeper you go.

**What's the read/write ratio, and is the read cacheable?** If it's read-heavy and the data tolerates being slightly stale, the design scales through caching and I want that path designed in, not retrofitted.

**Is anything unbounded on the write side?** Bulk endpoints that accept an arbitrary number of items, requests that trigger a fan-out of downstream calls, anything synchronous that should be queued.

**Is it stateless?** If the design depends on process memory or sticky sessions, horizontal scaling is already compromised.

**Does it have a rate limit?** Without one, a single misbehaving client, or a retry loop in someone else's code, consumes the capacity you provisioned for everyone.

Then I sanity-check with numbers: expected requests per second, times cost per request, against what the database can take. And I'd rather load-test the hot endpoints before launch than discover the answer in production — though I'd be honest that in practice load testing is the step most often skipped under deadline, including on projects I've worked on."

**Likely follow-ups:**

- "Show me an API design that looks fine and doesn't scale." → an endpoint returning a full list with nested children, no pagination, N+1 underneath. Have this example ready.
- "Cursor vs offset pagination — trade-offs?" → cursor can't jump to page 50 and is awkward with arbitrary sorts; offset is simple and degrades.
- "How do you version an API when you have to change it?" → URI vs header versioning, additive changes, deprecation windows.

</details>

<!-- nav:start -->

---

[← Previous](./01-the-five-finalised-ans-to-technical-deep-dive.md) · [Folder index](./README.md) · [Next →](./03-behavioral-managerial.md)

<!-- nav:end -->
