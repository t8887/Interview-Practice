---
title: 04-composition-vs-inheritance
description: Composition vs Inheritance
tags: [design-patterns, composition, vs, inheritance]
level: intermediate
status: draft
updated: 2026-06-08
---

# 04-composition-vs-inheritance

Composition vs Inheritance

Definition

- Inheritance: reuse by extending parent behavior.
- Composition: reuse by combining small components at runtime.

When to prefer composition

- When you need flexible behavior changes at runtime.
- To avoid brittle base-class changes and Liskov violations.

Architecture use cases

- Plugin systems (composition) vs framework extension points (inheritance).

Node/JS tip

- Prefer small functions and higher-order components (HOCs) in React; prefer composition over inheritance.

Interview explanation

- Show a refactor from class hierarchy to component composition; explain API stability gains.

<!-- nav:start -->

---

[← Previous](./03-coupling-vs-cohesion.md) · [Folder index](./README.md) · [Next →](./05-anti-patterns.md)

<!-- nav:end -->
