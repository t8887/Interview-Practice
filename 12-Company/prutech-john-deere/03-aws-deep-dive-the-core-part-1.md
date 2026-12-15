---
title: 4. AWS deep dive — the core
description: 'Part 3 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (IAM, KMS & security…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 3/22
---

# 4. AWS deep dive — the core

> **Why this matters:** this is the requirement. The vendor's one-line brief is "strong Node.js and AWS", and the JD names eight services. This section covers those eight plus the four that Deere's own public AWS testimonial names. **Est. study time: 12 hours. It is worth every one of them.**
>
> **How to work through it:** each block opens with a _mental model_ (read it aloud once — it's the frame you'll reason from under pressure), then Q&A with P0 first, then scenario/troubleshooting, then gotchas and old-vs-current facts, then a code or IaC snippet, then "My hook".
>
> **Answer discipline at 5+ years:** never stop at the definition. Every answer must reach _why, the trade-off, the failure mode, the limit, and what I'd monitor._ An interviewer at this level is listening for the second half of your answer.
>
> 📌 **Before the interview:** every number tagged 📌 must be re-checked against AWS docs. AWS changes quotas and default behaviour, and quoting a stale number confidently is worse than saying "that's a soft limit, I'd check the current value."

## 4.1 IAM, KMS & security

**Mental model**

- IAM answers one question: _"is this principal allowed to do this action on this resource under these conditions?"_ Everything else is plumbing.
- **Two sides of a policy:** _identity-based_ (attached to a user/role: "what can this principal do") and _resource-based_ (attached to a bucket/queue/key: "who can touch this resource"). Same-account, either one can grant. **Cross-account, you need both.**
- **Evaluation order: explicit `Deny` → explicit `Allow` → implicit deny.** An explicit `Deny` anywhere in the chain is final. If nothing allows, it's denied.
- **Guardrails narrow, they never grant:** SCPs, permission boundaries and session policies all define the _maximum_ possible permission. The effective permission is the **intersection** of every applicable layer.
- **Roles are the unit of work, not users.** Lambda, ECS tasks, EC2, EKS pods and CI pipelines should all assume roles. A long-lived access key in a system is a finding, not a design.
- **Encryption is a key-policy problem as often as an IAM problem.** "AccessDenied on an encrypted object" is usually the KMS key policy, not the S3 policy.

---

**Q1 🔴 Walk me through IAM policy evaluation. Who wins?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Everything starts as an implicit deny. AWS gathers every applicable policy — identity-based, resource-based, permission boundaries, SCPs, session policies — and if _any_ of them has an explicit `Deny` that matches, the request is denied, full stop. If there's no explicit deny, the request needs an explicit `Allow` from somewhere that applies. Guardrail policies like SCPs and boundaries don't grant anything; they cap what an allow can reach. So: **explicit deny beats explicit allow, and explicit allow beats the default deny.**
- **Deep dive:** The layers, in the order I think about them: (1) **SCP** — if the organisation's service control policy doesn't permit the action, nothing below matters, and this applies to every principal in the account including the root user. (2) **Permission boundary** — if the role has one, the effective permission is the intersection of the boundary and the identity policy. (3) **Identity policy** on the role. (4) **Resource policy** on the target. (5) **Session policy** if the credentials came from `AssumeRole` with an inline policy — again an intersection. The special case worth knowing is **same-account resource access: an allow in _either_ the identity policy or the resource policy is enough** (with exceptions — KMS in particular requires the key policy to permit it). **Cross-account always needs both sides**: the resource policy must allow the external principal, _and_ that principal's identity policy must allow the action.
- **Likely follow-ups:**
  - _"What's a permission boundary actually for?"_ — Delegating role creation safely: a team can create roles, but no role they create can exceed the boundary you set.
  - _"Does an SCP grant permissions?"_ — No. It only filters. An SCP with a full `Allow` grants nothing on its own.
  - _"How do you get to least privilege in practice?"_ — Ship broad in dev, then use **IAM Access Analyzer** to generate a policy from CloudTrail activity and tighten to the actions actually used. I'd also set `Condition` keys rather than widening resources.
