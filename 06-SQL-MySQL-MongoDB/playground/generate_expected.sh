#!/usr/bin/env bash
# =====================================================================
# generate_expected.sh — snapshot the output of every solution query
# =====================================================================
# Reads  solutions/<nn>-<name>.sql
# Writes expected/<nn>-<name>.md   (the query + its real result table)
#
#   ./generate_expected.sh              regenerate everything
#   ./generate_expected.sh 03           only files starting with "03"
#   ./generate_expected.sh --check      regenerate nowhere; fail if any
#                                       snapshot is stale (CI gate)
#
# Why snapshots: a solution that silently starts returning 0 rows after
# a schema tweak still "runs fine". Diffing against a recorded result is
# what catches that. Gate 9 in verify.sh guarantees the seed is
# deterministic, which is the reason these snapshots are stable at all.
#
# Runner resolution is duplicated from verify.sh rather than shared:
# docker-compose.yml mounts verify.sh into the container as a single
# file, so it must not depend on a sibling script being present.
# =====================================================================

set -uo pipefail
cd "$(dirname "$0")"

CHECK=0
FILTER=""
for arg in "$@"; do
  case "$arg" in
    --check)   CHECK=1 ;;
    -h|--help) sed -n '2,22p' "$0"; exit 0 ;;
    *)         FILTER="$arg" ;;
  esac
done

[ -f .env ] && set -a && . ./.env && set +a
DB="${MYSQL_DATABASE:-sqlplay}"

if [ -n "${SQLPLAY_MYSQL:-}" ]; then
  MYSQL_RUN="$SQLPLAY_MYSQL"
elif command -v docker >/dev/null 2>&1 && docker compose ps --status running 2>/dev/null | grep -q mysql; then
  MYSQL_RUN="docker compose exec -T mysql mysql -uroot -p${MYSQL_ROOT_PASSWORD:-sqlplay} $DB"
elif command -v mysql >/dev/null 2>&1; then
  MYSQL_RUN="mysql -h${MYSQL_HOST:-127.0.0.1} -P${MYSQL_PORT:-3307} -uroot -p${MYSQL_ROOT_PASSWORD:-sqlplay} $DB"
else
  echo "generate_expected.sh: no mysql client and no running container." >&2
  echo "Set SQLPLAY_MYSQL — see ./verify.sh --help" >&2
  exit 2
fi

mkdir -p solutions expected

shopt -s nullglob
FILES=(solutions/${FILTER}*.sql)
if [ ${#FILES[@]} -eq 0 ]; then
  echo "No solution files in solutions/${FILTER:+ matching '$FILTER'}."
  echo "Write solutions/01-something.sql first — one query per file, or"
  echo "several separated by ';'. Then re-run this."
  exit 0
fi

STALE=0
for f in "${FILES[@]}"; do
  base="$(basename "$f" .sql)"
  out="expected/$base.md"
  tmp="$(mktemp)"

  {
    echo "# $base"
    echo
    echo "> Snapshot of \`solutions/$base.sql\` against the seeded playground."
    echo "> Regenerate with \`make expected\`. Do not edit by hand."
    echo
    echo '## Query'
    echo
    echo '```sql'
    cat "$f"
    echo '```'
    echo
    echo '## Result'
    echo
    echo '```'
    $MYSQL_RUN -t < "$f" 2>&1
    echo '```'
  } > "$tmp"

  if [ "$CHECK" -eq 1 ]; then
    if [ ! -f "$out" ] || ! diff -q "$out" "$tmp" >/dev/null 2>&1; then
      echo "STALE  $out"
      STALE=$((STALE+1))
    else
      echo "ok     $out"
    fi
    rm -f "$tmp"
  else
    mv "$tmp" "$out"
    echo "wrote  $out"
  fi
done

if [ "$CHECK" -eq 1 ]; then
  if [ "$STALE" -gt 0 ]; then
    echo
    echo "$STALE snapshot(s) stale — run 'make expected' and commit the diff." >&2
    exit 1
  fi
  echo
  echo "All ${#FILES[@]} snapshots current."
fi
