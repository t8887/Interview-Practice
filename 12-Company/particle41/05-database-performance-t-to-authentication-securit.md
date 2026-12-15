---
title: Database performance — the 20-million-row scenario to Authentication & security
description: 'Part 5 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: Database performance — the 20-million-row scenario; MongoDB —; REST…'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 5/9
---

# Database performance — the 20-million-row scenario to Authentication & security

## 19. Database performance — the 20-million-row scenario

🟡 High probability. 🔵 The JD names performance bottlenecks explicitly, and _Database_ is in the job title.

> **"An endpoint returned in 150 ms. The table grew from 100k to 20 million rows and it now takes 2 seconds. Walk me through it."**

**The failure mode to avoid:** answering "add an index" in the first ten seconds. It is often the right fix and it is always the wrong _answer_, because the question is testing method.

### 19.1 The eleven-step walkthrough

**1. Confirm what actually changed.** Latency, or throughput, or both? One endpoint or many? Did it degrade gradually with the row count, or step-change on a deploy? Gradual growth points at the data; a step change points at a code or schema change. Ask before diagnosing.

**2. Get the query and its real timing.** Application-side p50 and p95, then the database's own view — slow-query log, `pg_stat_statements`, or Performance Insights. Find out whether the two-second figure is one slow query or forty fast ones.

**3. `EXPLAIN ANALYZE`.** The estimated plan tells you what the planner intended; `ANALYZE` tells you what actually happened and how long each node took. Always use the second.

**4. Look for the full scan.** `type: ALL` in MySQL, `Seq Scan` in PostgreSQL, with `rows` examined far exceeding rows returned. Twenty million examined to return twenty is the whole story.

**5. Consider the index — with its cost.** The candidate index is the filter columns plus the sort columns. But say the cost out loud: every write now maintains it, it consumes buffer-pool memory that other queries were using, and creating it on a 20-million-row table locks or takes time unless built online or concurrently. `CREATE INDEX CONCURRENTLY` in PostgreSQL exists precisely because of this.

**6. Check selectivity before adding it.** An index on `status` where 95% of rows are `active` will be ignored by the planner, correctly, because a scan is cheaper. If the leading column is not selective, the index is decoration.

**7. Get the composite order right.** ESR: equality columns first, then sort, then range. `WHERE tenant_id = ? AND status = ? AND created_at > ? ORDER BY created_at DESC` wants `(tenant_id, status, created_at)`. Getting the order wrong produces an index the planner will not use, which is the most common self-inflicted wound here.

**8. Fix the pagination.** At 20 million rows, `OFFSET 100000` is a guaranteed problem regardless of indexes, because the rows are still read and discarded. Move to keyset pagination (§18.2 problem 13).

**9. Ask whether the query needs to be live at all.** Is this a dashboard recomputing an aggregate over the whole table on every load? Then the fix is a cached or materialised result with a defined staleness budget, not a faster scan. Redis with a short TTL, or a summary table maintained on write, is often a hundred times better than any index.

**10. Read replicas — for the right problem.** Replicas fix _read capacity_, not _query slowness_. A slow query is slow on a replica too. They also introduce replication lag, so a read straight after a write can return stale data — which is a correctness bug, not a performance one, and you must say that.

**11. Partitioning, last and reluctantly.** When a table is genuinely enormous and queries have a natural boundary, usually time, partitioning lets the planner prune whole partitions and makes dropping old data instant. The cost is real: every query that does not include the partition key now touches every partition, unique constraints get complicated, and operations get harder. **It is the right answer far less often than people reach for it.**

### 19.2 The trade-off close

> "Rank by effort against payoff. A missing index is usually minutes of work for most of the win, so it goes first. Fixing pagination is cheap and permanent. Caching is powerful but you are trading correctness for speed, so it needs an explicit staleness budget and an invalidation story that someone will have to maintain. Replicas cost money and add lag. Partitioning is a schema change you cannot easily undo. I would ship the index, measure, and stop as soon as the SLO is met — because every layer after that is permanent complexity someone will be on call for.
>
> And I would ask one question before any of it: is 20 million rows going to be 200 million next year? If yes, the honest answer is not an index — it is archival or partitioning now, before it is an incident."

