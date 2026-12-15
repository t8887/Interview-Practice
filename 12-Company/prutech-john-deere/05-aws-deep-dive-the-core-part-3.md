---
title: AWS deep dive — the core (continued 3)
description: 'Part 5 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (API Gateway (+ ALB, AppSync)…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 5/22
---

# AWS deep dive — the core (continued 3)

## 4.3 API Gateway (+ ALB, AppSync)

**Mental model**

- API Gateway is a **managed front door**: auth, throttling, validation, transformation and routing, so your compute doesn't do any of that.
- **Three flavours.** REST API = the full feature set, highest price. HTTP API = a cheaper, faster subset built later, missing some REST features. WebSocket API = bidirectional, for push.
- The **integration timeout is the hard wall** that shapes your architecture. Anything slower than it becomes an async pattern — you don't get to argue with it.
- **Authorizers run before your Lambda**, so an unauthenticated request never costs you an invocation. Cache them.
- **Throttling is layered**: account → stage → method → usage plan. The one that rejects first is the one that matters.

---

**Q23 🔴 REST API vs HTTP API — how do you choose?**
<details>
<summary>Answer</summary>

- **30-sec answer:** HTTP API by default for a new Lambda-backed JSON API: it's substantially cheaper, lower latency, and has native JWT authorizers and simpler CORS. I move to REST API when I need something it doesn't have — request/response mapping templates, request validation models, API keys with usage plans, WAF integration, caching, private APIs via VPC endpoints, or direct AWS service integrations beyond the basics.

| | REST API | HTTP API |
|---|---|---|
| Cost | Higher | Roughly 60–70% cheaper 📌 |
| Latency overhead | Higher | Lower |
| Authorizers | Lambda (token/request), Cognito, IAM | **JWT (native)**, Lambda, IAM |
| Request validation | ✅ models + validators | ❌ do it in code |
| Mapping templates (VTL) | ✅ | ❌ |
| API keys / usage plans | ✅ | ❌ 📌 |
| WAF | ✅ | ❌ 📌 |
| Caching | ✅ | ❌ |
| Private (VPC endpoint) | ✅ | ❌ 📌 |
| Direct service integrations | ✅ (many) | ✅ (subset) |
| Timeout | 29 s default, **raisable** 📌 | 30 s max 📌 |

- **Deep dive:** The decision usually turns on **WAF and API keys**, which is the pair that most often forces REST. If you're building a public partner-facing API where you meter per-customer usage — a plausible shape for a machine-data developer API — you want usage plans, and that means REST. If it's an internal service behind Cognito, HTTP API. The cost difference is real at volume: at telemetry rates it is not a rounding error.
- **Likely follow-ups:**
  - _"When would you use an ALB instead?"_ — Q29.
  - _"Can you migrate between them?"_ — Not in place. They're different resources with different config models, so treat the choice as semi-permanent.
- **Trap / red flag:** Saying "HTTP API is just the new version of REST API." It's a different product with a deliberately smaller feature set; the naming is unfortunate.
- **My hook:** Vkonnect — API Gateway with custom JWT authorizers in front of migrated Express routes.

</details>

