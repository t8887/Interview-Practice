---
title: System design — to Behavioral — the ELITE values
description: 'Part 7 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: System design —; AI-assisted engineering — the Agentic Software Fact…'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 7/9
---

# System design — to Behavioral — the ELITE values

## 28. System design

🟡 Reasonable probability in the team-lead round. Scope for a ~6-year engineer is **one service designed well**, not a global platform.

**Revision:** [07-System-Design/01-auth-caching-api](../../07-System-Design/01-auth-caching-api.md) · [02-queues-scaling-observability](../../07-System-Design/02-queues-scaling-observability.md) · [03-architecture-scenarios](../../07-System-Design/03-architecture-scenarios.md) · [in-depth/08-classic-design-problems](../../07-System-Design/05-deep-dives/08-classic-design-problems.md) · [04-caching](../../07-System-Design/05-deep-dives/04-caching.md) · [06-message-queues](../../07-System-Design/05-deep-dives/06-message-queues.md)

**The framework, every time:** requirements and scale → API → data model → architecture → caching → queues → scaling → failure handling → security → observability → trade-offs. **Spend the first five minutes on requirements.** Designing before clarifying is the most common failure, and interviewers score it heavily.

### 28.1 Rate limiter — the most likely one to be asked

**Requirements:** limit per user or API key, per endpoint class, across multiple instances, returning 429 with `Retry-After`.
**Algorithm:** token bucket. It allows short bursts, which fixed windows do not, and it avoids the boundary problem where a fixed window permits 2× the limit across a window edge. Sliding-window log is more accurate and more expensive.
**Distributed:** Redis, since counters must be shared across instances. Use a Lua script so check-and-decrement is atomic — otherwise you have the §25 B9 race, at scale.
**Failure mode, and this is the question that separates candidates:** if Redis is down, do you fail open or fail closed? For general API protection, fail **open** and alert, because taking the whole API down to enforce a rate limit is worse than the abuse. For login endpoints, fail **closed**. Having a per-endpoint answer is the senior response.
**Trade-offs:** per-instance in-memory limiting is simpler and needs no dependency, but the effective limit becomes N × the intended one.

### 28.2 Notification system — you have built this, so lead with it if given a choice

**Requirements:** multi-channel (push, SMS, email, WhatsApp), per-user preferences, templating, delivery logging, retries, priority.
**Architecture (yours, from UTEC):** API validates and resolves templates and preferences → publish to SNS on a **priority topic** → SNS fans out to per-channel SQS queues → a Lambda per channel calls the provider → delivery logs to MongoDB → failures to a dead-letter queue; invalid FCM tokens are deactivated automatically; email bounces come back through SNS.
**The design decisions to narrate as decisions:** priority routing, with high-priority queues at batch size 10 and no delay for OTPs, and low-priority at batch 100 with a 45-second window to cut invocation cost. SNS fan-out rather than direct invocation, so one failing channel cannot block the others and a new channel is a subscription rather than a code change. Mongo for logs because writes are append-only with a different response shape per channel.
**Trade-offs to volunteer:** you analysed the DocumentDB I/O cost at roughly $922 a month for 4.19 billion I/Os and found a log table growing about 200,000 records per three to four months — so you can talk about the _cost_ of a design, which almost no candidate can.
**What you would change:** idempotency on send so a retry cannot double-notify, and a scheduled-send path.

### 28.3 The remaining eight, in brief

