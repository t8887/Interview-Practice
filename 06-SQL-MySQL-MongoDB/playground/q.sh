#!/usr/bin/env bash
# =====================================================================
# q.sh — run a query, and check whether your answer is actually right
# =====================================================================
#   ./q.sh --status                     am I connected? is it seeded?
#
#   ./q.sh "SELECT * FROM orders LIMIT 5"     run inline SQL
#   ./q.sh -f mine.sql                        run a file
#   ./q.sh -n "SELECT ..."                    just the row count
#   ./q.sh -x "SELECT ..."                    EXPLAIN ANALYZE it
#
#   ./q.sh -f mine.sql --check ref.sql        <-- the important one:
#                                             do these two queries
#                                             return the SAME rows?
#   ./q.sh -f mine.sql --check ref.sql --ordered
#                                             ...and in the same order
#
# Why --check exists: "my query ran" is not "my query is correct". Two
# queries are equivalent if they return the same result set, however
# differently they are written. That is the check this gives you, and it
# is the one an interviewer is really applying.
#
# Connection: it finds MySQL itself, in this order —
#   1. $SQLPLAY_MYSQL   (a full command prefix, used verbatim)
#   2. a local mysql client
#   3. mysql inside WSL  <-- the working route on this machine
# Run --status once; if it cannot authenticate it prints the exact fix.
# =====================================================================

set -uo pipefail
cd "$(dirname "$0")"
export MSYS_NO_PATHCONV=1   # stop Git Bash rewriting /etc/... into C:/...

MODE="run"; FILE=""; SQL=""; REF=""; ORDERED=0

while [ $# -gt 0 ]; do
  case "$1" in
    --status)   MODE="status"; shift ;;
    -f)         FILE="$2"; shift 2 ;;
    -n|--count) MODE="count"; shift ;;
    -x|--explain) MODE="explain"; shift ;;
    --check)    MODE="check"; REF="$2"; shift 2 ;;
    --ordered)  ORDERED=1; shift ;;
    -h|--help)  sed -n '2,30p' "$0"; exit 0 ;;
    *)          SQL="$1"; shift ;;
  esac
done

# ---------------------------------------------------------------------
# Find a way to talk to MySQL
# ---------------------------------------------------------------------
[ -f .env ] && set -a && . ./.env && set +a
DB="${MYSQL_DATABASE:-sqlplay}"

if [ -n "${SQLPLAY_MYSQL:-}" ]; then
  RUN="$SQLPLAY_MYSQL"; VIA="\$SQLPLAY_MYSQL"
elif command -v mysql >/dev/null 2>&1; then
  RUN="mysql $DB"; VIA="local mysql client"
elif command -v wsl.exe >/dev/null 2>&1 && wsl.exe -d Ubuntu -- which mysql >/dev/null 2>&1; then
  RUN="wsl.exe -d Ubuntu -- mysql $DB"; VIA="mysql inside WSL (Ubuntu)"
else
  echo "q.sh: found no mysql client — not locally, not in WSL." >&2
  echo "See README.md §2." >&2
  exit 2
fi

# Note there is no -u/-p here on purpose. Credentials belong in
# ~/.my.cnf (see setup_hint), not in your shell history.
tab()  { $RUN -t  -e "$1" 2>&1; }   # pretty table, for reading
tsv()  { $RUN -N -B -e "$1" 2>&1; } # headerless TSV, for comparing

setup_hint() {
  cat >&2 <<EOF

Cannot authenticate. One-time fix — store the credentials inside WSL:

    wsl -d Ubuntu
    printf '[client]\\nuser=root\\npassword=YOURPASSWORD\\ndatabase=sqlplay\\n' > ~/.my.cnf
    chmod 600 ~/.my.cnf
    exit

(YOURPASSWORD is the MySQL root password you set when you installed it
in WSL — it is not 'sqlplay'; that value is only for the Docker route.)

Then re-run:  ./q.sh --status
EOF
}

# Checked here, not inside read_sql: an `exit` in a $(...) substitution
# only leaves the subshell, so the caller would carry on with an empty
# query and report a second, misleading error.
if [ -n "$FILE" ] && [ ! -f "$FILE" ]; then
  echo "q.sh: no such file: $FILE" >&2
  exit 2
fi

read_sql() {
  if [ -n "$FILE" ]; then cat "$FILE"; else printf '%s' "$SQL"; fi
}

