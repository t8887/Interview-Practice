---
title: AWS deep dive — the core (continued 8)
description: 'Part 10 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (Networking…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 10/22
---

# AWS deep dive — the core (continued 8)

## 4.10 Networking

**Mental model**

- A VPC is a private IP range you slice into **subnets per AZ**. A subnet is "public" only because its route table sends `0.0.0.0/0` to an **Internet Gateway** — there is no other difference.
- **Security groups are stateful and allow-only** (return traffic is automatic). **NACLs are stateless** and have allow _and_ deny rules — which means you must allow the return traffic explicitly, and that's where NACL bugs come from.
- **Private subnets reach out through NAT; nothing reaches in.** NAT costs money per hour _and_ per GB.
- **VPC endpoints are the way to talk to AWS services without the internet** — gateway (S3, DynamoDB, free) and interface/PrivateLink (most others, paid).
- Almost every AWS networking interview question is really one of two questions: _"why can't this thing reach that thing"_ or _"why is this thing reachable when it shouldn't be."_

---

**Q82 🔴 Design a VPC for a three-tier application.**
<details>
<summary>Answer</summary>

- **30-sec answer:** One VPC with a `/16`, three availability zones, and three subnet tiers per AZ: **public** subnets holding just the ALB and NAT gateways; **private application** subnets for ECS tasks or VPC-attached Lambdas; and **private data** subnets for RDS and ElastiCache with no route to the internet at all. Security groups reference each other rather than CIDRs: the ALB's SG allows 443 from the internet, the app SG allows traffic **from the ALB's SG**, and the database SG allows 5432 **from the app SG**. That chain is the security model.
- **Deep dive:** Sizing: a `/16` gives plenty of room; I'd use `/20` or `/24` per subnet depending on expected task/ENI count, and **leave gaps** because you cannot resize a subnet later. Three AZs rather than two, because during an AZ outage two AZs means you've lost half your capacity while everyone else is also scaling. NAT gateways: one **per AZ**, because a single NAT in one AZ is both a single point of failure and a source of cross-AZ data transfer charges — and NAT is expensive enough that for a Lambda-only workload talking to S3 and DynamoDB I'd use **gateway endpoints and no NAT at all**. Route tables: public subnets → IGW; private subnets → NAT in the same AZ; data subnets → no `0.0.0.0/0` route whatsoever.
- **Likely follow-ups:**
  - _"Where does TLS terminate?"_ — Usually at the ALB with an ACM certificate, then re-encrypt to the backend if the data warrants it. For end-to-end encryption requirements, terminate at the task instead, or use an NLB passing TCP through.
  - _"How do developers reach the database?"_ — Not via a bastion with a public IP and an SSH key. **SSM Session Manager** port forwarding — no inbound ports, no keys, and every session logged in CloudTrail.
- **Trap / red flag:** Putting RDS in a public subnet "with a security group to protect it". One misconfigured rule and it's on the internet.
- **My hook:** UTEC nested CloudFormation — the VPC and its subnets were almost certainly one of the nested stacks. `[Fill in: did you write the networking stack? If so this is a strong, differentiated answer.]`

</details>

**Q83 🔴 Security groups vs NACLs.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Security groups are **stateful** and attach to an ENI: you allow inbound 443 and the response goes out automatically, and there are **no deny rules** — anything not allowed is denied. NACLs are **stateless** and attach to a subnet: they evaluate rules in numbered order, they have explicit allows _and_ denies, and because they're stateless you must allow the **ephemeral port range** for return traffic or connections hang. I use security groups for essentially all access control, and NACLs only as a coarse subnet-level guardrail — typically to block a CIDR outright.
- **Deep dive:** The most valuable security-group feature is **referencing another security group as a source**, which means rules describe _roles_ ("the app tier") instead of IP ranges that change as you scale. That's what keeps a security model intact through auto-scaling. The classic NACL bug: someone adds a deny rule with a low number and a matching allow with a higher number — first match wins in NACLs, unlike security groups where all rules are evaluated as a union.
- **Likely follow-ups:**
  - _"Connection hangs (not refused) — what does that tell you?"_ — A hang means packets are being dropped silently: security group or NACL. A refusal means something answered: nothing listening, or the app rejected it. That distinction is a genuinely useful debugging heuristic and worth saying.
  - _"Which applies first for inbound?"_ — NACL at the subnet boundary, then the security group at the ENI.
