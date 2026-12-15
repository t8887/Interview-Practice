---
title: SQL — Joins, Indexing & Query Fundamentals
description: Notes on SQL — Joins, Indexing & Query Fundamentals.
tags: [sql-mysql-mongodb, joins, indexing]
level: intermediate
status: draft
updated: 2026-12-15
---

# SQL — Joins, Indexing & Query Fundamentals

## JOIN Types (Visual + SQL)

```text
INNER JOIN       LEFT JOIN        RIGHT JOIN       FULL OUTER JOIN
  ┌───┐            ┌───┐           ┌───┐            ┌───┐
  │ A ███ B │      ███ A │ B │     │ A │ B ███      ███ A │ B ███
  └───┘            └───┘           └───┘            └───┘
  Only matching    All A +         All B +          All A + All B
                   matching B      matching A
```

### Inner join

```sql
-- Only rows with matching values in both tables
SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id;
```

### Left join

```sql
-- All users, even without orders (NULL for missing)
SELECT u.name, COALESCE(o.total, 0) AS total
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
```

### Right join

```sql
-- All orders, even without matching user
SELECT u.name, o.total
FROM users u
RIGHT JOIN orders o ON u.id = o.user_id;
```

### FULL OUTER JOIN (MySQL workaround)

```sql
-- MySQL doesn't support FULL OUTER JOIN natively
SELECT u.name, o.total
FROM users u LEFT JOIN orders o ON u.id = o.user_id
UNION
SELECT u.name, o.total
FROM users u RIGHT JOIN orders o ON u.id = o.user_id;
```

### Cross join

```sql
-- Cartesian product: every row of A paired with every row of B
SELECT colors.name, sizes.label
FROM colors CROSS JOIN sizes;
```

### Self JOIN

```sql
-- Employee and their manager
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;
```

## Subqueries vs JOINs

```sql
-- Subquery (works but slower for large datasets)
SELECT name FROM users
WHERE id IN (SELECT user_id FROM orders WHERE total > 100);

-- Equivalent JOIN (usually faster — optimizer can use indexes)
SELECT DISTINCT u.name
FROM users u
INNER JOIN orders o ON u.id = o.user_id
WHERE o.total > 100;

-- Correlated subquery (runs once per outer row — can be slow)
SELECT name, (
    SELECT COUNT(*) FROM orders WHERE orders.user_id = users.id
) AS order_count
FROM users;

-- Better alternative
SELECT u.name, COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.name;
```

## Indexing Deep Dive

### How B-Tree Indexes Work

```text
                    [50]
                   /    \
               [20,35]  [70,90]
              / |  \    / |  \
           [10][25][40][60][80][95]  ← Leaf nodes (sorted, linked)

Lookup: O(log n) — follow tree from root to leaf
Range scan: Find start in tree, then follow leaf pointers
```

The same tree, showing _why_ a range scan is cheap once you're at the right leaf — leaf nodes are linked to their neighbor, so `WHERE age BETWEEN 25 AND 60` doesn't re-walk the tree for every value, it walks down once then scans sideways:

_Figure: How B-Tree Indexes Work._

```mermaid
flowchart TD
    accTitle: How B-Tree Indexes Work
    accDescr: Diagram of how b-tree indexes work.
    Root["50"] --> L1["20, 35"]
    Root --> L2["70, 90"]
    L1 --> A["10"]
    L1 --> B["25"]
    L1 --> C["40"]
    L2 --> D["60"]
    L2 --> E["80"]
    L2 --> F["95"]
    B -.->|"leaf-to-leaf link"| C
    C -.->|"leaf-to-leaf link"| D
    D -.->|"leaf-to-leaf link"| E
```

**Point lookup** (`WHERE age = 40`): root → `[20,35]` → `40` — 3 hops, O(log n). **Range scan** (`WHERE age BETWEEN 25 AND 60`): one descent to `25`, then follow the dotted links rightward through `40` → `60` without touching the root again.

### Index Types in MySQL

```sql
-- Primary Key (clustered — data physically ordered by this)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255)
);

-- Unique Index
CREATE UNIQUE INDEX idx_email ON users(email);

-- Composite Index (column order matters!)
CREATE INDEX idx_name_age ON users(last_name, first_name, age);
-- ✅ WHERE last_name = 'Sawant'
-- ✅ WHERE last_name = 'Sawant' AND first_name = 'Onkar'
-- ❌ WHERE first_name = 'Onkar' (leftmost prefix rule violated)
-- ❌ WHERE age = 30 (skipped first columns)

-- Covering Index (all columns in query are in index → no table lookup)
CREATE INDEX idx_cover ON orders(user_id, status, total);
-- SELECT status, total FROM orders WHERE user_id = 5; → index-only scan

-- Full-text Index
CREATE FULLTEXT INDEX idx_ft ON articles(title, body);
SELECT * FROM articles WHERE MATCH(title, body) AGAINST('react hooks' IN BOOLEAN MODE);
```

### Leftmost Prefix Rule