- **Trap / red flag:** Saying "allow overrides deny if it's more specific." IAM has no specificity ranking like a firewall or CSS. Deny is absolute. The other common miss is claiming cross-account works with just a resource policy.
- **My hook:** UTEC — least-privilege execution roles per Lambda in the CloudFormation templates rather than one shared role, which is the thing that actually makes an incident containable.

</details>

**Q2 🔴 Identity-based vs resource-based policies — when do you reach for each?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Identity-based when I'm describing what a _workload_ may do — that's the default and it's where 90% of my policies live. Resource-based when the resource must be reachable by a principal I don't control: another account, a service principal like `s3.amazonaws.com` or `events.amazonaws.com`, or the public. S3 bucket policies, SQS queue policies, SNS topic policies, Lambda resource policies and KMS key policies are the ones I deal with.
- **Deep dive:** Resource-based policies have a `Principal` element; identity-based ones don't, because the principal is whoever the policy is attached to. Two practical consequences: first, resource-based policies enable cross-account access **without** `AssumeRole`, which keeps the caller's own identity in CloudTrail instead of a role-session identity — sometimes that's exactly what you want for audit. Second, several integrations are _only_ expressible as resource policies: S3 letting EventBridge publish, an SQS queue letting an SNS topic write to it, Lambda letting API Gateway invoke it (which `AddPermission` creates for you — that's why a manually-wired API Gateway → Lambda integration 403s until you add it).
- **Likely follow-ups:**
  - _"Which one do you use for cross-account S3?"_ — Both. Bucket policy allowing the other account's role, plus that role's identity policy allowing `s3:GetObject` on the bucket. And if the bucket is SSE-KMS, the **key policy** too — that's the third one people forget.
  - _"Why does my Lambda get 403 from API Gateway?"_ — Missing `lambda:InvokeFunction` resource permission for `apigateway.amazonaws.com`, usually after wiring by hand.
- **Trap / red flag:** Putting `"Principal": "*"` in a bucket policy "temporarily". With Block Public Access on it may not even take effect, and if BPA is off you've just made the bucket public.
- **My hook:** UTEC — S3 buckets with Block Public Access on and access strictly through bucket policies scoped to the service roles, with presigned URLs for user-facing downloads.

</details>

**Q3 🔴 Explain roles and `sts:AssumeRole`. What's in a trust policy?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A role is a set of permissions with no permanent credentials. To use it you call `sts:AssumeRole` and get back temporary credentials — access key, secret and a session token — that expire. A role has **two** policies: the _permissions_ policy saying what it can do, and the _trust_ policy saying who's allowed to assume it. The trust policy is a resource-based policy whose `Principal` is the assumer.
- **Deep dive:** Trust policy principals I use in practice: an **AWS service** (`lambda.amazonaws.com`, `ecs-tasks.amazonaws.com`) for workload roles; an **account or role ARN** for cross-account; and a **federated identity provider** for OIDC — which is how GitHub Actions gets into AWS with no stored keys, trusting `token.actions.githubusercontent.com` with a condition on the `sub` claim pinning the repo and branch. Session duration is 1 hour by default, up to the role's max (12 h ceiling for `AssumeRole`; 📌 verify — role chaining is capped at 1 hour regardless). For third-party cross-account access you add an **`sts:ExternalId` condition** to defeat the confused-deputy problem: the third party must present a secret you chose, so another of their customers can't trick them into assuming your role.
- **Likely follow-ups:**
  - _"Why are temporary credentials better?"_ — Blast radius. A leaked session token expires; a leaked access key works until someone notices.
  - _"How does a Lambda get credentials?"_ — The service assumes the execution role and injects credentials as environment variables; the SDK picks them up from the default provider chain and refreshes them. You never write `accessKeyId` in Lambda code.
- **Trap / red flag:** Shipping IAM user access keys in environment variables or `.env` files. At a senior interview this single answer can sink you.
- **My hook:** Reapmind CI/CD — `[fill in: whether the pipeline used a role or keys]`. If it used keys, say so honestly and say what you'd change: OIDC federation, which is §4.13.

</details>

**Q4 🔴 Lambda execution role vs ECS task role vs task execution role.**
<details>
<summary>Answer</summary>

