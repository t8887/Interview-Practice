---
title: AWS deep dive — the core (continued 7)
description: 'Part 9 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (Containers on AWS…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 9/22
---

# AWS deep dive — the core (continued 7)

## 4.8 Containers on AWS

**Mental model**

- **ECS is AWS's own orchestrator**: a control plane you don't run, with a small vocabulary — cluster, task definition, task, service. **EKS is managed Kubernetes**: much more power, much more to operate.
- **Fargate vs EC2 is about who owns the host.** Fargate: no instances, pay per task's vCPU/memory, no patching. EC2 launch type: you own capacity, you get cheaper compute and GPU/special instance types.
- **`awsvpc` networking gives every task its own ENI and security group** — that's the isolation model, and it's also what limits task density on EC2.
- **Two roles, always** (Q4): task role for your code, execution role for the agent.
- **Scale on the right signal.** For a queue consumer, that's backlog per task, not CPU.

---

**Q68 🔴 When do you choose Fargate over Lambda?**
<details>
<summary>Answer</summary>

- **30-sec answer:** When the workload breaks one of Lambda's assumptions. Specifically: it runs **longer than 15 minutes**; it needs **sustained high utilisation** where per-request pricing stops being cheap; it's a **long-lived process** (a WebSocket server, a consumer that holds state); it has a **heavy runtime or large dependencies** that make cold starts unacceptable; or it's an **existing container** and rewriting it as handlers isn't worth the effort. Otherwise I default to Lambda, because there's less to operate.
- **Deep dive:** The cost crossover is the interesting part: Lambda is priced per GB-second with no idle charge, so it's cheapest for spiky, low-duty-cycle work and gets progressively worse as utilisation approaches 100%. Fargate charges for the task whether it's busy or not, so it wins for steady load. There's no single crossover number to quote — it depends on memory, duration and traffic shape — and saying _"I'd model it with the actual traffic curve"_ is the right answer. The non-cost factors often decide it anyway: Lambda's 15-minute ceiling, the 10 GB memory ceiling, and the fact that a container gives you a normal process with a normal lifecycle, which is much easier for things like a streaming transform that wants to keep a buffer.
- **Likely follow-ups:**
  - _"Fargate vs EC2 launch type?"_ — Fargate unless you need specific instance types, GPUs, very high task density, or Spot economics at scale beyond what Fargate Spot gives you.
  - _"Fargate Spot?"_ — Up to ~70% cheaper 📌 but tasks can be reclaimed with a 2-minute warning, so use it for interruptible work with graceful shutdown handling (Q72).
- **Trap / red flag:** "Fargate is serverless so it's the same as Lambda." You still own the container, the scaling policy, health checks and graceful shutdown.
- **My hook:** ❌ Gap — use the §3.4 bridge and mention lab (a). The _reasoning_ here is fully defensible even without the hands-on.

</details>

**Q69 🔴 Walk me through deploying a Node API on ECS Fargate.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Build a multi-stage image and push it to **ECR** with an immutable tag. Write a **task definition**: the image, CPU/memory, the **task role** and **execution role**, port mappings, log configuration, environment variables, and secrets injected from Secrets Manager or SSM by ARN. Create a **service** in the cluster with a desired count, `awsvpc` networking in private subnets, and registration with an **ALB target group**. The ALB health check decides whether a task gets traffic; the service's deployment configuration decides how a new version rolls out.
- **Deep dive:** The details that separate a working deploy from a reliable one: (1) **Health checks** — the ALB target group health check must hit a real endpoint that reflects readiness (dependencies reachable), and the grace period must be longer than your app's startup or the service will kill tasks it just started, in a loop (§4.16 D6). (2) **Deployment circuit breaker** — enable it, so a rollout that can't get tasks healthy rolls back automatically instead of churning. (3) **Secrets** — reference them in the task definition's `secrets` block so they're injected as environment variables at start; the _execution_ role needs the read permission. (4) **Logging** — `awslogs` driver to CloudWatch by default, or FireLens/Fluent Bit when you need to route elsewhere or filter. (5) **Service Connect** (or Cloud Map) for service-to-service discovery instead of hard-coding internal ALBs.
- **Likely follow-ups:**
  - _"Rolling vs blue/green?"_ — Rolling (with `minimumHealthyPercent`/`maximumPercent`) is built in and fine for most services. **Blue/green via CodeDeploy** gives you a full parallel target group, a test listener and instant rollback — worth it for high-risk or customer-facing services.
  - _"How do you scale it?"_ — Q70.
