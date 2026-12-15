---
title: AWS deep dive — the core (continued 9)
description: 'Part 11 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): AWS deep dive — the core (Infrastructure as Code…)'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 11/22
---

# AWS deep dive — the core (continued 9)

## 4.12 Infrastructure as Code

> 💪 **This is your differentiator.** Most engineers at 5–6 years consume infrastructure someone else wrote. You've written nested CloudFormation stacks for a 6M-user platform. Go deep here — it's one of the few places you can be _more_ experienced than the interviewer expects.

**Mental model**

- IaC's real value isn't automation, it's **reviewability and reproducibility**: the infrastructure change goes through the same PR, the same review and the same history as the code.
- **CloudFormation is a state machine AWS runs for you**; **Terraform is a state file you run.** That one difference explains most of the operational differences between them.
- **CDK is not a competitor to CloudFormation** — it synthesises to it. Everything you know about CFN still applies underneath.
- **Drift is the enemy.** Every console change makes the template a lie.
- **Stateful resources need `RETAIN`.** A stack delete should never be able to take a database with it.

---

**Q93 🔴 Nested stacks vs cross-stack exports — what's the trap?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Nested stacks** are child stacks created by a parent, with values passed as parameters and returned as outputs — the whole tree deploys and rolls back as one unit. **Cross-stack references** use `Export`/`ImportValue` between independent stacks. The trap with exports is that **an exported value cannot be changed or deleted while another stack imports it** — so a "shared infrastructure" stack exporting a VPC ID, subnet IDs and security groups becomes permanently frozen: any update that would modify an exported resource is rejected, and you can't delete the stack at all. Untangling it later is genuinely painful.
- **Deep dive:** What I'd do instead: for values that _must_ be shared, publish them to **SSM Parameter Store** and have consuming stacks read them at deploy time — you get the sharing without the hard dependency, at the cost of losing CloudFormation's dependency enforcement (a change can now break a consumer without CloudFormation stopping you, so you need a pipeline that redeploys consumers). Nested stacks avoid the export problem but have their own costs: the whole tree is one deployment unit, so a failure in one child rolls back everything, and the parent's change set doesn't always show you what will actually change deep in the tree. My rule: **nested stacks for things that genuinely share a lifecycle** (an API and its functions and its tables), **separate stacks with SSM lookups across lifecycle boundaries** (network vs application), and **exports almost never**.
- **Likely follow-ups:**
  - _"How do you split a monolithic stack?"_ — Carefully. Resources can't move between stacks without being recreated, unless you use **resource import** — remove them from the old stack with `DeletionPolicy: Retain`, then import them into the new one. Rehearse it in a non-production account first.
  - _"What's a change set?"_ — A preview of what an update will do, including **replacements**, which is the thing that matters: a property change that forces replacement on an RDS instance is a data-loss event you want to see before you approve it.
- **Trap / red flag:** Not knowing that exports lock. It's the single most expensive CloudFormation lesson and having learned it is a credibility marker.
- **My hook:** 🎯 **Your territory.** UTEC nested CloudFormation stacks. `[Fill in: how you split them — network / data / API / workers? — and one thing that went wrong.]` The "one thing that went wrong" is what makes this answer land.

</details>

**Q94 🔴 A stack is stuck in `UPDATE_ROLLBACK_FAILED`. What do you do?**
<details>
<summary>Answer</summary>

- **30-sec answer:** That state means the update failed _and_ the rollback also failed — usually because a resource was changed or deleted outside CloudFormation, or a resource can't return to its previous state (an S3 bucket that isn't empty, a security group still referenced, a Lambda whose code artifact is gone). The recovery is **`ContinueUpdateRollback`**, and if specific resources keep failing you pass `ResourcesToSkip` for them — CloudFormation then marks those as `UPDATE_COMPLETE` without touching them, which gets the stack back to a usable state at the cost of the template no longer matching reality for those resources. You then reconcile them deliberately.
- **Deep dive:** The important follow-through is the reconciliation: after skipping resources, run **drift detection** to see exactly where the template and reality disagree, then fix each one — either by manually restoring the resource to the template's state or by updating the template to match. Skipping and walking away leaves a landmine for the next deploy. Prevention is the real answer: no console changes in production (enforce with IAM — deny mutating actions to humans in the production account and make the pipeline role the only thing that can change infrastructure), **stack policies** to protect critical resources from replacement, and `DeletionPolicy: Retain` plus `UpdateReplacePolicy: Retain` on anything stateful.
- **Likely follow-ups:**
  - _"What if `ContinueUpdateRollback` won't work at all?"_ — Worst case you delete and recreate the stack, which is why `Retain` on stateful resources is what makes that survivable. It's a bad day, not a catastrophe, _if_ you planned for it.
  - _"How did it happen?"_ — CloudTrail will tell you who changed what outside the pipeline.
