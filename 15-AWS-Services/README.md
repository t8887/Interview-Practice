---
title: '15 — AWS Services: Interview Prep'
description: 'Notes on 15 — AWS Services: Interview Prep.'
tags: [aws-services, aws, services]
status: draft
updated: 2026-06-08
---

# 15 — AWS Services: Interview Prep

## Files in this folder

| File | Services covered |
|------|-----------------|
| [00-cheatsheet.md](00-cheatsheet.md) | All services — rapid-fire table |
| [compute.md](01-compute.md) | EC2, Lambda, ECS/EKS/Fargate, Auto Scaling |
| [storage.md](02-storage.md) | S3, EBS, EFS |
| [databases.md](03-databases.md) | RDS/Aurora, DynamoDB, ElastiCache/Redis |
| [networking.md](04-networking.md) | VPC, Route 53, CloudFront, ELB (ALB/NLB), API Gateway |
| [messaging-integration.md](05-messaging-integration.md) | SQS, SNS, EventBridge, Step Functions, Kinesis |
| [iac-devops.md](06-iac-devops.md) | CloudFormation/SAM, CloudWatch, CodePipeline |
| [security.md](07-security.md) | IAM, KMS, Secrets Manager, Cognito |
| [analytics-search.md](08-analytics-search.md) | Athena, OpenSearch, Glue |

---

## Tier 1 — Must-Know (Senior Full-Stack / Node + AWS)

These come up in nearly every AWS-facing interview. Know them cold.

- **Lambda** — execution model, cold starts, concurrency limits, event sources
- **API Gateway** — REST vs HTTP API, Lambda proxy integration, throttling
- **DynamoDB** — partition keys, GSIs, read/write capacity, single-table design
- **S3** — storage classes, presigned URLs, event notifications, lifecycle rules
- **IAM** — roles vs policies, least privilege, instance profiles, STS assume-role
- **SQS** — visibility timeout, DLQ, standard vs FIFO
- **RDS/Aurora** — Multi-AZ vs read replicas, Aurora Serverless
- **VPC** — subnets, route tables, security groups vs NACLs, NAT Gateway
- **CloudWatch** — metrics, logs, alarms, dashboards
- **ECS/Fargate** — task definitions, service auto scaling, networking modes

## Tier 2 — Nice-to-Know

Expect these at senior/architect level or if the JD calls them out specifically.

- EC2 (instance types, ASG, placement groups)
- ElastiCache / Redis (caching patterns, eviction)
- SNS, EventBridge (fan-out, event-driven architecture)
- CloudFront (CDN, cache invalidation, origins)
- Route 53 (routing policies, health checks)
- Step Functions (orchestration vs choreography)
- Kinesis (streaming vs batch, shards)
- CloudFormation / SAM (IaC, stack drift)
- KMS, Secrets Manager, Cognito (security depth)
- Athena, OpenSearch, Glue (data/analytics round)
- CodePipeline (CI/CD round)

---

## How to Study This Folder

1. Read `00-cheatsheet.md` first — anchor each service name to a one-liner.
2. Work through Tier 1 files one service at a time; fill in "Map to my projects" from your own experience.
3. For each service, close the file and recite: _What is it? When do I pick it? Three gotchas._
4. For system-design rounds, apply services from this folder to problems in `../07-System-Design/`.
5. Before an interview, do a 20-minute pass of `00-cheatsheet.md` only — do not re-read full files.

> Design-round practice lives in **[../07-System-Design/](../07-System-Design/README.md)** — use that folder once you know the individual services here.

## Notes

<!-- index:start -->
| # | Note | What it covers | Level |
| --- | --- | --- | --- |
| 0 | [AWS Services — Rapid-Fire Cheatsheet](./00-cheatsheet.md) | Notes on AWS Services — Rapid-Fire Cheatsheet. | intermediate |
| 1 | [Compute](./01-compute.md) | Notes on Compute. | intermediate |
| 2 | [Storage](./02-storage.md) | Notes on Storage. | intermediate |
| 3 | [Databases](./03-databases.md) | Notes on Databases. | intermediate |
| 4 | [Networking](./04-networking.md) | Notes on Networking. | intermediate |
| 5 | [Messaging & Integration](./05-messaging-integration.md) | Notes on Messaging & Integration. | expert |
| 6 | [IaC & DevOps](./06-iac-devops.md) | Notes on IaC & DevOps. | intermediate |
| 7 | [Security](./07-security.md) | Notes on Security. | intermediate |
| 8 | [Analytics & Search](./08-analytics-search.md) | Notes on Analytics & Search. | intermediate |
<!-- index:end -->

<!-- nav:start -->

---

[↑ Repository index](../README.md)

<!-- nav:end -->
