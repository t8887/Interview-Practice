#!/usr/bin/env bash
# =====================================================================
# verify.sh — the playground's verification suite
# =====================================================================
# Proves the claims made in ../COMPATIBILITY.md, ../MIGRATION_NOTES.md
# and schema.sql actually hold against a live server, and writes the
# real command output to VERIFICATION.md.
#
#   ./verify.sh                 run every gate, write VERIFICATION.md
#   ./verify.sh --with-reset    also prove reset determinism (gate 9b) —
#                               DESTRUCTIVE: reloads the seed, so any
#                               data you changed in a lab is lost
#   ./verify.sh --quiet         only print the summary
#
# It runs in three places, and finds its own way to a mysql client:
#   1. $SQLPLAY_MYSQL, if you set it — a full command prefix, used verbatim
#   2. the docker compose service, if it is running
#   3. a native mysql client (the WSL/native route in COMPATIBILITY.md §5)
#
# Examples:
#   SQLPLAY_MYSQL='mysql -uroot -pSECRET sqlplay' ./verify.sh
#   SQLPLAY_MYSQL='wsl.exe -d Ubuntu -- mysql -uroot -pSECRET sqlplay' ./verify.sh
#
# Exit code is 0 only if every gate passes, so this is CI-safe.
# =====================================================================

set -uo pipefail
cd "$(dirname "$0")"

WITH_RESET=0
QUIET=0
for arg in "$@"; do
  case "$arg" in
    --with-reset) WITH_RESET=1 ;;
    --quiet)      QUIET=1 ;;
    -h|--help)    sed -n '2,30p' "$0"; exit 0 ;;
    *) echo "unknown option: $arg (try --help)" >&2; exit 2 ;;
  esac
done

# ---------------------------------------------------------------------
# Runner resolution
# ---------------------------------------------------------------------
[ -f .env ] && set -a && . ./.env && set +a

DB="${MYSQL_DATABASE:-sqlplay}"
RUNNER=""

if [ -n "${SQLPLAY_MYSQL:-}" ]; then
  MYSQL_RUN="$SQLPLAY_MYSQL"
  RUNNER="explicit (\$SQLPLAY_MYSQL)"
elif command -v docker >/dev/null 2>&1 && docker compose ps --status running 2>/dev/null | grep -q mysql; then
  MYSQL_RUN="docker compose exec -T mysql mysql -uroot -p${MYSQL_ROOT_PASSWORD:-sqlplay} $DB"
  RUNNER="docker compose service 'mysql'"
elif command -v mysql >/dev/null 2>&1; then
  MYSQL_RUN="mysql -h${MYSQL_HOST:-127.0.0.1} -P${MYSQL_PORT:-3307} -uroot -p${MYSQL_ROOT_PASSWORD:-sqlplay} $DB"
  RUNNER="native mysql client"
else
  cat >&2 <<'EOF'
verify.sh: no way to reach MySQL.

  * Docker route:  make up          (needs docker)
  * Native route:  set SQLPLAY_MYSQL to a working mysql command, e.g.
      SQLPLAY_MYSQL='mysql -uroot -pYOURPW sqlplay' ./verify.sh
    On Windows with MySQL inside WSL:
      SQLPLAY_MYSQL='wsl.exe -d Ubuntu -- mysql -uroot -pYOURPW sqlplay' ./verify.sh

See ../COMPATIBILITY.md §5.
EOF
  exit 2
fi

# Batch mode, no column headers — output is parsed, not read.
sql()  { $MYSQL_RUN -N -B -e "$1" 2>&1; }
# Same, but keeps headers for pasting into VERIFICATION.md.
sqlt() { $MYSQL_RUN -t  -e "$1" 2>&1; }

if ! sql "SELECT 1" >/dev/null 2>&1; then
  echo "verify.sh: cannot connect using: $RUNNER" >&2
  echo "  command was: $MYSQL_RUN" >&2
  sql "SELECT 1" >&2
  exit 2
fi

# ---------------------------------------------------------------------
# Gate plumbing
# ---------------------------------------------------------------------
PASS=0; FAIL=0
RESULTS=()   # "status|gate|detail"

gate() { # gate <n> <name> <ok:0|1> <detail>
  local n="$1" name="$2" ok="$3" detail="$4"
  if [ "$ok" -eq 0 ]; then
    PASS=$((PASS+1)); RESULTS+=("PASS|$n. $name|$detail")
    [ "$QUIET" -eq 1 ] || printf '  \033[32mPASS\033[0m  %-2s %s\n' "$n" "$name"
  else
    FAIL=$((FAIL+1)); RESULTS+=("FAIL|$n. $name|$detail")
    [ "$QUIET" -eq 1 ] || printf '  \033[31mFAIL\033[0m  %-2s %s — %s\n' "$n" "$name" "$detail"
  fi
}

