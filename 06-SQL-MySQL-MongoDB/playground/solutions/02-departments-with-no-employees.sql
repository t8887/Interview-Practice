-- Departments that have nobody in them.
-- Expect: 1 row — dept 9 (Legal). generate_seed.ts asserts it is empty.
-- The trap: INNER JOIN can never return this row. Only LEFT JOIN + the
-- IS NULL anti-join test finds absence.
SELECT d.id, d.name
FROM departments d
LEFT JOIN employees e ON e.dept_id = d.id
WHERE e.id IS NULL
ORDER BY d.id;