- **Trap / red flag:** "I added a deny rule to the security group." They don't exist.
- **My hook:** UTEC VAPT — network-level hardening was part of the scope.

</details>

**Q84 🟠 VPC endpoints — gateway vs interface, and why do you care?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A **gateway endpoint** exists for S3 and DynamoDB only: it's a route-table entry, it's **free**, and traffic to those services stays on the AWS network instead of going through NAT. An **interface endpoint** (PrivateLink) puts an ENI with a private DNS name in your subnet for most other services; it costs per hour per AZ plus per GB, but it works for things like Secrets Manager, KMS, ECR, SQS and CloudWatch Logs.
- **Deep dive:** The reason this matters in practice is **money and blast radius**. A Lambda in a private subnet writing to S3 through a NAT gateway pays NAT data processing per GB on top of the hourly charge — at telemetry volume that's a meaningful line item, and a gateway endpoint makes it zero. On blast radius: with endpoints you can run private subnets with **no internet route at all**, which removes an entire class of exfiltration and SSRF risk. Endpoint policies let you go further and restrict _which_ buckets are reachable through the endpoint — so even a compromised task can't upload your data to an attacker's bucket. That's a strong answer to volunteer.
- **Likely follow-ups:**
  - _"My Fargate task in a private subnet can't start."_ — It needs ECR API, ECR DKR **and** the S3 gateway endpoint (layers live in S3), plus CloudWatch Logs. Missing any one of those gives a confusing failure (Q73).
  - _"Interface endpoint DNS?"_ — Enable private DNS and the normal service hostname resolves to the endpoint's private IP, so no code changes.
- **Trap / red flag:** Assuming a private subnet automatically has private AWS service access. It doesn't; without NAT or endpoints it has nothing.
- **My hook:** Bridge: _"For a Lambda that only needs DynamoDB and S3, I'd argue for gateway endpoints and no NAT — it's cheaper and strictly safer."_ That's a cost-and-security answer in one sentence, which is exactly the senior register.

</details>

**Q85 🟠 ALB vs NLB, and Route 53 routing policies.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **ALB** is layer 7: path- and host-based routing, HTTP health checks, TLS termination, WAF integration, and targets that can be IPs, instances or Lambdas — it's the default for HTTP services. **NLB** is layer 4: extremely high throughput, ultra-low latency, static IPs per AZ, and it can preserve the client's source IP — use it for TCP/UDP protocols, for extreme performance, or when a client needs a fixed IP to allow-list. **Route 53** then decides which endpoint a name resolves to: simple, weighted (canaries, blue/green at DNS level), latency-based, failover (with health checks), geolocation, and multi-value.
- **Deep dive:** The DNS caveat that matters operationally: Route 53 failover depends on clients honouring TTL, and many don't — the JVM historically cached DNS forever, and Node's resolver plus the OS both cache. So a DNS-level failover is not a fast failover; for seconds-level recovery you want the load balancer doing it inside a region. Health checks are the other half: a health check that only tests "does the port answer" will happily route traffic to an instance whose database connection is dead, so the health endpoint should reflect the dependencies the request actually needs — while not being so deep that a transient dependency blip takes the whole fleet out of service. That balance is a genuinely good thing to discuss.
- **Likely follow-ups:** _"ALB to Lambda?"_ — Supported, and cheaper than API Gateway at high volume, but you lose the API-management features (Q29).
- **Trap / red flag:** Using DNS-based failover as your only regional HA mechanism and calling the RTO "seconds".
- **My hook:** No deep story → reason from first principles; that's acceptable for this one.

</details>

**Q86 🟢 Peering vs Transit Gateway.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **VPC peering** is a one-to-one, non-transitive connection: cheap, simple, no bandwidth bottleneck, but the number of connections grows as n² and A-peered-to-B-peered-to-C does not let A reach C. **Transit Gateway** is a hub: every VPC attaches once, routing is centralised with route tables per attachment, and it supports transitive routing, on-prem via VPN/Direct Connect, and cross-region peering. Peering for two or three VPCs; Transit Gateway once you're managing a mesh or connecting on-prem.
- **Deep dive:** Transit Gateway costs per attachment per hour plus per GB processed, so it's not free convenience — at small scale peering is genuinely better. The other constraint that decides it early: **overlapping CIDRs can't be peered or routed**, so a company that let every team pick `10.0.0.0/16` has a problem no gateway solves. That's the argument for central IP address management (and IPAM) before you need it.
- **Likely follow-ups:** _"How does on-prem connect?"_ — Site-to-Site VPN over the internet (cheap, encrypted, variable latency) or **Direct Connect** (dedicated, predictable, expensive, with a lead time). For a company with factories and dealers, both appear.
- **Trap / red flag:** Claiming peering is transitive.
- **My hook:** ❌ No story. Be brief and correct; this is a P2 for good reason.