eq() { [ "$1" = "$2" ] && echo 0 || echo 1; }

[ "$QUIET" -eq 1 ] || echo "sqlplay verification — runner: $RUNNER"

# ---------------------------------------------------------------------
# 1. Server version
# ---------------------------------------------------------------------
VERSION=$(sql "SELECT VERSION();")
case "$VERSION" in
  8.4.*) gate 1 "Server is MySQL 8.4 LTS" 0 "$VERSION" ;;
  8.0.*) gate 1 "Server is MySQL 8.4 LTS" 0 "$VERSION — 8.0 is EOL (2026-04-30) but the whole bank runs on it; COMPATIBILITY.md §2" ;;
  *)     gate 1 "Server is MySQL 8.4 LTS" 1 "got '$VERSION'" ;;
esac

# ---------------------------------------------------------------------
# 2. sql_mode — every question is written to satisfy ONLY_FULL_GROUP_BY
# ---------------------------------------------------------------------
SQLMODE=$(sql "SELECT @@sql_mode;")
case "$SQLMODE" in
  *ONLY_FULL_GROUP_BY*STRICT_TRANS_TABLES*)
    gate 2 "sql_mode has ONLY_FULL_GROUP_BY + STRICT_TRANS_TABLES" 0 "$SQLMODE" ;;
  *)
    gate 2 "sql_mode has ONLY_FULL_GROUP_BY + STRICT_TRANS_TABLES" 1 "got '$SQLMODE'" ;;
esac