- **Trap / red flag:** Putting secrets in the task definition's plain `environment` block. They're then visible in the task definition JSON to anyone with `ecs:DescribeTaskDefinition`.
- **My hook:** ❌ Gap — bridge, and lab (a) in §4.17 turns this from a recitation into an experience.

</details>

**Q70 🟠 How do you auto-scale an ECS service?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Application Auto Scaling with a **target-tracking** policy is the default: pick a metric, pick a target value, and it adjusts the desired count to hold the metric there. For a web service that's usually `ECSServiceAverageCPUUtilization` or the ALB's `RequestCountPerTarget`. For a **queue consumer**, CPU is the wrong signal — a task waiting on I/O looks idle — so I use **backlog per task**: a custom metric of `ApproximateNumberOfMessagesVisible ÷ runningTaskCount`, with a target of however many messages one task should have outstanding.
- **Deep dive:** `RequestCountPerTarget` is often better than CPU even for web services, because it scales on the thing the user experiences rather than on a proxy for it. Details that matter: **scale-out fast, scale-in slow** (asymmetric cooldowns), because the cost of being slow to scale out is an outage and the cost of being slow to scale in is a few cents; set a **minimum capacity above 1** and spread across AZs; and remember Fargate task startup is tens of seconds to a minute, so target tracking cannot absorb an instantaneous spike — that's what a queue is for. **Scheduled scaling** on top of target tracking handles known patterns (a fleet that wakes up at dawn).
- **Likely follow-ups:** _"Why not just over-provision?"_ — Cost, and it doesn't actually help with an unexpected spike; you've just moved the cliff.
- **Trap / red flag:** Scaling a queue consumer on CPU. It's the standard wrong answer.
- **My hook:** Conceptual bridge from Lambda: _"Lambda gave me this for free — concurrency scales with the queue. On ECS you have to say out loud what Lambda decides implicitly, and backlog-per-task is that statement."_ That's a genuinely good framing and it turns a gap into insight.

</details>

**Q71 🟠 Task role vs execution role, and how do secrets get in?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Covered in Q4 and it's worth being crisp: the **task role** is the application's identity — the SDK inside your container picks it up from the container credentials endpoint, and it should have only the permissions your code needs. The **task execution role** is the ECS agent's identity for setup work: pull the image from ECR, fetch the values referenced in the `secrets` block, and create the log stream. Secrets are injected by the agent at task start using the execution role, so they appear as ordinary environment variables to your process without ever being in the task definition in plaintext.
- **Deep dive:** The implication for secret rotation: injected secrets are read **once at task start**, so a rotated secret doesn't reach running tasks — you either restart the service or read the secret at runtime with the task role instead. That trade-off (simple injection vs rotation-aware runtime fetch) is worth naming. Also: the **container credentials endpoint** is `169.254.170.2/…` with a relative URI in an environment variable — knowing that is how you debug "the SDK can't find credentials in my container", and it's also why you should block that address from anything that proxies user-supplied URLs (SSRF).
- **Likely follow-ups:** _"Why is EC2's instance profile not enough?"_ — Everything on the instance shares it; task roles give per-task least privilege.
- **Trap / red flag:** Granting the execution role your application's DynamoDB permissions "to make it work". Now the agent can read your data.
- **My hook:** Lambda parallel — one execution role per function at UTEC is the same least-privilege instinct.

</details>

**Q72 🟠 Graceful shutdown in a Node container — why does it matter and how do you do it?**
<details>
<summary>Answer</summary>

