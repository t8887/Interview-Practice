---
title: Company Interview Prep — Index
description: Notes on Company Interview Prep — Index.
tags: [company, notes]
status: active
updated: 2026-12-15
---

# Company Interview Prep — Index

> Additive only. Each folder has a `README.md` (self-quiz with collapsible answers) and a `questions.json` (machine-readable for HTML study tracker).

---

## Companies

| Company | Role Target | Domain | Questions | Files |
|---|---|---|---|---|
| [HealthSystems](./healthsystems/README.md) | Senior Full-Stack Engineer | Healthcare SaaS (ABDM, FHIR, EHR) | 45 | [README](./healthsystems/README.md) |
| [Setu](./setu-health/README.md) | SDE 2 / Senior Engineer | Fintech API Infrastructure (UPI, AA, BBPS, NACH) | 45 | [README](./setu-health/README.md) |
| [TEKsystems → HSBC](./teksystems-hsbc/README.md) | Node.js Backend Developer / Architect | Banking (vendor: TEKsystems, client: HSBC) | 45 | [README](./teksystems-hsbc/README.md) · [Guide](./teksystems-hsbc/nodejs-backend-guide.md) |
| [bolttech → Multivision](./bolttech-multivision/README.md) | Senior Software Engineer | Insurtech — AWS Connect + GenAI contact center (vendor: Multivision, client: bolttech) | — | [Guide](./bolttech-multivision/README.md) |
| [Guardian India](./guardian-india/README.md) | Java Full Stack Developer (5–8 yrs, R000109113) | Life insurance GCC (Guardian Life US) — Java/Node, React, SQL, Kafka, AWS | 40 (recall bank, no JSON) | [Guide](./guardian-india/README.md) |
| [Coforge](./coforge-tech-lead/README.md) | Technical Lead — Node.js + React (client-facing delivery, team 4–8) | IT services — BFSI, insurance, travel (ex-NIIT Tech) — Node lead-depth, React, microservices, AWS serverless, AI differentiator | 50 (recall bank, no JSON) | [Guide](./coforge-tech-lead/README.md) |
| [EY → HDFC Ergo](./ey-hdfc-ergo-apigee/README.md) | Backend (Node.js/NestJS) + Apigee Developer, 2–4 yrs (For HE Only) | General insurance (motor/health/travel) — vendor: EY, payroll: HDFC Ergo — Apigee, PostgreSQL, GCP | 32 (by round, no JSON) | [Guide](./ey-hdfc-ergo-apigee/README.md) |
| [Capgemini](./capgemini-l2/README.md) | L2 Engineer | Enterprise IT | — | [Guide](./capgemini-l2/README.md) |
| [CitiusTech](./citiustech-l1/README.md) | L1 Engineer | Healthcare IT | — | [Guide](./citiustech-l1/README.md) |
| [Deloitte](./deloitte/README.md) | Consultant | Cyber / Risk | — | [Guide](./deloitte/README.md) |
| [Encora](./encora-l2-backend/README.md) | L2 Backend Engineer | Node.js / Kubernetes | — | [Guide](./encora-l2-backend/README.md) |
| [Infosys](./infosys-l2/README.md) | L2 Engineer | Enterprise | — | [Guide](./infosys-l2/README.md) |
| [Persistent](./persistent-aws-backend/README.md) | Backend Developer | AWS | — | [Guide](./persistent-aws-backend/README.md) |
| [TCS](./tcs-l2-hr/README.md) | L2 HR Round | Enterprise | — | [Guide](./tcs-l2-hr/README.md) |
| [Particle41](./particle41/README.md) | **Full Stack JavaScript & Database Developer** (min 3 yrs, India-Remote; Pune office exists) · 🎯 **assessment received 2026-09-09** | AI & software dev consultancy (Frisco TX + Pune) — embedded engineering teams, "Agentic Software Factory". Node/TS, React (+Next/Angular named), **SQL _and_ NoSQL — "Database" is in the job title**, REST **+ GraphQL**, OAuth/JWT, AWS/Azure/GCP, unit+integration tests, ELITE values. **⚠️ 3 repo gaps: CSS (🟢 the one thing actually reported), GraphQL, backend testing** | 50 (evidence-classified bank §42) + Top-50 §43 + 24 output puzzles §9 + 26 DSA §17 + 16 SQL §18 | [Guide](./particle41/README.md) |
| [Kaiser Permanente](./kaiser-permanente/README.md) | **IT Applications Engineer III / IC3 — Node.js Full Stack** (3–6 yrs, India GCC track) · Engineer IV req parked in §3.10 | US healthcare payer-provider — Epic/HealthConnect ecosystem. **⚠️ No single "KP stack" — 4 reqs, 4 stacks (§0).** Current target: Node + **MongoDB**, React/Angular, **Python/Bash**, **Docker + K8s (exposure)**, **Jenkins + GitLab CI**, Git/Bitbucket, **Next.js**/Express. Parked: Apigee, AKS+KEDA, Cosmos/Postgres, mutation testing | 33 (link-first, no JSON) + HM/behavioral bank §4.5 | [Guide](./kaiser-permanente/README.md) |

---

## Question Buckets (HealthSystems & Setu)

| Bucket | HealthSystems | Setu |
|---|---|---|
| Core JavaScript / TypeScript | 8 (hs-001 – hs-008) | 8 (setu-001 – setu-008) |
| Node.js Internals & Backend | 8 (hs-009 – hs-016) | 8 (setu-009 – setu-016) |
| System Design & Architecture | 5 (hs-017 – hs-021) | 5 (setu-017 – setu-021) |
| AWS / Cloud | 5 (hs-022 – hs-026) | 5 (setu-022 – setu-026) |
| React / React Native | 4 (hs-027 – hs-030) | 4 (setu-027 – setu-030) |
| Domain & Compliance | 5 (hs-031 – hs-035) Healthcare/ABDM/DPDP | 5 (setu-031 – setu-035) Fintech/RBI/NPCI |
| Company / Product-Specific | 5 (hs-036 – hs-040) | 5 (setu-036 – setu-040) |
| Behavioral / STAR | 5 (hs-041 – hs-045) | 5 (setu-041 – setu-045) |
| **Total** | **45** | **45** |

### Question Buckets (TEKsystems → HSBC)

> Node.js Backend / Architect, banking-framed. IDs `tek-001 – tek-045`.

| Bucket | Count | IDs |
|---|---|---|
| Core JavaScript / TypeScript | 6 | tek-001 – tek-006 |
| Node.js Internals & Backend | 8 | tek-007 – tek-014 |
| REST API & Express Design | 5 | tek-015 – tek-019 |
| Security & Auth | 5 | tek-020 – tek-024 |
| Databases & Caching | 6 | tek-025 – tek-030 |
| System Design & Architecture | 7 | tek-031 – tek-037 |
| DevOps / CI-CD / Containers | 3 | tek-038 – tek-040 |
| Behavioral / STAR (HSBC values) | 5 | tek-041 – tek-045 |
| **Total** | **45** | |

---

## How to use

1. **Self-quiz:** Open `README.md`, read the question, try to answer aloud, expand `<details>` to check.
2. **HTML tracker:** Feed `questions.json` into your study tracker. Schema: `{ id, company, category, difficulty, question, answer, tags }`.
3. **Add companies:** Create a new folder, add `README.md` + `questions.json`, add a row to this INDEX.

<!-- nav:start -->

---

[↑ Repository index](../README.md)

<!-- nav:end -->
