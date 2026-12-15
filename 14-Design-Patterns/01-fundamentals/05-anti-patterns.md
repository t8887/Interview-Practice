---
title: 05-anti-patterns
description: Common Anti-Patterns (practical, interview-focused)
tags: [design-patterns, anti, patterns]
level: intermediate
status: draft
updated: 2026-06-08
---

# 05-anti-patterns

Common Anti-Patterns (practical, interview-focused)

- God Object / God Service: large classes/services that centralize unrelated responsibilities. Symptoms: slow deploys, poor testability.
- Big Ball of Mud: no clear architecture; incremental technical debt. Fix: introduce modular boundaries and vertical slices.
- Premature Optimization: optimizing before measuring. Fix: measure, profile, then optimize.
- Spaghetti Dependencies: cyclic imports and runtime coupling. Fix: decouple via interfaces/events.

Interview angle

- Be ready to name anti-patterns you've removed and the concrete steps taken (metrics, refactor plan).

<!-- nav:start -->

---

[← Previous](./04-composition-vs-inheritance.md) · [Folder index](./README.md)

<!-- nav:end -->