| # | Problem | The decisions that matter |
|---|---|---|
| 3 | **URL shortener** | Base62 of a counter versus a hash; the collision-retry loop; read-heavy so cache aggressively; 301 versus 302 and why 302 keeps your analytics; custom aliases need uniqueness; expiry |
| 4 | **File upload** | **Presigned URLs so the file never touches your API** (you built this); multipart for large files; virus scan asynchronously; the metadata row and the object can diverge, so reconcile; CloudFront for delivery |
| 5 | **Chat** | WebSockets and the fact that they are **stateful**, so you need sticky routing or a Redis pub/sub backplane; message ordering per conversation; delivery receipts; offline users need a push fallback; storage grows forever, so plan archival |
| 6 | **Order API** | Transactions across order and items; idempotency keys; state machine for status transitions with illegal transitions rejected; inventory reservation and the race on the last item; events out for notification and analytics |
| 7 | **Search service** | Index versus source of truth; the CDC pipeline to keep them in sync — **yours was MySQL → SQS → Lambda → OpenSearch**; analyzers and boosting; faceting; the index is eventually consistent and the product must tolerate that |
| 8 | **Background jobs** | Queue plus workers; visibility timeout; at-least-once delivery means **consumers must be idempotent**; DLQ and a replay path; separate queues so a slow job type cannot starve others; scheduled versus event-driven |
| 9 | **Audit logging** | Append-only and immutable; who, what, when, before and after; asynchronous so it never blocks the request, but then you must handle the case where the audit write fails after the action succeeded; retention and tamper-evidence. **You built this at EY for regulatory compliance** |
| 10 | **Scalable Node API** | Stateless instances behind a load balancer; sessions in Redis; connection pooling; caching layers; queues for slow work; horizontal scaling with health checks; graceful shutdown; observability on event-loop lag |

### 28.4 The trade-off vocabulary

Have a sentence ready for each: **consistency versus availability** (and that CAP is about behaviour during a partition, not a general preference); **latency versus throughput**; **cache invalidation** — TTL versus write-through versus explicit bust, and that the hardest part is not the mechanism but knowing every place a value is derived; **at-least-once versus exactly-once**, and that exactly-once delivery does not exist end to end, so you get idempotent consumers instead; **sync versus async**, where async buys resilience and costs you the simple error path and observability.

- [ ] The eleven-step framework, memorised
- [ ] Rate limiter designed end to end, including the fail-open question
- [ ] The notification system told as **your** design, with the cost numbers
- [ ] One trade-off sentence for each concept in §28.4

---

## 29. AI-assisted engineering — the Agentic Software Factory angle

### 29.1 What is actually true, and what is not

✅ **Verified from particle41.com:** Particle41 markets an **"Agentic Software Factory"** — experienced professionals paired with AI agents through delivery, where engineers "set direction and review outputs" while AI "handles the high-volume execution," inside established quality standards, with all IP belonging to the client. AI strategy, generative AI, chatbots and machine learning are named services. They have an open **AI Engineer** role covering RAG, agentic workflows, MCP servers and conversational agents.

⚠️ **What I could not verify:** I fetched both the live _Full Stack Javascript & Database Developer_ posting and the corroborating _Full Stack Javascript Developer_ posting. **Neither mentions AI tools at all.** So the claim that this specific role's posting discusses tools such as Claude is **not supported by the postings I can read**. It may be true of a different req or of newer material I could not access.

**What that means for you, practically:** treat AI-assisted engineering as **🟡 high-probability company-level context** — it is genuinely central to how Particle41 sells itself, so a lead or manager may well raise it — but **🟠 predicted** as an interview topic for this role, not reported. Prepare it well. Do not walk in assuming the whole loop is about AI.

### 29.2 Why you are unusually well-placed here

Most candidates will answer with "I use Copilot and I check the output." You have built the layer underneath. From your own repository: at EY you re-architected **Risk.ai** from a GPT-4 pipeline into an agentic system with LangGraph orchestration, RAG grounding over regulatory documents and MCP tool integration; you built **output validation with Zod schemas** so risk reports were structurally guaranteed; you built an **evaluation framework** testing agent accuracy against labelled cases; and you built **audit logging of every agent decision and tool call** to satisfy financial-regulatory requirements. Reported outcomes: roughly 90% match with human analyst accuracy, and a client risk report going from about 45 minutes manual to about 5 minutes agent-plus-review.

**That last phrase — "agent plus review" — is the whole point.** You did not remove the human; you made the human's review cheap and auditable. That is precisely the model Particle41 is selling.