</details>

---

## 4.11 Observability

**Mental model**

- **Three questions, three tools.** _Is it broken?_ → metrics and alarms. _Why is it broken?_ → logs. _Where in the chain is it broken?_ → traces.
- **A correlation ID is the cheapest observability investment you will ever make** — and the one most often missing.
- **Alarm on symptoms users feel** (error rate, latency, backlog age), not on causes (CPU). Cause metrics are for diagnosis, not paging.
- **Logs cost real money at volume.** Ingestion and retention are both billed, and `console.log(event)` at telemetry scale is a bill with a person's name on it.
- **CloudTrail ≠ CloudWatch ≠ Config.** Who did what to the _infrastructure_, versus how the _application_ is behaving, versus what the configuration _is_ and was.

---

**Q87 🔴 Something is slow in production. Walk me through what you look at.**
<details>
<summary>Answer</summary>

- **30-sec answer:** First, scope it: is it _everything_ or one endpoint, and did it start at a deploy? I look at the API's p99 latency and error rate by route, then at the Lambda `Duration` p95/p99 and `Throttles` for the function behind it, then at the downstream: DynamoDB `SuccessfulRequestLatency` and `ThrottledRequests`, queue age, database CPU and connections. If there's an X-Ray trace, I go straight to the service map and find which segment grew. In parallel, I check the deployment timeline — the correlation with a deploy is the single most useful piece of evidence.
- **Deep dive:** The discipline is to narrow by _layer_, not to guess. The specific sequence I'd narrate: (1) **Is it the whole system or one path?** CloudWatch dashboard with per-route latency. (2) **Did it change, or has it always been like this?** Compare to the same hour last week — a lot of "sudden" slowness is a threshold being crossed, not a regression. (3) **Which layer?** X-Ray/ADOT trace, or per-layer metrics if there's no tracing. (4) **What changed?** Deploys, config changes (CloudTrail), traffic shape, data volume growth. (5) **Then** form a hypothesis and test it with a specific query. And the meta-point: if I can't answer these because the instrumentation isn't there, the first fix is the instrumentation, because otherwise the next incident is the same conversation.
- **Likely follow-ups:**
  - _"You have no tracing. Now what?"_ — Timestamps and a correlation ID through structured logs get you most of the way: log the duration of each outbound call with the correlation ID and you can reconstruct a trace with a Logs Insights query.
  - _"p99 jumped but p50 didn't — what does that suggest?"_ — A subset of requests: cold starts, one hot partition, a specific tenant's data volume, or a retry path. Averages hide this, which is why I never alarm on averages.
- **Trap / red flag:** "I'd check the logs" with no structure to it. Everyone checks the logs; the answer is _which query, on which metric, to test which hypothesis_.
- **My hook:** UTEC — the OpenSearch migration started from exactly this: measuring where the ~2 s was actually going rather than assuming.

</details>

**Q88 🔴 Give me five CloudWatch Logs Insights queries you actually use.**
<details>
<summary>Answer</summary>

- **30-sec answer:** These five cover most incidents. I keep them saved in the account so they're one click during an incident rather than something I'm writing under pressure.

**1 — Error count by error type (find the dominant failure):**

```text
fields @timestamp, @message
| filter level = "error"
| stats count(*) as errors by errorName
| sort errors desc
| limit 20
```

**2 — p50 / p95 / p99 duration from the Lambda REPORT line:**

```text
filter @type = "REPORT"
| stats count(*) as invocations,
        pct(@duration, 50) as p50,
        pct(@duration, 95) as p95,
        pct(@duration, 99) as p99,
        max(@duration) as max
        by bin(5m)
```

**3 — Cold starts: how many, and how expensive:**