- **Trap / red flag:** Having only read about this. If you've done it, say so with the detail — it's an unmistakable "has operated production" signal.
- **My hook:** 🎯 Your §3.4 bridge already says _"a bad afternoon you only have once."_ `[Fill in the actual incident if you had one.]`

</details>

**Q95 🔴 CDK vs CloudFormation vs Terraform vs SAM — which would you pick here and why?**
<details>
<summary>Answer</summary>

- **30-sec answer:** My honest answer is **whatever the team already uses**, because IaC consistency is worth more than my preference — a second tool means two state models, two review processes and two ways to be surprised. If it's greenfield and the team is TypeScript-first, I'd pick **CDK**: the same language as the application, real types and IDE support, L2 constructs that generate sane defaults and least-privilege IAM, and it synthesises to CloudFormation so everything I know about stacks, change sets and drift still applies.

| | CloudFormation | CDK | Terraform | SAM |
|---|---|---|---|---|
| Language | YAML/JSON | TypeScript/Python/… | HCL | YAML (CFN superset) |
| State | Managed by AWS | Managed by AWS (it _is_ CFN) | **Your state file + locking** | Managed by AWS |
| Multi-cloud | ❌ | ❌ (mostly) | ✅ | ❌ |
| Abstraction | Low | **High** (L2/L3 constructs) | Modules | Serverless-specific |
| Preview | Change sets | `cdk diff` | `terraform plan` | Change sets |
| Testing | `cfn-lint`, `cfn-guard` | **Unit tests + assertions** | `terratest`, `tflint` | Same as CFN |
| Best for | Explicit control, AWS-only | AWS-only teams who write code | Multi-cloud, existing TF estate | Pure serverless, fast local dev |

- **Deep dive:** The CDK trade-offs I'd name unprompted, because pretending it's free is the junior answer: (1) **The abstraction hides things** — an L2 construct may create resources you didn't ask for (log groups, roles, custom resources), and you need `cdk diff` and occasionally the synthesised template to know what you're actually deploying. (2) **Version churn** — CDK upgrades can produce surprising diffs. (3) **It's still CloudFormation underneath**, so all the CFN limits apply (resource counts, the same `UPDATE_ROLLBACK_FAILED` states). Against that, **`cdk diff` plus assertion tests plus `cdk-nag`** for security rules in CI is a genuinely better workflow than reviewing 900 lines of YAML.
- **Likely follow-ups:**
  - _"Terraform's state — what's the operational crux?"_ — The **remote backend and locking**. State in S3; historically you needed a DynamoDB table for locking, but **Terraform 1.10+ supports native S3 state locking via `use_lockfile`** 📌 (verify the version and current guidance). Without locking, two concurrent applies corrupt state. And state contains secrets in plaintext, so the bucket must be encrypted and tightly controlled.
  - _"Workspaces vs separate state per environment?"_ — Separate state files (and ideally separate accounts) per environment. Workspaces share a backend and a configuration and make it too easy to apply to the wrong environment.
- **Trap / red flag:** "Terraform is better than CloudFormation" as a blanket statement. They make different trade-offs and the team's existing estate usually decides it.
- **My hook:** ✅ CFN depth is real. Be precise about the CDK/Terraform boundary per §3.4 — the calibrated answer beats the confident one.

</details>