### 29.3 The five questions and how to answer them

<details>
<summary>**"How do you use AI tools while maintaining code quality?"**</summary>

> "I use it where the cost of being wrong is low and verification is cheap — boilerplate, test scaffolding, a first draft of a migration, unfamiliar syntax, explaining a codebase I have just joined. I do not use it as an authority on anything I could not check.
>
> The discipline is that I have to be able to explain every line I ship, because I am the one on call for it. Practically that means: I review generated code the same way I review a colleague's pull request, in the order correctness, security, performance, maintainability. I never accept a diff I have not read end to end. And I am most careful precisely where it is most confident, because plausible and correct are different properties and the model does not distinguish them.
>
> The place it has genuinely changed my throughput is tests and refactors — mechanical, high-volume, easy to verify. The place I do not let it lead is architecture, because a wrong architectural decision is expensive to reverse and the model has no stake in maintaining it."

</details>

<details>
<summary>**"How do you validate AI-generated code?"**</summary>

> "Layered, cheapest first. Type checking and lint catch the trivial mistakes. Then tests — but with the important caveat that I do not let the same model write the code and its tests unexamined, because it will happily test the behaviour it implemented rather than the behaviour I asked for. Then the security pass: injection, authentication and authorisation, secrets, data exposure. Then I read it for the failure modes a model characteristically produces.
>
> Concretely, the ones I check for every time: **hallucinated packages and APIs** — a method that reads perfectly and does not exist; **missing error handling**, because the happy path is what gets generated; **unbounded queries and missing pagination**; **N+1**, because generating per-item queries in a loop looks clean; **race conditions**, because a read-then-write across an await is invisible unless you are looking; **blocking synchronous calls**; and **outdated patterns** from training data, like callback-style Node or a deprecated auth flow.
>
> And one thing I insist on: it runs. Generated code that has never executed is a hypothesis."

</details>

<details>
<summary>**"Where should AI-generated code NOT be trusted blindly?"**</summary>

> "Four categories. **Anything security-relevant** — auth, crypto, permission checks, input validation — because a subtly wrong permission check looks exactly like a right one and no test catches it unless you thought to write that test. **Anything touching money or irreversible state**, payments, deletions, migrations, where a retry or an off-by-one is not recoverable. **Anything performance-critical at scale**, because generated code is correct on ten rows and quadratic on ten million. And **architecture**, because it optimises for looking reasonable, and a reasonable-looking wrong boundary is expensive for years.
>
> At EY that distinction was formal rather than a preference. Risk.ai produced risk assessments in a regulated domain, so the agent output was schema-validated, every decision and tool call was audit-logged, and a human analyst reviewed before anything counted. The design assumption was that the model would sometimes be wrong, so the system had to make wrongness visible and cheap to catch. That is the assumption I would bring to AI-generated code too."

</details>

<details>
<summary>**"How would you review an AI-generated architecture?"**</summary>

> "The same way I review any architecture, but with extra weight on two failure modes.
>
> First, **generated architectures are usually over-built**, because the training data is full of blog posts about scale. It will hand you Kafka, a service mesh and CQRS for a service with 40 requests a second. So my first question is always what the actual requirements and scale are, and what the simplest thing that meets them is. Complexity you did not need is not free — someone is on call for it.
>
> Second, **it will be strong on components and weak on the seams**. The boxes will be right and the failure behaviour between them will be unexamined. So I probe the edges: what happens when this call times out, what is the consistency guarantee here, is this consumer idempotent given at-least-once delivery, what is the rollback for this migration, where does the data actually live and who can read it.
>
> Then I would ask what was rejected and why, because an architecture without stated trade-offs is a diagram, not a decision. If the answer has no trade-offs in it, it has not been designed yet."

</details>

<details>
<summary>**"How do you prevent hallucinated APIs or packages reaching production?"**</summary>