```text
filter @type = "REPORT" and ispresent(@initDuration)
| stats count(*) as coldStarts,
        avg(@initDuration) as avgInit,
        pct(@initDuration, 99) as p99Init
        by bin(15m)
```

**4 — Slowest endpoints (from structured application logs):**

```text
fields @timestamp, route, durationMs, correlationId
| filter ispresent(durationMs)
| stats count(*) as n, pct(durationMs, 99) as p99 by route
| sort p99 desc
| limit 20
```

**5 — Follow one request end to end across services:**

```text
fields @timestamp, @log, service, msg, durationMs
| filter correlationId = "REPLACE-WITH-ID"
| sort @timestamp asc
```

- **Deep dive:** Two notes. Query **2 and 3 rely on the REPORT line**, which Lambda emits for free — so even a function with no instrumentation at all gives you duration, billed duration, memory used and init duration. `@memorySize` vs `@maxMemoryUsed` is how you right-size memory without Power Tuning. Query **5 only works if you emit a correlation ID**, which is the point of Q89. For a throttle check, `Throttles` is a metric rather than a log, so that one lives on the dashboard.
- **Likely follow-ups:** _"Logs Insights is slow/expensive over a month of data."_ — True; it scans. Use a narrow time window, and for recurring questions turn the query into a **metric filter** so it becomes a cheap metric instead of a repeated scan.
- **Trap / red flag:** Not knowing that `@initDuration` exists. It's the direct measurement of the cold-start question everyone asks.
- **My hook:** `[Fill in: what you actually had on the UTEC dashboards — this is a good "here's how we operated it" detail.]`

</details>

**Q89 🔴 How do you trace a request across API Gateway → Lambda → SQS → Lambda?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Two mechanisms, and I'd use both. **X-Ray** (or ADOT/OpenTelemetry): enable active tracing on API Gateway and the functions, instrument the SDK clients, and the trace header propagates automatically for most hops — though **across SQS you must pass the trace context in message attributes** or the trace breaks at the queue. And independently of tracing, I generate a **correlation ID** at the edge, put it in every structured log line, and propagate it in message attributes and outbound headers, so I can reconstruct a request from logs alone.
- **Deep dive:** Why both: X-Ray gives you the service map and the latency breakdown, which is what you want for "where is the time going". The correlation ID gives you the full log narrative, which is what you want for "what actually happened to this specific machine's reading". X-Ray also **samples** — by default it does not trace every request — so the one failing request you care about may not have a trace, while the logs have everything. On the SQS hop specifically: Lambda will link traces for SQS if the trace header is passed through 📌 (behaviour has improved over time — verify), but propagating your own ID is unconditional and free. I'd use **ADOT** over the X-Ray SDK for new work, because OpenTelemetry is vendor-neutral and the team may not stay on X-Ray.
- **Likely follow-ups:**
  - _"Where does the ID come from?"_ — Accept a client-provided `x-correlation-id` if present (so a client can correlate its own retries), else generate one. Powertools' Logger does this with a configurable key.
  - _"Sampling strategy?"_ — Sample a low percentage of successes and 100% of errors, which is where the information is.
- **Trap / red flag:** Assuming tracing "just works" across asynchronous boundaries. Queues and streams break the chain unless you carry the context.
- **My hook:** UTEC CDC — a change flowing MySQL → SQS → Lambda → OpenSearch is exactly this multi-hop problem, and _"can you prove this specific record made it?"_ is the operational question the re-index tool existed to answer.

</details>

**Q90 🟠 What would you alarm on for a serverless API, and what wakes someone up?**
<details>
<summary>Answer</summary>