That last paragraph is the senior answer.

### 19.3 Your real story

You have a genuine one from UTEC, and it is better than a hypothetical: the admin service-request listing ran MySQL queries with 60+ fields, multiple joins and `LIKE` conditions, and the fix was not an index — it was **moving the workload to OpenSearch** with keyword fields and pre-indexed data, which made filtering instant. Tell it as: the query shape was wrong for a relational engine, not merely un-indexed. That is a _choose the right store_ story, which is a level above an _add an index_ story. Details in [capgemini §Feature 2](../capgemini-l2/README.md) and [20-Redis-OpenSearch/opensearch](../../20-Redis-OpenSearch/02-opensearch/README.md).

- [ ] Can walk all eleven steps without notes
- [ ] Can state the cost of each fix, not only the benefit
- [ ] The OpenSearch story, told in under two minutes

---

## 20. MongoDB

🔵 NoSQL is named in the JD alongside SQL, and 🔵 the job title says _Database Developer_. Expect the comparison question.

**Revision:** [03-mongodb-schema-aggregation.md](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md)

### 20.1 Embed or reference — the question they will actually ask

**The rule, stated as a rule:** embed when the data is read together and bounded; reference when it grows without bound or is accessed independently.

| Embed | Reference |
|---|---|
| Read together, almost always | Accessed independently |
| Bounded growth — an address, order line items | Unbounded — a user's activity log |
| Updated together, atomically | Updated on different schedules |
| One document stays comfortably under 16 MB | Many-to-many, or shared between parents |

**The guardrail to name:** the 16 MB document limit. If an embed decision can approach it, the decision was wrong. And the unbounded-array anti-pattern is worse than the size limit suggests, because MongoDB has to rewrite and move the document as it grows.

**Say this, because it is the actual principle:** _"You design a Mongo schema from the access patterns, not from the entities. In SQL you normalise first and then optimise reads; in Mongo you decide what a single read has to return and shape the document around that. Which means the schema question is really 'what does the screen need in one query.'"_

**Your real examples, from [coforge-prep](../coforge-tech-lead/README.md):** Vkonnect consult records embedded prescription snapshots deliberately — immutability by copy, so a later change to the drug catalogue cannot rewrite history. Vitals used the bucket pattern, one document per patient-day rather than one per reading, because per-reading documents would have produced millions of tiny documents with terrible index locality. Both are real design decisions with reasons, which is exactly what makes them good answers.

### 20.2 Indexes

- **Compound indexes follow the same leftmost-prefix rule as SQL**, and the same **ESR** ordering — equality, sort, range.
- **Multikey indexes** are what you get when you index an array field. Each element gets an entry. You cannot have two array fields in one compound index.
- `explain("executionStats")` is the equivalent of `EXPLAIN ANALYZE`. Look at `totalKeysExamined` versus `totalDocsExamined` versus `nReturned`. **`COLLSCAN` is the smoking gun**; `IXSCAN` is what you want.
- A **covered query** is served entirely from the index — no document fetch — which requires the projection to exclude `_id` unless `_id` is in the index.
- **Text indexes** for search, but be honest: for real search you reach for OpenSearch or Elasticsearch, which you actually did at UTEC.

### 20.3 Aggregation pipeline

```js
db.orders.aggregate([
  { $match: { status: 'paid', createdAt: { $gte: since } } },   // ← FIRST, always
  { $group: { _id: '$customerId', total: { $sum: '$amount' }, n: { $sum: 1 } } },
  { $sort:  { total: -1 } },
  { $limit: 10 },
  { $lookup: { from: 'customers', localField: '_id', foreignField: '_id', as: 'customer' } },
  { $unwind: '$customer' },
  { $project: { _id: 0, name: '$customer.name', total: 1, n: 1 } },
]);
```