- **30-sec answer:** When ECS stops a task — a deploy, a scale-in, a Spot reclaim — it sends **SIGTERM**, waits `stopTimeout` (30 s by default, up to 120 📌), then **SIGKILL**. If my process ignores SIGTERM, in-flight requests are cut mid-response. The correct behaviour: stop accepting new connections, finish in-flight work, close database and queue connections, then exit. In parallel the ALB deregisters the target and waits for **connection draining** (deregistration delay) so no new requests arrive.
- **Deep dive:** Two Node-specific traps. First, **PID 1**: if your Dockerfile uses shell form (`CMD npm start`), your process runs under a shell that may not forward signals, so SIGTERM never reaches Node — use exec form (`CMD ["node", "dist/server.js"]`) and/or `--init` / tini. This is the single most common reason "my graceful shutdown handler never runs". Second, **ordering**: the readiness signal must fail _before_ the server stops accepting, so the load balancer stops sending traffic while you can still serve what's in flight; otherwise you get a window of connection resets. For a **queue consumer** the equivalent is: stop polling for new messages, finish the current batch, and let the visibility timeout return anything you didn't finish.
- **Likely follow-ups:** _"How long should the drain be?"_ — Longer than your p99 request duration, shorter than your patience during a deploy. And the ALB deregistration delay and the ECS `stopTimeout` need to be consistent with each other.
- **Trap / red flag:** `process.on('SIGTERM', () => process.exit(0))`. That's not graceful, that's just polite.
- **My hook:** Node depth transfers directly here — §6.5 covers the same handler. This is a question where your Node strength can cover a containers gap.

</details>

**Q73 🟠 ECR: what makes an image pipeline production-grade?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Immutable tags** so a tag can never be re-pointed at different bytes — this is what makes "deploy the same artifact to every environment" actually true. **Scan on push** (basic or enhanced, which uses Inspector) with a pipeline gate on critical findings. **Lifecycle policies** to expire untagged and old images, because an ECR repo left alone becomes a surprising storage bill. And a **VPC endpoint** for ECR if tasks run in private subnets without NAT — remembering you need the ECR API endpoint, the ECR DKR endpoint _and_ S3 (gateway), since layers come from S3.
- **Deep dive:** That last point is a great one to offer unprompted — it's the reason "my Fargate task can't pull its image" in a private subnet, and knowing it requires having actually hit it or read carefully. On tagging: tag with the **git SHA**, not `latest`; `latest` in a task definition means you can't tell what's running and rollbacks are ambiguous.
- **Likely follow-ups:** _"How do you handle base image CVEs?"_ — Rebuild on a schedule, not just on code change, so base-image patches land; enhanced scanning gives you continuous re-scanning of already-pushed images.
- **Trap / red flag:** Deploying `:latest`.
- **My hook:** iProgrammer/Reapmind CI/CD — you can speak credibly about pipeline gates even without ECR specifically.

</details>

**Q74 🟢 When does EKS beat ECS?**
<details>
<summary>Answer</summary>

- **30-sec answer:** When you need the Kubernetes **ecosystem** or **portability**: Helm charts and operators for off-the-shelf software, a service mesh, GitOps with Argo/Flux, a team that already knows Kubernetes, or a genuine multi-cloud/on-prem requirement. ECS wins when the workload is straightforward AWS-native services and you'd rather not own a control plane's worth of complexity — it has fewer concepts, deeper native IAM integration, and no cluster upgrades to plan.
- **Deep dive:** The cost that people under-weight with EKS is **operational**: version upgrades on a cadence, add-on compatibility (CNI, CoreDNS, kube-proxy), node group lifecycle, and the fact that you now need someone who knows Kubernetes on call. Against that: **Karpenter** for fast, cost-aware node provisioning, **IRSA/Pod Identity** for pod-level IAM, and the **AWS Load Balancer Controller** for ALB/NLB from Ingress resources are genuinely excellent. My honest position for a team of this shape: **ECS Fargate unless there's a specific Kubernetes reason** — and "the industry uses Kubernetes" is not a specific reason.
- **Likely follow-ups:** _"Have you run EKS?"_ — No. Say so, then show you know what operating it involves; that's more credible than a half-remembered `kubectl` anecdote.
- **Trap / red flag:** Recommending EKS by default. At a senior level, choosing the simpler thing _and being able to justify it_ is the stronger signal.
- **My hook:** ❌ Gap — §9.2 gets you to a defensible floor on the Kubernetes concepts themselves.

</details>