- **30-sec answer:** I separate **paging** alarms from **ticketing** alarms. Page on user-visible symptoms: API 5xx rate above a threshold over a few minutes, p99 latency above the SLO, DLQ message count above zero, queue age climbing past the point where it's recoverable. Ticket (don't page) on leading indicators: throttle counts, error-rate increases that aren't yet user-visible, cost anomalies, certificate expiry. If an alarm fires and nobody can do anything at 3 a.m., it shouldn't page.
- **Deep dive:** Alarm types: **static thresholds** where you know the number; **anomaly detection** where the normal value is seasonal (telemetry volume varies by time of day and by season — a fixed threshold either misses or cries wolf); and **composite alarms** to combine conditions and suppress noise, e.g. "error rate high AND deployment in progress" routed differently from a spontaneous spike. I also insist on the **M-out-of-N** evaluation setting so a single bad datapoint doesn't page, and on `treatMissingData` being set deliberately — the default behaviour on missing data is a classic source of both false alarms and silent ones when a function stops being invoked entirely. That last one is worth calling out: **"no data" can be the most serious state**, because it means the pipeline stopped.
- **Likely follow-ups:**
  - _"SLOs and error budgets?"_ — Define an SLI (proportion of requests under X ms with a non-5xx status), set an SLO, and the error budget is the allowed failure. It converts "should we ship or stabilise?" from an argument into arithmetic.
  - _"RED and USE?"_ — RED for request-driven services: **R**ate, **E**rrors, **D**uration. USE for resources: **U**tilisation, **S**aturation, **E**rrors. Lambda and API Gateway → RED; a database or a queue → USE.
- **Trap / red flag:** Alarming on CPU for Lambda (there is no CPU metric you control) or paging on every error.
- **My hook:** Vkonnect — "added CloudWatch alarms for error rate and latency monitoring" during the Lambda migration. Build the answer out from there.

</details>

**Q91 🟠 CloudTrail vs CloudWatch vs Config — when do you reach for each?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **CloudTrail** answers _who called which API, when, from where_ — it's the audit log of actions against AWS itself, and it's how you answer "who deleted the table" or "when did this security group change". **CloudWatch** is telemetry about how things are _behaving_ — metrics, logs, alarms. **AWS Config** records the _state_ of resources over time and evaluates them against rules, so it answers "which buckets currently have versioning off" and "what did this security group look like last Tuesday".
- **Deep dive:** The practical gaps: CloudTrail records **management events** by default; **data events** (S3 object-level `GetObject`, DynamoDB item-level operations, Lambda invocations) are opt-in and separately billed — which is why "check CloudTrail" fails for an S3 AccessDenied investigation unless someone enabled them in advance (Q53). Config is how you get continuous compliance (with conformance packs, and Security Hub aggregating findings across accounts), and its configuration timeline is genuinely useful during an incident. For a multi-account setup, an organisation trail into a locked-down central S3 bucket with Object Lock is the pattern — so the audit log survives someone with admin in a member account.
- **Likely follow-ups:** _"How long do you keep CloudTrail?"_ — Event history is 90 days in the console; a trail to S3 with lifecycle rules is how you keep years.
- **Trap / red flag:** Expecting `GetObject` calls in CloudTrail by default.
- **My hook:** UTEC VAPT — audit trails and logging were part of the compliance conversation; EY Risk.ai had an explicit audit-log requirement for regulatory compliance. Use the EY one, it's stronger.

</details>

**Q92 🟢 Embedded Metric Format and custom metrics — why not just `PutMetricData`?**
<details>
<summary>Answer</summary>

- **30-sec answer:** `PutMetricData` is a synchronous API call inside your request path: it adds latency, it can throttle, it costs per call, and if it fails you have to decide whether to fail the request. **EMF** writes a specially-structured JSON log line to stdout and CloudWatch extracts the metrics from it asynchronously — so emitting a custom metric costs you a `console.log`, and you get the metric _and_ the full log context together with the dimensions you chose.
- **Deep dive:** The dimension discipline matters more than the mechanism: every unique combination of dimension values is a separate custom metric, billed separately, so putting a high-cardinality value like `machineId` or `userId` in a dimension produces an enormous bill and an unusable graph. High-cardinality values go in the log **properties** (searchable in Logs Insights), low-cardinality values like `route`, `tenantTier` or `outcome` go in **dimensions**. That distinction is the whole skill.
- **Likely follow-ups:** _"What business metrics would you emit?"_ — For a telemetry pipeline: readings ingested, readings rejected by reason, end-to-end lag from `occurredAt` to indexed, faults detected. Those are the numbers a product owner asks about, and having them is what makes you useful beyond the infrastructure.
- **Trap / red flag:** `machineId` as a metric dimension.
- **My hook:** Bridge: _"I've built structured logging by hand; EMF is the version where the metrics come for free from the same line."_

</details>

---

<!-- nav:start -->

---

[← Previous](./09-aws-deep-dive-the-core-part-7.md) · [Folder index](./README.md) · [Next →](./11-aws-deep-dive-the-core-part-9.md)

<!-- nav:end -->
