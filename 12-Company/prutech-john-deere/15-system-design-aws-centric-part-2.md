---
title: System design — AWS-centric (continued 2)
description: 'Part 15 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): System design — AWS-centric (Design 3 — Machine-fault alerting and de…'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 15/22
---

# System design — AWS-centric (continued 2)

## 5.4 Design 3 — Machine-fault alerting and dealer notifications

### Requirements

**Functional:** when a machine reports a fault, notify the right people — the operator, the farm's manager, and (for serious faults) the servicing dealer — via their preferred channel (push, SMS, email). Respect user preferences and quiet hours. Don't spam: one fault that recurs every 30 seconds must not send 120 messages an hour. Escalate if a critical fault isn't acknowledged.

**Non-functional:** critical alerts delivered in **seconds**; **no duplicate** alerts for the same fault occurrence; delivery must be auditable ("did the dealer get told, and when?"); channel providers (SMS, push) are third parties that fail and rate-limit.

### High-level design

_Figure: High-level design._

```mermaid
flowchart LR
  accTitle: High-level design
  accDescr: Diagram of high-level design.
  FD["Fault detector<br/>(from Design 1)"] --> EB{{"EventBridge<br/>machine.fault.detected.v1"}}
  EB -->|"rule: severity in (HIGH, CRITICAL)"| DEDUP["Lambda: dedupe + suppress<br/>DynamoDB suppression window"]
  EB -->|"rule: all severities"| AUDIT["Lambda → OpenSearch<br/>fault history"]
  DEDUP -->|"new occurrence"| RES["Lambda: resolve recipients<br/>org members + dealer + prefs"]
  RES --> SNS{{"SNS topic per channel"}}
  SNS --> Q1["SQS: push"] --> W1["Lambda: push worker"]
  SNS --> Q2["SQS: sms"] --> W2["Lambda: SMS worker"]
  SNS --> Q3["SQS: email"] --> W3["Lambda: SES worker"]
  W1 & W2 & W3 --> LOG[("DynamoDB<br/>delivery log")]
  W1 & W2 & W3 -.failures.-> DLQ[("DLQ per channel")]
  DEDUP -->|"CRITICAL"| SF["Step Functions<br/>escalation: wait → check ack → escalate"]
  SF --> SNS
  ACK["POST /alerts/{id}/ack"] --> SF
```

### Deep dives

**1 — Deduplication and suppression, which is the actual problem.** Three distinct mechanisms, and confusing them is the common mistake:

| Mechanism | Prevents | How |
|---|---|---|
| **Idempotency** | The _same event_ processed twice | Conditional write on `eventId` in a dedup table with TTL (§4.4 Q40) |
| **Suppression window** | The _same fault_ re-firing repeatedly | Key on `machineId + faultCode`; if an alert was sent within `[15 min]`, record the recurrence but don't notify |
| **Digest / batching** | _Many different_ faults at once | If >N alerts for one org in `[5 min]`, send one summary instead of N messages |

  The suppression record is a conditional `PutItem` with a TTL equal to the window — so the window enforces itself and the table stays small. The subtlety worth naming: a fault that _clears_ and _re-fires_ is a new occurrence and should notify, so the suppression key needs a state transition, not just a timestamp. Also: **always record the suppressed occurrences**, because "we suppressed 47 recurrences" is diagnostic information; silently dropping them means the dealer doesn't know the fault is continuous.

**2 — Preferences and quiet hours.** Resolve recipients at send time, not at fault time, from a preferences store keyed by user: channels, severity threshold per channel, quiet hours in **the user's own timezone**. Quiet hours have an override for `CRITICAL` — and the override must be explicit in the data model, not a hard-coded `if`. The failure to avoid: waking a farmer at 2 a.m. for a low-priority notice, or _not_ waking them for a fire.

**3 — Fan-out and per-channel isolation.** SNS to one SQS queue per channel is the pattern (§4.4 Q34), and the reason is failure isolation: if the SMS provider is down, its queue backs up and retries while push and email are unaffected. Each worker has its own concurrency limit matched to the provider's rate limit, its own retry policy, and its own DLQ. Without the per-channel split, one failing provider stalls everything.