**Q24 🔴 What's the API Gateway timeout, and what do you do when work takes longer?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Classically **29 seconds** for REST and HTTP APIs, and for a long time it was a hard ceiling. 📌 **Verify:** AWS later allowed the REST API integration timeout to be _raised_ beyond 29 s for regional APIs via a quota increase; HTTP APIs remain capped at 30 s. Either way, I don't design synchronous request/response around slow work — I treat anything over a couple of seconds as a candidate for an async pattern.
- **Deep dive:** The pattern I use is **accept-and-poll**: the API validates the request, writes a job record with status `PENDING`, puts a message on a queue or starts a Step Functions execution, and returns **`202 Accepted`** with a `Location` header pointing at a status resource. The client polls `GET /jobs/{id}` — or, if the UX needs push, I use a **WebSocket API** or AppSync subscriptions to notify on completion. A refinement worth mentioning is **storage-first**: have API Gateway write directly to SQS or DynamoDB via a service integration with no Lambda in the path, so an ingestion endpoint can't lose data to a Lambda throttle or a code bug — the request is durable before any of my code runs. For a telemetry ingest endpoint that's the design I'd argue for.
- **Likely follow-ups:**
  - _"What does the client see if the backend exceeds the timeout?"_ — **504 Gateway Timeout**. Compare with 502, which means the integration returned something malformed (§4.16 D4).
  - _"How does the client know the job finished?"_ — Polling with a sensible interval and a cap, or WebSocket/AppSync push, or a webhook.
  - _"What about Lambda's 15 minutes?"_ — Different limit, same conclusion: past it, use Step Functions or Fargate.
- **Trap / red flag:** Quoting "29 seconds, it's a hard limit, nothing can be done" as though it were still 2020 — and equally, claiming you can raise it without flagging that it's regional-REST-only and quota-gated. 📌
- **My hook:** UTEC data-sync tooling — a full re-index is minutes-to-hours of work; it has to be a job you kick off and track, never a synchronous request.

</details>

**Q25 🔴 Compare the authorizer options.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Four. **IAM/SigV4** — the caller signs with AWS credentials; ideal for service-to-service and internal tooling, no token handling at all. **Cognito authorizer** (REST) / **JWT authorizer** (HTTP API) — API Gateway validates the JWT signature, issuer, expiry and scopes for me, zero code. **Lambda authorizer** — my own function returns an IAM policy; use it when authorization needs a lookup (tenant membership, feature flags, a non-Cognito IdP). **None** — public endpoints, which then need throttling and WAF to stay safe.
- **Deep dive:** Lambda authorizers come in two shapes: **token** (just the `Authorization` header, cacheable by token value) and **request** (headers, query string, path, context — cacheable by whichever of those you nominate). Caching is the thing people miss: without it you invoke the authorizer on _every_ request, doubling invocations and adding latency; with a TTL of a few minutes you cut that enormously. The trade-off is revocation latency — a user removed from a tenant stays authorized until the cache expires. My rule: **cache the authorizer, keep the TTL short (5 minutes or less), and never cache a policy that's scoped so broadly it would matter.** Also: the policy your authorizer returns is cached against the resource ARN, so returning a wildcard resource ARN caches one decision across all methods — convenient, and occasionally exactly the bug you didn't want.
- **Likely follow-ups:**
  - _"Where do you do tenant authorization?"_ — Coarse checks in the authorizer (is this token valid, which tenant), fine-grained object-level checks in the handler. BOLA cannot be delegated to the front door.
  - _"How do you pass user info to the Lambda?"_ — The authorizer's `context` object arrives in the request event; that's where I put the tenant ID and role so the handler doesn't re-parse the token.
- **Trap / red flag:** Doing JWT validation inside every handler when the platform will do it for free — you pay for the invocation and you'll implement it inconsistently across 40 functions.
- **My hook:** Vkonnect — custom authorizers for JWT validation, exactly this pattern.

</details>

**Q26 🟠 How does throttling work, and how would you protect a downstream system?**
<details>
<summary>Answer</summary>

- **30-sec answer:** API Gateway throttles with a **token bucket** — a steady rate plus a burst allowance — applied at several levels: an account-level default per region, per-stage, per-method, and per-client through **usage plans and API keys**. When the bucket is empty the caller gets **`429 Too Many Requests`**. Behind it, I also use **reserved concurrency** on the Lambda so a flood can't consume the whole account's concurrency, and for anything write-heavy I put **SQS between the API and the work** so a spike becomes a queue depth instead of a wave of failures.
- **Deep dive:** The layered picture is worth drawing: API Gateway throttle → Lambda concurrency → downstream (DynamoDB capacity, RDS connections, OpenSearch bulk queue). Each layer needs a limit, or the layer with the least headroom becomes the failure point and it's usually the database. Usage plans are how you do per-partner quotas — a daily quota plus a rate — which is exactly what a public developer API needs. For genuinely abusive traffic, WAF rate-based rules act earlier and cheaper than API Gateway throttling because they reject before the request enters the API.
- **Likely follow-ups:**
  - _"429 vs 503?"_ — 429 says "you're over your limit, back off"; include `Retry-After`. 503 says the service is unavailable. Returning the right one changes client behaviour.
  - _"How does a good client respond to 429?"_ — Exponential backoff with jitter (§4.14), not an immediate retry loop.