> "Mostly by making it impossible rather than by being careful, because vigilance does not scale.
>
> A hallucinated _API_ dies at type checking or at the first test run, which is one more reason for a strict TypeScript setup. A hallucinated _package_ is the more dangerous one, because it can be real — **slopsquatting**, where someone registers a plausible package name that models commonly invent, and now `npm install` succeeds and you have shipped someone else's code. The defences are process, not attention: a committed lockfile so nothing resolves differently in CI, `npm audit` and dependency scanning in the pipeline, an explicit review step on any pull request that adds a dependency, and a genuine question about whether the dependency is warranted, since most small ones are not.
>
> At UTEC we had `npm audit` in CI from the VAPT work. I would add dependency-addition review to that, because a new package is a supply-chain decision and it deserves more scrutiny than a code change."

</details>

### 29.4 The AI code-review exercise

If they hand you generated code and say "review this," it is §26 with a different framing — use the same six-step order and rank by severity. R1 and R4 in §26 are deliberately written in the register that generated code tends to have: confident, plausible, structurally reasonable, and wrong in exactly the ways listed in §29.3.

- [ ] Can name the seven characteristic AI failure modes
- [ ] The four never-trust-blindly categories
- [ ] The EY Risk.ai validation story, told in two minutes
- [ ] Know what slopsquatting is
- [ ] Comfortable saying where AI does **not** help — hedging reads worse than a clear boundary

---

## 30. Project deep dive

**Ground rule: nothing in this section is invented.** Every fact comes from your own repository — [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md), [capgemini-L2](../capgemini-l2/README.md) which holds the deepest UTEC detail in the repo, and [coforge-prep](../coforge-tech-lead/README.md). Where a number is bracketed it is one you should re-verify before saying it aloud.

### 30.1 UTEC / UltraTech — your strongest project

**One-liner:** UltraTech Cement's digital home-building platform connecting individual home builders with architects, engineers, contractors and dealers across India. Senior Node.js Developer, iProgrammer, roughly three years, 110-person team.

**Architecture:** fully serverless on AWS. **245+ Lambda functions in five nested CloudFormation stacks**, plus roughly 70 background Lambdas and a 17-function standalone notification engine. MySQL on RDS with read replicas via Sequelize plus raw `mysql2` for stored procedures; MongoDB/DocumentDB for notification logs and change history; Redis on ElastiCache; OpenSearch for search; S3 with presigned URLs behind CloudFront; API Gateway with a Lambda REQUEST authorizer doing JWT validation with Redis-cached permissions; ten-plus third-party integrations. Five environments.

**What you personally owned:** the notification engine, built greenfield. The Solr → OpenSearch migration. The nested-stack architecture. The presigned-URL service. The VAPT remediation. 100+ stored procedures. The call-centre module and eKYC.

**The full question set to rehearse:**

| Question | Your anchor |
|---|---|
| What was the problem? | A 110-person team shipping a multi-persona construction platform; search was slow, notifications were ad hoc, and the stack could not grow past CloudFormation's 500-resource limit |
| Why this architecture? | Bursty campaign-driven traffic, I/O-heavy work across 10+ third-party integrations, no ops team to run servers. Serverless matched the traffic shape and the team shape |
| Why Node? | The workload is almost entirely I/O — third-party calls and database round-trips. Non-blocking concurrency is exactly right, and one language across front and back for a large team |
| What did **you** implement? | The five items above. Be specific and use "I" for those and "we" for the rest — interviewers notice inflation |
| What was difficult? | The 500-resource limit forcing the nested-stack redesign; a zero-downtime search migration; Lambda connection reuse against MySQL |
| What failed? | The intermittent stale-data bug: Lambda reused MySQL connections the server had already closed. ~5% intermittent error rate |
| How did you debug it? | Correlated the errors with warm containers rather than cold, which pointed at reused module-scope state; confirmed the connection was already dead on reuse |
| How did you fix it? | Pooling with keep-alive, a health-check query before reuse, and automatic reconnect on the server-gone-away error. **~5% → near zero** |
| Performance work | Solr → OpenSearch: **[30%] faster queries**, plus geo-distance search that was not possible before. The admin listing moved off a 60-field multi-join MySQL query entirely |
| How did you measure it? | Query timings before and after; error rates; DocumentDB I/O cost analysis (~$922/month for 4.19B I/Os) |
| What would you redesign? | Per-stack IAM roles instead of one shared Lambda execution role — real blast-radius reduction for little cost. And idempotency on notification send |
| At 10× traffic? | Lambda scales, so the pressure moves to the database — RDS Proxy and read replicas, more aggressive Redis caching, and reserved concurrency so one endpoint cannot starve the account |
| Security | The whole VAPT programme (§23.4): parameterised queries, XSS, CSV injection, CSP, CORS, rate limiting, Helmet, `npm audit` in CI. **Zero critical, zero high on the second audit** |
| Deployment | SAM CLI, `samconfig.toml` per environment, `sam deploy`, git branch per environment, mandatory code review, Jira |
| Monitoring | CloudWatch alarms on error rate and latency; delivery logs in MongoDB; DLQs on the queues |