**Q75 🟢 Blue/green and canary on ECS.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Rolling** is the default: ECS replaces tasks gradually within `minimumHealthyPercent`/`maximumPercent` bounds, and with the **deployment circuit breaker** enabled it auto-rolls-back if tasks won't stabilise. **Blue/green via CodeDeploy** runs the new version in a second target group with its own test listener, lets you run validation hooks against it before shifting production traffic, then shifts all-at-once, linearly or as a canary — with instant rollback by moving the listener back.
- **Deep dive:** The thing that makes either meaningful is the **rollback trigger**: a CloudWatch alarm on error rate or latency wired into the deployment, so the decision is automatic and fast rather than a human noticing. Without it you have a slower deploy, not a safer one. CodeDeploy's lifecycle hooks (`BeforeAllowTraffic`, `AfterAllowTraffic`) are where smoke tests go — which is precisely your iProgrammer Postman story, mechanised (§4.13).
- **Likely follow-ups:** _"Database changes during blue/green?"_ — Both versions are live simultaneously, so expand/contract (Q64) is mandatory.
- **Trap / red flag:** Blue/green with a breaking schema change.
- **My hook:** iProgrammer — post-deploy Postman collection emailed as sign-off. Say explicitly: _"that was a manual-ish gate; the AWS-native version is a CodeDeploy lifecycle hook with an alarm-driven rollback."_

</details>

---

## 4.9 OpenSearch Service

> 🎯 **This block is your strongest AWS territory and it overlaps directly with Deere's published stack. Spend real time here and make sure you can tell the UTEC story in 90 seconds and in 5 minutes.**

**Mental model**

- OpenSearch is an **inverted index**, not a database. It's a _derived_ read model — fast, flexible, and never the source of truth.
- An index is split into **shards**; a shard is a Lucene index and it's the unit of parallelism, recovery and imbalance. Shard sizing is the single biggest operational decision.
- **Near real time means ~1 second**, because documents become searchable at the next **refresh**, not at write.
- **Mappings are a schema and they're mostly immutable.** You change them by **reindexing behind an alias**.
- **Bulk everything.** Per-document indexing is how you melt a cluster.

---

**Q76 🔴 How do you keep OpenSearch in sync with the source of truth?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Change data capture**, never dual writes. The database is the source of truth; every change emits an event — DynamoDB Streams, or in my case a change feed out of MySQL — and a consumer translates it into a bulk index or delete operation keyed by the entity's ID. Because the document ID is deterministic, the pipeline is idempotent: a replay overwrites rather than duplicating. And because it's a pipeline rather than a synchronous dual write, a temporary OpenSearch outage means a backlog, not permanent divergence.
- **Deep dive:** The three options and why CDC wins:

| Approach | How | Why not / why yes |
|---|---|---|
| **Dual writes** | App writes DB and OpenSearch in the same request | ❌ A partial failure diverges permanently with no repair path, and it couples request latency to the cluster's health |
| **Periodic full reindex** | Cron job rebuilds the index | ⚠️ Simple and a good _backstop_, but stale between runs and expensive at scale |
| **CDC** | Stream of changes → consumer → bulk index | ✅ One source of truth, replayable, backpressure-tolerant |

  What makes it production-grade is the tooling around it — and this is the part I actually built: a **full migration** job for the initial load, an **incremental sync** for normal operation, and a **targeted re-index by entity ID** for when one record drifts and you need to repair it without rebuilding everything. That last one is what you want at 2 a.m. Plus **versioning**: carry the source record's version or updated-at and use OpenSearch's external version type so an out-of-order retry can't overwrite newer data with older.

- **Likely follow-ups:**
  - _"What's the lag?"_ — Change capture + queue + consumer + the 1-second refresh. Seconds in normal operation. Say the number honestly; "real time" is a claim you'll be asked to defend.
  - _"How do you know it's in sync?"_ — Compare counts and checksums per partition on a schedule, and alarm on divergence. Plus `IteratorAge`/queue age for freshness.
  - _"What if a document fails to index?"_ — The bulk API returns **per-item** errors and a `200` overall; you must inspect `response.errors` and each item's status. Not doing this is the classic silent data-loss bug.
- **Trap / red flag:** Treating a `200` from the bulk API as success. Partial failures are the normal case.
- **My hook:** 🎯 **UTEC.** MySQL → SQS → Lambda → OpenSearch, with custom analyzers, multi-field search with boosting, faceted filtering, edge n-gram autocomplete and cursor pagination. ~2 s → ~200 ms (and ~5 s → ~50 ms on the search path per your own notes — `[reconcile which number you quote and use one consistently]`). Plus the migrate/sync/re-index tooling and the change-watching Lambda.

</details>

