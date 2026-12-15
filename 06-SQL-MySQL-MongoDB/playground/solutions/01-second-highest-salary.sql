-- Second-highest DISTINCT salary.
-- Expect: exactly 1 row, 1 column.
-- The trap: ORDER BY salary DESC LIMIT 1,1 returns the second *row*, not
-- the second distinct *value* — it is wrong the moment two people tie
-- for top salary. This form is tie-proof.
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