**4 — Escalation with `waitForTaskToken`.** For `CRITICAL`, a Step Functions Standard workflow: notify → `Wait` `[15 min]` → check acknowledgement → if unacknowledged, notify the next tier (dealer on-call) → wait → escalate again. Using `waitForTaskToken`, the acknowledgement API call resumes the workflow immediately rather than waiting out the timer, which makes acknowledgement feel instant. The audit trail is the execution history — exactly what you need when someone asks "why wasn't I told?".

### Failure modes, security, cost, observability

| Concern | Answer |
|---|---|
| SMS provider down | Per-channel queue + DLQ; alarm on queue age; optional fallback channel for CRITICAL only |
| Duplicate alert sent | Idempotency key on `eventId` before any send; the send itself is the non-idempotent step so the claim must happen first (§4.4 Q40) |
| Alert storm (100 machines, one systemic fault) | Digest rule per org; rate limit per recipient; and an ops alarm on _alert volume itself_, because a spike usually means a bug, not 100 real faults |
| Security | Recipients resolved server-side from org membership — never from the request; phone numbers and emails are PII, so encrypted, access-logged, and never in application logs |
| Cost | SNS + SMS per message (SMS is the expensive one — a bug that duplicates SMS is a real bill); Step Functions Standard per transition |
| Observability | Delivery log in DynamoDB (who, what, which channel, when, provider response); metrics for sent/suppressed/failed by channel and severity; alarm on delivery failure rate and on **zero alerts in an hour** (silence can mean the detector died) |

### What changes at 10×

Move recipient resolution to a precomputed org→recipients cache instead of resolving per alert; batch SNS publishes; consider **SES configuration sets with event destinations** to track bounces and complaints properly; and introduce priority queues so a CRITICAL alert never sits behind 50,000 low-priority ones — a single queue with mixed priorities is the thing that breaks first.

### Interviewer follow-ups

<details>
<summary>**"How do you guarantee the dealer was notified?"**</summary>

You can't guarantee delivery to a third-party channel — you can guarantee you _attempted_ it, record the provider's response, and escalate if there's no acknowledgement. That distinction is the honest answer: the delivery log plus the escalation workflow is the guarantee, not the SMS itself. For anything genuinely contractual, the acknowledgement is the event of record, not the send.

</details>

<details>
<summary>**"Why EventBridge rather than calling the notification service directly from the detector?"**</summary>

Because next quarter someone wants faults to also feed an analytics dashboard, a parts-ordering system, and a warranty check. With a direct call, each of those is a change to the detector. With a bus, each is a new rule and the detector never changes. That's the whole argument for event-driven architecture stated in one concrete sentence.

</details>

<details>
<summary>**"A user says they got 40 texts for one fault."**</summary>

Check in this order: (1) was the suppression window record written — a conditional-write failure silently treated as success would do this; (2) is the fault genuinely clearing and re-firing (in which case the product rule is wrong, not the code); (3) did the _same_ event get processed 40 times — check `ApproximateReceiveCount` and whether the idempotency claim happens before or after the send. My prior is (3), because "send then record" instead of "record then send" is the classic ordering bug.

</details>

<details>
<summary>**"How do you test this without spamming real people?"**</summary>

A channel abstraction with a sandbox implementation in non-production; SES sandbox mode with verified addresses; and contract tests against a mock provider. Plus a kill switch (AppConfig flag, §4.13) that stops all outbound sends — the single most important operational control in a notification system.

</details>

<details>
<summary>**"Quiet hours across timezones — where does that logic live?"**</summary>

In the recipient resolution step, using the user's stored IANA timezone, evaluated at send time. Never store a UTC offset — offsets change with DST and a stored offset is wrong twice a year.

</details>

<details>
<summary>**"What if the fault detector has a bug and generates 10,000 false faults?"**</summary>