- **30-sec answer:** The **Lambda execution role** is what my function code runs as — it needs whatever the code calls, plus CloudWatch Logs permissions. On ECS there are two and people mix them up: the **task role** is what my application code inside the container runs as, and the **task execution role** is what the ECS agent uses _on my behalf_ to pull the image from ECR, fetch secrets, and create log streams. Different purposes, different blast radius.
- **Deep dive:** The distinction matters because the execution role is infrastructure-level and identical across most services (ECR pull, `logs:CreateLogStream`, `logs:PutLogEvents`, plus `secretsmanager:GetSecretValue` / `ssm:GetParameters` if you inject secrets via the task definition), while the task role is application-specific and should be least-privilege per service. If you merge them, every container can pull every image and read every secret. On **EKS** the equivalent is **IRSA** — a service account annotated with a role ARN, where the pod gets a projected OIDC token it exchanges for credentials — or the newer **EKS Pod Identity**, which drops the per-cluster OIDC provider setup and uses an EKS agent plus a simpler `pods.eks.amazonaws.com` trust policy. 📌 Verify current Pod Identity support matrix.
- **Likely follow-ups:**
  - _"My container can't pull its image."_ — Task **execution** role missing ECR permissions, or no route to ECR (no NAT and no VPC endpoints).
  - _"My code gets AccessDenied calling DynamoDB."_ — Task role, not execution role.
  - _"Why not give the EC2 instance role the permissions?"_ — On EC2 launch type every task on that instance would inherit them. `awsvpc` + task roles is the isolation boundary.
- **Trap / red flag:** Saying "ECS uses the instance profile" — true only for the EC2 launch type and it's the thing you're trying to avoid; Fargate has no instance to attach to.
- **My hook:** No direct ECS story → bridge: _"I've run the Lambda equivalent — one execution role per function, scoped to just that function's tables and queues. The ECS split is the same principle with the infrastructure half pulled into its own role."_

</details>

**Q5 🟠 Secrets Manager vs SSM Parameter Store — which, and how do you use it from Lambda?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Parameter Store for configuration and for secrets where I don't need rotation — standard parameters are free and `SecureString` is KMS-encrypted. Secrets Manager when I need **managed rotation** (especially RDS credentials, where it has built-in rotation Lambdas), cross-region replication or a secret shared cross-account. Secrets Manager costs per secret per month plus API calls; Parameter Store standard tier doesn't. 📌 Verify current pricing.
- **Deep dive:** The thing that matters operationally is **caching**. Fetching a secret on every invocation adds latency and can throttle you at scale. I fetch it in the init phase outside the handler so it's reused across warm invocations, with a TTL so rotation eventually takes effect. The clean way is the **AWS Parameters and Secrets Lambda Extension**, which runs a local HTTP cache in the execution environment — your handler does a localhost GET instead of an API call. Powertools for AWS Lambda (TypeScript) also ships a parameters utility with TTL caching. The rotation-aware pattern: catch an auth failure, force a cache refresh, retry once. Without that, rotation causes a wave of errors until every environment recycles.
- **Likely follow-ups:**
  - _"Where do you not put secrets?"_ — Lambda environment variables in plaintext. They're visible to anyone with `GetFunctionConfiguration` and they show up in CloudFormation templates and in the console. Store a _reference_, not the value.
  - _"Parameter Store throughput?"_ — Default is low; there's a higher-throughput setting that costs money. 📌 Verify the current default TPS.
- **Trap / red flag:** "I put it in an env var, it's encrypted at rest." Encrypted at rest ≠ hidden from the console or from your IaC diff.
- **My hook:** UTEC VAPT — part of the hardening was getting credentials out of code and config and behind a managed store with scoped read permissions.

</details>

**Q6 🟠 KMS: customer-managed vs AWS-managed keys, and what is envelope encryption?**
<details>
<summary>Answer</summary>

