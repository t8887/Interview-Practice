-- Customers who have never ordered.
-- Expect: >0 rows — the seed asserts at least one such customer exists.
-- NOT EXISTS is the clearest form and stops at the first match; NOT IN
-- would be a landmine here if orders.user_id were ever NULLable.
SELECT c.id, c.name
FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = c.id)
ORDER BY c.id;