The suppression and digest rules limit the blast radius per org, the volume alarm fires, and the kill switch stops sends while we fix it. Then EventBridge's archive lets us replay the corrected events — which only works because the consumers are idempotent. That chain (limit, detect, stop, replay) is the answer, not any one of them.

</details>

---

## 5.5 Design 4 — Multi-tenant REST + GraphQL API for farm organisations and dealers

### Requirements

**Functional:** organisations (farms) and dealers access machine, field and work-order data. A dealer can see machines for the _customers who have granted them access_ — so this is not simple tenant isolation, it's a **sharing graph**. REST for the partner/developer API, GraphQL for the first-party web app.

**Non-functional:** strict tenant isolation (a leak is the worst possible outcome); per-tenant rate limits; consistent pagination; API versioning that doesn't break integrators; p99 under `[300 ms]` for typical reads.

### Authorization model — the core of this design

_Figure: Authorization model — the core of this design._

```mermaid
flowchart TD
  accTitle: Authorization model — the core of this design
  accDescr: Diagram of authorization model — the core of this design.
  R["Request + JWT"] --> A["API GW authorizer<br/>validate token → userId, orgIds, roles"]
  A --> H["Handler"]
  H --> P["Authorization layer<br/>1. tenant scope from TOKEN<br/>2. resource ownership check<br/>3. grant check (dealer access)"]
  P -->|allowed| D[("Data access layer<br/>tenant key injected, not optional")]
  P -->|denied| E["404, not 403"]
```

**The three rules I'd insist on:**

1. **Tenant identity comes from the token, never from the request.** No `?orgId=` that the server trusts. If the client can name the tenant, you have a BOLA vulnerability waiting for a curious user.
2. **Tenant scoping is in the data-access layer, not the handler.** A repository method that _cannot_ be called without a tenant key — enforced by types, so `findMachines(tenantId, filters)` and there's no overload without it. Handler-level checks get forgotten in the 40th endpoint; a type error doesn't.
3. **Return 404, not 403, for resources in another tenant.** A 403 confirms the resource exists, which is an information leak in itself.

**Defence in depth with IAM:** for a genuinely high-isolation requirement, DynamoDB supports **leading-key conditions** — an IAM policy with `dynamodb:LeadingKeys` restricted to `${aws:PrincipalTag/tenantId}` means even a compromised or buggy service _cannot_ read another tenant's items, because IAM refuses the request. That requires per-tenant credentials (assume a scoped role per request, or use identity-pool credentials), which adds latency and complexity — so I'd use it for the highest-sensitivity data and application-layer enforcement for the rest, and be explicit that it's a deliberate tiering.

```json
{
  "Effect": "Allow",
  "Action": ["dynamodb:Query", "dynamodb:GetItem"],
  "Resource": "arn:aws:dynamodb:*:*:table/Platform",
  "Condition": {
    "ForAllValues:StringEquals": {
      "dynamodb:LeadingKeys": ["ORG#${aws:PrincipalTag/orgId}"]
    }
  }
}
```

**The sharing graph:** a dealer's access isn't a tenant membership, it's a **grant** — `GRANT#<orgId>#<dealerId>` with a scope (which machines, which data types) and an expiry. Authorization for a dealer request is: is there a live grant from this org to this dealer covering this resource type? Modelled as items in the same table so the check is a single `GetItem`, cached briefly. The important design property: **the farm can revoke at any time and it takes effect within the cache TTL** — which is why that TTL must be short and why revocation should also invalidate explicitly.

### REST vs GraphQL — why both, and what it costs

| | REST (partner API) | GraphQL (first-party app) |
|---|---|---|
| Consumers | External integrators, long-lived versions | Your own web/mobile app |
| Why | Stable contracts, cacheable, API keys + usage plans, easy to document | One round trip for a screen that needs machines + fields + open work orders |
| Front door | API Gateway **REST** (usage plans, WAF) | AppSync, or Apollo on Lambda/Fargate |
| Main risk | Over-fetching, many round trips | **N+1 resolvers** and unbounded query cost |

