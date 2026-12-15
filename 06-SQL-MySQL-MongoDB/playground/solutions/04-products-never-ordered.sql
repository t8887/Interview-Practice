-- Products that appear in no order line.
-- Expect: 10 rows — ids 121-130. generate_seed.ts guarantees these are
-- never referenced by order_items (NEVER_ORDERED_FROM = 121).
SELECT p.id, p.name
FROM products p
LEFT JOIN order_items oi ON oi.product_id = p.id
WHERE oi.product_id IS NULL
ORDER BY p.id;