**The single most important optimisation rule, and they will check for it:** put `$match` first, so the pipeline filters before it does any work, and so the stage can use an index. A `$match` after a `$group` has already paid for the whole aggregation.

**Put `$lookup` late and keep it small.** `$lookup` is a left outer join and it is expensive — it runs per input document. Filtering and limiting to ten before the lookup means ten lookups rather than a hundred thousand. Saying that is the difference between having used aggregation and having read about it.

**Also know:** `$unwind` explodes an array into one document per element, `$facet` runs several sub-pipelines over the same input, and `allowDiskUse` exists because a pipeline stage has a 100 MB memory limit.

### 20.4 The rest, briefly

**Pagination:** the same keyset argument as SQL — sort by `_id` or by a compound key and use `$gt` against the last seen value. `skip()` degrades exactly like `OFFSET`.

**Transactions:** multi-document ACID transactions exist since 4.0 on replica sets. But the honest senior framing is: _"if you find yourself needing multi-document transactions frequently, that is usually a signal the schema is modelled relationally in a document database. The single-document atomic update is the native tool, and it covers most cases."_

**Replication:** a replica set is a primary plus secondaries with automatic failover via election. Reads can go to secondaries with a read preference, at the cost of eventual consistency. Write concern (`w: 'majority'`) trades latency for durability; read concern controls what you are allowed to see.

**Sharding:** horizontal partitioning by shard key. **The shard key is the decision you cannot easily undo** — a monotonically increasing key like a timestamp creates a hot shard, because every write goes to the same place. Hashed keys spread writes but destroy range-query locality. Say that trade-off; it is the whole question.

### 20.5 MongoDB versus SQL — the answer that avoids the trap

The trap is answering with marketing ("Mongo is flexible and scales"). The senior answer is about access patterns and consistency:

> "I would not choose by preference, I would choose by shape. Relational wins when the data genuinely is relational and you need multi-entity transactional integrity — orders, payments, ledgers — and when queries are ad hoc, because SQL and a query planner beat hand-shaped documents for questions you did not anticipate. Document databases win when reads are naturally document-shaped, when the schema varies per record, and when you would rather pay in duplication than in joins.
>
> At UTEC we ran both deliberately. MySQL held the transactional core — profiles, orders, anything with real integrity requirements — and MongoDB held the notification delivery logs, because those are write-heavy, append-only, and every channel returns a different response shape. Forcing that into a relational schema would have meant either a sparse table or a JSON column pretending to be a document. And search went to OpenSearch, because neither of them is a search engine. The decision is per workload, not per company."

That answer is strong precisely because it is true and specific to your work.

- [ ] Embed versus reference, with the 16 MB guardrail
- [ ] The bucket pattern, explained with the Vkonnect vitals example
- [ ] Compound index leftmost-prefix and ESR
- [ ] `$match` first, `$lookup` late — and why
- [ ] Shard key trade-off
- [ ] The SQL-versus-Mongo answer, rehearsed aloud

---

## 21. REST APIs

🔵 "Create RESTful, GraphQL APIs to enable communication between backend and front-end applications" is a JD responsibility, verbatim.

**Revision:** [03-NodeJS/05-express-design.md](../../03-NodeJS/05-express-design.md) · [07-System-Design/01-auth-caching-api.md](../../07-System-Design/01-auth-caching-api.md)

### 21.1 Verbs, semantics, and the two properties they test

| Verb | Semantics | Safe | Idempotent |
|---|---|---|---|
| GET | read | ✅ | ✅ |
| POST | create, or a non-idempotent action | ❌ | ❌ |
| PUT | full replace | ❌ | ✅ |
| PATCH | partial update | ❌ | ⚠️ depends — `{"status":"paid"}` is; `{"$inc":{"views":1}}` is not |
| DELETE | remove | ❌ | ✅ (a second delete returns 404 or 204; the _state_ is unchanged) |

**Safe** means no state change. **Idempotent** means N identical requests leave the same state as one. The PATCH row is the interesting one and the one worth volunteering, because it shows you understand the property rather than having memorised a table.

### 21.2 Status codes — the ones that get confused