**Q77 🔴 How do you reindex with zero downtime?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Aliases.** The application never talks to a concrete index; it talks to an alias like `machines`. To change a mapping I create `machines_v2` with the new mapping, run the **Reindex API** from v1 to v2 (or replay from the source), catch up the changes that happened during the reindex, then **atomically swap the alias** in a single request that removes v1 and adds v2. Rollback is the same operation in reverse, and v1 stays around until I'm confident.
- **Deep dive:** The subtlety is the **catch-up window**: reindexing a large index takes time, and writes continue during it. Two ways to handle it — keep the CDC consumer dual-writing to both indices during the migration (the alias for writes points at both, or the consumer writes to both explicitly), or record a watermark and replay changes since that point after the bulk reindex finishes. Either way, the deterministic document ID makes the replay safe. Other details: turn `refresh_interval` to `-1` and `number_of_replicas` to `0` during a bulk load then restore them (much faster), and use the reindex API's `slices` for parallelism.
- **Likely follow-ups:**
  - _"Why can't you just change the mapping?"_ — Most field mappings are immutable once data is indexed; you can add new fields, but not change a field's type or analyzer. That's the whole reason this dance exists.
  - _"How do you test the new mapping?"_ — Point a read alias at v2 in a staging environment, or query v2 directly and diff results against v1 before swapping.
- **Trap / red flag:** Having the application reference index names directly. Then every mapping change is a deploy and there's no clean rollback.
- **My hook:** ✅ Direct — this is exactly the operational layer you built at UTEC. `[Confirm you used aliases; if you didn't, say what you did and that aliases are what you'd do now — that's still a strong answer.]`

</details>

**Q78 🟠 Shards and replicas — how do you size them?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Target shards in the **10–50 GB** range, with a bias toward the smaller end for search-heavy workloads 📌. Primary shard count is fixed at index creation (you change it by reindexing), so estimate total index size at your retention horizon and divide. Replicas are changeable any time and each one is a full copy: one replica doubles storage and gives you read throughput plus the ability to survive a node loss. Zero replicas on a production index means data loss when a node dies.
- **Deep dive:** The two failure modes at the extremes. **Too many small shards** ("oversharding") is the more common one: every shard has fixed memory and file-handle overhead on the cluster, and a query fans out to every shard, so thousands of tiny shards makes the cluster slow and the master node unhappy. **Too few huge shards** means poor parallelism, painful recovery times and an inability to rebalance. For time-series data the answer is **time-based indices** (`telemetry-2026-09`) with **Index State Management** rolling them over by size or age and moving old ones to warm/cold storage or deleting them — so shard count stays bounded and deleting old data is dropping an index rather than a mass delete-by-query, which is enormously cheaper.
- **Likely follow-ups:**
  - _"Cluster is yellow — what does that mean?"_ — Replicas unassigned (primaries all fine). Red means a primary is unassigned: data is unavailable. Yellow on a single-node cluster is normal and expected.
  - _"How many data nodes?"_ — Driven by storage and by heap; dedicated master nodes (3, for quorum) once the cluster is non-trivial.
- **Trap / red flag:** "We'll just add shards later." Primary shard count is fixed at creation.
- **My hook:** ✅ You've sized an index in production. `[Fill in: index size, shard count, node type at UTEC — concrete numbers here are very persuasive.]`

</details>

**Q79 🟠 Mappings, analyzers and the queries you actually used.**
<details>
<summary>Answer</summary>

