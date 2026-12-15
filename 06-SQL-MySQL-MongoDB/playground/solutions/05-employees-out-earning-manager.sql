-- Employees paid more than their own manager.
-- Expect: >0 rows — the seed asserts this case exists.
-- Self-join on the NULLable manager_id. INNER is correct here: someone
-- with no manager cannot out-earn one.
SELECT e.id, e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary
ORDER BY e.id;