**Controlling GraphQL's risks** — this is what they'll probe: **DataLoader** to batch resolver calls within a request (turning N+1 into 2); **depth and complexity limits** rejecting a query before execution; **persisted queries** so the production app can only send a known allow-list of queries, which eliminates arbitrary-query abuse entirely; and **authorization in every resolver**, not just at the root — because a nested field is a separate access path and "I checked at the top" is how data leaks through a relationship.

### Pagination, caching, versioning

- **Pagination:** cursor-based everywhere (`LastEvaluatedKey` base64-encoded, opaque to the client — §4.5 snippet). Never offset: it's O(n) on skip, it duplicates and skips rows when data changes under the client, and it doesn't map to DynamoDB at all. Cap `limit` server-side.
- **Caching:** API Gateway cache for genuinely shared responses only. Per-tenant data must have the tenant in the cache key, or it's the worst bug in the system. For the app, `ETag` + `If-None-Match` on collection endpoints gives cheap conditional requests without any shared cache risk.
- **Versioning:** `/v1` in the path for the partner API, additive changes only within a version, new version for breaking changes, both live during a deprecation window, per-version usage metrics so you know who's still on the old one. For GraphQL, deprecate fields with `@deprecated` and track field-level usage — the whole point of GraphQL is that you can retire a field once nobody selects it.
- **Per-tenant throttling:** API Gateway usage plans keyed by API key for partners; for first-party, a token-bucket in ElastiCache keyed by `orgId` (the implementation is in §11.2).

### Failure modes, security, cost, observability

| Concern | Answer |
|---|---|
| Cross-tenant leak | Repository-level enforcement + tests that specifically attempt cross-tenant access (these should be in the test suite as first-class cases, not an afterthought) |
| Noisy tenant | Per-tenant rate limits; consider separate consumer concurrency for the largest tenants |
| Expensive GraphQL query | Complexity limits + persisted queries + a per-request budget |
| Grant revoked but cached | Short TTL + explicit cache invalidation on revoke; document the window |
| Security | JWT validated at the gateway; scopes per operation; audit log of every dealer access to customer data (this is a trust feature, not just compliance) |
| Cost | API Gateway request cost dominates; cache what's safely cacheable; HTTP API for the first-party path if usage plans aren't needed |
| Observability | Per-tenant metrics (requests, errors, p99) as **low-cardinality dimensions only for top tenants**, tenant ID in log properties for everyone else (§4.11 Q92) |

### What changes at 10×

Shard the hottest tenants onto dedicated capacity (or even dedicated tables) — the "pool vs silo" multi-tenancy decision; introduce read replicas of derived stores per region; and consider per-tenant sub-accounts for the largest enterprise customers, which is a business decision as much as a technical one.

### Interviewer follow-ups

<details>
<summary>**"A dealer requests a machine they don't have a grant for. What happens, exactly?"**</summary>

The authorizer validates their token and puts `userId` and `dealerId` into the request context. The handler calls the repository with the dealer's identity; the repository looks up the grant for `(machineOrgId, dealerId)`, finds none, and returns nothing. The handler returns **404**. Nothing in the flow ever saw the machine's data. The key point is that the grant check is _before_ the read, in the data layer, not a filter applied to results afterwards — filtering after reading means the data was already in memory and one missing filter leaks it.

</details>

<details>
<summary>**"How do you test tenant isolation?"**</summary>

Explicit negative tests as first-class cases: for every endpoint, a test that authenticates as tenant A and requests tenant B's resource, asserting 404. I'd generate them from the route table so a new endpoint without an isolation test fails CI. That's the only approach that survives a team adding endpoints for two years.

</details>

<details>
<summary>**"Single table for all tenants, or a table per tenant?"**</summary>

