---
title: Kaiser Permanente — IT Applications Engineer / Node.js Full Stack
description: 'Prerequisites: 03-NodeJS/01-event-loop.md · 03-NodeJS/05-express-design.md · 06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md Related:…'
tags: [company, kaiser, permanente]
status: active
updated: 2026-12-15
last_reviewed: 2026-09-07
next_review: night-before-interview
sources_verified: 2026-09-07 pass 3 (IC3 JD = recruiter paste, no URL — unverifiable; Engineer III req 1428465 and Engineer IV req 1428450 fetched live; Glassdoor/AmbitionBox/Fishbowl blocked — see Sources)
---

# Kaiser Permanente — IT Applications Engineer / Node.js Full Stack

> **Rule of this file:** anything already covered by a topic file is a link, not a restatement. Only KP-specific content lives here.

**Prerequisites:** [03-NodeJS/01-event-loop.md](../../03-NodeJS/01-event-loop.md) · [03-NodeJS/05-express-design.md](../../03-NodeJS/05-express-design.md) · [06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md)
**Related:** [recro-cheq-nodejs-prep.md](../recro-cheq/README.md) (§4 Python/Shell, §8 Docker/K8s/CI-CD — **the highest-reuse file for this req**) · [HCLTech MERN](../hcltech-mern/README.md) (§4B.3 Docker, Next.js one-liners) · [encora-L2-backend-engineer.md](../encora-l2-backend/README.md) (K8s Q&A) · [EY→HDFC-Ergo](../ey-hdfc-ergo-apigee/README.md) (Apigee/Postgres — **now parked**, see §3.10) · [healthsystems](../healthsystems/README.md) (FHIR/HL7)

> **What changed on 2026-09-07 (pass 3):** a **third KP stack** arrived — an **IC3 / Engineer III** JD naming MongoDB, Jenkins/GitLab CI, Docker, Python/Bash/Ruby and Next.js. It contradicts the Engineer IV req this file was rebuilt around eight hours ago (Apigee, Cosmos, AKS/KEDA, GitHub Actions). §0 is net-new and explains why. §1–§3 and §5–§9 are re-cut for IC3. The Engineer IV material is **parked in §3.10, not deleted** — same treatment the SQL Server/Oracle material got, and for the same reason.

---

## 0. Which req are you actually in? — read this before anything else

Four passes at "the KP stack" have now produced four different answers. That is the finding, not a failure of research:

| Evidence set | Level | Source quality | Stack it names |
|---|---|---|---|
| **IC3 JD (this refresh)** | **Engineer III / IC3**, 3–6 yrs | ⚠️ **recruiter/vendor paste, no URL, unverifiable** | **Node + MongoDB**, React/**Angular**, **Python (pref) / Bash / Ruby**, **Docker + K8s (exposure)**, **Jenkins + GitLab CI**, Git/GitHub/**Bitbucket**, **Next.js** + Express |
| Req **1428465**, Engineer III, Greensboro | Engineer III | ✅ live JD, fetched 09-07 | **Angular, HTML5, CSS, GraphQL** · Azure/AWS/GCP · **Java, Node.js, NoSQL DBs** |
| Req **1428450**, Engineer IV, Greensboro | Engineer IV / IC4 | ✅ live JD, fetched 09-07 | Node/TS, **Apigee**, **AKS + KEDA**, GitHub Actions, OAuth/certs, **Cosmos + Postgres**, qTest/Karate/SonarQube |
| First draft, 09-03 | — | ❌ assumption, retracted | SQL Server/Oracle/**Jenkins** — _retracted on 09-07, and the Jenkins half is now back in play_ |

Search also surfaces sibling titles: _IT Applications Engineer IV, Full-Stack (Angular, Java, Node.js, **AEM**)_, _Engineer IV, Java/NodeJS_, _Engineer III, Mobile — Android/Java_. ⚠️ Titles only; contents not fetched.

**The conclusion to internalize: there is no "Kaiser Permanente stack."** KP runs 30+ semi-independent squads and each req is a _team's_ stack. Consequences for how you use this file:

1. **Prep the req in hand.** For this interview that is §1.2 → §3.6. Everything else is parked.
2. **Never say "I know Kaiser runs Apigee and Cosmos"** — that's a different team. Getting caught asserting the wrong estate is worse than not knowing.
3. **Ask, at the recruiter screen:** _"Which team and which stack — is this the MongoDB/Jenkins side or the Cosmos/Apigee side?"_ This is a genuinely differentiating question here, not a filler question. §7.4 Q1.
4. Because a **recruiter paste can be stale, mis-pasted, or a generic vendor template**, treat §1.2 as high-probability but unconfirmed until the recruiter names the team.

---

## 1. Company / Role Snapshot

**Who they are.** Largest US nonprofit integrated payer-provider — **12.5M members, 39 hospitals, 235,000+ employees and physicians**. Both insurer _and_ care-delivery org, so software is internal-facing (clinician/claims tooling) and member-facing (kp.org, mobile). Core clinical platform is **Epic-based "KP HealthConnect"** with **My Health Manager** as the member portal; claims run on Epic Tapestry / KP ClaimsConnect. Your team builds _around_ these systems — integration-heavy, not greenfield.

**The IT org.** ~**6,000 IT professionals**, 6.9 PB of data, Computerworld "Best Places to Work in IT" 14 years running. **30+ co-located business/IT squads, 1,000+ developers, ~82 production releases a year**, microservices + PaaS. **60% of patient encounters now run through kp.org or the mobile app** — the single best justification for why they hire Node engineers at all. Use that number.

### 1.1 The IC3 JD, as pasted

| Field | Value |
|---|---|
| Title | **IT Applications Engineer III** — "Node JS Full Stack" |
| Level | **IC3**, individual contributor, no reports |
| Experience | **3–6 years** |
| Must-have | Node.js · React **or Angular** · **Python (preferred), Bash/Ruby** — _"strong scripting and programming experience"_ · **Docker, Kubernetes** · **CI/CD: Jenkins, GitLab CI**, pipeline automation · **Git, GitHub, Bitbucket, branching strategies, Git workflows** · Software development / **SDLC / DevOps, 3+ yrs** |
| Backend | **Node.js with MongoDB** (NoSQL) |
| Frameworks | **Next.js, Express.js**, "extensive integration with backend services" |
| Docker, spelled out | _"set up a local development environment, containerize applications using Docker, deploy them, and configure/run CI/CD pipelines… build and run Docker containers in their local environment"_ |
| K8s, at this level | **"For IC3 — Docker/Kubernetes (Exposure)"** |
| Soft skills | Good communication |
| Good-to-have | **NA** (nothing — the must-have list _is_ the whole bar) |

**Two things to read off this JD that most candidates will miss:**

- **The Docker sentence is a task description, not a skill bullet.** "Should be able to set up a local development environment… build and run Docker containers in their local environment" is how you write a req when someone in the loop is going to _watch you do it_, or grill you on what you typed last week. Per this repo's own rule, having read a Dockerfile is not evidence you can write one — **§3.2 is a drill, not a reading list.**
- **"Kubernetes (Exposure)" is permission to be honest.** KP wrote the level qualifier into the JD themselves. The right answer is the honest-framing script in [recro-cheq §8.3](../recro-cheq/README.md) — object model fluency, no production claim. Do **not** oversell K8s here; at IC3 it buys nothing and costs credibility.

### 1.2 The level trap — Engineer III vs IV, with verified numbers

This is the highest-stakes section in the file. The two Greensboro reqs let you compare KP's own bands directly:

| | **Engineer III** (req 1428465, ✅ fetched) | **Engineer IV** (req 1428450, ✅ fetched) |
|---|---|---|
| Min experience | **BS + 2 yrs** software development | **BS + 6 yrs** software development |
| Also required | 1 yr web-based applications · 1 yr web application frameworks | **3 yrs SDLC project implementation** · **1 yr technical leadership** |
| Preferred | 1 yr cloud · 1 yr microservices & APIs | 1 yr Director-level+ interaction · 3 yrs systems analysis |
| US band | **$98,800 – $127,820** | **$114,900 – $148,610** |
| Midpoint | $113,310 | $131,755 |

**You are ~6 YOE against a band whose floor is 2 years and whose stated range tops out at 6.** You are not a marginal IC3 candidate — you are at or past the ceiling of the band. That creates three real risks and one lever:

- **Down-level risk.** IC3 comp is ~**14% below IC4** at the US midpoint. If the India bands track that ratio, the reported IC4 offer of [figure kept offline]PA implies IC3 ≈ **[figure kept offline]PA** (⚠️ inference from the US ratio, not a reported India number — §8).
- **Ceiling risk.** Joining at the top of a band means your first raise is a promotion case, not a raise. Ask §7.4 Q5 about IC3→IC4 timing _before_ you accept.
- **Over-qualification read.** Enterprise panels do reject "too senior for the band" on retention grounds. Counter it by leading with _build_ stories, not _leadership_ stories — at IC3 they are buying hands-on throughput.
- **The lever:** the Engineer IV min quals (6 yrs + 1 yr technical leadership) are ones **you already meet** — your 245-Lambda migration ownership plus mentoring is exactly the "technical leadership with or without direct reports" clause. So the recruiter-screen ask is legitimate and cheap: _"I map to the Engineer IV minimums on paper — is IC4 open on this team, or is this role fixed at III?"_ Ask it in round 0, **before** you invest in the loop. Level is far easier to move before an offer exists than after.

### 1.3 The India track (reported, not JD-confirmed)

KP is standing up an India GCC — **Pune (Balewadi, moving to Hinjewadi Phase 2)** and **Hyderabad**, levelled **IC3/IC4/IC5**. The pasted JD's explicit "IC3" and "3–6 Yrs, IC Role" phrasing matches that leveling scheme and reads as India-track, which is consistent with (but not proof of) an India req. Reported specifics:

- **3-round pipeline with an outsourced first round:** InCruiter or **RiseBird** (interview-as-a-service) → **KP India** panel → **KP US** team round. Separately, vendor **FloCareer** reports **2,914 structured interviews** for KP with **64% pass-through** and 22-hour feedback turnaround. §4.2 is why this changes your prep.
- Reported IC4 offer: **[figure kept offline]PA (32 fixed + 2 variable)**, React developer, 6.8 YOE, Pune. Pune reported ~[figure kept offline] higher fixed than Hyderabad.
- Reported **3 days/week WFO**; one report of a **2pm–11pm** US-overlap shift. **Ask about shift explicitly** — it is the most common unpleasant surprise at US-healthcare GCCs.

⚠️ All of §1.3 is candidate-reported from forums that were blocked on re-fetch. Confirm every number with the recruiter.

### 1.4 The bar at IC3

**Enterprise-practical, not algorithmic-elite.** Glassdoor difficulty **2.88–3.0 / 5**, **60–67% positive**, **29–35 day** process. Reported coding questions are genuinely easy — _reverse a string_, _remove duplicates from an array_. Weight sits elsewhere: **system design in ~58% of reported loops**, plus DB depth, REST/microservices judgment, incident stories, and SDLC fluency.

**What shifts at IC3 versus the IV file this replaced:**

| Weight | IC4 (previous cut) | **IC3 (this cut)** |
|---|---|---|
| Hands-on build (Docker, endpoint, Mongo query) | medium | **highest** |
| System design | high (~58%) | still ~58%, but **scoped to one service**, not a platform |
| Technical leadership / mentoring / Director-level | required qual | **de-emphasized — don't lead with it** |
| Deep platform (Apigee, KEDA, mutation testing) | high | **parked** (§3.10) |
| Scripting (Python/Bash) | absent | **named must-have → your #1 gap (§3.1)** |
| CI/CD tooling specifics | GitHub Actions | **Jenkins + GitLab CI → repo near-zero (§3.3)** |

**The Java caveat still holds:** **~72% of reported KP engineering interviews are Java/Spring Boot** — and both fetched reqs name Java alongside Node. Your interviewer may well be a Java engineer probing Node through a Java lens. Rehearse the translations: event loop vs thread pool, `async/await` vs `CompletableFuture`, npm vs Maven, PM2/cluster vs JVM threads. §5 Q6 is the specific reported question.

---

## 2. JD → Repo Coverage Map

Rebuilt against the IC3 must-have list. Line-level evidence cited where a claim of coverage is doing real work.

| JD requirement (IC3) | Repo coverage | Status |
|---|---|---|
| **Node.js backend** (primary) | [01-event-loop](../../03-NodeJS/01-event-loop.md) · [02-async-patterns](../../03-NodeJS/02-async-patterns.md) · [03-streams-workers](../../03-NodeJS/03-streams-workers.md) · [04-error-handling](../../03-NodeJS/04-error-handling.md) · [06-mnc-FAQ](../../03-NodeJS/06-mnc-frequently-asked.md) | ✅ strongest area |
| **Express.js** | [05-express-design](../../03-NodeJS/05-express-design.md) · security hardening in [recro §3F](../recro-cheq/README.md) | ✅ |
| **MongoDB** (the JD's named DB) | [03-mongodb-schema-aggregation](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md) · [recro §6B Q9–Q14](../recro-cheq/README.md) · [in-depth/03-databases](../../07-System-Design/05-deep-dives/03-databases.md) | ✅ — **and this replaces Cosmos/Postgres as your DB story. §3.6 has the KP-specific angle** |
| **Python (preferred) / Bash / Ruby** — _"strong scripting"_ | **[recro-cheq §4](../recro-cheq/README.md) is a complete Python + Shell crash course** — honest framing script (§4.1), 20-min primer (§4.2), Node↔Python cheat sheet (§4.3), cron (§4.4), **8 hand-write scripts (§4.5)** | ⚠️ **notes exist, ability does not — §3.1. Ruby: nothing anywhere** |
| **Docker** — local dev env, containerize, build & run | [recro §8.2](../recro-cheq/README.md) (multi-stage Dockerfile, `USER node`, `CMD ["node"]` vs npm/SIGTERM) · [HCLTech §4B.3](../hcltech-mern/README.md) (image/container/registry, `.dockerignore`, compose with Mongo+Redis) | ⚠️ **duplicated across two company files, no topic file, and unverified by practice — §3.2 + create ①** |
| **Kubernetes (exposure)** | [recro §8.3](../recro-cheq/README.md) (object table + Deployment/HPA YAML + probes) · [encora Q1/Q9/Q10](../encora-l2-backend/README.md) (honest framing, full manifest, Service vs Ingress) · [19-Distributed-Systems/README.md](../../19-Distributed-Systems/README.md) is **a plan, not content** | ⚠️ adequate **for exposure level** — don't over-invest |
| **CI/CD: Jenkins, GitLab CI, pipeline automation** | **[15-AWS-Services/iac-devops.md:56](../../15-AWS-Services/06-iac-devops.md) is one sentence naming them.** Narrative only: [recro §8.4](../recro-cheq/README.md), [encora Q4](../encora-l2-backend/README.md) (GH Actions/Jenkins sketch), [coforge:412](../coforge-tech-lead/README.md) (trunk-based gates) | ❌ **the true zero of this JD — §3.3 is the stopgap, create ②** |
| **Git, GitHub, Bitbucket, branching strategies, workflows** | One-liners only: [recro:129](../recro-cheq/README.md) (trunk vs GitFlow), [encora:34](../encora-l2-backend/README.md) (5-env branching), [coforge:412](../coforge-tech-lead/README.md). **Bitbucket: zero mentions repo-wide** | ⚠️ **§3.5 — 10 minutes closes it** |
| **Next.js** | Scattered one-liners: [coforge:235](../coforge-tech-lead/README.md) (SSR yes/no + the Node render-tier ops cost), [HCLTech:310](../hcltech-mern/README.md) (SSR/SSG/ISR/App Router/RSC). **No topic file** | ❌ **§3.4 stopgap, create ③** |
| **React** | [01-hooks](../../04-React/01-hooks-deep-dive.md) · [02-rendering-reconciliation](../../04-React/02-rendering-reconciliation.md) · [03-memoization](../../04-React/03-memoization-performance.md) · [04-state-management](../../04-React/04-state-management.md) · [06-mnc-FAQ](../../04-React/06-mnc-frequently-asked.md) · [08-testing](../../04-React/07-testing.md) | ✅ |
| **Angular** (JD says "React **/ Angular**") | Nothing. Named in **both** fetched reqs, so it is real in the estate | ⚠️ **accepted gap.** Say once, cleanly: _"React depth; Angular-conversant — components/DI/RxJS map to hooks/context/observables."_ Then move on |
| **SDLC / DevOps, 3+ yrs** | [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) filtered through §3.8 | ✅ |
| REST API + microservices | [05-express-design](../../03-NodeJS/05-express-design.md) · [in-depth/05-system-architecture](../../07-System-Design/05-deep-dives/05-system-architecture.md) · [03-architecture-scenarios](../../07-System-Design/03-architecture-scenarios.md) | ✅ |
| Auth / API security | [01-auth-caching-api](../../07-System-Design/01-auth-caching-api.md) · [15-AWS-Services/security.md](../../15-AWS-Services/07-security.md) · [recro §3F](../recro-cheq/README.md) | ✅ |
| Caching / performance / incident triage | [20-Redis-OpenSearch](../../20-Redis-OpenSearch/01-redis/README.md) · [in-depth/04-caching](../../07-System-Design/05-deep-dives/04-caching.md) · [03-streams-workers](../../03-NodeJS/03-streams-workers.md) + your 2s→200ms OpenSearch story | ✅ |
| Messaging / queues | [in-depth/06-message-queues](../../07-System-Design/05-deep-dives/06-message-queues.md) · [02-queues-scaling-observability](../../07-System-Design/02-queues-scaling-observability.md) | ✅ — **still prep Kafka**: it's a top-reported KP topic even though this JD omits it |
| Healthcare / regulated domain | [healthsystems](../healthsystems/README.md) (ABDM/DPDP, FHIR R4, HL7) — **US HIPAA → §3.7** | ✅/⚠️ |
| DSA (screen) | [08-DSA/11-mnc-frequently-asked.md](../../08-DSA/11-mnc-frequently-asked.md) — easy bar, §5 | ✅ |
| **Communication (explicit soft-skill bullet)** | §4.4 STARR · §4.5 question bank · [stories](../../10-Interview-Prep/01-stories-behavioral.md) | ✅ — the JD bothered to name it; the third-party round (§4.2) scores it |