⚠️ **The number to be careful with:** your behavioural file says search latency went from 5 s to ~50 ms, while the capgemini file says the OpenSearch migration gave "30% faster query times," and the CLAUDE.md project anchor says "2s → 200ms." **These are three different claims.** Pick the one you can defend, say it consistently, and be ready for "how did you measure that." An interviewer who senses a number is decorative will dig, and inconsistency across your own answers is the worst possible outcome. **Resolve this before the interview.**

### 30.2 EY Risk.ai — your differentiator

**One-liner:** an agentic AI platform for compliance and risk assessment; you re-architected it from a GPT-4 prompt pipeline to a GPT-5.1 agentic system.
**What you built:** prompt infrastructure with templating per risk category; a tool-calling framework letting agents query the compliance database, fetch client data and compute risk scores; a RAG pipeline over regulatory documents; **Zod output validation** for structured reports; an **evaluation framework** against labelled cases; **audit logging of every decision and tool call** for regulatory compliance; LangGraph orchestration and MCP tool integration.
**Results:** ~90% match with human analyst accuracy; a client risk report from ~45 minutes manual to ~5 minutes agent-plus-review; the audit trail satisfied financial-regulatory requirements.
**Why it matters here:** §29. This is the exact problem Particle41's Agentic Software Factory positioning is about, and you have production experience of it in a domain where being wrong has consequences.
**The hard question to expect:** "How did you know it was 90% accurate?" Have the evaluation methodology ready — labelled test cases, what counted as a match, and what the failure modes were. If you cannot defend the number, do not lead with it.

### 30.3 Vkonnect Health — the migration and incident story

**One-liner:** MERN telemedicine platform; you led the EC2 → Lambda migration.
**What you did:** a phased endpoint-by-endpoint migration plan; Express routes refactored into Lambda handlers; API Gateway with custom authorizers for JWT; MySQL connection pooling for Lambda reuse; a SAM CI/CD pipeline; CloudWatch alarms.
**Results:** ~40% lower API response time (p95 800 ms → 480 ms); ~35% lower infrastructure cost; zero-downtime deploys; the team adopted serverless for new work.
**The incident story, and it is a good one:** consultation booking failures spiked at evening peak after a deploy. You declared the incident, communicated on a cadence, **rolled back first because mitigation beats diagnosis**, traced it to connection-pool exhaustion under peak, wrote a blameless postmortem, and shipped alerting on the leading metric plus a load test in the pipeline. Restored in about 40 minutes, no recurrence.
**Also here:** the mentoring story — pair-programming a junior developer through async patterns and the event loop over two sessions, plus a reference document, after which they shipped a feature with parallel API calls and proper error handling independently. 🔵 The JD names mentoring explicitly, so this one earns its place.

### 30.4 P&G Olay — the frontend and GraphQL story