**Q96 🟠 What does `cdk bootstrap` do, and what are L1/L2/L3 constructs?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Bootstrap** provisions the resources CDK needs in an account/region before it can deploy: an S3 bucket and ECR repository for assets (bundled Lambda code, Docker images), plus a set of IAM roles the CLI assumes to do the deployment. It's a one-time per account/region step and it's why a fresh account fails on the first `cdk deploy`. **Constructs** come in three levels: **L1** (`Cfn*`) is a one-to-one mapping to a CloudFormation resource, auto-generated, no defaults. **L2** is the curated AWS-authored abstraction with sensible defaults and `grant*` methods. **L3** ("patterns") composes several resources into a solution, e.g. an ALB-fronted Fargate service in a few lines.
- **Deep dive:** The practical guidance: use L2 by default; drop to L1 via the **escape hatch** (`node.defaultChild as CfnBucket`) when you need a property the L2 doesn't expose — which happens whenever a new AWS feature ships ahead of the construct library. Be cautious with L3: they're excellent for getting started and opaque when you need to change one thing. The bootstrap roles are also a security consideration — they're powerful, and in a multi-account setup you scope which accounts may deploy into which via the trust policy.
- **Likely follow-ups:** _"How do you test CDK?"_ — `assertions` module: synth the stack and assert on the template (`Template.fromStack(stack).hasResourceProperties(...)`), plus snapshot tests to catch unintended diffs. That's a real advantage over YAML.
- **Trap / red flag:** Not knowing bootstrap exists — it's the first thing anyone hits.
- **My hook:** ⚠️ Light experience. The CDK snippets in §4.1 and §4.3 are yours to walk through; do so and be honest about depth.

</details>

**Q97 🟠 How do you manage multiple environments and accounts?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Separate AWS accounts per environment** — dev, staging, production — as the primary isolation boundary, under AWS Organizations with SCPs as guardrails. Accounts give you hard blast-radius separation, independent quotas, and clean cost attribution in a way that tags and prefixes within one account never do. Then one pipeline promotes the **same artifact** through the accounts, with configuration supplied per environment rather than rebuilt.
- **Deep dive:** Configuration per environment should be data, not divergent code: CDK context or a config module keyed by environment, and runtime config in SSM Parameter Store per account. The rule I'd insist on: **no `if (env === 'prod')` branches in infrastructure code** beyond sizing parameters, because then production is the least-tested configuration you own. For CloudFormation across accounts, **StackSets** deploy a template to many accounts/regions from a management account — right for organisation-wide baselines (logging, guardrails, IAM roles), overkill for application stacks. **CDK Pipelines** is the CDK-native version: a self-mutating pipeline that updates itself when you change the pipeline definition, then deploys to each stage.
- **Likely follow-ups:** _"How do you stop someone deploying to prod manually?"_ — IAM: humans get read-only in production; only the pipeline role can mutate. Break-glass access exists, is alarmed, and is reviewed.
- **Trap / red flag:** One account with `dev-` and `prod-` prefixes. One typo away from an incident, and quota exhaustion in dev throttles production.
- **My hook:** `[Fill in: how many accounts did UTEC use? If it was one account with prefixes, say so honestly and say what you'd change — that's a fine answer.]`

</details>

**Q98 🟢 Drift detection, custom resources and deletion policies.**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Drift detection** compares the live resources against the template and reports differences — I'd run it on a schedule and alarm on drift, because drift silently turns your template into fiction and the next deploy is where you find out. **Custom resources** (a Lambda backing a CloudFormation resource type, or the newer CloudFormation Registry resource types) are the escape hatch for things CloudFormation can't do natively — seeding a table, creating an OpenSearch index and its mapping at deploy time, calling a third-party API. **`DeletionPolicy: Retain`** and **`UpdateReplacePolicy: Retain`** on stateful resources are non-negotiable.
- **Deep dive:** Custom resources are powerful and are also the most common source of stacks that get stuck: if the Lambda fails to send its response signal to the pre-signed S3 URL, CloudFormation waits for the full timeout (up to an hour) and then fails. Rules: always respond, including from your error handler; make the handler idempotent because it can be invoked more than once; and handle `Delete` properly — a `Delete` handler that throws will block stack deletion forever. `cfn-response` exists to get this right; use it rather than hand-rolling the HTTP PUT.
- **Likely follow-ups:** _"What does `UpdateReplacePolicy` protect against?"_ — A property change that forces resource replacement (renaming a DynamoDB table, changing an RDS engine in certain ways). Without it, the old resource — and its data — is deleted.
- **Trap / red flag:** Not knowing that replacement is a thing. A change set that says "Replacement: True" on a database is the most important line in any CloudFormation review.
- **My hook:** ✅ CFN depth again. If you've written a custom resource, lead with it — it's an unusual thing to have done at this level.

</details>