# ---------------------------------------------------------------------
# --status — run this first
# ---------------------------------------------------------------------
if [ "$MODE" = "status" ]; then
  echo "connection : $VIA"
  OUT=$(tsv "SELECT VERSION();")
  if printf '%s' "$OUT" | grep -q "ERROR"; then
    echo "server     : UNREACHABLE"
    printf '%s\n' "$OUT" | grep ERROR >&2
    setup_hint
    exit 2
  fi
  echo "server     : MySQL $OUT"

  HAS=$(tsv "SELECT COUNT(*) FROM information_schema.schemata WHERE schema_name='$DB';")
  if [ "$HAS" != "1" ]; then
    echo "database   : '$DB' DOES NOT EXIST"
    echo
    echo "Load it (inside WSL, from this directory):"
    echo "    mysql < schema.sql && mysql < compat.sql && mysql < seed.sql"
    exit 1
  fi

  NT=$(tsv "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='$DB' AND table_type='BASE TABLE';")
  echo "database   : $DB ($NT tables)"
  echo
  tab "SELECT 'employees' AS tbl, COUNT(*) AS rows_ FROM employees
       UNION ALL SELECT 'customers', COUNT(*) FROM customers
       UNION ALL SELECT 'orders',    COUNT(*) FROM orders
       UNION ALL SELECT 'order_items', COUNT(*) FROM order_items;"
  echo
  echo "Expected: employees 62, customers 130, orders 656, order_items 1667."
  echo "If those match, you are seeded and ready. Try:"
  echo "    ./q.sh \"SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 5\""
  exit 0
fi

QUERY="$(read_sql)"
[ -n "$QUERY" ] || { echo "q.sh: no query given (try --help)" >&2; exit 2; }

# ---------------------------------------------------------------------
# --check — the equivalence test
# ---------------------------------------------------------------------
if [ "$MODE" = "check" ]; then
  [ -f "$REF" ] || { echo "q.sh: no such reference file: $REF" >&2; exit 2; }
  REFQ="$(cat "$REF")"

  MINE_RAW=$(tsv "$QUERY")
  REF_RAW=$(tsv "$REFQ")

  for pair in "yours:$MINE_RAW" "reference:$REF_RAW"; do
    if printf '%s' "${pair#*:}" | grep -q "^ERROR"; then
      echo "The ${pair%%:*} query failed to run:"
      printf '%s\n' "${pair#*:}" | grep "^ERROR"
      exit 2
    fi
  done

  if [ "$ORDERED" -eq 1 ]; then
    MINE="$MINE_RAW"; REFO="$REF_RAW"; NOTE="row order compared (--ordered)"
  else
    MINE=$(printf '%s\n' "$MINE_RAW" | sort)
    REFO=$(printf '%s\n' "$REF_RAW"  | sort)
    NOTE="row order ignored — pass --ordered if the question says ORDER BY"
  fi

  # An empty result set is the commonest wrong answer, so it must report
  # 0 — not the 1 that a naive line count of "" would give.
  count_rows() { [ -z "$1" ] && echo 0 || printf '%s\n' "$1" | grep -c ''; }
  NR_MINE=$(count_rows "$MINE_RAW")
  NR_REF=$(count_rows "$REF_RAW")

  if [ "$MINE" = "$REFO" ]; then
    printf '\033[32mMATCH\033[0m — same result set (%s rows). %s\n' "$NR_MINE" "$NOTE"
    exit 0
  fi

  printf '\033[31mDIFFER\033[0m — yours %s rows, reference %s rows. %s\n\n' "$NR_MINE" "$NR_REF" "$NOTE"
  echo "  < yours          > reference"
  echo "  ------------------------------------------------"
  diff <(printf '%s\n' "$MINE") <(printf '%s\n' "$REFO") | head -40
  echo
  echo "Common causes, in the order they actually happen:"
  echo "  * wrong join type — INNER drops the rows LEFT keeps (dept 9, zero-order customers)"
  echo "  * NULL handling  — COUNT(col) skips NULLs, COUNT(*) does not"
  echo "  * missing GROUP BY column, or filtering in WHERE what belongs in HAVING"
  echo "  * duplicates from a fan-out join you did not de-duplicate"
  exit 1
fi

# ---------------------------------------------------------------------
# run / count / explain
# ---------------------------------------------------------------------
case "$MODE" in
  count)   OUT=$(tab "SELECT COUNT(*) AS row_count FROM ( $QUERY ) t;") ;;
  explain) OUT=$(tab "EXPLAIN ANALYZE $QUERY") ;;
  run)     OUT=$(tab "$QUERY") ;;
esac

if printf '%s' "$OUT" | grep -q "ERROR 1045"; then
  printf '%s\n' "$OUT" >&2; setup_hint; exit 2
fi
printf '%s\n' "$OUT"
printf '%s' "$OUT" | grep -q "^ERROR" && exit 1
exit 0