**One-liner:** BigCommerce → Shopify migration for the Olay storefront.
**What it gives you:** your only real GraphQL experience — collapsing roughly six REST round-trips on the product page into one Storefront API query (§22); DataLoader batching in the resolvers; Shopify webhook handling with **deduplication by event id**, learned the hard way when they re-delivered; route and widget-level code splitting to protect first paint; the SSR-versus-SPA decision (§15.3).
**The estimation story:** you under-estimated catalogue-migration edge cases — multi-variant products, redirects — owned it explicitly to the client with an evidence-based re-estimate, split the remainder into fixed-scope weekly drops, and the revised plan held. **The learning to state:** the first estimate is a hypothesis, and unknown integrations now get a time-boxed spike before a committed number. 🔵 That is a services-company answer, and Particle41 is a services company.

- [ ] All four projects, two minutes each, with numbers
- [ ] **The search-latency number reconciled across the three files** ⚠️
- [ ] The stale-connection debugging story
- [ ] The Vkonnect incident story, STAR
- [ ] The EY evaluation methodology, defensible
- [ ] "I" versus "we" audited on every claim

---

## 31. Resume cross-question matrix

Purpose: make every resume line defensible. 🔥 very likely · 🟡 possible · 🟢 easy.

| Resume claim | Likely question | Follow-up | Risk | Prep |
|---|---|---|---|---|
| 245+ Lambda functions | "Walk me through how that's organised." | "Why not fewer, larger functions? What's the cold-start and deploy cost?" | 🔥 | §30.1 · [capgemini](../capgemini-l2/README.md) |
| Nested CloudFormation stacks | "Why nested?" | "How do you share resources between stacks? What happens when a nested stack fails to roll back?" | 🔥 | §27 |
| OpenSearch migration, search improved | "By how much, and how did you measure it?" | "Zero downtime how? What did you do about index/DB drift?" | 🔥 **⚠️ number conflict — fix it** | §30.1 |
| Notification engine, built from scratch | "Draw the architecture." | "Why SNS→SQS and not direct invocation? What if the same notification sends twice?" | 🔥 | §28.2 |
| VAPT: 0 critical, 0 high | "Which findings, and how did you fix them?" | "Why did it take a second audit?" | 🔥 | §23.4 |
| EC2 → Lambda, 40% faster / 35% cheaper | "Where did the 40% come from?" | "What got _worse_? Cold starts? Connection limits?" | 🔥 | §30.3 |
| EY Risk.ai, agentic re-architecture | "What is an agent here, concretely?" | "How did you evaluate it? What did it get wrong?" | 🔥 | §29.2, §30.2 |
| ~90% agent accuracy | "How was that measured?" | "What was the human review process?" | 🔥 **don't lead with it unless defensible** | §30.2 |
| Node.js + TypeScript, ~6 yrs | "Explain the event loop and the thread pool." | "Worker threads versus cluster?" | 🔥 | §11, §14 |
| React | "How do you stop unnecessary re-renders?" | "When is memoisation the wrong fix?" | 🔥 | §15 |
| MySQL, 100+ stored procedures | "Why stored procedures over application code?" | "How do you version and test them?" | 🟡 **have an honest answer — SPs are a debated choice** | §18 |
| MongoDB | "Embed or reference, and why?" | "What breaks at scale?" | 🟡 | §20 |
| Redis | "What did you cache, and how did you invalidate it?" | "What happens when Redis is down?" | 🟡 | §28.1 |
| GraphQL (Olay) | "What did you build versus consume?" | "N+1 in resolvers?" | 🟡 **⚠️ your weakest claim — see §22.1** | §22 |
| Microservices | "Where are your service boundaries?" | "How do you handle a distributed transaction?" | 🟡 | §28 |
| Mentoring juniors | "Tell me about a specific person." | "What did you change about how you explain things?" | 🟡 | §30.3 |
| Immediate joiner | "Why are you available immediately?" | — | 🟢 **prepare the layoff script** | §35 |
| Pune-based | "Are you open to hybrid or US-overlap hours?" | — | 🟢 **ask about shift** | §35 |