Pooled (single table, tenant in the key) by default: far cheaper, simpler to operate, and a table per tenant hits account limits and makes schema changes a fleet operation. Siloed for a small number of customers with a contractual isolation requirement. The middle ground that's often right: pooled storage with **per-tenant IAM leading-key conditions**, which gets you enforced isolation without the operational cost of separate tables.

</details>

<details>
<summary>**"Why not just use AppSync for everything?"**</summary>

For the first-party app, I might. For the partner API, integrators generally want REST with stable versioned contracts, usage plans and simple documentation — and GraphQL's flexibility is a liability when you can't control the client, because any consumer can write an expensive query. Persisted queries fix that for _your_ app, but they're not a model for an open developer API.

</details>

<details>
<summary>**"The p99 is 800 ms and the requirement is 300. Where do you look?"**</summary>

Trace first (§4.11 Q87). My priors in order: an N+1 in a resolver or a loop doing sequential awaits (§6.3); a DynamoDB query that's actually scanning because a filter is doing the work an index should; authorizer invocations not being cached; and cold starts if p50 is fine and only p99 is bad. Each has a distinct signature in the trace, which is why tracing comes before guessing.

</details>

<details>
<summary>**"How do you handle a partner who's hammering the API?"**</summary>

Usage plan quota and rate limit on their API key, returning 429 with `Retry-After`. If it's abuse rather than enthusiasm, a WAF rate-based rule rejects earlier and cheaper. And I'd talk to them — a partner hammering an endpoint usually means the API doesn't give them what they need efficiently, and the fix is often a bulk endpoint rather than a limit.

</details>

---

## 5.6 Four lightning designs (10-minute versions)

> **Use these as warm-ups.** Each is a paragraph, a diagram and the two trade-offs that matter. If one comes up as a full question, expand using the §5.1 framework.

### A — Distributed rate limiter

A token bucket per key (user, tenant, API key) held in **ElastiCache/Redis**: each request atomically decrements a counter and reads the remaining allowance, with the bucket refilling based on elapsed time. The atomicity matters — a read-then-write under concurrency lets everyone through, so it has to be a Lua script or a single atomic command. Redis over DynamoDB because this is a very high-frequency, very short-lived counter and Redis is an order of magnitude cheaper per operation for that shape.

_Figure: A — Distributed rate limiter._

```mermaid
flowchart LR
  accTitle: A — Distributed rate limiter
  accDescr: Diagram of a — distributed rate limiter.
  R["Request"] --> L["Limiter middleware"]
  L -->|"EVAL token_bucket.lua<br/>key = tenant:route"| RD[("Redis / Valkey<br/>bucket state + TTL")]
  RD -->|allowed| H["Handler"]
  RD -->|denied| E["429 + Retry-After"]
```

**Trade-offs:** (1) **Accuracy vs latency** — a strictly global limiter needs every request to touch Redis, adding a network hop; a per-instance approximate limiter is faster and lets through up to N× the limit with N instances. For billing-relevant limits, take the hop; for abuse protection, approximate is fine. (2) **Fail-open vs fail-closed** — if Redis is down, do you reject everything or allow everything? I'd fail **open** for a general API (availability beats precision) and fail **closed** for anything protecting an expensive downstream. Say which and why; there's no universally right answer. Implementation in §11.2.

### B — Idempotent work-order API

`POST /work-orders` with an `Idempotency-Key` header. The handler claims the key with a conditional `PutItem` into a DynamoDB idempotency table (`attribute_not_exists(pk)`), storing a hash of the request body and status `IN_PROGRESS`. On success it stores the response and marks `COMPLETED`; a retry with the same key returns the stored response with the original status code; a retry with the same key but a _different_ body returns **422**, because that's a client bug, not a retry. TTL of 24 hours.

_Figure: B — Idempotent work-order API._

```mermaid
flowchart TD
  accTitle: B — Idempotent work-order API
  accDescr: Diagram of b — idempotent work-order api.
  P["POST /work-orders<br/>Idempotency-Key: abc"] --> C{"Conditional PutItem<br/>attribute_not_exists(pk)"}
  C -->|"claimed"| W["Do the work"] --> S["Store response<br/>status=COMPLETED"] --> R1["201 + body"]
  C -->|"exists, COMPLETED"| R2["Return STORED response<br/>same status code"]
  C -->|"exists, IN_PROGRESS"| R3["409 — retry shortly"]
  C -->|"exists, different body hash"| R4["422 — key reuse"]
```