| Code | Use |
|---|---|
| 200 / 201 / 204 | OK · Created (with a `Location` header) · No Content |
| 202 | **Accepted** — queued for async processing. The right answer for the video-upload question in §14 |
| 400 vs 422 | Malformed request versus well-formed but semantically invalid. Pick one convention and be consistent |
| **401 vs 403** | 401 means _I do not know who you are_ — authentication failed or is missing. 403 means _I know who you are and you may not_ — authorisation failed. **Confusing these is a classic screening question** |
| 404 vs 403 | Sometimes you deliberately return 404 for a forbidden resource, so you do not leak that it exists |
| 409 | Conflict — a duplicate, or a failed optimistic-concurrency check |
| 429 | Rate limited — always send `Retry-After` |
| 500 vs 503 | We broke versus we are temporarily unavailable; 503 with `Retry-After` is the honest one during a dependency outage |

### 21.3 REST principles, briefly

Resources as nouns and hierarchies (`/customers/42/orders`), verbs carried by the HTTP method, statelessness so any instance can serve any request, and a uniform interface. Be pragmatic out loud: _"HATEOAS is the part of REST almost nobody implements, and I would not add it without a reason. What I hold to strictly is resource naming, correct verbs, correct status codes, and a consistent error envelope, because those are what make an API predictable to a consumer."_

### 21.4 Pagination, filtering, sorting

```text
GET /orders?status=paid&sort=-created_at&limit=20&cursor=eyJ...
```

Offset for small stable admin lists; **cursor for anything large or live**, for the two reasons in §18.2 problem 13. Whitelist sortable fields — never interpolate a sort field into SQL, which is an injection vector people forget because they are watching the `WHERE` clause.

### 21.5 The error envelope

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "email must be a valid address",
    "details": [{ "field": "email", "issue": "format" }],
    "requestId": "01J8X…"
  }
}
```

**Three properties that matter:** a stable machine-readable `code` so clients can branch without string-matching prose; a human `message`; and a `requestId` that also appears in your logs, so a support ticket becomes a log query. Never leak stack traces or SQL.

### 21.6 Design a production user/order API

**Resources**

```text
POST   /v1/auth/register
POST   /v1/auth/login            → access + refresh tokens
POST   /v1/auth/refresh
POST   /v1/auth/logout

GET    /v1/users/me
PATCH  /v1/users/me

GET    /v1/orders?status=&cursor=&limit=
POST   /v1/orders                 (Idempotency-Key header)
GET    /v1/orders/:id
PATCH  /v1/orders/:id             (status transitions only)
DELETE /v1/orders/:id             (soft delete → cancelled)
GET    /v1/orders/:id/items
```

**Folder structure — layered, and defensible in a code review**

```text
src/
  app.js                 # express wiring only
  server.js              # listen + graceful shutdown
  config/                # env parsing, validated at boot (fail fast)
  routes/                # HTTP surface: v1/orders.routes.js
  controllers/           # HTTP in → service call → HTTP out. No business logic
  services/              # business logic. Framework-free, unit-testable
  repositories/          # data access. The ONLY place SQL/Mongo lives
  models/                # schemas / ORM entities
  middleware/            # auth, validate, rateLimit, errorHandler, requestId
  validators/            # Zod schemas, shared with types
  utils/                 # logger, AppError
  jobs/                  # queue consumers
tests/
  unit/  integration/  fixtures/
```

**The rule that justifies the structure, and say it exactly like this:** _"Dependencies point inward. A controller may call a service; a service must never import `req` or `res`. That one rule is what makes the business logic testable without HTTP, and it is what stops the codebase turning into 800-line route handlers."_

**Request flow**

_Figure: 21.6 Design a production user/order API._

```mermaid
flowchart LR
  accTitle: 21.6 Design a production user/order API
  accDescr: Diagram of 21.6 design a production user/order api.
  C[Client] --> RL[rateLimit] --> ID[requestId + logger] --> A[authenticate]
  A --> Z[authorize RBAC] --> V[validate schema] --> CT[controller]
  CT --> S[service] --> R[repository] --> DB[(database)]
  S -.-> Q[queue] -.-> W[worker]
  CT --> RES[response]
  A -.error.-> E[errorHandler]
  V -.error.-> E
  S -.error.-> E