**The rule:** if a line on your resume cannot survive two follow-ups, either build the answer or take the line off. A claim you cannot defend costs more than the claim was ever worth.

---

## 32. Tell me about yourself

Three lengths. Learn the shape, not the words — a memorised paragraph sounds memorised, and 🟢 a reported HR screen opens on exactly this.

### 30 seconds — for the HR screen

> "I'm a full-stack engineer with about six years, mostly Node.js and TypeScript on the backend with React on the front, and AWS underneath. Most recently at EY I worked on Risk.ai, an agentic AI platform for compliance. Before that I spent nearly three years as the senior backend developer on UltraTech's UTEC platform — a fully serverless construction SaaS on AWS. I'm based in Pune, I'm available immediately, and I'm looking for a senior full-stack role where I own architecture rather than just tickets."

### 60 seconds — for a technical round

> "About six years, backend-leaning full stack — Node.js and TypeScript, React, AWS.
>
> The project I'd point to first is UTEC, UltraTech Cement's home-building platform, where I was senior Node developer for nearly three years on a 110-person team. Fully serverless — 245-plus Lambda functions across nested CloudFormation stacks, with MySQL, MongoDB, Redis and OpenSearch behind them. The three things I owned were a multi-channel notification engine I built from scratch, migrating search from Solr to OpenSearch, and the nested-stack architecture that let us scale past CloudFormation's resource limit. I also led the security remediation that got us through a VAPT audit with zero critical and zero high findings.
>
> Currently at EY I've been on Risk.ai, re-architecting it from a GPT-4 prompt pipeline into an agentic system — LangGraph orchestration, RAG over regulatory documents, and the validation and audit layer that made the output trustworthy in a regulated domain.
>
> What I'm looking for is a senior role where I'm close to architecture decisions and to the people I'm building for. This one caught my attention because the stack is what I already work in and because the embedded-team model is how I've actually worked."

### 90 seconds — for the team lead or manager

Use the 60-second version, then add:

> "On how I work — most of my delivery has been client-embedded, which shapes things. At iProgrammer I was the client-facing technical owner for UTEC: I ran sprint demos, defended estimates, and closed the VAPT findings directly with the client's security team. So I've learned that the job is making the client confident, not only making the code work.
>
> I've been doing lead work without the title for a while — owning modules end to end from design through production support, mentoring juniors, running estimation. One thing I'd call out honestly: on the Olay migration I under-estimated the catalogue edge cases. I owned that to the client with a re-estimate and split the rest into weekly fixed-scope drops, and the revised plan held. My rule since then is that unknown integrations get a time-boxed spike before I commit a number.
>
> The reason Particle41 specifically is the AI-augmented delivery model. At EY I built the evaluation and audit layer that decided whether agent output was trustworthy enough to act on. That's the hard half of the problem you're selling, and it's the part I'd want to keep working on."

**Delivery notes:** vary it, do not recite. Stop and let them interrupt. Finish on why _this_ company, so the next question is theirs.

- [ ] All three rehearsed aloud, timed
- [ ] Recorded myself once and listened back

---

## 33. Behavioral — the ELITE values

🔵 **ELITE is verbatim in the job posting**, so this is not speculation: Empowering, Leadership, Innovation, Teamwork, Excellence.

**All answers below are built from real stories in [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) and [coforge-prep](../coforge-tech-lead/README.md). Nothing is invented.** Use STAR, and spend most of your time on Action and Result.

### E — Empowering

**"Tell me about a time you helped someone else succeed."**
> **S:** A junior developer at Vkonnect was stuck in callback-heavy Node code with unhandled promise rejections. **T:** Get them unblocked without simply rewriting it for them. **A:** Two pair-programming sessions where I explained the event loop and async/await rather than just the fix, then wrote a short reference document of the common patterns they could use without me. **R:** Within two weeks they independently shipped a feature with parallel API calls and database queries, with proper error handling. **Learning:** the reference document mattered more than the pairing, because it worked when I was not there. I now default to leaving something behind rather than answering the same question twice.

### L — Leadership