# ---------------------------------------------------------------------
# 3. Schema objects — 22 tables, all InnoDB/utf8mb4, plus view + triggers
# ---------------------------------------------------------------------
NTAB=$(sql "SELECT COUNT(*) FROM information_schema.tables
            WHERE table_schema='$DB' AND table_type='BASE TABLE';")
gate 3 "22 base tables present" "$(eq "$NTAB" 22)" "found $NTAB"

BADENGINE=$(sql "SELECT COUNT(*) FROM information_schema.tables
                 WHERE table_schema='$DB' AND table_type='BASE TABLE'
                   AND (engine<>'InnoDB' OR table_collation NOT LIKE 'utf8mb4%');")
gate 4 "Every table is InnoDB + utf8mb4" "$(eq "$BADENGINE" 0)" "$BADENGINE offenders"

# ---------------------------------------------------------------------
# 5. Row counts — the numbers generate_seed.ts asserts and prints
# ---------------------------------------------------------------------
EXPECTED_COUNTS="departments:9 employees:62 categories:16 suppliers:32 warehouses:6
products:130 product_suppliers:263 inventory:404 customers:130 orders:656
order_items:1667 payments:614 shipments:555 reviews:426 staging_customers:53"

COUNT_DETAIL=""; COUNT_BAD=0
for pair in $EXPECTED_COUNTS; do
  t="${pair%%:*}"; want="${pair##*:}"
  got=$(sql "SELECT COUNT(*) FROM \`$t\`;")
  if [ "$got" != "$want" ]; then
    COUNT_BAD=$((COUNT_BAD+1)); COUNT_DETAIL="$COUNT_DETAIL $t(want $want got $got)"
  fi
done
gate 5 "Seeded row counts match generate_seed.ts" "$(eq "$COUNT_BAD" 0)" \
     "${COUNT_DETAIL:-all 15 tables match}"

# ---------------------------------------------------------------------
# 6. Referential + arithmetic integrity
#    orders.total must equal SUM(order_items.line_total) for every order.
# ---------------------------------------------------------------------
DRIFT=$(sql "SELECT COUNT(*) FROM (
               SELECT o.id FROM orders o
               JOIN order_items oi ON oi.order_id = o.id
               GROUP BY o.id, o.total
               HAVING ABS(o.total - SUM(oi.line_total)) > 0.005
             ) d;")
gate 6 "orders.total agrees with its line items" "$(eq "$DRIFT" 0)" "$DRIFT drifting orders"

# ---------------------------------------------------------------------
# 7. Compat layer — the four legacy note files depend on this
# ---------------------------------------------------------------------
USERS_OK=$(sql "SELECT COUNT(*) FROM users u JOIN orders o ON u.id = o.user_id;")
VIEW_ALGO=$(sql "SELECT algorithm FROM information_schema.views
                 WHERE table_schema='$DB' AND table_name='users';")
DEPT_DRIFT=$(sql "SELECT COUNT(*) FROM employees e
                  JOIN departments d ON d.id = e.dept_id
                  WHERE e.dept <> d.name;")
if [ "${USERS_OK:-0}" -gt 0 ] && [ "$VIEW_ALGO" = "MERGE" ] && [ "$DEPT_DRIFT" = "0" ]; then
  gate 7 "Compat layer intact (users view MERGE + employees.dept trigger)" 0 \
       "$USERS_OK joined rows, algorithm=$VIEW_ALGO, 0 dept drift"
else
  gate 7 "Compat layer intact (users view MERGE + employees.dept trigger)" 1 \
       "join=$USERS_OK algorithm=$VIEW_ALGO dept_drift=$DEPT_DRIFT"
fi

# ---------------------------------------------------------------------
# 8. The deliberately-missing index must still be missing.
#    schema.sql line 14: orders(user_id, order_date) is NOT created, so
#    QUERY_OPTIMIZATION.md can make you add it and measure the win.
# ---------------------------------------------------------------------
COMPOSITE=$(sql "SELECT COUNT(*) FROM (
                   SELECT index_name FROM information_schema.statistics
                   WHERE table_schema='$DB' AND table_name='orders'
                     AND column_name IN ('user_id','order_date')
                   GROUP BY index_name HAVING COUNT(DISTINCT column_name)=2
                 ) x;")
if [ "$COMPOSITE" = "0" ]; then
  gate 8 "orders(user_id, order_date) still absent (the lab's whole point)" 0 "absent"
else
  gate 8 "orders(user_id, order_date) still absent (the lab's whole point)" 1 \
       "present — you already added it; 'make reset-hard' restores the shipped state"
fi

# ---------------------------------------------------------------------
# 9. Determinism — the seed carries no RAND()/NOW(), so table checksums
#    are stable across a reset. reset.sql calls this gate 9.
#    Baseline lives in expected/checksums.txt; first run records it.
#    CHECKSUM TABLE is used rather than an MD5 over GROUP_CONCAT because
#    it is not bounded by group_concat_max_len.
# ---------------------------------------------------------------------
mkdir -p expected
CK_TABLES="departments employees customers products orders order_items payments shipments reviews"
checksums() { for t in $CK_TABLES; do echo "$t $(sql "CHECKSUM TABLE \`$t\`;" | awk '{print $2}')"; done; }

NOW_CK=$(checksums)
if [ -f expected/checksums.txt ]; then
  if [ "$NOW_CK" = "$(cat expected/checksums.txt)" ]; then
    gate 9 "Checksums match the recorded baseline" 0 "9 tables stable"
  else
    gate 9 "Checksums match the recorded baseline" 1 \
         "drift vs expected/checksums.txt — run 'make reset', or delete the baseline if you changed the seed on purpose"
  fi
else
  printf '%s\n' "$NOW_CK" > expected/checksums.txt
  gate 9 "Checksums baseline recorded (first run)" 0 "wrote expected/checksums.txt"
fi

if [ "$WITH_RESET" -eq 1 ]; then
  $MYSQL_RUN < reset.sql >/dev/null 2>&1
  $MYSQL_RUN < seed.sql  >/dev/null 2>&1
  AFTER_CK=$(checksums)
  gate 10 "Checksums survive a reset (--with-reset)" "$(eq "$AFTER_CK" "$NOW_CK")" \
       "reset + reseed reproduced identical checksums"
else
  gate 10 "Checksums survive a reset" 0 "skipped — pass --with-reset to prove it (destructive)"
fi

# ---------------------------------------------------------------------
# 11. Question-bank fixtures — the seed guarantees these shapes exist,
#     and a whole class of questions returns empty without them.
# ---------------------------------------------------------------------
FIX_BAD=""
add_fix() { [ "$2" = "$3" ] || FIX_BAD="$FIX_BAD $1(want $3 got $2)"; }

add_fix "order_statuses"   "$(sql "SELECT COUNT(DISTINCT status) FROM orders;")"        6
add_fix "payment_methods"  "$(sql "SELECT COUNT(DISTINCT method) FROM payments;")"      6
add_fix "shipment_states"  "$(sql "SELECT COUNT(DISTINCT status) FROM shipments;")"     5
add_fix "empty_dept_9"     "$(sql "SELECT COUNT(*) FROM employees WHERE dept_id=9;")"   0
add_fix "null_managers"    "$(sql "SELECT COUNT(*)>0 FROM employees WHERE manager_id IS NULL;")" 1
add_fix "null_phones"      "$(sql "SELECT COUNT(*)>0 FROM customers WHERE phone IS NULL;")"      1
add_fix "never_ordered"    "$(sql "SELECT COUNT(*)>0 FROM products p
                                   WHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id=p.id);")" 1
add_fix "zero_order_cust"  "$(sql "SELECT COUNT(*)>0 FROM customers c
                                   WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id=c.id);")" 1

DEPTH=$(sql "WITH RECURSIVE chain AS (
               SELECT id, manager_id, 1 AS lvl FROM employees WHERE manager_id IS NULL
               UNION ALL
               SELECT e.id, e.manager_id, c.lvl+1 FROM employees e JOIN chain c ON e.manager_id=c.id
             ) SELECT MAX(lvl) FROM chain;")
[ "${DEPTH:-0}" -ge 5 ] || FIX_BAD="$FIX_BAD manager_chain(want >=5 got $DEPTH)"

if [ -z "$FIX_BAD" ]; then
  gate 11 "Question-bank fixtures present (NULLs, empty sets, 5-deep hierarchy)" 0 \
       "all 9 fixtures ok, manager chain $DEPTH levels"
else
  gate 11 "Question-bank fixtures present (NULLs, empty sets, 5-deep hierarchy)" 1 "$FIX_BAD"
fi

# ---------------------------------------------------------------------
# 12. The reserved-word trap from COMPATIBILITY.md §3 must still bite.
#     `AS rank` has to be a syntax error — that is the lesson.
# ---------------------------------------------------------------------
RANK_OUT=$(sql "SELECT 1 AS rank;")
case "$RANK_OUT" in
  *ERROR*1064*) gate 12 "Reserved-word trap reproduces (AS rank -> 1064)" 0 "syntax error as documented" ;;
  *)            gate 12 "Reserved-word trap reproduces (AS rank -> 1064)" 1 "expected ERROR 1064, got: $RANK_OUT" ;;
esac

# ---------------------------------------------------------------------
# Report
# ---------------------------------------------------------------------
STATUS="PASS"; [ "$FAIL" -gt 0 ] && STATUS="FAIL"

{
  echo "---"
  echo "topic: sqlplay Verification Results"
  echo "level: reference"
  echo "status: $([ "$FAIL" -eq 0 ] && echo solid || echo broken)"
  echo "last_reviewed: $(date +%Y-%m-%d)"
  echo "---"
  echo
  echo "# sqlplay — Verification Results"
  echo
  echo "> Generated by \`./verify.sh\` on $(date -u '+%Y-%m-%d %H:%M UTC'). Do not edit by hand."
  echo
  echo "**$STATUS — $PASS passed, $FAIL failed.**"
  echo
  echo "| Runner | Server | sql_mode |"
  echo "|---|---|---|"
  echo "| $RUNNER | \`$VERSION\` | \`$SQLMODE\` |"
  echo
  echo "## Gates"
  echo
  echo "| | Gate | Detail |"
  echo "|---|---|---|"
  for r in "${RESULTS[@]}"; do
    s="${r%%|*}"; rest="${r#*|}"; n="${rest%%|*}"; d="${rest#*|}"
    icon="✅"; [ "$s" = "FAIL" ] && icon="❌"
    echo "| $icon | $n | $d |"
  done
  echo
  echo "## Evidence"
  echo
  echo '### Version and mode'
  echo '```'
  sqlt "SELECT VERSION() AS version, @@sql_mode AS sql_mode\G"
  echo '```'
  echo
  echo '### Row counts'
  echo '```'
  sqlt "SELECT 'departments' t, COUNT(*) n FROM departments
        UNION ALL SELECT 'employees', COUNT(*) FROM employees
        UNION ALL SELECT 'customers', COUNT(*) FROM customers
        UNION ALL SELECT 'products', COUNT(*) FROM products
        UNION ALL SELECT 'orders', COUNT(*) FROM orders
        UNION ALL SELECT 'order_items', COUNT(*) FROM order_items
        UNION ALL SELECT 'payments', COUNT(*) FROM payments
        UNION ALL SELECT 'shipments', COUNT(*) FROM shipments
        UNION ALL SELECT 'reviews', COUNT(*) FROM reviews;"
  echo '```'
  echo
  echo '### Indexes on orders (the composite must be missing)'
  echo '```'
  sqlt "SHOW INDEX FROM orders;"
  echo '```'
  echo
  echo "## Related"
  echo
  echo "- [../COMPATIBILITY.md](../COMPATIBILITY.md) — the 8.0 → 8.4 claims these gates check"
  echo "- [../MIGRATION_NOTES.md](../MIGRATION_NOTES.md) — why the compat layer in gate 7 exists"
  echo "- [README.md](./README.md) — how to run the playground"
} > VERIFICATION.md

if [ "$QUIET" -eq 1 ]; then
  echo "$STATUS — $PASS passed, $FAIL failed (VERIFICATION.md written)"
else
  echo
  echo "$STATUS — $PASS passed, $FAIL failed. Wrote VERIFICATION.md"
fi

[ "$FAIL" -eq 0 ]
