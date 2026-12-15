-- Top 5 customers by realised revenue.
-- Expect: exactly 5 rows.
-- Two judgement calls an interviewer is watching for: excluding
-- cancelled/returned orders, and a deterministic tie-break (c.id) so the
-- result is stable. Aggregate orders.total directly — joining
-- order_items here would fan out and double-count.
SELECT c.id, c.name, ROUND(SUM(o.total), 2) AS revenue
FROM customers c
JOIN orders o ON o.user_id = c.id
WHERE o.status NOT IN ('cancelled', 'returned')
GROUP BY c.id, c.name
ORDER BY revenue DESC, c.id
LIMIT 5;