**"Tell me about a time you took ownership without being asked."**
> **S:** UTEC was approaching CloudFormation's 500-resource-per-stack limit. Nobody had raised it; it would have blocked every future deployment. **T:** It was not assigned to anyone. **A:** I mapped the resource growth, designed a nested-stack architecture splitting the platform into five domain stacks with shared resources at the root, and brought a plan rather than a problem. **R:** We scaled past 245 Lambda functions without hitting the limit, and the split gave us clearer domain boundaries as a side benefit. **Learning:** the useful skill was noticing the constraint before it became an outage.

**Also usable:** the production incident at Vkonnect — declaring it, communicating on a cadence, rolling back before diagnosing, and writing the blameless postmortem (§30.3).

### I — Innovation

**"Tell me about a performance or architecture improvement you introduced."**
> **S:** UTEC's search ran on self-hosted Solr. It was slow, needed maintenance, and could not do proximity search, which matters when the product is "find a contractor near me." **T:** Modernise search without downtime. **A:** Designed OpenSearch index mappings with geo-point fields and a custom edge-n-gram analyser for autocomplete, built the CDC pipeline keeping the index in sync, ran **dual writes to both Solr and OpenSearch** during the transition, verified, cut reads over, then decommissioned Solr. **R:** Materially faster queries, a managed service with no server maintenance, and geo-distance search that was not previously possible. **Learning:** dual-write is what made it boring, and boring is the goal for a migration.

**The EY alternative, which is stronger for this company:** re-architecting Risk.ai from a prompt pipeline to an agentic design — and note _how_ you won the argument, which is the part they are really testing. A senior stakeholder favoured extending the existing pipeline; you built a two-week spike with evaluation numbers on real cases, presented both options against **their** criteria of quality, cost and migration risk, and conceded a genuine drawback of your own approach — orchestration complexity. The data decided it. **Learning: disagree with prototypes and numbers, not adjectives, and give the other side an honest ledger.**

### T — Teamwork

**"Describe a disagreement with another engineer."**
> **S:** At Vkonnect the team wanted GraphQL for all APIs. I disagreed — most endpoints were simple CRUD and GraphQL added real cost without a matching benefit. **T:** Make the case without making it personal. **A:** Presented a concrete comparison rather than an opinion: REST would ship roughly two weeks sooner with the same functionality, and I named where GraphQL genuinely won, which was the complex product-catalogue endpoint. **R:** We compromised — REST internally, GraphQL for the catalogue. **Learning:** the compromise was better than my original position. I had been arguing against GraphQL generally when the real answer was per-endpoint.

### E — Excellence

**"Tell me about a production issue you prevented or fixed."**
> **S:** UTEC's Lambdas intermittently returned stale data, roughly 5% of the time, and it was not reproducible on demand. **T:** Find it — intermittent bugs get ignored until they become an incident. **A:** Correlated failures with warm rather than cold containers, which pointed at module-scope state surviving between invocations. Found Lambda was reusing MySQL connections that the server had already timed out. Fixed it with pooling plus keep-alive, a health-check query before reusing a pooled connection, and automatic reconnect on the server-gone-away error. **R:** Intermittent errors from ~5% to near zero. **Learning:** "intermittent" usually means there is a variable you have not identified yet. Here it was container warmth.

**The stronger excellence story if they want breadth:** the VAPT programme (§23.4) — zero critical and zero high on the second audit, across 245+ endpoints, which unblocked an enterprise client onboarding.

- [ ] One story per ELITE value, STAR, under two minutes each
- [ ] Every story ends with a **learning**, not just a result
- [ ] Two stories where you were **wrong** — the GraphQL disagreement and the Olay estimate
- [ ] No story invented, and "I" versus "we" audited

---

<!-- nav:start -->

---

[← Previous](./06-testing-jd-required-re-to-aws-cloud.md) · [Folder index](./README.md) · [Next →](./08-team-lead-manager-roun-to-reported-versus-predic.md)

<!-- nav:end -->