- **30-sec answer:** An AWS-managed key (`aws/s3`, `aws/dynamodb`) is free, created for you, and you can't edit its key policy or use it cross-account. A **customer-managed key** costs a monthly fee plus request charges, but you control the key policy, rotation, grants, and you can share it cross-account — and critically, you can _deny_ access with it, which makes it a real isolation boundary. I default to AWS-managed and move to CMK when I need cross-account access, per-tenant isolation, or an auditable key policy.
- **Deep dive:** **Envelope encryption** is why KMS scales: KMS doesn't encrypt your 5 GB object. It generates a **data key**, returns it to you in plaintext _and_ encrypted under the CMK; you encrypt the data locally with the plaintext data key, throw the plaintext away, and store the encrypted data key next to the ciphertext. To decrypt, you send the encrypted data key back to KMS. So KMS handles small, constant-size operations regardless of payload size. On S3 this shows up as the **S3 Bucket Key** feature — without it, SSE-KMS makes a KMS call per object, which on a high-request-rate bucket both costs real money and can hit KMS request quotas; a bucket key derives a short-lived bucket-level key and cuts KMS calls dramatically. **Grants** are the fine-grained, temporary alternative to editing the key policy — AWS services use them internally.
- **Likely follow-ups:**
  - _"Key rotation?"_ — Annual automatic rotation for CMKs keeps old key material so old ciphertext still decrypts; it rotates the backing material, not the key ID. 📌 Verify current rotation options (on-demand rotation and configurable periods were added).
  - _"Cross-account encrypted S3 read fails. Why?"_ — The key policy doesn't allow the other account's role to `kms:Decrypt`. Bucket policy alone isn't enough.
- **Trap / red flag:** Thinking KMS encrypts the data itself. It doesn't, for anything of size.
- **My hook:** No deep KMS story → bridge: _"On UTEC I worked with SSE at the bucket level and IAM-scoped access; I understand envelope encryption and the bucket-key cost problem, but I haven't run a per-tenant CMK design."_

</details>

**Q7 🟠 Cognito user pools vs identity pools, and how do you validate a JWT?**
<details>
<summary>Answer</summary>

- **30-sec answer:** A **user pool** is the directory and the identity provider — it authenticates users and issues ID, access and refresh tokens. An **identity pool** (federated identities) exchanges a token from _some_ provider for **temporary AWS credentials**, so a browser or mobile app can call AWS services directly. Different jobs: one authenticates people, the other hands out IAM credentials. Most APIs need only the user pool.
- **Deep dive:** Validation, in order: fetch the pool's **JWKS** from `https://cognito-idp.{region}.amazonaws.com/{userPoolId}/.well-known/jwks.json` and cache it; verify the RS256 signature against the `kid` in the header; then check `iss` matches your pool, `exp` isn't past, `token_use` is `access` (or `id`, depending on what you're doing — don't accept either interchangeably), and `client_id`/`aud` matches your app client. In practice I use `aws-jwt-verify` rather than hand-rolling. Architecturally, API Gateway can do this for you: a **Cognito authorizer** on REST APIs or a **JWT authorizer** on HTTP APIs validates the token before your Lambda is invoked, so you never pay for an invocation on an unauthenticated request. When authorization is more than "is this token valid" — tenant checks, role lookups — I use a **Lambda authorizer** with result caching keyed on the token.
- **Likely follow-ups:**
  - _"ID token or access token for an API?"_ — Access token. The ID token is about _who the user is_, for the client; the access token carries scopes and is the one meant to be sent to a resource server.
  - _"Where do you store the token in a browser?"_ — §6.9 and §7.4: `localStorage` is XSS-exposed; an httpOnly, Secure, SameSite cookie moves the risk to CSRF, which you then handle. There's no free option.
- **Trap / red flag:** Decoding the JWT without verifying the signature. `jwt.decode` is not `jwt.verify` — that's a critical finding in any pentest.
- **My hook:** Vkonnect — API Gateway with **custom authorizers for JWT validation** on the migrated endpoints; UTEC VAPT covered auth and session handling.

</details>

**Q8 🟢 Map the OWASP API Top 10 to AWS controls.**
<details>
<summary>Answer</summary>

- **30-sec answer:** Most of the list is application logic — AWS can't fix broken object-level authorization for you — but several map cleanly onto platform controls, and the senior answer is knowing which ones _don't_.