- **Trap / red flag:** Only throttling at the edge and leaving the database unprotected. The edge limit is sized for your API; the database limit is sized for the database.
- **My hook:** UTEC — throttling and rate limiting were part of the VAPT remediation, and reserved concurrency protected the OpenSearch cluster from indexing bursts.

</details>

**Q27 🟠 Request validation and direct service integrations — why bother?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Both remove Lambda from paths where it adds nothing. **Request validation** on a REST API rejects a malformed body against a JSON Schema model before any invocation — you don't pay for it and you don't write the same validation in 40 handlers. **Direct service integrations** let API Gateway write straight to SQS, DynamoDB, Kinesis or Step Functions with no Lambda at all — less latency, less cost, fewer failure modes.
- **Deep dive:** The strongest case is a high-volume ingest endpoint: `POST /telemetry` → API Gateway → SQS, with a mapping template building the `SendMessage` request. No cold start, no Lambda concurrency limit, no code to fail. The request is durable the moment API Gateway accepts it, and every bit of processing is downstream where it can be retried. The costs: VTL mapping templates are awkward to write and worse to test, and error handling is less expressive. So I use direct integrations for **simple, high-volume, well-specified** paths and Lambda for anything with real logic. I'd still keep schema validation at the edge and do business validation in the consumer.
- **Likely follow-ups:**
  - _"How do you test a mapping template?"_ — API Gateway's test invoke, plus contract tests against a deployed stage. It's genuinely harder to test than code — that's the honest trade-off.
  - _"Validation at the edge _and_ in the handler?"_ — Yes. The edge stops garbage cheaply; the handler owns correctness and can't assume it's only ever called through the gateway.
- **Trap / red flag:** Claiming edge validation replaces application validation. It doesn't — never trust the front door as your only check.
- **My hook:** No direct story → bridge: _"My APIs validate with zod in the handler. For a high-volume ingest endpoint I'd push the schema check to the gateway and go storage-first into SQS."_

</details>

**Q28 🟠 CORS keeps failing. Walk me through it.**
<details>
<summary>Answer</summary>

- **30-sec answer:** CORS is a _browser_ rule, not a server one — it's enforced by the browser based on response headers. The two things that go wrong: the **preflight `OPTIONS`** request isn't handled or doesn't return the right `Access-Control-Allow-*` headers, and **error responses** (4xx/5xx from the gateway itself, before your integration) don't carry CORS headers, so the browser reports a CORS error when the real problem is a 500.
- **Deep dive:** On HTTP APIs CORS is a config block and it's reliable. On REST APIs, "Enable CORS" generates a mock `OPTIONS` integration plus response headers, but **gateway responses** — `DEFAULT_4XX`, `DEFAULT_5XX`, `UNAUTHORIZED` — need CORS headers configured separately, or every auth failure looks like a CORS failure to the frontend team. The other classic: using `Access-Control-Allow-Origin: *` together with credentials, which the browser refuses — with credentials you must echo a specific origin, and then you must validate that origin against an allow-list server-side rather than reflecting whatever was sent.
- **Likely follow-ups:**
  - _"Why did it work in Postman?"_ — Postman isn't a browser and doesn't enforce CORS. That question is a filter for whether you understand _where_ the rule lives.
  - _"What triggers a preflight?"_ — Non-simple methods or headers — e.g. `Authorization`, a JSON content type with a custom header. Cache it with `Access-Control-Max-Age`.