- **30-sec answer:** A **mapping** is the schema: field types plus how text is analysed. The key distinction is **`text` vs `keyword`** — `text` is analysed into tokens for full-text search and can't be used for exact matching, sorting or aggregation; `keyword` is stored whole and is what you aggregate, sort and filter on. Most real fields want **both**, via a multi-field mapping. An **analyzer** is the tokenisation pipeline: character filters, a tokenizer, then token filters like lowercase, stop words, stemming or synonyms.
- **Deep dive:** What I built at UTEC and why: **custom analyzers** for domain terminology, because the standard analyzer mangles compound domain terms; **multi-field search with field boosting** (title weighted higher than body) via a `multi_match` query, because relevance is a product decision, not a default; **faceted filtering** with aggregations on `keyword` sub-fields for severity, date range and category; **edge n-gram** tokenisation for autocomplete, which pre-computes prefixes at index time so the query is a cheap term lookup rather than a wildcard (a leading-wildcard query is the thing to avoid — it can't use the index); and **cursor-style pagination** rather than deep `from`/`size` offsets, because deep paging forces every shard to return `from + size` documents to the coordinating node and falls over. The right tools there are `search_after` with a tiebreaker sort, or the PIT/scroll APIs for exports.
- **Likely follow-ups:**
  - _"Query vs filter context?"_ — Query context scores; filter context doesn't and is **cacheable**. Anything that's a yes/no predicate (status, date range, tenant) belongs in `filter`, which is both faster and cacheable. This is the single highest-leverage OpenSearch optimisation and it's a great answer to volunteer.
  - _"Mapping explosion?"_ — Dynamic mapping on user-supplied keys creates a field per key and eventually kills the cluster. Disable dynamic mapping or use `flattened` for arbitrary key-value data.
- **Trap / red flag:** Aggregating on a `text` field, or using `from: 10000`.
- **My hook:** ✅ Direct and detailed. This is the answer where you sound like you've operated the thing, because you have.

</details>

**Q80 🟠 Managed domains vs OpenSearch Serverless, and how do you secure it?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A **managed domain** is a cluster you size — instance types, node counts, storage — with full control over shards, plugins and versions. **Serverless** removes capacity planning and separates indexing from search compute, billed in OCUs; it's good for spiky or unpredictable workloads and for vector search, but it doesn't support everything a managed domain does 📌 and the cost model is different enough that you must model it. Security: put the domain **inside a VPC** (so it has no public endpoint at all), use **fine-grained access control** for index- and document-level permissions mapped to IAM roles, enforce HTTPS and node-to-node encryption, and never — ever — attach an open access policy.
- **Deep dive:** The historical horror story is worth knowing: publicly-accessible Elasticsearch/OpenSearch domains with open access policies have been one of the most common sources of mass data exposure. VPC-only plus IAM-signed requests (SigV4) is the baseline. Fine-grained access control also gives you **document-level security**, which is one way to do multi-tenancy — though I'd generally prefer per-tenant filtering enforced in a query-building layer the client can't bypass, because a filter you forget is a leak and a role mapping you forget is also a leak; at least the query layer is testable.
- **Likely follow-ups:** _"How does a Lambda sign a request to OpenSearch?"_ — SigV4-signed HTTP; with the SDK/`@opensearch-project/opensearch` client's AWS connection plugin, using the execution role's credentials. And if the domain is VPC-only, the Lambda must be VPC-attached (Q16).
- **Trap / red flag:** A public domain with an IP-based access policy. That's a finding, not a design.
- **My hook:** ✅ UTEC — and this connects to the VAPT story: security posture on the search layer was part of the hardening.

</details>

**Q81 🟢 Common OpenSearch failures and what you check first.**
<details>
<summary>Answer</summary>

| Symptom | Likely cause | First check | Fix |
|---|---|---|---|
| **429 / bulk rejections** | Write queue full — indexing faster than the cluster can absorb | `ThreadpoolWriteRejected`, bulk queue depth | Smaller bulk batches, back off and retry with jitter, cap consumer concurrency, scale data nodes |
| **Cluster yellow** | Replicas unassigned | `_cluster/health`, `_cat/shards` | Add a node, or accept it on a single-node dev cluster |
| **Cluster red** | A primary shard unassigned — data unavailable | `_cluster/allocation/explain` | Restore from snapshot; investigate node loss/disk |
| **Disk watermark hit** | Storage full → index blocked read-only | `ClusterIndexWritesBlocked` alarm | Delete/roll over old indices, expand storage, then clear the read-only block |
| **Mapping explosion** | Dynamic mapping on arbitrary keys | Field count per index | `flattened` type or disable dynamic mapping; reindex |
| **Slow queries** | Leading wildcards, deep pagination, aggregations on `text`, no filter context | Slow log, `_search` profile API | Move predicates to filter context, `search_after`, fix mappings |
| **Search results stale** | CDC consumer lagging | Queue age / `IteratorAge` | Scale the consumer; check for a poison document |

- **Deep dive:** The metric I'd alarm on first for a search-backed product is **consumer lag**, because stale results are a silent failure — the system looks healthy and gives wrong answers. Second is `ClusterIndexWritesBlocked`, because a disk watermark turns the index read-only and everything downstream fails in confusing ways.
- **My hook:** ✅ UTEC — reserved concurrency on the indexer existed to prevent exactly the 429 row in that table.

</details>

---

<!-- nav:start -->

---

[← Previous](./08-aws-deep-dive-the-core-part-6.md) · [Folder index](./README.md) · [Next →](./10-aws-deep-dive-the-core-part-8.md)

<!-- nav:end -->