| OWASP API risk | AWS / platform control | What's still on me |
|---|---|---|
| Broken object-level authz (BOLA) | — | **Entirely mine.** Every handler checks the resource belongs to the caller's tenant. §5.5 |
| Broken authentication | Cognito + API GW authorizer, short token TTLs | Refresh/rotation logic, logout |
| Broken object property authz | Request validation models, zod on input, explicit DTOs on output | Never returning the raw DB row |
| Unrestricted resource consumption | API GW throttling + usage plans, Lambda reserved concurrency, WAF rate rules | Pagination caps, query-complexity limits (GraphQL) |
| Broken function-level authz | Separate authorizers/roles per route group | Role checks in code |
| Unrestricted access to business flows | WAF bot control, rate limits per identity | Business-level abuse detection |
| SSRF | Egress restricted via SG/NACL, no broad NAT egress, IMDSv2 enforced | URL allow-listing before any outbound fetch |
| Security misconfiguration | Block Public Access, Config rules, Security Hub, `cdk-nag`/`cfn-guard` in CI | Headers, CORS, verbose error bodies |
| Improper inventory management | API GW stages + custom domains, WAF logging | Killing old versions; documenting them |
| Unsafe consumption of third-party APIs | Timeouts, circuit breakers, response validation | Treating partner responses as untrusted input |

- **Deep dive:** WAF sits in front of CloudFront, ALB or API Gateway with managed rule groups plus rate-based rules. Shield Standard is automatic; Shield Advanced is for organisations with a real DDoS threat model and a budget. I treat WAF as depth, not as the control — it buys you time during an attack, it doesn't make an endpoint correct.
- **Likely follow-ups:** _"Which of these have you actually fixed?"_ — Answer honestly from the VAPT list: injection, missing input validation, headers, rate limiting, dependency vulnerabilities.
- **Trap / red flag:** Claiming WAF prevents SQL injection. It filters known patterns; parameterised queries prevent it.
- **My hook:** **UTEC VAPT** — this is your strongest security story. Parameterised queries, a Joi/zod validation layer on every endpoint, CSP and security headers via Helmet, CORS tightened, rate limiting, `npm audit` in CI. Cleared with 0 critical / 0 high on the second audit and unblocked an enterprise onboarding.

</details>

**Snippet — a least-privilege Lambda execution role in CDK (note what `grant*` generates for you):**

```ts
import { Stack, StackProps } from 'aws-cdk-lib';
import { Table, AttributeType, BillingMode } from 'aws-cdk-lib/aws-dynamodb';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Runtime } from 'aws-cdk-lib/aws-lambda';
import { Construct } from 'constructs';

export class TelemetryStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const table = new Table(this, 'Machines', {
      partitionKey: { name: 'pk', type: AttributeType.STRING },
      sortKey: { name: 'sk', type: AttributeType.STRING },
      billingMode: BillingMode.PAY_PER_REQUEST,
    });

    const fn = new NodejsFunction(this, 'IngestFn', {
      runtime: Runtime.NODEJS_22_X, // 📌 verify current supported runtimes
      entry: 'src/handlers/ingest.ts',
      environment: { TABLE_NAME: table.tableName },
    });

    // Generates exactly dynamodb:PutItem/UpdateItem/BatchWriteItem/... on THIS table ARN.
    // Hand-writing this is where "dynamodb:*" on "*" creeps in.
    table.grantWriteData(fn);
  }
}
```

**Old answer → current answer (security defaults)**

| Interviewers still say | Current reality |
|---|---|
| "Make the bucket private with an ACL" | **ACLs are disabled by default** for buckets created since April 2023 (Object Ownership = Bucket owner enforced). Use policies. 📌 Verify |
| "Remember to turn on Block Public Access" | **On by default** for new buckets since April 2023. 📌 Verify |
| "Enable default encryption on the bucket" | **SSE-S3 applies to all new objects by default** since January 2023. 📌 Verify |
| "Use an IAM user for CI" | Use **OIDC federation** — no stored keys. §4.13 |
| "IMDS gives you instance credentials" | **IMDSv2** (session-token-required) is the default on new launches and should be _enforced_ — IMDSv1 is the classic SSRF-to-credentials path. 📌 Verify |

---

<!-- nav:start -->

---

[← Previous](./02-my-positioning.md) · [Folder index](./README.md) · [Next →](./04-aws-deep-dive-the-core-part-2.md)

<!-- nav:end -->
