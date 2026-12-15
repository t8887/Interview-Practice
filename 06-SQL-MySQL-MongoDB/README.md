---
title: Databases
description: Index of the Databases notes.
tags: [sql-mysql-mongodb]
status: draft
updated: 2026-12-15
---

# Databases

This folder holds 7 items on Databases.

> [!NOTE]
> **TL;DR**
>
> - Read the notes in the order listed below.
> - Each note ends with previous and next links.
> - Questions in a note are review cards in the PrepVerse app.

_Figure: the order in which the notes in this folder build on each other._

```mermaid
flowchart TD
  accTitle: Databases topic map
  accDescr: The notes in Databases in suggested reading order.
  N0["Joins, Indexing & Query Fundamentals"]
  N1["Transactions, Isolation Levels & Locking"]
  N2["Schema Design, Aggregation & Performance"]
  N3["EXPLAIN Plans, Query Optimization "]
  N4["MNC & Product Company Frequently"]
  N5["What Changed, and What Bites"]
  N6["How to Use the MySQL"]
  N0 --> N1
  N1 --> N2
  N2 --> N3
  N3 --> N4
  N4 --> N5
  N5 --> N6
```

## Notes

<!-- index:start -->
| # | Note | What it covers | Level |
| --- | --- | --- | --- |
| 1 | [SQL — Joins, Indexing & Query Fundamentals](./01-joins-indexing.md) | Notes on SQL — Joins, Indexing & Query Fundamentals. | intermediate |
| 2 | [SQL — Transactions, Isolation Levels & Locking](./02-transactions-isolation.md) | Notes on SQL — Transactions, Isolation Levels & Locking. | intermediate |
| 3 | [MongoDB — Schema Design, Aggregation & Performance](./03-mongodb-schema-aggregation.md) | Notes on MongoDB — Schema Design, Aggregation & Performance. | intermediate |
| 4 | [MySQL & MongoDB — EXPLAIN Plans, Query Optimization & Performance Tuning](./04-explain-performance-tuning.md) | EXPLAIN (below) only makes sense once you know what it's showing you a snapshot of — the path your query actually takes before a single row comes back: | intermediate |
| 5 | [SQL, MySQL & MongoDB — MNC & Product Company Frequently Asked Questions](./05-mnc-frequently-asked.md) | Notes on SQL, MySQL & MongoDB — MNC & Product Company Frequently Asked Questions. | intermediate |
| 6 | [MySQL 8.4 LTS — What Changed, and What Bites You](./06-mysql-8-4-lts-compatibility.md) | The playground targets MySQL 8.4 LTS. | intermediate |
| 7 | [sqlplay — How to Use the MySQL Playground](./playground/README.md) | A real, seeded MySQL 8.4 database for practising the SQL in this folder against actual data — because reading 01-joins-indexing.md is exposure, and running… | reference |
<!-- index:end -->

<!-- nav:start -->

---

[↑ Repository index](../README.md)

<!-- nav:end -->