- **Trap / red flag:** "I fixed CORS by allowing `*`." On an authenticated API that's a security finding, and with credentials it doesn't even work.
- **My hook:** UTEC VAPT — CORS configuration was explicitly part of the hardening: tightened from permissive to an allow-list.

</details>

**Q29 🟠 API Gateway vs ALB vs Lambda function URLs — and where does AppSync fit?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **API Gateway** when I want the managed front-door features — auth, throttling, usage plans, validation, stages. **ALB** when I'm already running containers, want per-request pricing that's cheaper at very high volume, or need path/host routing across a mix of ECS services and Lambdas; it gives you almost none of the API-management features. **Lambda function URLs** for a single function with a simple HTTPS endpoint — internal tooling, a webhook receiver — where I don't want an API product in front of it; note they support **response streaming**, which API Gateway doesn't. **AppSync** when the client wants GraphQL and especially when it wants **subscriptions** — managed WebSocket push without me running a connection registry.

| | API Gateway | ALB | Function URL | AppSync |
|---|---|---|---|---|
| Auth built in | ✅ rich | ⚠️ OIDC/Cognito only | ⚠️ IAM or none | ✅ Cognito/IAM/OIDC/Lambda |
| Throttling / quotas | ✅ | ❌ | ❌ (reserved concurrency only) | ✅ |
| Cost shape | Per request, higher | Hourly + LCU, cheaper at scale | Cheapest (just Lambda) | Per request + per subscription-minute |
| Streaming response | ❌ 📌 | ✅ | ✅ | n/a |
| Best for | Public/partner APIs | Container fleets, very high volume | Internal/simple | GraphQL + realtime |

- **Deep dive:** For a fleet dashboard needing live updates, the two real options are API Gateway **WebSocket** APIs (you manage connection IDs in DynamoDB and push with `PostToConnection`) or **AppSync subscriptions** (managed, and the subscription filters live in the schema). AppSync is less code; WebSocket APIs give more control and you're not adopting GraphQL just for push. §5.2 uses this decision.
- **Likely follow-ups:** _"Why is ALB cheaper at high volume?"_ — LCU-based pricing amortises better than per-million-request pricing once you're at sustained high throughput. 📌 Verify with the calculator before quoting a crossover.
- **Trap / red flag:** Recommending function URLs for a public API. No throttling, no usage plans, no WAF (📌 verify) — it's not an API front door.
- **My hook:** P&G Olay — Shopify's GraphQL API, so you have real GraphQL client-side experience to reference when AppSync comes up (§6.7).

</details>

**Q30 🟢 Stages, canary releases and custom domains — how do you ship an API change safely?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A **stage** is a deployment of the API (`dev`, `prod`) with its own variables, throttling and logging. A **custom domain** with base-path mappings decouples the URL clients use from the stage, so I can re-point without clients changing anything. For a risky change I use a **canary deployment on the stage**: a percentage of traffic goes to the new deployment with its own stage variables and its own CloudWatch metrics, and I promote or roll back based on those metrics.
- **Deep dive:** Canary at the API Gateway layer and weighted aliases at the Lambda layer (Q17) solve the same problem at different levels; I'd pick one, because running both makes attribution of a bad metric ambiguous. For breaking changes I prefer **versioning in the path** (`/v1`, `/v2`) with both live and a deprecation window, over trying to make one endpoint serve both shapes. Stage variables can point an integration at a Lambda alias, which is a neat way to tie the two together.
- **Likely follow-ups:** _"How do you deprecate a version?"_ — Announce, instrument per-version usage so you know who's left, throttle it down, then remove. OWASP calls the failure here "improper inventory management" — old versions that nobody owns.
- **Trap / red flag:** Having no plan for old clients. A public machine-data API has integrators who will not migrate on your schedule.
- **My hook:** iProgrammer CI/CD — the post-deploy Postman collection is effectively an automated contract check across the API surface after every deploy, which is the gate that makes canaries meaningful.