**Q99 🟢 How do you review an infrastructure PR?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Same rigour as an application PR plus three infrastructure-specific checks. First, **what gets replaced** — I read the change set or `cdk diff` for replacements on stateful resources before I read anything else. Second, **IAM** — does any policy have `*` on actions or resources, and could it be scoped to a resource ARN. Third, **deletion and retention** — do stateful resources have `Retain`, are log groups created with an explicit retention (an implicitly-created log group defaults to never expire, which is a slow-growing bill).
- **Deep dive:** Automate what you can so review is about judgement rather than checklist: **`cfn-lint`** and **`cfn-guard`** or **`cdk-nag`** in CI to enforce rules (no open security groups, encryption on, no public buckets), a **plan/diff posted as a PR comment** so reviewers see the actual effect rather than the source diff, and **snapshot tests** so unintended changes to shared constructs surface immediately. The cultural point: infrastructure PRs get _less_ review than code PRs in most teams, and the blast radius is larger. Saying that out loud is a good senior signal.
- **Likely follow-ups:** _"Who approves a production apply?"_ — A manual approval gate in the pipeline, with the diff attached.
- **Trap / red flag:** Approving infra PRs by reading only the source diff.
- **My hook:** Code review is explicitly in the JD ("participate in code reviews to ensure high code quality"). This answer shows you review infrastructure with the same seriousness — that's the mentoring/quality signal they're asking for.

</details>

**Gotchas & old-vs-current — IaC**

| Interviewers still say | Current reality |
|---|---|
| "Terraform needs a DynamoDB table for state locking" | 📌 **Verify** — S3 **native state locking** (`use_lockfile`) landed in Terraform 1.10+; the DynamoDB table is no longer required |
| "CDK is a different tool from CloudFormation" | CDK **synthesises to** CloudFormation. Every CFN behaviour and limit still applies |
| "Use `Export`/`ImportValue` to share values" | Exports **lock** the exporting stack. Prefer SSM Parameter Store across lifecycle boundaries |
| "Stacks are fine, just delete and recreate" | Only with `DeletionPolicy: Retain` on stateful resources — otherwise that's a data-loss event |
| "cfn-nag" | Still exists; **`cdk-nag`** and **`cfn-guard`** are the current AWS-supported paths 📌 |

---

## 4.13 CI/CD on AWS

**Mental model**

- **Build once, promote the same artifact.** If staging and production build separately, you tested a different binary than you shipped.
- **No long-lived credentials in CI.** OIDC federation to an IAM role is the current answer, and "we store an access key as a secret" is the answer that dates you.
- **A pipeline is a series of gates, not a series of steps.** Each gate should be able to stop the release.
- **A deploy that can't roll back automatically isn't a safe deploy** — the canary needs an alarm wired to it.
- **Database migrations are the hard part**, because they're the one step that isn't reversible by redeploying.

---

