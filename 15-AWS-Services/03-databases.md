---
title: Databases
description: Notes on Databases.
tags: [aws-services, databases]
level: intermediate
status: draft
updated: 2026-06-08
---

# Databases

---

## RDS / Aurora

- **What it is:** RDS = managed relational DB service (Postgres, MySQL, MariaDB, Oracle, SQL Server). Aurora = AWS-built MySQL/Postgres-compatible engine with higher throughput and unique storage architecture.
- **Interviewers probe:**
  - Multi-AZ vs Read Replicas: Multi-AZ is HA failover (synchronous standby); Read Replicas are for read scaling (async replication)
  - Aurora storage: automatically grows in 10 GB increments, 6-way replication across 3 AZs
  - Aurora Serverless v2: scales capacity in fine-grained ACUs (Aurora Capacity Units), good for variable/unpredictable load
  - RDS Proxy: connection pooler that reduces Lambda→RDS connection exhaustion
- **When to use vs alternatives:** RDS/Aurora for relational schemas, complex queries, transactions (ACID). Use DynamoDB for key-value/document access patterns at any scale with no complex queries. Aurora over RDS when you need higher throughput, global databases, or serverless scaling. Use ElastiCache in front of RDS to cache hot reads.
- **Rapid Q&A:**
  - _What is the failover time for Multi-AZ RDS?_ Typically 60–120 seconds for automatic failover via DNS flip.
  - _Can Read Replicas be promoted?_ Yes — they can be promoted to standalone DB instances (Aurora replicas can be promoted instantly).
  - _What is Aurora Global Database?_ Single Aurora cluster spanning multiple regions with <1s replication; supports cross-region failover.
  - _Why use RDS Proxy with Lambda?_ Lambda functions open/close DB connections per invocation; Proxy pools connections to prevent exhausting DB connection limits.
- **Gotchas/limits:**
  - Read Replicas are async — slight replication lag; don't use for reads requiring immediate consistency after writes.
  - Aurora Serverless v2 has a minimum ACU — not truly zero-cost when idle.
  - RDS automated backups are limited to the DB instance's region.
- **Recency:** Fundamentals stable; no recent change that affects interviews.
- **Map to my projects:** _(leave blank)_

---

### DynamoDB

- **What it is:** Serverless, fully managed NoSQL key-value and document database; single-digit millisecond latency at any scale.
- **Interviewers probe:**
  - Partition key (hash) + sort key (range) — design determines scalability
  - GSI (Global Secondary Index) and LSI (Local Secondary Index) for alternate access patterns
  - Read/write capacity: Provisioned (reserved RCU/WCU) vs On-Demand (pay per request)
  - DynamoDB Streams — ordered change log of item modifications; feeds Lambda triggers
- **When to use vs alternatives:** DynamoDB for known, simple access patterns at massive scale with no ad-hoc queries. Avoid for complex joins, aggregations, or unpredictable query patterns (use Aurora or Postgres instead). ElastiCache in front of DynamoDB for sub-millisecond hot key reads.
- **Rapid Q&A:**
  - _What is a hot partition?_ When too many requests land on one partition key, causing throttling — distribute load with better key design or add a random suffix.
  - _What is conditional write?_ A write that only proceeds if a condition expression on the item is true — enables optimistic locking.
  - _What is the difference between a GSI and LSI?_ GSI has its own partition key (can query any attribute); LSI shares the table's partition key but has a different sort key. LSIs must be defined at table creation.
  - _What is single-table design?_ Storing multiple entity types in one table, using overloaded keys and GSIs to support all access patterns efficiently.
- **Gotchas/limits:**
  - Max item size is 400 KB.
  - GSIs have their own read/write capacity — writes to a table also consume GSI write capacity.
  - Strongly consistent reads consume 2× RCUs vs eventually consistent reads.
- **Recency:** Fundamentals stable; no recent change that affects interviews.
- **Map to my projects:** _(leave blank)_

---

### ElastiCache / Redis

- **What it is:** Managed in-memory data store. ElastiCache supports Redis and Memcached engines; Redis is the default choice for most use cases.
- **Interviewers probe:**
  - Caching patterns: cache-aside (application manages), write-through (write to cache + DB together), read-through
  - Redis data structures: strings, hashes, lists, sets, sorted sets, streams — enables leaderboards, rate limiting, pub/sub
  - Redis Cluster mode: shards data across nodes for horizontal scaling; Cluster mode disabled = single shard with replicas
  - TTL and eviction policies: LRU, LFU, allkeys-lru, volatile-lru
- **When to use vs alternatives:** ElastiCache/Redis for sub-millisecond reads of hot data, session storage, rate limiting, leaderboards, pub/sub. Memcached is simpler (pure cache, no persistence, no data structures) — use Redis unless you specifically need Memcached's multi-threaded simplicity. DynamoDB Accelerator (DAX) is a DynamoDB-specific cache if your backend is DynamoDB.
- **Rapid Q&A:**
  - _What is the difference between Cluster mode enabled and disabled?_ Enabled shards data across multiple nodes (scales writes); disabled has one primary + replicas (scales reads only).
  - _How does Redis handle persistence?_ RDB snapshots (point-in-time) and/or AOF (append-only log); ElastiCache supports both.
  - _What eviction policy should you use for a session cache?_ `volatile-lru` — evict least-recently-used keys that have a TTL set.
- **Gotchas/limits:**
  - ElastiCache nodes are VPC-only — no public endpoint.
  - Redis Cluster mode does not support multi-key operations across shards (e.g., multi-key transactions).
  - Failover to a replica takes 10–30 seconds — not suitable as primary storage for write-critical paths.
- **Recency:** Fundamentals stable; no recent change that affects interviews.
- **Map to my projects:** _(leave blank)_

<!-- nav:start -->

---

[← Previous](./02-storage.md) · [Folder index](./README.md) · [Next →](./04-networking.md)

<!-- nav:end -->