</details>

**Snippet — API Gateway (HTTP API) + Lambda + DynamoDB + SQS with DLQ, in CDK:**

```ts
import { Duration, Stack, StackProps, RemovalPolicy } from 'aws-cdk-lib';
import { HttpApi, HttpMethod } from 'aws-cdk-lib/aws-apigatewayv2';
import { HttpLambdaIntegration } from 'aws-cdk-lib/aws-apigatewayv2-integrations';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Runtime, Architecture } from 'aws-cdk-lib/aws-lambda';
import { SqsEventSource } from 'aws-cdk-lib/aws-lambda-event-sources';
import { Queue } from 'aws-cdk-lib/aws-sqs';
import { Table, AttributeType, BillingMode } from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class IngestStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const table = new Table(this, 'Readings', {
      partitionKey: { name: 'pk', type: AttributeType.STRING },
      sortKey: { name: 'sk', type: AttributeType.STRING },
      billingMode: BillingMode.PAY_PER_REQUEST,
      pointInTimeRecovery: true,
      removalPolicy: RemovalPolicy.RETAIN, // never let a stack delete take the data
    });

    const dlq = new Queue(this, 'IngestDlq', { retentionPeriod: Duration.days(14) });

    const queue = new Queue(this, 'IngestQueue', {
      // Rule of thumb: visibility timeout >= 6x the consumer's timeout.
      visibilityTimeout: Duration.seconds(180),
      deadLetterQueue: { queue: dlq, maxReceiveCount: 5 },
    });

    const common = {
      runtime: Runtime.NODEJS_22_X,        // 📌 verify current runtimes
      architecture: Architecture.ARM_64,   // Graviton: better price/perf for Node
      bundling: { minify: true, sourceMap: true },
      timeout: Duration.seconds(30),
    };

    const api = new HttpApi(this, 'TelemetryApi');

    const enqueue = new NodejsFunction(this, 'EnqueueFn', {
      ...common,
      entry: 'src/handlers/enqueue.ts',
      environment: { QUEUE_URL: queue.queueUrl },
    });
    queue.grantSendMessages(enqueue);

    api.addRoutes({
      path: '/telemetry',
      methods: [HttpMethod.POST],
      integration: new HttpLambdaIntegration('EnqueueIntegration', enqueue),
    });

    const consumer = new NodejsFunction(this, 'ConsumerFn', {
      ...common,
      entry: 'src/handlers/consume.ts',
      environment: { TABLE_NAME: table.tableName },
      reservedConcurrentExecutions: 50, // protect the downstream, not just the account
    });
    table.grantWriteData(consumer);

    consumer.addEventSource(new SqsEventSource(queue, {
      batchSize: 10,
      maxBatchingWindow: Duration.seconds(5),
      reportBatchItemFailures: true, // pairs with the handler in §4.2
    }));
  }
}
```

**Gotchas & old-vs-current — API Gateway**

| Interviewers still say | Current reality |
|---|---|
| "29 seconds is a hard limit" | 📌 **Verify** — raisable for **regional REST** APIs via quota increase; HTTP APIs still capped ~30 s |
| "Use REST APIs, they're the standard" | HTTP APIs are cheaper and faster for most Lambda-backed JSON APIs; choose on features, not familiarity |
| "Enable CORS and you're done" | Gateway responses (4xx/5xx) need CORS headers configured separately on REST APIs |
| "API Gateway has a 10 MB payload limit" | REST API payload ~10 MB 📌; for anything larger use **presigned S3 URLs**, never the API |

---

<!-- nav:start -->

---

[← Previous](./04-aws-deep-dive-the-core-part-2.md) · [Folder index](./README.md) · [Next →](./06-aws-deep-dive-the-core-part-4.md)

<!-- nav:end -->