```text
Index: (a, b, c)

✅ WHERE a = 1
✅ WHERE a = 1 AND b = 2
✅ WHERE a = 1 AND b = 2 AND c = 3
✅ WHERE a = 1 ORDER BY b
❌ WHERE b = 2                    (a skipped)
❌ WHERE b = 2 AND c = 3          (a skipped)
❌ WHERE a = 1 AND c = 3          (b skipped — c can't use index)
```

### When NOT to Index

- Small tables (full scan is faster)
- Columns with low cardinality (e.g., boolean, status with 3 values)
- Tables with heavy writes and few reads (index maintenance overhead)
- Columns rarely used in WHERE/JOIN/ORDER BY

## EXPLAIN — Reading Query Plans

```sql
EXPLAIN SELECT u.name, COUNT(o.id)
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.status = 'active'
GROUP BY u.id;

-- Key columns:
-- type:     ALL (full scan) < index < range < ref < eq_ref < const
-- key:      Which index is used (NULL = no index)
-- rows:     Estimated rows scanned
-- Extra:    "Using index" (covering), "Using filesort" (slow sort), "Using temporary" (temp table)
```

### Optimization Red Flags

```text
type = ALL           → Missing index, full table scan
Extra: Using filesort → ORDER BY not covered by index
Extra: Using temporary → GROUP BY/DISTINCT needs temp table
rows > 10000         → Consider adding index or restructuring query
```

## Window Functions

```sql
-- ROW_NUMBER — unique sequential number
SELECT name, salary,
    ROW_NUMBER() OVER (ORDER BY salary DESC) AS rank
FROM employees;

-- RANK — same rank for ties, gaps after
SELECT name, salary,
    RANK() OVER (ORDER BY salary DESC) AS rank
FROM employees;

-- DENSE_RANK — same rank for ties, no gaps
-- LAG / LEAD — previous/next row value
SELECT name, salary,
    LAG(salary) OVER (ORDER BY hire_date) AS prev_salary,
    salary - LAG(salary) OVER (ORDER BY hire_date) AS salary_diff
FROM employees;

-- Partition by department
SELECT dept, name, salary,
    RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dept_rank
FROM employees;
-- Get top 3 per department:
SELECT * FROM (
    SELECT dept, name, salary,
        ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS rn
    FROM employees
) ranked WHERE rn <= 3;
```

## Common Interview SQL Problems

### SQL Interview-Question Video Course

[![Watch: 2nd Highest Salary | Top 20 SQL Interview Questions](https://img.youtube.com/vi/-6v7ctxC7yk/hqdefault.jpg)](https://www.youtube.com/watch?v=-6v7ctxC7yk&list=PLqM7alHXFySGweLxxAdBDK1CcDEgF-Kwx)

**Top 20 SQL Interview Questions** (playlist) — GeeksforGeeks
**Level:** 🟢 Beginner–🟡 Intermediate

**Recommended episodes for this section:**

- **Ep-1 — 2nd Highest Salary** (linked above) — same problem as directly below; the video walks the `LIMIT/OFFSET` and correlated-subquery approaches on camera before this file's version compares all three.
- The rest of the playlist tracks this section's own problem list (duplicates, running totals, self-joins) — skim the playlist index for the episode matching whichever problem you're stuck on rather than watching it end to end.

**Why a playlist reference here, not scattered across every SQL file:** it's a long interview-question series, one problem per episode — pointing at the whole thing from every file that touches SQL would be noise. This is its one canonical home; the deep-dive playground in [`06-SQL-MySQL-MongoDB/playground/`](./playground/README.md) is where you verify your own answer against real data afterward.

### 1. Second Highest Salary

```sql
-- Method 1: LIMIT/OFFSET
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;

-- Method 2: Subquery
SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);

-- Method 3: DENSE_RANK (handles ties)
SELECT salary FROM (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
) t WHERE rnk = 2;
```

### 2. Duplicate Emails

```sql
SELECT email, COUNT(*) as cnt
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```

### 3. Consecutive Numbers

```sql
SELECT DISTINCT l1.num
FROM logs l1
JOIN logs l2 ON l1.id = l2.id - 1 AND l1.num = l2.num
JOIN logs l3 ON l2.id = l3.id - 1 AND l2.num = l3.num;
```

### 4. Department Top Earner

```sql
SELECT d.name AS department, e.name AS employee, e.salary
FROM employees e
JOIN departments d ON e.dept_id = d.id
WHERE (e.dept_id, e.salary) IN (
    SELECT dept_id, MAX(salary)
    FROM employees
    GROUP BY dept_id
);
```

## Practice Problems

1. Write a query to find customers who ordered every product
2. Find running total of sales per month
3. Pivot table: show sales by quarter as columns
4. Find gaps in a sequence of IDs
5. Self-join: find pairs of employees in the same department earning equal salary

<!-- nav:start -->

---

[Folder index](./README.md) · [Next →](./02-transactions-isolation.md)

<!-- nav:end -->