```

**Order-creation specifics worth volunteering:** validate the payload, check stock and price **server-side** rather than trusting the client's numbers, wrap order and items in a transaction, use the idempotency key so a retry cannot double-charge, and emit an event so notification and analytics are asynchronous rather than inline. That last point is your UTEC notification-engine architecture, so you can say it from experience.

### 21.7 OpenAPI — thin in your repo, worth two minutes

The JD names API documentation and OpenAPI. You do not need depth:

> "I would keep the spec next to the code rather than in a wiki, because a document that drifts is worse than none. Two workable approaches: generate the spec from Zod or Joi schemas that are already validating requests, so documentation and validation cannot disagree; or write the spec first and generate types and a client from it when there is a separate frontend team. Either way the value is the same — a contract both sides can test against, plus a client SDK you did not hand-write."

- [ ] Safe versus idempotent, including the PATCH nuance
- [ ] 401 versus 403, instantly
- [ ] The error envelope and why `requestId` matters
- [ ] The layered folder structure and the dependencies-point-inward rule
- [ ] Idempotency keys on POST

---

## 22. GraphQL — JD-required repo gap

> **Repo status: ❌ three mentions in the entire repository.** 🔵 The JD names GraphQL in a responsibility line. This section is written to make you competent in _conversation_. It does not make you a GraphQL server engineer, and you should not claim to be one.
>
> **After the interview, create `03-NodeJS/07-graphql-apis.md`.**

### 22.1 The honest positioning statement

Lead with this if GraphQL comes up. It is true, it is specific, and it converts a gap into a credible answer:

> "I have consumed GraphQL in production rather than designed a lot of it. On the P&G Olay migration we moved from BigCommerce's REST API to Shopify's GraphQL Storefront API, and the product page went from roughly six round-trips to one query shaped exactly for that surface. So I have lived the problem GraphQL solves and the operational cost it brings — but if you asked me where I am strongest, it is REST design and the data layer underneath, and schema and resolver design is the side I would be picking up fastest."

### 22.2 GraphQL versus REST

| | REST | GraphQL |
|---|---|---|
| Shape | Server defines the response per endpoint | **Client requests exactly the fields it needs** |
| Fetching | Over-fetching and under-fetching are structural | One request, precisely shaped |
| Endpoints | Many URLs | One endpoint, typically `POST /graphql` |
| Versioning | `/v1`, `/v2` | Evolve the schema; deprecate fields rather than version |
| **Caching** | **HTTP caching just works** — URL is the key, CDNs help for free | Hard. Everything is a POST to one URL; you need persisted queries or a client cache |
| Errors | HTTP status codes | Usually **200 with an `errors` array**, which surprises people |
| Monitoring | Per-endpoint metrics are natural | Per-endpoint metrics are meaningless; you need per-field tracing |
| Best for | Service-to-service, simple resources, cache-heavy public APIs | Many varied clients, aggregation layers, mobile where payload size matters |

**The senior line:** _"GraphQL moves complexity from the client to the server. That is a good trade when you have many different clients and over-fetching is a real cost — a storefront, a mobile app. It is a bad trade for a single first-party frontend or for service-to-service calls, where you have given up free HTTP caching and per-endpoint observability to solve a problem you did not have."_

### 22.3 The mechanics

```graphql
type User  { id: ID!, name: String!, orders(first: Int = 10): [Order!]! }
type Order { id: ID!, total: Float!, status: OrderStatus!, user: User! }
enum OrderStatus { PENDING PAID SHIPPED }