### Files to create — re-ordered for IC3

| # | File to create | Why, and what it consolidates |
|---|---|---|
| ① | **`19-Distributed-Systems/01-docker-kubernetes.md`** | Still #1 but **re-scoped Docker-first**: local dev env, multi-stage Dockerfile, compose (app + Mongo), registry, then K8s at _exposure_ depth. Consolidates the duplicated [recro §8.2/8.3](../recro-cheq/README.md) + [HCLTech §4B.3](../hcltech-mern/README.md) + [encora Q9/Q10](../encora-l2-backend/README.md) into one topic file. **Drop the KEDA/AKS emphasis** — that was the IC4 req |
| ② | **`19-Distributed-Systems/02-cicd-jenkins-gitlab.md`** | The genuine zero: repo has **one sentence** on Jenkins/GitLab CI ([iac-devops.md:56](../../15-AWS-Services/06-iac-devops.md)). Vendor-neutral CI/CD belongs here, not in `15-AWS-Services/` which should stay AWS-scoped. Must include a Jenkinsfile, a `.gitlab-ci.yml`, and branching strategies (folds in §3.3 + §3.5) |
| ③ | **`04-React/09-nextjs-rendering.md`** | Named in the JD; zero topic-file coverage. SSR/SSG/ISR/RSC, App vs Pages router, when _not_ to use it, and the ops cost of a Node render tier |
| — | ~~`06-SQL-MySQL-MongoDB/06-cosmos-postgres-delta.md`~~ | **Cancelled for this req** — that was the Engineer IV stack. Revive only if you interview for req 1428450 (§3.10) |
| — | ~~`03-NodeJS/07-testing-jest-supertest.md`~~ | **Demoted** — mutation testing/qTest/Karate was Engineer IV language, absent here. Still worth writing eventually; not for this loop |

Run `/prep-curriculum` for ① and ② before this interview. ③ if time remains.

---

## 3. KP-Specific Content (net-new only)

### 3.1 Scripting — your single biggest risk on this JD

The JD says _"Python (Preferred), Bash/Ruby — **Strong scripting and programming experience**."_ Bolded in their own text. Your production scripting is **Node**, not Python, and **Ruby is a zero**.

**Do not write anything new — [recro-cheq §4](../recro-cheq/README.md) already solves this exact problem** and is the highest-value reuse in the repo for this req:

| You need | Where it already is |
|---|---|
| The honest framing script (_never claim years you don't have_) | recro §4.1 |
| Python in 20 minutes, readable-fast | recro §4.2 |
| Python ↔ Node syntax cheat sheet | recro §4.3 |
| Cron syntax, tooling, overlapping-run gotchas | recro §4.4 |
| **8 scripts to hand-write once** (log rotation, CSV reconciliation, retry-with-backoff poller, DB backup…) | recro §4.5 |

Three KP-specific adjustments to that material:

- **The ask is softer here.** Recro demanded "2+ years Python and Shell"; KP says "Python **(Preferred)**" in a Node-primary role. So the framing is lighter: _"My scripting is production Node — cron jobs, batch consumers, migration scripts. Python I write comfortably for tooling and automation; it's not where my production years are."_ Then let a script prove it.
- **Ruby: answer in one sentence and stop.** _"No Ruby. Given Python and Bash are the primary ask, I'd pick it up if the team's tooling needs it."_ Do not invent exposure — a Ruby follow-up you can't survive costs more than the admission.
- **Tie scripting to the Docker bullet.** The JD pairs scripting with "configure/run CI/CD pipelines." The connection they want: _"Most of my automation is shell in pipeline steps and Node/Python for data-shaped jobs."_ [recro §3D:627](../recro-cheq/README.md) already gives you the `child_process.spawn` → Python bridge line.

⚠️ **Per this repo's rule 1: reading recro §4 is exposure, not ability. Hand-write at least 3 of the 8 scripts before the loop or this stays a ⚠️.**

### 3.2 Docker — the JD's hands-on check

Read the JD's Docker sentence again: _"set up a local development environment, containerize applications using Docker, deploy them, and configure/run CI/CD pipelines. Candidates should be able to **build and run Docker containers in their local environment**."_ That is written by someone who has been burned by candidates who can only talk about Docker.

**Your content is already written** — [recro §8.2](../recro-cheq/README.md) (multi-stage Dockerfile with `npm ci`, layer-cache ordering, `USER node`, `HEALTHCHECK`, and the `CMD ["node"]` vs `npm start` SIGTERM point) and [HCLTech §4B.3](../hcltech-mern/README.md) (image/container/registry, `.dockerignore`, compose with Mongo + Redis). Don't re-read them a third time. **Run them.**

**The 45-minute drill that converts this to ability:**

1. `docker build` a real Node/Express service from your own code — multi-stage, non-root.
2. `docker compose up` it with **MongoDB** alongside (this JD's exact pairing), talking to it over the compose network by service name — not `localhost`.
3. Break it deliberately: run as root, then fix; use `npm start` and watch `docker stop` hang for 10s, then switch to `CMD ["node", ...]` and watch it exit instantly.
4. Say the before/after out loud. That narration _is_ the answer to §5 Q12.

**The three answers that land, all already in the repo, none of which most IC3 candidates give:**

- **Layer caching order** — lockfile before source, so dependency layers rebuild only when deps change ([recro §8.2](../recro-cheq/README.md)).
- **`npm start` swallows SIGTERM**, so your graceful shutdown never runs and the orchestrator SIGKILLs you 10s later ([recro §8.2 ↔ §3-Q25](../recro-cheq/README.md)).
- **The container memory limit and V8's heap are different numbers** — set `--max-old-space-size` below the limit or you get OOMKilled with no Node-level error. (Carried over from the Engineer IV pass; it is the best Node-in-a-container answer there is, and it survives the stack change intact.)

### 3.3 Jenkins + GitLab CI — the true zero (stopgap until create ②)

The repo's entire coverage is [iac-devops.md:56](../../15-AWS-Services/06-iac-devops.md): _"Jenkins for on-prem or heavily customized pipelines."_ Your CI/CD narrative ([recro §8.4](../recro-cheq/README.md), [encora Q4](../encora-l2-backend/README.md)) is strong but tool-agnostic. This JD names **two specific tools**, so learn their nouns.

**Start from what you know — the same pipeline, three vocabularies:**

| Concept | GitHub Actions (yours) | **Jenkins** | **GitLab CI** |
|---|---|---|---|
| Pipeline definition | `.github/workflows/*.yml` | **`Jenkinsfile`** (declarative, in repo root) | **`.gitlab-ci.yml`** |
| Unit of work | job → steps | **`stage` → `steps`** | **`job`**, grouped by `stage` |
| Where it runs | `runs-on` runner | **`agent`** (`any`, `docker`, `label`) | **`runner`** + `image:` |
| Reuse | reusable workflows / composite actions | **Shared Libraries** (`@Library`) | `include:` / `extends:` / templates |
| Secrets | repo/org secrets | **Credentials store** + `withCredentials` | **CI/CD variables** (masked, protected) |
| Conditionals | `if:` | `when { branch 'main' }` | **`rules:`** (modern) vs `only/except` (legacy) |
| Artifacts / caching | `upload-artifact`, `cache` | `archiveArtifacts`, `stash/unstash` | `artifacts:`, `cache:` |
| Manual gate | `environment` protection rules | **`input` step** | `when: manual` + `environment:` |
| Parallel / DAG | `needs:` | `parallel { }` | `needs:` (DAG pipelines) |

**A Jenkinsfile you can sketch on a whiteboard:**

```groovy
pipeline {
  agent { docker { image 'node:20-alpine' } }
  environment { REGISTRY = 'registry.internal/kp' }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Verify')  { parallel {
        stage('Lint')  { steps { sh 'npm run lint' } }
        stage('Types') { steps { sh 'npm run typecheck' } }
        stage('Test')  { steps { sh 'npm test -- --coverage' } }
    } }
    stage('Build image') {
      steps { sh 'docker build -t $REGISTRY/api:$GIT_COMMIT .' }   // tag = commit SHA, never :latest
    }
    stage('Push')   { steps { withCredentials([usernamePassword(credentialsId: 'registry', ...)]) { sh 'docker push $REGISTRY/api:$GIT_COMMIT' } } }
    stage('Deploy dev') { steps { sh './deploy.sh dev $GIT_COMMIT' } }
    stage('Promote prod') {
      when { branch 'main' }
      steps { input message: 'Promote to prod?'; sh './deploy.sh prod $GIT_COMMIT' }  // same artifact, no rebuild
    }
  }
  post { always { junit 'reports/*.xml' }; failure { /* notify */ } }
}
```

**The GitLab CI equivalent, same shape:**

```yaml
stages: [install, verify, build, deploy]
default: { image: node:20-alpine }

install:
  stage: install
  script: [npm ci]
  cache: { key: { files: [package-lock.json] }, paths: [node_modules/] }

test:
  stage: verify
  script: [npm run lint, npm run typecheck, npm test -- --coverage]
  artifacts: { reports: { junit: reports/*.xml } }

build:
  stage: build
  image: docker:24
  services: [docker:24-dind]
  script:
    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA

deploy:prod:
  stage: deploy
  environment: { name: production }
  rules: [{ if: '$CI_COMMIT_BRANCH == "main"', when: manual }]
  script: [./deploy.sh prod $CI_COMMIT_SHA]
```

**Five talking points that matter more than the YAML:**

1. **Declarative over scripted Jenkins** — declarative is reviewable and the default; scripted Groovy is an escape hatch that becomes unmaintainable.
2. **Build once, promote the same artifact** — tag images by commit SHA, never rebuild per environment. This is your UTEC 5-environment story ([recro §8.4](../recro-cheq/README.md)) told in their nouns.
3. **Jenkins' real-world failure mode** is snowflake agents and plugin drift — the fix is ephemeral Docker agents plus pipeline-as-code in the repo. Naming that is a "has actually maintained Jenkins" signal.
4. **Secrets never in the pipeline file** — Jenkins credentials / GitLab masked+protected variables, injected at step scope.
5. **Rollback is redeploying the previous SHA**, and it is rehearsed. (Your existing line — keep it.)

### 3.4 Next.js — stopgap until create ③

Named in the JD's frameworks bullet with Express. You have one-liners at [coforge:235](../coforge-tech-lead/README.md) and [HCLTech:310](../hcltech-mern/README.md); this is the compressed version to say out loud:

- **Rendering modes:** **SSR** (per-request HTML — `getServerSideProps` / server components), **SSG** (built once), **ISR** (SSG + `revalidate`, regenerates in the background), **CSR** (client fetch). **App Router = React Server Components** by default; `"use client"` opts a subtree back into the browser.
- **The senior framing (from coforge):** SSR earns its keep for **SEO, first-paint-critical, public pages**; for an **authenticated internal dashboard** a plain SPA on a CDN is simpler and cheaper — _"and Next.js means you now run and scale a Node render tier, with its own memory profile and failure modes."_ Saying the ops cost is what separates you from a candidate reciting the docs.
- **KP-shaped answer:** kp.org member-facing pages are the SSR/ISR case (SEO + first paint at 12.5M-member scale); clinician-facing internal tools are the SPA case. Say that mapping — it turns a framework question into a product-judgment answer.
- **Caching:** know that App Router caches aggressively (request memoization, data cache, full route cache) and that `revalidate` / `revalidateTag` and `cache: 'no-store'` are the escapes. If pushed further than that, say so.

### 3.5 Git workflows — 10 minutes, and the JD names Bitbucket

The JD lists _"Git, GitHub, Bitbucket, branching strategies, Git workflows"_ as a must-have. The repo has three scattered one-liners and **zero Bitbucket mentions**. What to have ready:

- **The strategies, with an opinion:** **GitFlow** (main/develop/feature/release/hotfix — heavy, suits stage-gated releases and therefore _does_ appear at regulated enterprises like KP) vs **trunk-based + short-lived branches behind feature flags** (fast, needs strong CI) vs **GitHub Flow** (branch → PR → main → deploy). Your line from [recro:129](../recro-cheq/README.md) + [coforge:412](../coforge-tech-lead/README.md): _"I've run branch-per-environment across 5 envs at UTEC; my default preference is trunk-based with short branches, but in a stage-gated release train GitFlow's release branches earn their cost."_ **Do not scoff at GitFlow at KP** — §3.8.
- **Bitbucket vs GitHub, honestly:** same Git underneath; Bitbucket has **pull requests** (not "PRs on GitHub" semantics differences worth arguing), **Bitbucket Pipelines** as its built-in CI, Jira integration via smart commits (`PROJ-123 #done`), and branch permissions/merge checks instead of GitHub's rulesets. If asked: _"I've worked in GitHub and GitLab; Bitbucket is the same model with Jira-native workflows — a day to be productive."_
- **Merge mechanics you should not fumble:** merge commit vs **squash** vs **rebase**; why rebasing a shared branch is destructive; `git revert` (safe, forward-moving, correct for a released commit) vs `git reset` (rewrites history); and what a **hotfix on a release branch that also needs to land on main** looks like. That last one is the actual enterprise question.

### 3.6 MongoDB at KP — the healthcare-specific angle

Schema/index/aggregation fundamentals: [03-mongodb-schema-aggregation.md](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md) and [recro §6B](../recro-cheq/README.md). Don't restate them. What's _KP-specific_ and worth having:

- **Embed vs reference, in patient-domain terms.** A member/patient document with embedded address and preferences = read-optimal, one query. **Do not embed unbounded histories** — encounters, lab results, claims lines grow without limit and will hit the 16MB document cap; those are separate collections referenced by `memberId`. That bounded-vs-unbounded reasoning _is_ the answer they're grading, and it's the same instinct as your DynamoDB partition-key thinking.
- **Index the access pattern, not the field.** A compound index on `{ memberId: 1, encounterDate: -1 }` serves "latest encounters for a member" and, by prefix, "all encounters for a member" — one index, two queries. Say **ESR** (Equality, Sort, Range) for compound-key ordering.
- **HIPAA lands directly on your schema** (§3.7): field-level encryption for the identifiers, **never log the document**, and audit access in a separate append-only collection. MongoDB's **Client-Side Field Level Encryption (CSFLE)** is the name to drop — encrypting PHI fields before they reach the server so DBAs can't read them.
- **Multi-document transactions exist** (replica sets, since 4.0) but the design answer is usually _"model so you don't need one"_ — the one-document-per-business-transaction rule. Know both.
- **The trap you should walk into deliberately:** if asked "why MongoDB for healthcare data?", the honest answer is that clinical/claims data is highly relational and much of KP's estate is relational — Mongo suits **document-shaped, schema-varying** data (member profiles, preferences, content, FHIR resources — which are literally JSON documents). **FHIR R4 resources being JSON is the strongest pro-Mongo argument in this domain**, and you already have FHIR in [healthsystems](../healthsystems/README.md). That answer shows judgment instead of tool loyalty.

### 3.7 HIPAA in 10 talking points

_(US-specific; [healthsystems](../healthsystems/README.md) covers only India's ABDM/DPDP. Unchanged by the stack shift — this is the most durable section in the file.)_

1. **PHI** = individually identifiable health info (18 identifiers incl. name, MRN, dates, device IDs). Everything you touch at KP is presumptively PHI.
2. **Privacy Rule** governs use/disclosure; **Security Rule** mandates administrative/physical/**technical safeguards** — the engineer-relevant one.
3. Technical safeguards = access control (unique user IDs, auto-logoff), **audit controls**, integrity controls, transmission security (TLS everywhere).
4. **Minimum necessary** — in API design: field-level filtering per role, never `SELECT *` / `find({})` returned to a client, scoped JWT claims.
5. **BAA (Business Associate Agreement)** — any vendor/cloud touching PHI must sign one; why "just use this SaaS" isn't an answer at KP.
6. Encryption at rest + in transit is de-facto mandatory (breach safe-harbor applies only to encrypted data).
7. Breach notification: >500 records → HHS + media within 60 days. Why incident response is heavyweight here.
8. **Audit logging ≠ app logging**: who accessed which record, when, from where — append-only, retained 6 years. Design impact: log access _events_, **never log PHI itself**.
9. De-identification: Safe Harbor (strip 18 identifiers) vs Expert Determination — comes up for analytics and **test-data** questions. _(At IC3 the likely form is "how do you get realistic data into your local Docker environment?" — the answer is synthetic or de-identified, never a prod dump.)_
10. Interview framing: mirror your **UTEC VAPT-hardening story** — _"I've built under security audit regimes; HIPAA's technical safeguards map to the same controls: least privilege, encrypted transport, audit trails, input validation."_

### 3.8 JD language → your story anchors

KP interviews in enterprise-delivery vocabulary regardless of which req you're in. Answer in _their_ words. Anchors live in [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md).

| Their language | Your anchor |
|---|---|
| **"Set up a local development environment"** (IC3 JD, verbatim) | The onboarding story: compose file, seed data, one command to run. If you don't have one, §3.2's drill _creates_ it — then it's a true story |
| **"Pipeline automation"** | UTEC 5-environment promotion pipeline, told in Jenkins/GitLab nouns (§3.3) |
| **"Extensive integration with backend services"** | 245-Lambda estate + BigCommerce→Shopify GraphQL migration — you integrate against systems you don't own |
| "Incident support and troubleshooting" | UTEC production triage + OpenSearch 2s→200ms hunt — tell it as **incident → RCA → permanent fix → runbook** |
| "CIT and UAT" | UTEC release cycles with QA; use their words: _triage, defect log, test evidence, sign-off_ |
| "Resilient, secure, multi-channel solutions" | VAPT-hardened APIs + retries/DLQ on SQS consumers + web/mobile on one API |
| "**DevOps and Waterfall/Agile** practices" | Don't scoff at Waterfall or GitFlow — regulated healthcare releases are stage-gated. Say you've shipped sprint-based _inside_ stage-gated programs |
| "Writes technical specifications and documentation" | Name an actual artifact — a design doc, an ADR, a runbook. KP weights documentation unusually heavily |
| "Integrated business applications" / packaged systems | Their world = Epic + vendor packages. Analogue: **BigCommerce→Shopify** = extending a packaged platform, not greenfield |
| "Builds relationships with internal customers and third-party vendors" | Underrated. One story about unblocking or pushing back on a vendor (P&G, or the OpenSearch path) |
| Mentoring / technical leadership | **At IC3, keep this to one sentence.** They're buying build throughput; leading with leadership reads as over-qualified (§1.2) |
| "AI-assisted development tools" | You _build_ agentic AI (EY Risk.ai, LangGraph). Flip it: _"I use Copilot daily and I've shipped agentic systems"_ |

### 3.9 Facts to memorize — these are literally asked

Two questions on the reported KP screening list are **"What is Kaiser Permanente's mission statement?"** and **"Who is the CEO?"** Fumbling these is an unforced error.

- **Mission (verbatim):** _"Kaiser Permanente exists to provide high-quality, affordable health care services and to improve the health of our members and the communities we serve."_
- **Vision:** a trusted partner in total health, collaborating with people to help them thrive.
- **Chair & CEO:** **Greg A. Adams** (since December 2019).
- **Values you can name:** excellence, affordability, caring, innovation, stewardship, collaboration. Careers-site shorthand: _"we care. We advocate. We give. We thrive."_
- **The differentiator to say out loud:** KP is **nonprofit and integrated** — the same organization insures the member _and_ delivers the care, so **prevention actually pays off for them**. That structural point is what "why Kaiser" is graded on. Generic "I want to help people in healthcare" scores low.
- **Domain vocabulary:** Epic **HealthConnect** (EHR) · **My Health Manager** (kp.org portal) · **Tapestry / ClaimsConnect** (claims) · **Care Everywhere** (cross-org record exchange) · HL7 / **FHIR** (interop — [healthsystems](../healthsystems/README.md)).

### 3.10 Parked — the Engineer IV stack (do not prep unless the req changes)

Kept because req **1428450** is real and KP may route you to it. **Skip entirely for the IC3 loop.**

| Parked topic | Where it lives | Revive when |
|---|---|---|
| **Apigee** — proxy anatomy, policies, shared flows, fault rules, API products, 10 spoken answers | [EY→HDFC-Ergo §3](../ey-hdfc-ergo-apigee/README.md) | The req names Apigee |
| **PostgreSQL** — indexing, `EXPLAIN ANALYZE`, isolation, `pg-pool`, N+1 | [EY §5](../ey-hdfc-ergo-apigee/README.md) + [04-explain-performance-tuning](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) | Req names Postgres |
| **Cosmos DB** — 20GB logical partition cap, RU/s + 429 retry, five consistency levels (**Session** = read-your-own-writes), change feed ≈ DynamoDB Streams, Mongo API | _This bullet is the whole note; the planned delta file is cancelled_ | Req names Cosmos |
| **AKS + KEDA** — pods/probes, requests vs limits, KEDA event-scaling to zero (Kafka lag, Service Bus depth, change feed), `CrashLoopBackOff` triage | [recro §8.3](../recro-cheq/README.md) · [encora Q9/Q10](../encora-l2-backend/README.md) | Req names AKS/KEDA. **The V8-heap-vs-container-limit point stays live (§3.2)** |
| **Mutation testing** — Stryker; SonarQube = quality gates, Karate = BDD API tests, qTest = test-case management | _This bullet is the whole note_ | Req names them |
| **Azure↔AWS map** — Functions/Service Bus/Event Grid/Cosmos/Blob/Bicep/Monitor/Entra ID/AKS | _One line: the primitives map 1:1; KP has a multiyear Azure partnership with Microsoft + Accenture_ | Any KP req mentioning Azure — worth 2 minutes even here, since both fetched reqs list Azure/AWS/GCP |
| **SQL Server / Oracle** — `OFFSET…FETCH`, `IDENTITY`/`SEQUENCE`, `MERGE`, T-SQL/PL/SQL, `mssql`/`oracledb` drivers | _Insurance only; their .NET/SQL Server estate is large_ | A different KP req |

---

## 4. The Interview Process — Everything That Isn't Coding

KP-general, verified from KP's own pages. Unaffected by the stack shift.

### 4.1 The full pipeline

| # | Stage | What happens | Prep |
|---|---|---|---|
| 0 | **Application + pre-hire assessment** | KP's own site: assessments measure _"aptitude, behavioral competencies, skills, and knowledge."_ **Mostly unproctored, desktop/laptop required.** | §4.3 — there is a trap |
| 1 | **Recruiter screen (15–30 min)** | Resume, motivation, comp, notice period, shift/location. Not technical. | **Ask the level question (§1.2) and the stack question (§0) here.** Have CTC ask, notice period, 90-second intro ready |
| 2 | **Technical round 1 — often a third party** (India) | InCruiter / **RiseBird** / FloCareer interviewer, _not_ a KP employee. Structured scorecard, ~60 min | §4.2 — the round most candidates misplay |
| 3 | **Technical / panel round** | KP India engineers. Node + Mongo coding, **Docker hands-on**, design (~58% of loops), security. Panels reported at 2–5 interviewers | §5 |
| 4 | **Hiring manager / KP US round** | Behavioral in **STARR**, delivery-process fluency, "why Kaiser" | §4.4, §4.5 |
| 5 | **Director round** (reported for senior bands) | Fit, scope, operating with senior leadership. **May be skipped at IC3** | §4.6 |
| 6 | **Offer** | **Verbal by phone → written letter → background check + drug screen** | §8 |

**Timeline:** 29–35 days average; 3–6 weeks first contact to offer.

### 4.2 The third-party first round — prep differently for it

A vendor interviewer runs a **rubric**, not a conversation. They're paid per interview, don't know KP's codebase, and have fixed scorecard buckets:

- **Answer to the rubric.** Say the label before the explanation: _"Two things — first the layer-caching order, second why `npm start` breaks graceful shutdown."_ Scorers tick boxes.
- **Don't debate the question.** If it's dated or slightly wrong, answer what was asked, _then_ add nuance. Arguing costs invisible points.
- **Breadth over depth.** 6–8 topics on the card. Twenty minutes deep on one costs you five boxes. Watch the clock yourself.
- **Volunteer the trade-off** — they often can't go off-script to draw it out of you.
- **Verify who you're meeting:** _"Is round one conducted by KP engineers or a partner interview service?"_ is a fine question to ask a recruiter.
- **64% pass-through** (FloCareer's own number) — this round eliminates roughly a third. Real filter, not a formality.

### 4.3 The pre-hire assessment trap

From KP's own page: **starting an assessment counts as an attempt**, and **failing triggers a mandatory waiting period** that can outlast the posting. Complete it before the posting closes, on a desktop/laptop, and request accommodations **before** starting.

**Rules:** never open it "just to see." Block 60 uninterrupted minutes. Content is aptitude/behavioral/job-knowledge — closer to Wonderlic-style reasoning plus a work-personality inventory than to LeetCode. On the behavioral inventory, **answer consistently** rather than optimally; these instruments score internal contradiction.

### 4.4 STARR, not STAR — the one behavioral detail that matters

KP interviewers listen for **Situation, Task, Action, Result, and _Reflection_**. The fifth is scored and most candidates never say it. Bolt one sentence onto every story in [01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md):

> _"Looking back, what I'd do differently is ___, and I've since applied that by ___."_

Worked example — **S**: UTEC search at 2s p95. **T**: under 300ms without a rewrite. **A**: profiled, moved the read path to OpenSearch, reindexed, tuned mappings. **R**: 2s → 200ms. **Reflection**: _"I fixed the read path before instrumenting the write path, so the first reindex was slower than it needed to be. Now I add the metric before the migration — that's what I did on the Lambda migration."_

Write the Reflection line for all four stories: Lambda migration, OpenSearch, EY Risk.ai, VAPT compliance.

### 4.5 The hiring-manager round — what they actually ask

**Motivation & fit** — Why Kaiser Permanente? · What do you know about KP? · **What is our mission statement?** · **Who is our CEO?** · Why you over other candidates? · Short/long-term goals? · Where in 3 years?

**Behavioral (STARR)** — Conflict at work and how you handled it · **Conflicting priorities on a project** _(directly reported for the Applications Engineer title)_ · A snap decision · A critical mistake you made · Going above and beyond for a team · Not enough time to finish a project.

**Leadership & collaboration** — How do you motivate a team? · How would your previous manager describe you? · Communication that benefited your team · Working with a diverse team.

**Self-awareness** — Greatest weakness and what you're doing about it · Managing stress · Managing time · How you define success · Alone or on a team?

**Ethics/compliance** — _"What if a coworker asked you to do something unethical?"_ In a HIPAA org the strong answer names the **mechanism**: refuse, document, escalate to compliance — not just "I'd say no."

**Closing** — Questions for me? (§7.4) · Anything to add?

**Format note:** some KP roles use **HireVue-style one-way recorded video** with these exact questions. Answer in 90 seconds, structure out loud ("three things"), look at the lens not the preview.

### 4.6 Two process rules people get wrong

- **No recording.** KP states: _"Absent express authorization, Kaiser Permanente does not give permission or consent to the recording and/or transcribing of interviews."_ **Turn off any AI notetaker.** A real disqualifier, not etiquette.
- **Offer conditions.** Verbal precedes written, and employment is contingent on **background check and drug screening**. Don't resign on a verbal.

---

## 5. Likely Question Set (each → the file that answers it)

🎯 = reported at KP by candidates, not inferred.

**Coding — the bar is genuinely low; do not over-prepare this**

1. 🎯 **Reverse a string** — two-pointer swap, `O(n)`/`O(1)` beyond the array; JS strings are immutable so `[...s]` costs `O(n)` space → [08-DSA/03-two-pointers.md](../../08-DSA/03-two-pointers.md)
2. 🎯 **Remove duplicates from an array** — `Set` for unsorted `O(n)/O(n)`; in-place two-pointer for sorted `O(n)/O(1)`. **Ask which input** — that question is the actual signal → [08-DSA/02-hash-maps.md](../../08-DSA/02-hash-maps.md)
3. 🎯 **Write/consume a REST endpoint** — `async/await`, error handling, timeout, status codes → [05-express-design](../../03-NodeJS/05-express-design.md) · [04-error-handling](../../03-NodeJS/04-error-handling.md)
4. Closures / `this` / output puzzles → [01-JavaScript/05-tricky-output-puzzles.md](../../01-JavaScript/05-output-puzzles.md)
5. **A small Python or Bash script** (log parsing, file cleanup, a cron-shaped job) — plausible given the JD's scripting bullet → [recro §4.5's eight scripts](../recro-cheq/README.md)

**Node / JavaScript**

1. 🎯 **"Thread pools vs reactive/event-loop programming for I/O"** — the Java-interviewer translation question (§1.4): blocking I/O + pool sizing vs single-threaded loop, backpressure, and the honest cost (async stack traces) → [01-event-loop](../../03-NodeJS/01-event-loop.md) · [03-streams-workers](../../03-NodeJS/03-streams-workers.md)
2. Event loop phases, microtasks vs macrotasks, what blocks → [01-event-loop](../../03-NodeJS/01-event-loop.md)
3. Promise combinators + async error handling in Express → [02-async-patterns](../../03-NodeJS/02-async-patterns.md)
4. Streams/backpressure for bulk file or batch processing (HL7/claims files) → [03-streams-workers](../../03-NodeJS/03-streams-workers.md)
5. Graceful shutdown, `SIGTERM`, uncaught exceptions → [04-error-handling](../../03-NodeJS/04-error-handling.md) · [recro §3-Q25](../recro-cheq/README.md) — **ties directly to §3.2's Docker point**

**MongoDB (the JD's database)**

 1. **Embed vs reference for a member/encounter model**, and the 16MB document limit → §3.6 + [03-mongodb-schema-aggregation](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md)
 2. Aggregation pipeline — `$match` early, `$lookup` cost, `$facet`; compound indexes and **ESR** → same files + [recro §6B](../recro-cheq/README.md)
 3. Mongo transactions vs document-level atomicity; when you actually need one → [02-transactions-isolation](../../06-SQL-MySQL-MongoDB/02-transactions-isolation.md)
 4. SQL vs NoSQL for patient/appointment data — the honest answer, incl. **FHIR-is-JSON** → §3.6 + [in-depth/03-databases](../../07-System-Design/05-deep-dives/03-databases.md)

**Docker & CI/CD (highest-probability net-new for this req)**

 1. **"Containerize this Node app — walk me through your Dockerfile"** — multi-stage, layer-cache order, non-root, `CMD ["node"]` → **§3.2 drill** + [recro §8.2](../recro-cheq/README.md) · [HCLTech §4B.3](../hcltech-mern/README.md)
 2. **"How do you run this locally with MongoDB?"** — compose, service-name networking, seed data, and _de-identified/synthetic data_ (§3.7 point 9) → §3.2
 3. **"Design the CI/CD pipeline for this service in Jenkins (or GitLab)"** — stages, credentials, image tagged by commit SHA, promote-not-rebuild, manual prod gate → **§3.3** + [recro §8.4](../recro-cheq/README.md) · [encora Q4](../encora-l2-backend/README.md)
 4. **"What branching strategy do you use and why?"** — GitFlow vs trunk-based, and the release-branch hotfix → **§3.5**
 5. **K8s at exposure depth** — pod, deployment, service, liveness vs readiness. Frame honestly, don't oversell → [recro §8.3](../recro-cheq/README.md) · [encora Q1/Q9/Q10](../encora-l2-backend/README.md)

**Frontend**

 1. **Next.js rendering modes and when _not_ to use SSR** → **§3.4** (pending `04-React/09-nextjs-rendering.md`)
 2. Hooks, re-render causes, memoization → [01-hooks](../../04-React/01-hooks-deep-dive.md) · [02-rendering-reconciliation](../../04-React/02-rendering-reconciliation.md) · [03-memoization](../../04-React/03-memoization-performance.md)
 3. "React or Angular?" — the one-sentence honest answer, then move on → §2 Angular row

**Architecture / design (~58% of loops; scoped to one service at IC3)**

 1. Design a REST API — versioning, idempotency, pagination, error contract → [05-express-design](../../03-NodeJS/05-express-design.md) · [01-auth-caching-api](../../07-System-Design/01-auth-caching-api.md)
 2. 🎯 **Redis caching: cache-aside vs write-through** — TTLs, invalidation, **stampede**, hot keys → [20-Redis-OpenSearch](../../20-Redis-OpenSearch/01-redis/README.md) · [in-depth/04-caching](../../07-System-Design/05-deep-dives/04-caching.md)
 3. 🎯 **Kafka retry + dead-letter design** — backoff tiers, DLQ, poison pills, replay, the ordering you break by retrying → [in-depth/06-message-queues](../../07-System-Design/05-deep-dives/06-message-queues.md)
 4. 🎯 **Observability for many microservices** — three pillars, **cardinality control** (the senior tell), SLOs → [02-queues-scaling-observability](../../07-System-Design/02-queues-scaling-observability.md)
 5. 🎯 **Optimize a slow query on a large collection/table** — walk it, don't list it → [04-explain-performance-tuning](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) · [01-joins-indexing](../../06-SQL-MySQL-MongoDB/01-joins-indexing.md)
 6. Member-notification or appointment-booking at 12.5M-member scale → [in-depth/08-classic-design-problems](../../07-System-Design/05-deep-dives/08-classic-design-problems.md) + your UTEC notification-engine story
 7. Resilience: retries, circuit breakers, timeouts, graceful degradation → [in-depth/07-reliability-and-availability](../../07-System-Design/05-deep-dives/07-reliability-and-availability.md)
 8. OAuth2 / JWT vs session / SSO → [01-auth-caching-api](../../07-System-Design/01-auth-caching-api.md)

**Behavioral / domain**

 1. 🎯 Conflicting priorities · an incident you led end-to-end · mentoring · influencing without authority → [01-stories-behavioral](../../10-Interview-Prep/01-stories-behavioral.md) + **STARR Reflection (§4.4)** + **§3.8**
 2. "How do you handle PHI / build secure APIs?" → **§3.7** + UTEC VAPT story
 3. Full HM/director bank → **§4.5**

---

## 6. Where to Practice — Playgrounds and Drills

Reading is not evidence. Per repo rule 1, each row below is a place to actually _run_ something. **Re-weighted for the IC3 stack.**

### 6.1 Docker + local dev (highest priority — the JD asks for it explicitly)

| Use it for | Where |
|---|---|
| Local containers — the real target | **Docker Desktop on your own machine, your own Node repo.** The JD says "local environment"; nothing substitutes |
| Browser sandbox if Docker Desktop is unavailable | [labs.play-with-docker.com](https://labs.play-with-docker.com/) — 4h sessions, free |
| Compose reference (app + Mongo) | [docs.docker.com/compose](https://docs.docker.com/compose/) + the compose sketch in [HCLTech §4B.3](../hcltech-mern/README.md) |
| Image-size / layer inspection | `docker history`, `dive` — narrating why multi-stage halved your image is a strong answer |

**Drill (45 min):** the four steps in **§3.2**. Build, compose with Mongo, break it two ways, narrate the fix out loud.

### 6.2 Jenkins + GitLab CI

| Use it for | Where |
|---|---|
| **Jenkins in one command** | `docker run -p 8080:8080 jenkins/jenkins:lts` → create a Pipeline job → paste **§3.3's Jenkinsfile** → watch it fail on a missing credential, then fix it |
| GitLab CI without infrastructure | A free [gitlab.com](https://gitlab.com/) project — push `.gitlab-ci.yml`, shared runners execute it free |
| Pipeline syntax reference | [Jenkins declarative syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) · [GitLab CI YAML reference](https://docs.gitlab.com/ee/ci/yaml/) |

**Drill (60 min):** run **one** pipeline end-to-end on either tool — install → test → build image tagged by commit SHA → "deploy" (an echo is fine). Having _run_ Jenkins once is the difference between §3.3 being notes and being ability.

### 6.3 MongoDB

- **[MongoDB Atlas free tier](https://www.mongodb.com/atlas)** (M0, forever-free) or just `docker run -p 27017:27017 mongo` — the second one doubles as your §3.2 compose target.
- **Drill (45 min):** load a few thousand fake member/encounter docs, write the "latest 10 encounters for a member" query, run `.explain("executionStats")`, watch `COLLSCAN` → add `{ memberId: 1, encounterDate: -1 }` → watch `IXSCAN`. **Narrate before/after out loud** — that rehearsal _is_ Q27.

### 6.4 Python / Bash

- **Drill:** hand-write **3 of the 8 scripts** in [recro §4.5](../recro-cheq/README.md) — log rotation (shell), CSV reconciliation (Python), retry-with-backoff poller (Python). Not read. Typed, run, debugged.
- [Python docs tutorial](https://docs.python.org/3/tutorial/) only if the [recro §4.2](../recro-cheq/README.md) primer leaves a gap. Don't take a course; you need script fluency, not the language.

### 6.5 Kubernetes (exposure only — timebox it)

[killercoda.com/playgrounds](https://killercoda.com/playgrounds) or local `kind`/`minikube`. **30 minutes, once:** deploy a container, `kubectl get/describe/logs`, break a readiness probe, watch it drop out of the Service. Enough for "exposure." Do not spend a day here — **it's the wrong day at IC3**.

### 6.6 Mocks

`/prep-mock` in this repo scoped to a KP IC3 loop, scored against §5. Free peer loops: [Pramp](https://www.pramp.com/) · [interviewing.io](https://interviewing.io/).

### 6.7 A realistic 7-day sequence (re-cut for IC3)

| Day | Focus | Done when |
|---|---|---|
| 1 | **Docker** — §3.2 drill, all four steps | You've built, composed with Mongo, and broken/fixed it; you can narrate layer caching and the SIGTERM point without notes |
| 2 | **Jenkins or GitLab CI** — §6.2 drill + §3.3 table | You can whiteboard a Jenkinsfile and say the three-vocabulary mapping cold |
| 3 | **MongoDB** — §6.3 drill + §3.6 | You can defend embed-vs-reference on a patient model and read an `explain()` aloud |
| 4 | **Python/Bash** — 3 scripts from [recro §4.5](../recro-cheq/README.md) + the §3.1 framing line | You've typed and run 3 scripts; the honest framing sentence is one breath long |
| 5 | **Node + design** — Q6 translation answer, Q23/24/25, one whiteboard run timed at 30 min | Three design runs out loud |
| 6 | **Behavioral** — four STARR Reflection lines, §3.9 facts, §7.4 questions, §3.5 Git answer | You can say the mission statement cold |
| 7 | **Mock** (`/prep-mock`) + Next.js §3.4 + K8s §6.5 timebox + cram sheet §9 | Mock scored, gaps listed |

---

## 7. What This Role Becomes — The Honest Forward Look

### 7.1 Where KP's engineering is heading

- **Cloud:** a **multiyear Azure partnership with Microsoft and Accenture** covering cloud, data, and security for 85,000+ clinicians and 12.5M members. Note the tension with this JD: a Docker/K8s/Jenkins/Mongo stack is **cloud-agnostic**, which usually means either a platform team abstracting the cloud, or a workload that hasn't migrated yet. **Worth asking (§7.4 Q3).**
- **Digital-first is already true:** 60% of patient encounters through kp.org or mobile; 6.5M+ members on self-service; 28M prescriptions and 50M+ lab results handled online. Not a cost center pretending to be a product org.
- **Generative AI at real scale:** **Abridge ambient AI scribes across 40 hospitals in 8 states + DC** — reported as the largest gen-AI rollout in healthcare — plus **KP Intelligent Navigator**, governed by a joint responsible-AI framework.
  - **This is your leverage even at IC3.** A Node engineer _who has shipped agentic AI_ (EY Risk.ai, LangGraph, RAG, MCP) at an org deploying gen-AI clinically but governing it heavily is a rare pair. It also quietly argues the IC4 case (§1.2).
- **The named stack is current, if unglamorous.** Node + Mongo + Docker + Jenkins/GitLab + Next.js is a mainstream 2026 product stack. Not a Struts-maintenance role — but also not the Apigee/KEDA platform stack of the Engineer IV req. **Which team you land on genuinely changes what you learn.**

### 7.2 Career path

Ladder: **Engineer III → IV → V → Principal Applications Engineer**, then architecture (KP lists **Architecture Solutions** as its own career area). India-side **IC3/IC4/IC5**. Given §1.2, your realistic plan is **join at III and make the IV case inside 12–18 months** — or negotiate IV now. Ask §7.4 Q5 with real specificity: what does the promotion packet require, and who decides.

### 7.3 Risks — take these seriously

- **US IT layoffs are a repeating pattern**, IT disproportionately hit: **115 roles (Nov 2023) → 72 (Mar 2024) → 216 (Oct 2025, IT the largest category)**, alongside a 7-year IBM data-center deal, while the India GCC is built out. Read honestly: **work is moving from US IT toward India + vendors.** For an India-based candidate that is tailwind — but team charters shift, so ask §7.4 Q2.
- **Bureaucracy is the consistent employee complaint**, not pay: frequent IT reorgs, overlapping departments, late requirements, heavy approval gates. Counterweight: reviews consistently praise **work-life balance, benefits, stability**. Pick your trade knowingly.
- **New GCC = undefined process**, plus US-hours pressure. The 2–11pm shift report (§1.3) is the tell.
- **Node is the minority stack** (~72% of reported loops are Java). Ask how many services _this_ team owns in Node — it predicts whether you grow in your stack or drift toward Java.
- **⚠️ Band ceiling at IC3** (§1.2) — the risk most specific to this particular req.

### 7.4 Questions to ask them (pick 3 — signal _and_ diligence)

1. **"Which team is this, and which stack — the MongoDB/Jenkins side or the Cosmos/Apigee side? I've seen both in KP Node reqs."** Best question in the file: shows homework, and answers §0 for you.
2. _"This is a growing India center — what's this team's charter over the next 12–18 months, and how much is new build versus transition from a US or vendor team?"_ — the stability question, asked professionally.
3. _"The stack reads cloud-agnostic — Docker, K8s, Jenkins. Where does that run today, and how does it relate to KP's Azure programme?"_
4. **"I map to the Engineer IV minimum quals on paper. Is IC4 open on this team, or is this req fixed at III?"** — **ask at the recruiter screen, not later** (§1.2).
5. _"What does III → IV look like here, and what's the typical timeline?"_
6. _"KP has one of healthcare's largest gen-AI deployments — does the responsible-AI framework reach application teams like this one?"_ — sets up your agentic-AI differentiator without bragging.
7. _"What are the working hours and office expectation for this team?"_ — plainly, at the recruiter stage.

---

## 8. Comp & Offer Notes

| Anchor | Value | Confidence |
|---|---|---|
| **US band, Engineer III** (req 1428465, Greensboro) | **$98,800 – $127,820/yr** | ✅ verified from the JD |
| US band, Engineer IV (req 1428450, Greensboro) | $114,900 – $148,610/yr | ✅ verified from the JD |
| **III vs IV gap** | **~14% at midpoint** ($113.3K vs $131.8K) | ✅ arithmetic on verified bands |
| India IC4 reported offer | [figure kept offline]PA (32 fixed + 2 variable), React dev, 6.8 YOE, Pune | ⚠️ single candidate report |
| **India IC3 implied** | **≈ [figure kept offline]PA** | ⚠️⚠️ **inference** — the US III/IV ratio applied to one reported IC4 number. Not a reported figure. Treat as a _sanity range_, never quote it to them |
| Pune vs Hyderabad | Pune ~[figure kept offline] higher fixed for a comparable role | ⚠️ single report |
| Process length | 29–35 days | ✅ multi-source |

**Notes:**

- **Negotiate level before money.** A ~14% band gap dwarfs anything you'll win negotiating inside the IC3 band. §1.2, §7.4 Q4.
- **Negotiate on fixed** — the reported variable component is small (~6%).
- ⚠️ **Public India salary aggregates for KP are unusable** — a "median total pay [figure kept offline]" figure surfaces for KP India Software Engineer, which is a low-sample artifact, not a band. Don't anchor on it and don't let anyone else anchor you on it.
- Verbal offer precedes the written letter; employment is contingent on background check and drug screening. **Don't resign on a verbal.**
- General tactics: [12-Company/tcs-L2-hr-preparation.md §9 "Salary Negotiation Strategy"](../tcs-l2-hr/README.md). _(Note: the old `13-Salary-Negotiation/` folder no longer exists — this file's previous link to it was dead.)_

---

## 9. Night-Before Cram Sheet (last hour, in order)

1. **§3.9 facts** — mission statement verbatim, CEO name, nonprofit-integrated differentiator. **3 min. Non-negotiable.**
2. **§3.2 Docker** — layer-cache order, non-root, `CMD ["node"]` vs `npm start`/SIGTERM, container-limit vs V8 heap. **8 min. Highest-leverage item in this file for this req.**
3. **§3.3 Jenkins/GitLab** — the three-vocabulary table + build-once-promote-the-same-artifact. **7 min.**
4. **§3.6 MongoDB** — embed vs reference (bounded vs unbounded), ESR compound indexes, FHIR-is-JSON. **6 min** + skim [03-mongodb-schema-aggregation](../../06-SQL-MySQL-MongoDB/03-mongodb-schema-aggregation.md).
5. **§3.1 scripting** — say the honest framing line once, out loud. **2 min.** Do _not_ try to learn Python tonight.
6. [03-NodeJS/06-mnc-frequently-asked.md](../../03-NodeJS/06-mnc-frequently-asked.md) — rapid-fire Node + the **thread-pool vs event-loop** translation (§5 Q6). **10 min.**
7. **§3.5 Git** — GitFlow vs trunk-based in one sentence; `revert` vs `reset`. **3 min.**
8. **§3.4 Next.js** — four rendering modes + "when _not_ to SSR" + the Node render-tier cost. **4 min.**
9. **§3.7 HIPAA 10 points.** **5 min.**
10. **§3.8 JD-language table** — say their words back to them. **3 min.**
11. **§4.4 STARR** — read your four Reflection lines aloud. **Cheapest point-gain in the loop.**
12. **§7.4** — pick your three questions (**Q1 stack, Q4 level**) and say them once. **3 min.**
13. **Check:** notetaker/transcription **off** (§4.6). Camera framing. Resume open. Docker Desktop **running**, in case they ask you to share a screen.

**Explicitly do NOT cram:** Apigee, Cosmos DB, KEDA, mutation testing, Postgres, SQL Server/Oracle. All parked in **§3.10** — wrong req.

---

## Sources

**Verified live on 2026-09-07 (pass 3)**

- [IT Applications Engineer III, Web — Greensboro NC (req 1428465) — kaiserpermanentejobs.org](https://www.kaiserpermanentejobs.org/job/greensboro/it-applications-engineer-iii-web/641/96401283392) — **the Engineer III band ($98,800–$127,820), min quals (BS + 2 yrs), and the Angular/HTML5/CSS/GraphQL · Azure/AWS/GCP · Java/Node.js/NoSQL technology list**
- [NodeJS Services Developer / IT Applications Engineer IV, Greensboro NC (req 1428450)](https://www.kaiserpermanentejobs.org/job/greensboro/nodejs-services-developer-it-applications-engineer-iv-greensboro-nc/641/99734160176) — Engineer IV band, quals, and the Apigee/AKS/KEDA/Cosmos/Postgres list (now parked, §3.10)
- Sibling req **titles** surfaced via search — _Engineer IV, Full-Stack (Angular, Java, Node.js, AEM)_; _Engineer IV, Java/NodeJS_; _Engineer III, Mobile — Android/Java_ — ⚠️ titles only, contents not fetched; used solely as evidence that **KP runs many parallel Node reqs with different stacks** (§0)
- [Our Hiring Process — Kaiser Permanente](https://www.kaiserpermanentejobs.org/our-hiring-process/) — 5 steps, formats, **the no-recording policy**, offer/screening sequence
- [Pre-Hire Assessments — Kaiser Permanente](https://www.kaiserpermanentejobs.org/pre-hire-assessments) — unproctored, attempt-counting, waiting period
- [Mission and History](https://www.kaiserpermanentejobs.org/mission-and-history) — mission verbatim, 12.5M members, 235,000+ employees
- [IT Careers at Kaiser Permanente](https://www.kaiserpermanentejobs.org/it-careers) — ~6,000 IT professionals, career areas, 6.9 PB
- [Interview Guidelines — KP Career Planning](https://www.kpcareerplanning.org/prd/interview_guidelines.php)
- [Kaiser Permanente Interview Questions — Interview Query](https://www.interviewquery.com/interview-guides/kaiser-permanente) — 🎯 reported: Kafka retry/DLQ, Redis cache-aside vs write-through, slow-query optimization, observability, thread pools vs reactive; Java ~72%, system design ~58%
- [25 KP HireVue Interview Questions — MockQuestions](https://www.mockquestions.com/company/Kaiser+Permanente/HireVue/) · [37 KP Interview Questions](https://www.mockquestions.com/company/Kaiser+Permanente/) — the §4.5 bank
- [KP Interview Questions & Answers — The Interview Guys](https://blog.theinterviewguys.com/kaiser-permanente-interview-questions/) — **STARR** (Reflection), panel size, 35-day average
- [Kaiser Permanente India GCC case study — FloCareer](https://flocareer.com/case-studies/kaiser-permanente) — 2,914 structured interviews, 64% pass-through, 22h TAT
- [KP transforms patient care through DevOps — CIO](https://cio.com/article/3340050/kaiser-permanente-transforms-patient-care-through-devops.html) — 30+ squads, 1,000+ devs, 82 releases/yr, 60% digital encounters
- [KP + Microsoft/Accenture cloud partnership — Fierce Healthcare](https://www.fiercehealthcare.com/hospitals/kaiser-permanente-taps-microsoft-accenture-for-multiyear-cloud-partnership)
- [KP rolls out Abridge gen-AI across 40 hospitals — Fierce Healthcare](https://www.fiercehealthcare.com/health-tech/kaiser-permanente-rolls-out-abridges-gen-ai-clinical-tech-across-40-hospitals-60) · [Why KP went all in on gen-AI — Becker's](https://www.beckershospitalreview.com/healthcare-information-technology/innovation/why-kaiser-permanente-went-all-in-on-generative-ai/)
- [Kaiser lays off IT workers a second time in 4 months — Healthcare Dive](https://www.healthcaredive.com/news/kaiser-layoffs-it-workers-cut-costs/709316/) · [KP 2025 layoff timeline](https://ailoss.co/layoffs/kaiser-permanente-mass-layoffs-complete-2025-timeline/)

**⚠️ Unverifiable**

- **The IC3 JD in §1.1 is a recruiter/vendor paste with no URL.** No matching public posting was found on kaiserpermanentejobs.org or via search on 2026-09-07. It is internally consistent with KP's IC3/IC4/IC5 India leveling and with the NoSQL/Angular signals in the fetched Engineer III req — but it is **not independently confirmed**. Treat §1.1 as high-probability, and confirm the team and stack at the recruiter screen (§0.3).

**Blocked on 2026-09-07 (403/429) — via search snippets only, lower confidence**

- [KP Software Engineer Interview Questions — Glassdoor](https://www.glassdoor.com/Interview/Kaiser-Permanente-Software-Engineer-Interview-Questions-EI_IE19466.0,17_KO18,35.htm) — 60–67% positive, difficulty 2.88–3.0, 29–35 days, "conflicting priorities"
- [KP India bowl — Glassdoor Community](https://www.glassdoor.com/Community/kaiser-permanente-india) · [KP India — Fishbowl](https://www.fishbowlapp.com/bowl/kaiser-permanente-india) — Balewadi→Hinjewadi, **IC3/IC4/IC5 leveling corroborated** (incl. an IC3 comp thread), IC4 [figure kept offline]PA, 3-day WFO, RiseBird/InCruiter rounds
- [KP IT Applications Engineer salaries — Glassdoor](https://www.glassdoor.com/Salary/Kaiser-Permanente-IT-Applications-Engineer-Salaries-E19466_D_KO18,42.htm) — US aggregate only
- AmbitionBox — **no KP-specific India page surfaced.** ⚠️ The India round-structure and comp claims in §1.3 rest on Fishbowl/Glassdoor-forum reports only
- A LinkedIn "IT Applications Engineer III" listing was attempted and returned unrelated content — **discarded, not cited**

**Background**

- [KP HealthConnect / Epic EHR — KP International](https://international.kaiserpermanente.org/blog/2019/07/08/electronic-health-record-journey/) · [KP ClaimsConnect overview (PDF)](https://healthy.kaiserpermanente.org/content/dam/kporg/final/documents/community-providers/national/ever/kp-claims-connect-overview-en.pdf)

_Round structure, India comp, level mapping, and the entire IC3 JD are aggregated from candidate reports and an unsourced paste — confirm with the recruiter at the phone screen._

<!-- nav:start -->

---

[↑ Parent index](../README.md)

<!-- nav:end -->
