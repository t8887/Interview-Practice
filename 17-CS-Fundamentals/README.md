---
title: CS Fundamentals
description: Index of the CS Fundamentals notes.
tags: [cs-fundamentals]
status: draft
updated: 2026-12-15
---

# CS Fundamentals

This folder holds 3 items on CS Fundamentals.

> [!NOTE]
> **TL;DR**
>
> - Read the notes in the order listed below.
> - Each note ends with previous and next links.
> - Questions in a note are review cards in the PrepVerse app.

_Figure: the order in which the notes in this folder build on each other._

```mermaid
flowchart TD
  accTitle: CS Fundamentals topic map
  accDescr: The notes in CS Fundamentals in suggested reading order.
  N0["17-CS-Fundamentals/os"]
  N1["17-CS-Fundamentals/networking"]
  N2["17-CS-Fundamentals/database-internals"]
  N0 --> N1
  N1 --> N2
```

## Notes

<!-- index:start -->
| # | Note | What it covers | Level |
| --- | --- | --- | --- |
| 1 | [17-CS-Fundamentals/os](./01-os/README.md) | Confirmed absolute-zero coverage during /prep-analyze and /prep-gaps — no file anywhere in the repo touches processes, threads, scheduling, or memory paging… | — |
| 2 | [17-CS-Fundamentals/networking](./02-networking/README.md) | Unlike os/, this is a light-touch extension, not a from-scratch build. | — |
| 3 | [17-CS-Fundamentals/database-internals](./03-database-internals/README.md) | Materially less of a from-scratch build than the baseline meta/imported/03_MASTER_ROADMAP.md assumed — B-Tree mechanics and deadlock reproduction already… | — |
<!-- index:end -->

<!-- nav:start -->

---

[↑ Repository index](../README.md)

<!-- nav:end -->