type Query {
  user(id: ID!): User
  orders(status: OrderStatus, first: Int = 20, after: String): OrderConnection!
}
type Mutation {
  createOrder(input: CreateOrderInput!): CreateOrderPayload!
}
```

`!` means non-null. `[Order!]!` is a non-null list of non-null orders — and **a non-null field that resolves to null nulls out its whole parent**, which is the schema-design trap worth knowing.

**Resolvers** — one function per field, receiving `(parent, args, context, info)`:

```js
const resolvers = {
  Query: {
    user: (_, { id }, ctx) => ctx.loaders.user.load(id),
  },
  User: {
    // called once PER USER — this is where N+1 is born
    orders: (user, { first }, ctx) => ctx.loaders.ordersByUser.load(user.id),
  },
};
```

**Fragments and variables**, which the JD-adjacent client work uses:

```graphql
fragment OrderCard on Order { id total status }
query GetOrders($status: OrderStatus) {
  orders(status: $status, first: 20) { edges { node { ...OrderCard } } }
}
```

### 22.4 The N+1 problem and DataLoader — the question they will ask

Fetch 100 users, ask for each user's orders, and the `User.orders` resolver runs 100 times, issuing 100 queries. **DataLoader** batches all the loads that occur within a single tick of the event loop into one call, and caches per request.

```js
import DataLoader from 'dataloader';

const makeLoaders = (db) => ({
  ordersByUser: new DataLoader(async (userIds) => {
    const rows = await db.query('SELECT * FROM orders WHERE user_id IN (?)', [userIds]);
    const byUser = new Map(userIds.map(id => [id, []]));
    for (const r of rows) byUser.get(r.user_id).push(r);
    // MUST return results in the SAME ORDER as the requested keys
    return userIds.map(id => byUser.get(id));
  }),
});

// one loader set PER REQUEST — a shared loader would leak data between users
app.use('/graphql', (req, res, next) => { req.loaders = makeLoaders(db); next(); });
```

**Two details that separate people who have used it from people who have read about it:** the batch function must return results **in the same order as the keys**, and loaders must be created **per request** — a module-level loader caches across users, which is a data-leak bug, not a performance one. Volunteering the second point is a strong signal.

**Notice the connection to §12 and §18.** N+1 is the same bug in three costumes: an ORM loop, a GraphQL resolver, and a REST endpoint calling another endpoint per item. Saying that out loud shows the concept is genuinely yours.

### 22.5 Auth, authorisation, and the operational hazards

- **Authentication** happens before GraphQL — the same JWT middleware, putting the user on the context.
- **Authorisation belongs in the resolvers or the data layer**, not the gateway, because one query can touch many resources with different rules. Field-level checks, or better, authorise in the service so REST and GraphQL cannot diverge.
- **Query depth and complexity limiting is mandatory on a public endpoint.** A client can request `user { orders { user { orders { … } } } }` and hand you a denial of service in one request. REST has no equivalent hazard, and this is the difference people forget.
- **Persisted queries** — the client sends a hash instead of the query text — restore caching and stop arbitrary queries in one move.
- **Errors:** partial success is normal, so returning 200 with an `errors` array is by design. For expected business failures, prefer a union or a result type in the schema so the failure is typed rather than a string in an array.
- **Pagination:** the Relay cursor connection spec — `edges`, `node`, `cursor`, `pageInfo` — is verbose but it is the convention, and it is keyset pagination underneath, exactly as in §18.
- **Subscriptions** run over WebSockets for real-time updates. Say the honest thing: they add a stateful, hard-to-scale tier, and for many cases polling or server-sent events is the cheaper correct answer.

- [ ] The honest positioning statement, rehearsed
- [ ] The comparison table, especially caching and observability
- [ ] Query, mutation, resolver signature
- [ ] N+1 and DataLoader, including order and per-request scope ✍️
- [ ] Depth and complexity limiting
- [ ] Why 200-with-errors is by design

---

## 23. Authentication & security

🔵 The JD names OAuth and JWT. **And you have the strongest possible story here**, because the UTEC VAPT work is real security engineering, not a hobby.

**Revision:** [07-System-Design/01-auth-caching-api.md](../../07-System-Design/01-auth-caching-api.md) · [15-AWS-Services/security.md](../../15-AWS-Services/07-security.md)

### 23.1 The whiteboard flow

_Figure: 23.1 The whiteboard flow._

```mermaid
sequenceDiagram
    accTitle: 23.1 The whiteboard flow
    accDescr: Diagram of 23.1 the whiteboard flow.
    participant C as Client
    participant A as API
    participant D as Database
    C->>A: POST /login (email, password)
    A->>D: fetch user by email
    D-->>A: user + password hash
    A->>A: bcrypt/argon2 compare (constant time)
    A-->>C: access token (15 min) + refresh token (httpOnly cookie)
    C->>A: GET /orders (Authorization: Bearer …)
    A->>A: verify signature, exp, iss, aud
    A->>A: authorize — RBAC check on the route
    A-->>C: 200 data
    C->>A: POST /refresh (cookie)
    A->>D: is this refresh token still valid?
    A-->>C: new access token + ROTATED refresh token
