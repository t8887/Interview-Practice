---
title: 'Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide'
description: 'Index of the 4-part guide: Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide.'
tags: [company, prep]
status: active
updated: 2026-08-19
---

# Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide

> **Candidate:** Onkar Mahesh Sawant — Senior SDE, 5+ yrs (Node.js, TypeScript, Express, AWS Serverless, MERN)
> **Agency:** Recro Technologies (talent partner — you interview twice: Recro bar + client fit)
> **Client:** CheQ Digital Pvt Ltd — Bengaluru fintech (credit card bill payments, rewards, credit)
> **Role:** Node.js Developer | **JD Band:** 2–5 years | **Location:** Bengaluru
> **JD Stack:** Node.js REST · Python/Shell batch-cron · React · MySQL/MongoDB/Redis · GCP or AWS · Docker/K8s
> **Prepared:** July 14, 2026

---

## Table of Contents

| # | Section | Priority |
|---|---------|----------|
| ⚡ | [Quick Start — Read This First](#quick-start--read-this-first) | 🔴 First |
| 1 | [Role Snapshot & Strategy](./01-role-snapshot-strategy-to-node-js-deep-dive-30-q.md#1-role-snapshot--strategy) | 🔴 High |
| 2 | [JD ↔ Skill Matrix](./01-role-snapshot-strategy-to-node-js-deep-dive-30-q.md#2-jd-skill-matrix) | 🔴 High |
| 3 | [Node.js Deep Dive — 30 Q&A](./01-role-snapshot-strategy-to-node-js-deep-dive-30-q.md#3-nodejs-deep-dive--30-qa) | 🔴 High (confirmed Recro topics) |
| 4 | [Python + Shell Crash Course — PRIORITY GAP](./02-python-shell-crash-cou-to-fintech-domain-primer.md#4-python--shell-crash-course-for-batchcron--priority-gap) | 🔴 Highest risk |
| 5 | [Fintech Domain Primer](./02-python-shell-crash-cou-to-fintech-domain-primer.md#5-fintech-domain-primer--speak-cheqs-language) | 🟠 High (client round) |
| 6 | [Databases — 20 Q&A + 6 SQL Drills](./03-databases-20-q-a-6-sql-to-cloud-devops-aws-nativ.md#6-databases--20-qa--6-sql-drills) | 🟠 High |
| 7 | [React + Build Tools Refresher](./03-databases-20-q-a-6-sql-to-cloud-devops-aws-nativ.md#7-react--build-tools-refresher) | 🟡 Medium |
| 8 | [Cloud & DevOps (GCP↔AWS, Docker, K8s)](./03-databases-20-q-a-6-sql-to-cloud-devops-aws-nativ.md#8-cloud--devops--aws-native-gcp-ready) | 🟡 Medium |
| 9 | [Coding Practice Set — 15 JS + 3 Machine Coding](./04-coding-practice-set-15-to-final-word.md#9-coding-practice-set--15-js-problems--3-machine-coding-tasks) | 🔴 High |
| 10 | [STAR Bank + Client Round](./04-coding-practice-set-15-to-final-word.md#10-star-bank--client-round) | 🟠 High |
| 11 | [7-Day Plan](./04-coding-practice-set-15-to-final-word.md#11-7-day-plan-weighted-to-your-gaps) | 🟢 Track daily |

**Reuse — don't re-read here:**

- React hooks, VDOM/Fiber, `call/apply/bind`, `reduce` → [HCLTech prep](../hcltech-mern/README.md)
- Event loop basics, JWT, Redis basics, Docker/K8s basics, SQS/SNS/DLQ → [Encora prep](../encora-l2-backend/README.md)

---

## QUICK START — Read This First

### The round map

| Round | Format | What they test | Your play |
|-------|--------|----------------|-----------|
| **0. Online assessment** (possible) | JS/React MCQ + 2 coding problems | JS output questions (promises, `this`, hoisting), array/string manipulation | §9 problems 1–15; HCLTech MCQ list |
| **1. Recro internal** (~90 min) | Core Q&A + problem solving + architecture/algorithm | **Confirmed topics: async/await, streams, worker threads, promises, timers** + live coding | §3 is built exactly around these; §9 machine coding |
| **2. CheQ client round** (30–60 min) | Experience-based, possibly machine coding | Can you own a payments service? Do you get fintech constraints (idempotency, reconciliation, security)? | §5 vocabulary + §10 STAR stories |

### Your 20-second pitch (memorize)

> "I'm a senior full-stack engineer, 5+ years, backend-heavy on Node.js and TypeScript. I've built and scaled a construction-commerce platform to 6M+ users at UltraTech — including leading its VAPT/OWASP security remediation — migrated a telemedicine platform from EC2 to Lambda, and most recently built an agentic LLM risk platform at EY. I care about resilient services: idempotent APIs, queues with DLQs, caching, and clean CI/CD. Payments-scale reliability at CheQ is exactly the kind of problem I want to work on."

### Top 5 things to nail (in priority order)

- [ ] **Recro's confirmed Node topics** — async/await, streams, worker threads, promises, timers → [§3](./01-role-snapshot-strategy-to-node-js-deep-dive-30-q.md#3-nodejs-deep-dive--30-qa). Expect _output-prediction_ questions.
- [ ] **The Python/Shell question** — the JD says "2+ years Python and Shell". You have ~0. Your framing script + 8 practiced scripts → [§4](./02-python-shell-crash-cou-to-fintech-domain-primer.md#4-python--shell-crash-course-for-batchcron--priority-gap). This is the one question that can kill the offer if fumbled.
- [ ] **Fintech vocabulary** — idempotency key, reconciliation, settlement, chargeback, state machine, PCI DSS. Drop these naturally in the client round → [§5](./02-python-shell-crash-cou-to-fintech-domain-primer.md#5-fintech-domain-primer--speak-cheqs-language).
- [ ] **Security story** — the JD explicitly says "strong grasp of modern security principles." Your VAPT/OWASP remediation at UTEC is a literal match. Tell it early → [§10 STAR-1](./04-coding-practice-set-15-to-final-word.md#10-star-bank--client-round).
- [ ] **Hand-coded JS** — debounce, promise pool, retry, groupBy, flatten — written from memory, not recognized → [§9](./04-coding-practice-set-15-to-final-word.md#9-coding-practice-set--15-js-problems--3-machine-coding-tasks).

### Biggest risks

| Risk | Mitigation |
|------|-----------|
| ❌ Python/Shell probe goes deep | §4 honest framing + demo scripts; pivot to Node cron war stories (P&G batch migration) |
| ⚠️ "Why is a 5+ YOE senior applying to a 2–5 band?" | §1 positioning script — growth into fintech domain, not a step down |
| ⚠️ GCP-specific questions (CheQ may be on GCP) | §8 mapping table — answer in AWS terms, translate out loud |
| ⚠️ Timer/event-loop output questions under pressure | §3 Q1–Q6 — practice predicting output before running |

---

## Parts

<!-- index:start -->
| # | Note | What it covers | Level |
| --- | --- | --- | --- |
| 1 | [Role Snapshot & Strategy to Node.js Deep Dive — 30 Q&A](./01-role-snapshot-strategy-to-node-js-deep-dive-30-q.md) | Part 1 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Role Snapshot & Strategy; JD Skill Matrix; Node.js Deep Dive — 30 Q&A | — |
| 2 | [Python + Shell Crash Course for Batch/Cron — PRIORITY GAP to Fintech Domain Primer — Speak CheQ's Language](./02-python-shell-crash-cou-to-fintech-domain-primer.md) | Part 2 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Python + Shell Crash Course for Batch/Cron — PRIORITY GAP; Fintech Dom… | — |
| 3 | [Databases — 20 Q&A + 6 SQL Drills to Cloud & DevOps — AWS-Native, GCP-Ready](./03-databases-20-q-a-6-sql-to-cloud-devops-aws-nativ.md) | Part 3 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Databases — 20 Q&A + 6 SQL Drills; React + Build Tools Refresher; Clou… | — |
| 4 | [Coding Practice Set — 15 JS Problems + 3 Machine-Coding Tasks to Final word](./04-coding-practice-set-15-to-final-word.md) | Part 4 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Coding Practice Set — 15 JS Problems + 3 Machine-Coding Tasks; STAR Ba… | — |
<!-- index:end -->

<!-- nav:start -->

---

[↑ Parent index](../README.md)

<!-- nav:end -->
