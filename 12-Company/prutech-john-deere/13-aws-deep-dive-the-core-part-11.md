---
title: AWS deep dive — the core (continued 11)
description: 'Part 13 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (Hands-on mini labs for my gaps…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 13/22
---

# AWS deep dive — the core (continued 11)

## 4.17 Hands-on mini labs for my gaps

> **Rules:** ≤2 hours each, `us-east-1` or your nearest region, and **run the cleanup at the end of the same session**. Set an AWS Budget alert at `[your threshold]` before you start. None of these should cost more than a few dollars if cleaned up promptly — but NAT gateways, OpenSearch domains and RDS instances bill by the hour whether you're using them or not, so an un-deleted lab is the most expensive mistake here.
>
> **Order:** (b) Kinesis first — it's the Deere-relevant gap. Then (a) ECS. Then (c) and (d) if time allows.

---

**Lab (a) — Dockerised Express API on ECS Fargate behind an ALB, via CDK** _(~2 h)_

_Goal: be able to say "I've deployed a container to Fargate" and describe the failure you hit._

1. `mkdir ecs-lab && cd ecs-lab && npx cdk init app --language typescript`
2. Write a minimal Express API in `app/` with `GET /health` returning 200 and `GET /` returning the hostname. Add the production Dockerfile from §9.1 — use it, don't write a throwaway.
3. Build and test locally: `docker build -t ecs-lab . && docker run -p 3000:3000 ecs-lab`. Confirm `curl localhost:3000/health`.
4. In the CDK stack use the L3 pattern to start:

   ```ts
   import { ApplicationLoadBalancedFargateService } from 'aws-cdk-lib/aws-ecs-patterns';
   new ApplicationLoadBalancedFargateService(this, 'Svc', {
     cpu: 256, memoryLimitMiB: 512, desiredCount: 2,
     taskImageOptions: { image: ContainerImage.fromAsset('app'), containerPort: 3000 },
     publicLoadBalancer: true,
   });
   ```

5. `cdk bootstrap` then `cdk deploy`. Hit the ALB DNS name.
6. **Now do the learning part**, which is the point of the lab:
   - `cdk synth` and read the generated template. Count the resources the one L3 construct created. **Find the task role and the execution role and note what each has.**
   - Deliberately break the health check path (point it at `/nope`) and redeploy. Watch the service fail to stabilise. Read `stoppedReason`. Enable the **deployment circuit breaker** and watch it roll back.
   - Add a `SIGTERM` handler (§6.5) and watch a deploy drain connections cleanly.
   - Add target-tracking autoscaling on `RequestCountPerTarget` and generate load.
7. **Cleanup:** `cdk destroy` — then **verify in the console** that the ALB, NAT gateway (the pattern creates a VPC with NAT by default — this is the expensive one) and ECR images are gone. `aws ecr delete-repository --repository-name <name> --force`.

**What to write down afterwards:** the two roles and what each needed, what `stoppedReason` said, and how long a task took to become healthy. Those three facts convert §4.8 from recitation to experience.

---

**Lab (b) — Kinesis → Lambda → DynamoDB, with a hot-shard experiment** 🎯 _(~2 h — do this one first)_

_Goal: close the Kinesis gap with an observation, not a definition._

1. CDK stack: a `Stream` with **2 shards** (provisioned, so you can see shard behaviour), a DynamoDB table (`pk`, `sk`, on-demand), and a `NodejsFunction` with a `KinesisEventSource`:

   ```ts
   fn.addEventSource(new KinesisEventSource(stream, {
     startingPosition: StartingPosition.TRIM_HORIZON,
     batchSize: 100,
     bisectBatchOnError: true,
     retryAttempts: 3,
     maxRecordAge: Duration.minutes(5),
     parallelizationFactor: 1,
     onFailure: new SqsDlq(dlq),
   }));
   ```

2. Consumer: decode `record.kinesis.data` from base64, parse, and `PutCommand` into DynamoDB with `pk = MACHINE#<id>`, `sk = READING#<ts>`.
3. **Producer script** — write `producer.ts` that sends records with `PutRecords` (batched), with a `--key-mode` flag:
   - `--key-mode=spread` → `partitionKey = machineId` across 1,000 machine IDs
   - `--key-mode=hot` → `partitionKey = 'machine-1'` for 90% of records
4. **Experiment 1 (baseline):** run `spread` at a few hundred records/second for 5 minutes. Watch `GetRecords.IteratorAgeMilliseconds` **per shard** in CloudWatch. Note it stays near zero.
5. **Experiment 2 (hot shard):** run `hot` at the same total rate. Watch: one shard's `IteratorAge` climbs while the other stays flat; `WriteProvisionedThroughputExceeded` appears on the stream. **Screenshot this.** This is the observation that replaces your §3.4 bridge with a real sentence.
6. **Experiment 3 (poison record):** inject a record whose body the consumer throws on. Watch the shard stall, then watch `bisectBatchOnError` narrow it down and the DLQ receive the failure metadata (note that it's **metadata, not the record body** — verify this yourself, it's the detail interviewers probe).
7. **Cleanup:** `cdk destroy`. Confirm the stream is deleted — **provisioned shards bill per shard-hour**.

**What to write down:** iterator age numbers before/after, what the DLQ actually contained, and how long bisect took to isolate the bad record. Then rewrite your §3.4 Kinesis bridge with those facts.

---

**Lab (c) — Lambda → RDS Proxy → Aurora PostgreSQL** _(~2 h)_

_Goal: see connection exhaustion happen, then see the proxy fix it._

⚠️ **Cost warning:** Aurora Serverless v2 bills per ACU-hour and RDS Proxy bills per vCPU-hour of the target. This is the most expensive lab here. Set a budget alarm and destroy it the same day.