```

**Say this while drawing:** _"Authentication answers who you are; authorisation answers what you may do. They are separate steps and separate middleware, and conflating them is how you end up with a user who can read another tenant's data because the route only checked that a valid token existed."_

### 23.2 JWT — the details that get probed

**Structure:** `header.payload.signature`, base64url-encoded, dot-separated.

**The point people miss, and it is the best single question here:** a JWT is **signed, not encrypted**. Anyone holding the token can read the payload — paste it into jwt.io. So it must never contain anything secret. The signature guarantees integrity and origin, not confidentiality.

| Concern | Answer |
|---|---|
| Signing vs encryption | JWS signs (integrity, readable). JWE encrypts (confidential). Almost everyone means JWS |
| HS256 vs RS256 | HS256 is a shared secret, fine when one service issues and verifies. RS256 uses a private key to sign and a public key to verify, so many services verify without holding the signing key. Prefer RS256 in a microservice estate |
| **The `alg: none` attack** | An early JWT vulnerability: attacker sets the algorithm to `none` and a naive library accepts an unsigned token. **Always pin the expected algorithm** in verification options rather than trusting the header |
| Claims to validate | `exp`, `nbf`, `iss`, `aud`, and your own — validating `aud` is what stops a token issued for one service being replayed at another |
| Access token lifetime | Short — 5 to 15 minutes. Short lifetime is what makes revocation-by-expiry tolerable |
| Refresh token | Long-lived, stored server-side or as a hash, and **rotated on every use**. If an already-used refresh token is presented, treat it as theft: revoke the whole family and force re-authentication |
| **Revocation** | The genuine weakness of stateless JWTs — you cannot un-issue one. Options: keep lifetimes short; maintain a deny-list in Redis keyed by `jti`; or a per-user `tokenVersion` claim you bump on logout-everywhere and password change |

**Storage — the trade-off, stated honestly:**

| Where | Risk |
|---|---|
| `localStorage` | Readable by **any** JavaScript on the page, so a single XSS steals the token. Immune to CSRF |
| `httpOnly` cookie | JavaScript cannot read it, so XSS cannot exfiltrate it. But it is sent automatically, so you now need CSRF defence |
| **Recommended** | Refresh token in an `httpOnly; Secure; SameSite=Strict` cookie; access token in memory only. XSS cannot read the refresh token, `SameSite` handles most CSRF, and a page reload silently refreshes |

**The mature line:** _"There is no storage location that is safe under XSS. If an attacker runs JavaScript on your origin they can make authenticated requests whether or not they can read the token. So the real defence is preventing XSS — output encoding, a content-security policy, and not trusting user HTML — and token storage is damage limitation on top of that."_

### 23.3 OAuth 2.0 and OIDC

**One sentence each:** OAuth 2.0 is a **delegated authorisation** framework — it lets an application act on a user's behalf without their password. OpenID Connect is a thin identity layer on top that adds an `id_token`, which is what "Sign in with Google" actually uses. **Saying that OAuth is authorisation and OIDC is authentication is the crisp answer** to a question most candidates fumble.

**Flows:** Authorization Code + PKCE for web and mobile — PKCE removes the need for a client secret in a public client and defeats code interception. Client Credentials for machine-to-machine. **Implicit flow is deprecated**; say so if it comes up, because knowing what is obsolete is a signal.

**API keys** identify an application rather than a user, carry no expiry by default, and are for server-to-server. They are not a substitute for user authentication.

**RBAC:** roles on the token or looked up per request, checked in middleware. **Your real implementation:** UTEC used a Lambda REQUEST authorizer with JWT validation plus **Redis-cached permissions** — the caching is the interesting part, because it is how you avoid a database round-trip on every single request, and it forces you to have thought about invalidation when a role changes. Details in [capgemini](../capgemini-l2/README.md).

### 23.4 The security checklist — with your VAPT story attached

🔵 The JD does not name security explicitly, but 🟠 a senior full-stack candidate who cannot discuss injection and XSS will not pass a lead round.

| Threat | Defence | Your evidence |
|---|---|---|
| **SQL injection** | Parameterised queries only. Never string-concatenate. Whitelist identifiers such as sort columns, which cannot be parameterised | ✅ **VAPT: switched to parameterised queries across the platform** |
| **NoSQL injection** | Mongo takes objects, so `{ email: { $gt: "" } }` from a JSON body matches everything. **Validate types**, and never pass `req.body` straight into a query | ✅ Schema validation at the edge |
| **XSS** | Escape on output, not on input. Content-Security-Policy. Never `dangerouslySetInnerHTML` with user content. Sanitise with DOMPurify when HTML is genuinely required | ✅ **VAPT: eliminated XSS; CSP headers added** |
| **CSRF** | `SameSite` cookies plus a synchroniser token for state-changing requests. Not a concern for a pure Bearer-token API, which is a nuance worth stating | ✅ Secure cookie configuration |
| **CORS** | A browser-enforced allow-list, and **not** a security control on its own — a non-browser client ignores it entirely. Never reflect the origin with credentials enabled | ✅ CORS configured during VAPT |
| **Rate limiting** | Token bucket in Redis, keyed by user or key. Tighter limits on login and password reset to blunt credential stuffing | ✅ Implemented |
| **Password hashing** | bcrypt with a tuned cost, or argon2id. Never MD5, SHA-1, or an unsalted hash. Use a constant-time comparison | ✅ |
| **Secrets** | Environment or a secrets manager. Never in the repository. Rotate. Scan history — a leaked key stays in git forever | ✅ Dependency scanning via `npm audit` in CI |
| **Headers** | Helmet: HSTS, `X-Content-Type-Options`, frame options, CSP | ✅ **Helmet.js configured during VAPT** |
| **Upload security** | Validate the content type by inspecting the file rather than trusting the extension; cap size; store outside the web root; **use presigned URLs so the file never transits your API** | ✅ **You built the presigned-URL service at UTEC** |
| **CSV injection** | A cell starting `=`, `+`, `-` or `@` executes in Excel — a genuinely obscure finding | ✅ **VAPT: fixed CSV injection** |

**The story to tell (STAR, from your own notes):** UTEC needed to pass VAPT before a major enterprise client could be onboarded. You ran OWASP ZAP scans, triaged by severity, switched to parameterised queries, added CSP, CORS and rate limiting, built a Joi/Zod validation layer across the endpoints, put `npm audit` in CI, and configured Helmet and secure cookies. **Result: passed on the second audit with zero critical and zero high findings, across 245+ API endpoints, and the client onboarded.** Full version: [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md).

- [ ] The auth sequence, drawn from memory ✍️
- [ ] Signed-not-encrypted, and the `alg: none` attack
- [ ] Refresh rotation and theft detection
- [ ] Token storage trade-off, plus the "XSS beats all of it" line
- [ ] OAuth versus OIDC in one sentence
- [ ] Every row of the threat table, with your VAPT evidence

---

<!-- nav:start -->

---

[← Previous](./04-dsa-live-coding-26-pro-to-sql.md) · [Folder index](./README.md) · [Next →](./06-testing-jd-required-re-to-aws-cloud.md)

<!-- nav:end -->