**Q100 🔴 How do you authenticate GitHub Actions to AWS without storing keys?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **OIDC federation.** I register GitHub's OIDC provider (`token.actions.githubusercontent.com`) as an identity provider in the account, then create an IAM role whose trust policy accepts tokens from that provider **with a condition on the `sub` claim** pinning the specific repository and branch or environment. The workflow requests an OIDC token with `permissions: id-token: write` and exchanges it for short-lived AWS credentials. No secrets stored, nothing to rotate, nothing to leak.
- **Deep dive:** The condition is the whole security model, and it's the part people get wrong. A trust policy that only checks the audience (`sts.amazonaws.com`) and not the `sub` claim will accept a token from **anyone's** GitHub repository — that's a complete account compromise waiting to happen. The `sub` should pin `repo:org/repo:ref:refs/heads/main` or, better, `repo:org/repo:environment:production` combined with GitHub environment protection rules, so only a reviewed deployment to that environment can assume the production role. I'd also have **separate roles per environment** with different permissions — the dev role can't touch production — and keep the deployment role's permissions scoped to the stacks it manages rather than `AdministratorAccess`, which is what most pipelines quietly end up with.
- **Likely follow-ups:**
  - _"CodePipeline instead?"_ — CodePipeline/CodeBuild/CodeDeploy is the AWS-native path: no federation needed (it's already IAM), tight CodeDeploy integration for Lambda and ECS deployments, and it stays inside your VPC/account boundary. The trade-off is a less pleasant developer experience and less ecosystem than GitHub Actions. If the team is on GitHub, I'd use Actions for build/test and CodeDeploy for the traffic-shifting deploy.
  - _"What about the artifact?"_ — Built once, pushed to ECR or an S3 artifact bucket with an immutable identifier (git SHA), and every environment deploys _that_.
- **Trap / red flag:** "We store `AWS_ACCESS_KEY_ID` in GitHub secrets." It works, and it's the thing a senior engineer is expected to have moved past.
- **My hook:** Reapmind CI/CD (CodeCommit + Amplify + a backend pipeline) — AWS-native, so credentials weren't the problem; say that, and say OIDC is what you'd use for GitHub-hosted repos. `[Verify what Reapmind actually used before claiming specifics.]`

</details>

**Q101 🔴 What gates would you put in a pipeline for a serverless API?**
<details>
<summary>Answer</summary>

- **30-sec answer:** In order: **lint and type-check** (fast, catches most of it), **unit tests** with a coverage floor, **build once** and record the artifact, **IaC checks** (`cdk diff` posted to the PR, `cdk-nag`/`cfn-guard` rules), **integration tests** against real or emulated AWS (LocalStack or a deployed ephemeral stack), **deploy to staging**, **post-deploy smoke tests** against the deployed stage, then a **manual approval** for production, a **canary deploy** with an alarm-driven automatic rollback, and **post-deploy smoke tests again** in production.
- **Deep dive:** The smoke-test-after-deploy gate is the one most pipelines skip and it's the one that catches the failures unit tests never will — a wrong environment variable, a missing IAM permission, a resource that exists in staging and not production. That's exactly the gate I've run in production: **the pipeline executed the full Postman collection after each deploy and emailed the report to the client and the team, and that report was the deploy sign-off.** The modern version of that is a Newman run in the pipeline failing the stage on a non-2xx, plus a CodeDeploy `AfterAllowTraffic` hook so the canary rolls back on failure rather than a human reading an email. Other gates worth naming: **contract tests** if other teams consume the API, **dependency and secret scanning** (`npm audit`, Dependabot, a secret scanner so a committed key never reaches a build log), and **database migrations as an explicit gated step** before the application deploy.
- **Likely follow-ups:**
  - _"Where do migrations run?"_ — A dedicated step: forward-only, idempotent, run once (not from application startup where N containers race), and expand/contract so the old code still works (§4.7 Q64).
  - _"How long should the pipeline take?"_ — Fast enough that people don't batch changes to avoid it. If it's 40 minutes, developers merge big risky changes; if it's 8, they merge small safe ones. That's a culture argument, not just an engineering one.
- **Trap / red flag:** Tests that only run pre-merge. The deployed artifact in the real environment is a different thing from the code on your laptop.
- **My hook:** 🎯 **iProgrammer — the Postman post-deploy gate emailed as sign-off.** This is your most distinctive CI/CD story. Lead with it, then say what you'd modernise.

</details>

**Q102 🟠 Canary deploys with automatic rollback — how do you actually wire it?**
<details>
<summary>Answer</summary>

- **30-sec answer:** For Lambda: publish a version, and have **CodeDeploy** shift traffic on the alias (canary 10% for 5 minutes, then the rest) with **CloudWatch alarms** attached to the deployment group. If an alarm goes into ALARM during the bake, CodeDeploy shifts everything back to the previous version automatically. For ECS: blue/green with CodeDeploy, the same alarm wiring, and the listener swaps back on failure. SAM and CDK both generate this configuration.
- **Deep dive:** The design questions are which alarms and how long to bake. Alarms should include at least the function's `Errors` rate and p99 `Duration`, and ideally a **business metric** — "readings successfully indexed per minute" catches a class of failure that technical error rates don't (the function returns 200 and does the wrong thing). Bake time has to be long enough for the canary to accumulate statistically meaningful traffic: on a low-traffic endpoint, 5 minutes at 10% may be three requests, so the canary proves nothing and you're better off with a longer linear rollout or a synthetic canary generating traffic. That trade-off — **canaries need traffic to be meaningful** — is a good thing to raise unprompted.
- **Likely follow-ups:**
  - _"What can a canary not catch?"_ — Anything that needs time or volume: a slow memory leak, a schema change that only breaks month-end processing, or a failure mode that only appears at full load.
  - _"Provisioned concurrency during a shift?"_ — Must be provisioned on the new version too, or the canary traffic eats cold starts and your latency alarm fires for the wrong reason (Q17).
- **Trap / red flag:** A canary with no alarms attached. Common, and it's theatre.
- **My hook:** Vkonnect — zero-downtime deploys. Be precise about what you actually had (§3.5).

</details>

**Q103 🟠 Feature flags and configuration — where does AppConfig fit?**
<details>
<summary>Answer</summary>

- **30-sec answer:** Feature flags decouple _deploy_ from _release_: ship the code dark, turn it on for a subset, turn it off instantly if it misbehaves — without a rollback. **AWS AppConfig** is the managed version: configuration profiles with validators, gradual deployment strategies (roll the flag out over N minutes), and automatic rollback if a CloudWatch alarm fires — the same safety model as a canary, applied to configuration. From Lambda you read it via the AppConfig extension, which caches locally so you're not making an API call per invocation.
- **Deep dive:** The discipline flags need: every flag has an **owner and an expiry**, because a codebase with 200 stale flags has 2^200 untested configurations and nobody knows which branches are live. I'd also distinguish **release flags** (short-lived, delete after rollout) from **operational flags** (long-lived kill switches for expensive features — which are genuinely valuable to keep). The AppConfig validator feature is underrated: a bad configuration push can take a system down exactly like a bad deploy, and a JSON Schema or Lambda validator stops it at the door.
- **Likely follow-ups:** _"Flags vs environment variables?"_ — Environment variables need a deploy to change; flags change at runtime. Use variables for things that are properties of the environment, flags for things you want to change without shipping.
- **Trap / red flag:** Treating flags as free. They're conditional complexity with a maintenance cost.
- **My hook:** No AppConfig story → bridge: _"I've done the same thing with config in a database or parameter store; AppConfig adds the validation and the gradual rollout with rollback, which is the part I'd have had to build."_

</details>

**Q104 🟢 Trunk-based vs GitFlow, and what does that mean for the pipeline?**
<details>
<summary>Answer</summary>

- **30-sec answer:** **Trunk-based** — short-lived branches, merged to main daily, main always deployable, releases cut from main — is what I'd argue for, because it keeps merges small and makes continuous deployment possible. **GitFlow** (develop, release branches, hotfix branches) makes sense when you ship versioned software to customers who upgrade on their own schedule, and it's overhead when you deploy a service you control several times a week.
- **Deep dive:** The connection to everything else in this section: trunk-based only works if the pipeline is fast and trustworthy and if you have **feature flags** for anything that spans more than a day's work. Without flags, trunk-based means either long branches (back to GitFlow) or half-built features in production. So the branching model isn't an isolated preference — it's a consequence of your testing and flagging maturity. With a vendor/client setup there's often also a client-driven release calendar, which pushes toward release branches; I'd adapt rather than evangelise.
- **Likely follow-ups:** _"How do you handle a hotfix?"_ — On trunk-based: fix on main, deploy through the same pipeline with the same gates. If the pipeline is too slow to hotfix through, that's a pipeline problem, not a reason for a separate process.
- **Trap / red flag:** Arguing dogmatically for either. The right answer is about team size, release cadence and test confidence.
- **My hook:** `[Fill in: what UTEC/Reapmind actually used. Either answer is fine; having a reasoned opinion about it is the point.]`

</details>

**Snippet — GitHub Actions deploying CDK with OIDC (no stored keys):**

```yaml
name: deploy
on:
  push:
    branches: [main]

permissions:
  id-token: write   # required to request the OIDC token
  contents: read

jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test -- --coverage
      - run: npm audit --audit-level=high

  deploy-staging:
    needs: build-test
    runs-on: ubuntu-latest
    environment: staging          # GitHub environment protection rules apply here
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          # The trust policy on this role MUST pin the sub claim to this repo+environment.
          role-to-assume: arn:aws:iam::111122223333:role/gha-deploy-staging
          aws-region: us-east-1
      - run: npx cdk deploy --require-approval never --all
      # The gate that catches what unit tests cannot: hit the deployed stage.
      - run: npx newman run postman/smoke.json --env-var baseUrl=$STAGING_URL
        env:
          STAGING_URL: ${{ vars.STAGING_URL }}

  deploy-prod:
    needs: deploy-staging
    runs-on: ubuntu-latest
    environment: production       # manual approval configured on the GitHub environment
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::444455556666:role/gha-deploy-prod
          aws-region: us-east-1
      - run: npx cdk deploy --require-approval never --all
      - run: npx newman run postman/smoke.json --env-var baseUrl=$PROD_URL
        env:
          PROD_URL: ${{ vars.PROD_URL }}
```

---

<!-- nav:start -->

---

[← Previous](./10-aws-deep-dive-the-core-part-8.md) · [Folder index](./README.md) · [Next →](./12-aws-deep-dive-the-core-part-10.md)

<!-- nav:end -->