**Trade-offs:** (1) the **IN_PROGRESS window** — you must decide whether a concurrent retry waits, 409s, or proceeds; 409 is simplest and correct. (2) The **key source** — client-generated is essential; a server-generated key makes every retry a new request and defeats the whole mechanism.

### C — Audit logging

Every mutating action emits an immutable audit event: who (principal), what (action + resource), when, from where (IP, user agent), and the before/after where it matters. Events go to **EventBridge** (so consumers are decoupled), then to two places — **Firehose → S3 with Object Lock** for the immutable legal record, and **OpenSearch** for the searchable operational view with a shorter retention. The audit write must not be in the request's critical path for latency, but it _must not be lost_, so it goes to a durable buffer synchronously rather than being fire-and-forget.

_Figure: C — Audit logging._

```mermaid
flowchart LR
  accTitle: C — Audit logging
  accDescr: Diagram of c — audit logging.
  API["Any mutating handler"] --> EB{{"EventBridge<br/>audit bus"}}
  EB --> FH["Firehose"] --> S3[("S3 + Object Lock<br/>WORM, years")]
  EB --> IDX["Lambda"] --> OS[("OpenSearch<br/>90 days, searchable")]
  S3 --> ATH["Athena<br/>investigations"]
```

**Trade-offs:** (1) **completeness vs latency** — truly synchronous audit writes add latency to every mutation; the compromise is a durable synchronous handoff (EventBridge `PutEvents`) with asynchronous indexing. (2) **What to record** — full before/after is ideal for investigations and a PII and storage problem; I'd record identifiers and changed field names always, and full values only for high-sensitivity entities. **My hook:** EY Risk.ai had an explicit regulatory audit-log requirement for every agent decision and tool call.

### D — Strangler-fig migration of a Java monolith to Node services

Put a **façade** (ALB or API Gateway) in front of the monolith so all traffic already flows through a routing layer with the monolith as the only target. Then move one bounded capability at a time: build the Node service, route a percentage of that path's traffic to it by weight, compare results, shift to 100%, delete the old code. Data is the hard part: the new service reads from the monolith's database initially (or via an API), and only once it owns the capability does it own the data — usually via CDC replicating the relevant tables out, then flipping the write path with a dual-write or a short freeze.

_Figure: D — Strangler-fig migration of a Java monolith to Node services._

```mermaid
flowchart LR
  accTitle: D — Strangler-fig migration of a Java monolith to Node services
  accDescr: Diagram of d — strangler-fig migration of a java monolith to node services.
  C["Clients"] --> F["Façade<br/>ALB / API Gateway"]
  F -->|"/orders/* — 100%"| M["Java monolith"]
  F -->|"/machines/* — 10% canary"| N["Node service"]
  F -->|"/machines/* — 90%"| M
  M --- DB[("Shared DB")]
  N -.->|"reads, then CDC, then owns"| DB
  N --> NDB[("New service DB")]
```

**Trade-offs:** (1) **Shared database is the compromise that makes it possible and the debt you must pay down** — two services on one schema means neither can change it freely, so it has to be explicitly temporary with a deadline. (2) **Speed vs risk** — strangling is slower than a rewrite and it is the approach that doesn't produce a two-year parallel-development disaster. **My hook:** ✅ Vkonnect EC2 → Lambda, endpoint by endpoint, zero downtime — this is your story, and the JD's "troubleshoot, debug and upgrade existing software systems" is asking for exactly it.

---

<!-- nav:start -->

---

[← Previous](./14-system-design-aws-centric-part-1.md) · [Folder index](./README.md) · [Next →](./16-node-js-deep-dive.md)

<!-- nav:end -->