1. CDK: a VPC (2 AZs, private subnets, **no NAT** — use VPC endpoints for Secrets Manager so you see that mechanism), an Aurora PostgreSQL Serverless v2 cluster with a **small `max_connections`** via a parameter group (e.g. 30 — this is what makes the experiment fast), credentials in Secrets Manager, and a VPC-attached Lambda.
2. Lambda v1: connect **directly** to the cluster endpoint with `pg`, one client at module scope, run `SELECT pg_sleep(0.5)`.
3. **Experiment 1:** drive 100 concurrent invocations (`for i in $(seq 1 100); do aws lambda invoke ... & done`). Watch `DatabaseConnections` climb and connection errors appear. **This is the D5 failure, reproduced.**
4. Add `DatabaseProxy` in CDK, point the Lambda's `DB_HOST` at the proxy endpoint, grant `rds-db:connect`, redeploy.
5. **Experiment 2:** same load. Watch `DatabaseConnections` on the cluster stay low while the proxy's client connections are high. Check `DatabaseConnectionsCurrentlySessionPinned` — then deliberately cause pinning (open a transaction and set a session variable) and watch that metric move.
6. Also try: set **reserved concurrency to 20** with no proxy, and confirm it prevents the error too — the cheap fix.
7. **Cleanup:** `cdk destroy`; verify the cluster, the proxy and any snapshots are gone.

**What to write down:** the exact error text, the connection count curve with and without the proxy, and what caused pinning.

---

**Lab (d) — The same small stack in Terraform and CDK, compared** _(~1.5 h)_

_Goal: be able to speak about Terraform's state model from experience rather than from reading._

1. Define the same three resources both ways: an S3 bucket (versioned, encrypted, BPA on), a DynamoDB table, and a Lambda reading from the table.
2. **CDK:** `cdk diff`, `cdk deploy`, then change the table's billing mode and `cdk diff` again. Read the synthesised template.
3. **Terraform:** configure the S3 backend **with native state locking**:

   ```hcl
   terraform {
     backend "s3" {
       bucket       = "my-tf-state-<unique>"
       key          = "lab/terraform.tfstate"
       region       = "us-east-1"
       encrypt      = true
       use_lockfile = true   # 📌 Terraform 1.10+ — verify for your version
     }
   }
   ```

   Run `terraform init`, `plan`, `apply`. Then **open the state file in S3 and look at it** — note that it contains resource attributes in plaintext. That observation is worth more than any blog post.
4. **The experiment that teaches you the most:** delete the DynamoDB table in the console, then run `terraform plan` (it wants to recreate it) and `cdk diff` / a CloudFormation **drift detection** on the other stack. Compare how each tool reports drift.
5. Try `terraform import` on a resource created outside Terraform.
6. **Cleanup:** `terraform destroy`, `cdk destroy`, and delete the state bucket.

**What to write down:** one sentence each on how the two tools handle state, drift and preview. That's your §3.4 Terraform bridge, upgraded.

---

## 4.18 Bonus: GenAI on AWS

> **Deployment rule:** this is a _bonus_, not a pitch. Mention it once, late, only if they open the door — "do you have interest in AI/ML?" or a question about future direction. Leading with it on an AWS-infrastructure interview reads as someone who'd rather be doing something else. §3.3.

**The AWS map, in one pass:**

| Service | What it is | Where my work maps |
|---|---|---|
| **Bedrock** | Managed access to foundation models behind one API, in your account, no model hosting | The GPT-4 → GPT-5.1 re-architecture at EY was the same job: swapping the model under a stable application contract |
| **Knowledge Bases** | Managed RAG: chunking, embedding, storage, retrieval | I built this by hand — chunking, embeddings, vector search over regulatory documents |
| **Vector search** | OpenSearch Serverless (or a managed domain) as the vector store; also Aurora pgvector | ✅ OpenSearch overlap — I've run the retrieval side |
| **Agents / 📌 AgentCore** | Managed agent orchestration with tool use | LangGraph + MCP tool-calling at EY; same concepts, different runtime. 📌 **Verify the current product naming before using it** |
| **Guardrails** | Content filtering, denied topics, PII redaction, contextual grounding checks | The eval harness and output validation (zod schemas) I built serve the same purpose |

**The talking point — "how would you add an assistant to a fleet dashboard safely?"**

> _"The interesting part isn't the model, it's the blast radius. I'd make it read-only to start: the assistant can query, summarise and explain, but any action — creating a work order, dispatching a technician — goes through a confirmation step where a human sees the exact structured request before it executes. Technically that means tool definitions with strict schemas and validation on the output, never letting the model produce free-form queries against a database._
>
> _Second, grounding: answers come from retrieval over the tenant's own data with the tenant filter applied **outside** the model, in the retrieval layer, not in the prompt — because a prompt instruction is not an authorization boundary. Getting that wrong means one customer's assistant can answer questions about another customer's fleet, which is the worst possible version of this failure._
>
> _Third, evaluation and audit: a labelled test set so I can tell whether a prompt or model change made it better or worse, and an audit log of every tool call. That's what I built at EY, and the audit trail is what satisfied the compliance requirement._
>
> _And I'd be honest about what it costs: latency, tokens, and a new operational surface. I'd want a clear job it does better than a well-designed filter before adding it."_

**Why this answer is good:** it's about safety, authorization and evaluation rather than model enthusiasm — which is exactly the register a serious engineering team wants from someone proposing AI in a production system.

---

<!-- nav:start -->

---

[← Previous](./12-aws-deep-dive-the-core-part-10.md) · [Folder index](./README.md) · [Next →](./14-system-design-aws-centric-part-1.md)

<!-- nav:end -->
