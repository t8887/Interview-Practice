---
title: Python + Shell Crash Course for Batch/Cron — PRIORITY GAP to Fintech Domain Primer — Speak CheQ's Language
description: 'Part 2 of 4 of Recro × CheQ — Node.js Developer Interview: Complete Preparation Guide: Python + Shell Crash Course for Batch/Cron — PRIORITY GAP; Fintech Dom…'
tags: [company, prep]
status: active
updated: 2026-08-19
part: 2/4
---

# Python + Shell Crash Course for Batch/Cron — PRIORITY GAP to Fintech Domain Primer — Speak CheQ's Language

## 4. Python + Shell Crash Course for Batch/Cron — PRIORITY GAP

> The JD asks for "2+ years of experience writing batch/cron jobs using Python and Shell scripting." You have ~0 years of Python. **This section exists so that gap costs you at most 5 awkward seconds instead of the offer.**

### 4.1 The honest framing script (memorize the shape, not the words)

**Never claim the 2 years.** A single follow-up ("which Python version? used pandas? virtualenv or poetry?") exposes it, and in an agency pipeline a caught exaggeration is fatal. Instead:

> **"How much Python and Shell experience do you have?"**
> "Straight answer: my production batch and cron experience is in **Node.js**, not Python. At UltraTech I ran scheduled jobs as EventBridge-cron Lambdas — settlement-style data syncs, notification digests, SQS batch consumers with DLQs — and at P&G I ran a large batch migration on Azure Functions, where I solved the classic batch problems: overlapping runs, idempotency, checkpointing, reconciliation of ~100K records. So the _discipline_ of batch jobs — scheduling, locking, retries, exit codes, alerting — I've done for years. The _syntax_ I've been closing deliberately: I've written a set of Python and shell scripts recently — log rotation, CSV reconciliation, a retry-with-backoff poller, DB backups. Python is a smaller language than JavaScript; give me a fortnight in your codebase and you won't be able to tell this was a gap."

Why this works: leads with truth (credibility), immediately supplies **equivalent experience** (the interviewer's real question is "can you own our cron jobs?"), shows **initiative already taken**, and ends confident, not apologetic.

**If they push ("but the JD requires it"):** "Understood — if Python fluency is the bar, test me on it today: happy to write any of those scripts live." (You can, after this section.)

---

### 4.2 Python in 20 minutes — the primer that makes the scripts readable

```python
#!/usr/bin/env python3
"""Every construct you need for batch scripts, in one runnable file."""
import os, sys, json, csv, time, logging
from datetime import datetime, timedelta, timezone
from pathlib import Path

# --- variables & types (dynamic, like JS but stricter: no implicit coercion)
amount_paise = 99950                  # int — snake_case is the convention
user = {"name": "Onkar", "cards": ["AU", "HDFC"]}   # dict ≈ JS object
bills = [1200.50, 890.00, 15000.75]  # list ≈ JS array

# --- f-strings ≈ template literals
print(f"{user['name']} owes ₹{sum(bills):,.2f}")

# --- blocks by INDENTATION, no braces; 'elif' not 'else if'
for i, b in enumerate(bills):         # enumerate ≈ .entries()
    if b > 10000:
        print(f"bill {i}: large")
    elif b > 1000:
        print(f"bill {i}: medium")

# --- comprehensions ≈ map/filter in one
large = [b for b in bills if b > 1000]          # filter
paise = [int(b * 100) for b in bills]           # map
by_id = {i: b for i, b in enumerate(bills)}     # dict comprehension

# --- functions: def, default args, no 'return undefined' weirdness
def retry_delay(attempt: int, base: float = 1.0) -> float:
    return base * (2 ** attempt)      # ** is exponent

# --- try/except ≈ try/catch; 'finally' same; exceptions are typed
try:
    data = json.loads('{"status": "SUCCESS"}')   # JSON.parse
except json.JSONDecodeError as e:
    print(f"bad json: {e}", file=sys.stderr)
    sys.exit(1)                        # non-zero exit code = failure (cron cares!)

# --- files: 'with' auto-closes (≈ try/finally + close)
with open("out.txt", "w") as f:
    f.write("done\n")

# --- pathlib + datetime — batch-job bread and butter
cutoff = datetime.now(timezone.utc) - timedelta(days=30)
for p in Path(".").glob("*.log"):
    if datetime.fromtimestamp(p.stat().st_mtime, tz=timezone.utc) < cutoff:
        print(f"would delete {p}")

# --- entry-point guard ≈ require.main === module
if __name__ == "__main__":
    print("running as a script")
```

**The five stumbling blocks for a JS dev (say these if asked "what's different?"):** indentation is syntax; `snake_case`; no `===` (Python `==` is already strict, `is` checks identity); truthiness includes empty list/dict/string; and default sync execution — no event loop unless you opt into `asyncio` (batch scripts rarely need it — that's a _feature_ for cron work).

### 4.3 Python Node syntax cheat sheet

| Concept | Node.js | Python |
|---|---|---|
| Print | `console.log(x)` | `print(x)` |
| String interp | `` `Hi ${name}` `` | `f"Hi {name}"` |
| Array/List | `arr.push(x)` / `arr.length` | `lst.append(x)` / `len(lst)` |
| Slice | `arr.slice(1, 3)` | `lst[1:3]` (also `lst[-1]` = last) |
| Map / Filter | `arr.map(f)` / `arr.filter(f)` | `[f(x) for x in lst]` / `[x for x in lst if p(x)]` |
| Reduce | `arr.reduce((a,b)=>a+b, 0)` | `sum(lst)` / `functools.reduce` |
| Object/Dict | `obj.key` / `obj['key']` | `d['key']` / `d.get('key', default)` |
| Iterate object | `Object.entries(o)` | `d.items()` |
| Spread/merge | `{...a, ...b}` | `{**a, **b}` (or `a \| b` in 3.9+) |
| Arrow / lambda | `x => x * 2` | `lambda x: x * 2` (single expression only) |
| Null | `null` / `undefined` | `None` (check: `if x is None`) |
| Ternary | `a ? b : c` | `b if a else c` |
| Try/catch | `try {} catch (e) {}` | `try: ... except ValueError as e: ...` |
| JSON | `JSON.parse` / `JSON.stringify` | `json.loads` / `json.dumps` |
| Read file | `fs.readFileSync(p, 'utf8')` | `Path(p).read_text()` |
| HTTP call | `fetch(url)` | `requests.get(url)` (lib) / `urllib.request` (stdlib) |
| Env var | `process.env.KEY` | `os.environ.get('KEY')` |
| CLI args | `process.argv` | `sys.argv` (or `argparse`) |
| Exit code | `process.exit(1)` | `sys.exit(1)` |
| Sleep | `await new Promise(r => setTimeout(r, 1000))` | `time.sleep(1)` |
| Packages | `npm i x` → `package.json` | `pip install x` → `requirements.txt` |
| Isolation | `node_modules` per project | **virtualenv**: `python -m venv .venv && source .venv/bin/activate` |
| Run script | `node job.js` | `python3 job.py` |
| Entry guard | `require.main === module` | `if __name__ == "__main__":` |

### 4.4 Cron — syntax, tooling choices, and the fintech gotchas

**The five fields (memorize the mnemonic "minute hour dom month dow"):**

```text
┌───────── minute        (0–59)
│ ┌─────── hour          (0–23)
│ │ ┌───── day of month  (1–31)
│ │ │ ┌─── month         (1–12)
│ │ │ │ ┌─ day of week   (0–6, Sun=0)
│ │ │ │ │
* * * * *  command
```

| Expression | Meaning |
|---|---|
| `0 2 * * *` | daily at 02:00 (classic batch window) |
| `*/15 * * * *` | every 15 minutes |
| `0 9 * * 1-5` | weekdays at 09:00 (bill reminders!) |
| `0 0 1 * *` | 1st of every month, midnight (statement generation) |
| `30 23 * * 0` | Sundays 23:30 (weekly reconciliation) |

Commands: `crontab -e` (edit), `crontab -l` (list); system-wide: `/etc/cron.d/`. Redirect output or lose it: `0 2 * * * /opt/jobs/backup.sh >> /var/log/backup.log 2>&1`.

**node-cron vs system cron vs cloud schedulers — the comparison they'll actually ask:**

| | `node-cron` (in-process) | system cron (crontab) | Cloud Scheduler / EventBridge |
|---|---|---|---|
| Runs where | Inside your Node app | On the host OS | Managed cloud service |
| Survives app crash | ❌ dies with the process | ✅ | ✅ |
| **Multiple replicas** | ❌ **every pod fires** → duplicate jobs unless you add a distributed lock | ⚠️ per-machine | ✅ single trigger, fans out via Pub/Sub/SQS or hits one endpoint |
| Observability | Your app logs | Mail/log files, easy to lose | Built-in metrics, retries, DLQ |
| Best for | Dev, single-instance apps, tiny periodic cache refresh | Single VMs, ops scripts (backups) | **Production fintech jobs** — my default |

> **Model answer:** "At UTEC every scheduled job was an EventBridge cron rule triggering a Lambda — settlement-style syncs, digest notifications. In K8s I'd use a **CronJob** object or GCP Cloud Scheduler → Pub/Sub. I avoid in-process node-cron in replicated services because every replica fires — unless I add a Redis `SET NX` lock so only one instance wins (§6-Q20). "

**Fintech cron gotchas (drop any one of these to sound like you've been burned):**

1. **Timezone:** servers run UTC; "9 AM reminder" means 03:30 UTC. Store schedule TZ explicitly (`CRON_TZ=Asia/Kolkata` / scheduler timezone field). DST doesn't affect IST, but your GCP region defaults will.
2. **Overlap:** job still running when the next tick fires → double processing. Fix: lockfile (`flock -n`), Redis lock, or K8s CronJob `concurrencyPolicy: Forbid`.
3. **Missed runs:** machine down at 02:00 → job never ran. Cloud schedulers retry; cron doesn't. Design jobs to **catch up from last checkpoint**, not "process yesterday."
4. **Idempotency:** every batch job must be safe to re-run — the P&G migration lesson (STAR-4).

---

### 4.5 Eight practice scripts (write each once by hand before the interview)

Progress: [ ] 1 · [ ] 2 · [ ] 3 · [ ] 4 · [ ] 5 · [ ] 6 · [ ] 7 · [ ] 8

**Script 1 — Log rotation (Shell).** _Compress logs older than 1 day, delete archives older than 30; safe to re-run._

<details>
<summary>✍️ Solution</summary>

```bash
#!/usr/bin/env bash
# rotate-logs.sh — cron: 0 1 * * * /opt/jobs/rotate-logs.sh >> /var/log/rotate.log 2>&1
set -euo pipefail                 # die on error/unset var/pipe failure — say this line out loud

LOG_DIR="${1:-/var/log/myapp}"
KEEP_DAYS=30

echo "[$(date -Is)] rotating in $LOG_DIR"

# compress *.log older than 1 day (skip already-gzipped)
find "$LOG_DIR" -name "*.log" -type f -mtime +0 -print0 |
  while IFS= read -r -d '' f; do
    gzip -9 "$f" && echo "gzipped: $f"
  done

# delete old archives
find "$LOG_DIR" -name "*.log.gz" -type f -mtime +"$KEEP_DAYS" -delete -print

echo "[$(date -Is)] done"
```

**Talking points:** `set -euo pipefail` (the professional tell), `find -mtime` day semantics, `-print0/read -d ''` for spaces in names, idempotent by construction. Bonus: "in real life I'd reach for `logrotate` with a config in `/etc/logrotate.d/` — copy/compress/rotate/postrotate signals — and only script it when logrotate isn't available."

</details>

**Script 2 — CSV reconciliation job (Python).** _Compare internal transactions vs gateway settlement file; report missing/mismatched. The single most CheQ-relevant script here._

<details>
<summary>✍️ Solution</summary>

```python
#!/usr/bin/env python3
"""reconcile.py — usage: python3 reconcile.py internal.csv gateway.csv
CSV columns: txn_id,amount,status
Exit codes: 0 = reconciled, 2 = discrepancies (cron alerts on non-zero)."""
import csv, sys
from pathlib import Path

def load(path: str) -> dict:
    """txn_id -> (amount_paise, status). Integers for money — never float."""
    out = {}
    with open(path, newline="") as f:
        for row in csv.DictReader(f):
            out[row["txn_id"]] = (round(float(row["amount"]) * 100), row["status"].upper())
    return out

def main() -> int:
    ours, theirs = load(sys.argv[1]), load(sys.argv[2])

    missing_at_gateway = ours.keys() - theirs.keys()      # set ops — clean & fast
    unknown_to_us      = theirs.keys() - ours.keys()
    mismatched = [
        (t, ours[t], theirs[t])
        for t in ours.keys() & theirs.keys()
        if ours[t] != theirs[t]
    ]

    with open("recon_report.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["type", "txn_id", "ours", "gateway"])
        for t in sorted(missing_at_gateway): w.writerow(["MISSING_AT_GATEWAY", t, ours[t], ""])
        for t in sorted(unknown_to_us):      w.writerow(["UNKNOWN_TO_US", t, "", theirs[t]])
        for t, o, g in mismatched:           w.writerow(["MISMATCH", t, o, g])

    total = len(missing_at_gateway) + len(unknown_to_us) + len(mismatched)
    print(f"checked={len(ours)} discrepancies={total} -> recon_report.csv")
    return 2 if total else 0

if __name__ == "__main__":
    sys.exit(main())
```

**Talking points:** money as integer paise; dict-key **set operations** for the three discrepancy classes; non-zero exit so cron/scheduler alerting fires; in production this reads from MySQL + SFTP and writes to a recon table (§5.6 explains the domain).

</details>

**Script 3 — Retry-with-backoff API poller (Python).** _Poll a status endpoint until terminal state; exponential backoff + jitter; give up after N attempts._

<details>
<summary>✍️ Solution</summary>

```python
#!/usr/bin/env python3
"""poll_status.py — poll a payment-status API until SUCCESS/FAILED."""
import json, random, sys, time, urllib.request, urllib.error

URL = "https://api.example.com/v1/payments/{txn}/status"
TERMINAL = {"SUCCESS", "FAILED", "EXPIRED"}
MAX_ATTEMPTS, BASE, CAP = 8, 1.0, 60.0

def fetch_status(txn: str) -> str:
    req = urllib.request.Request(URL.format(txn=txn), headers={"Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=10) as resp:      # stdlib only
        return json.load(resp)["status"]

def poll(txn: str) -> str:
    for attempt in range(MAX_ATTEMPTS):
        try:
            status = fetch_status(txn)
            if status in TERMINAL:
                return status
            reason = f"non-terminal: {status}"
        except (urllib.error.URLError, TimeoutError, KeyError) as e:
            reason = f"error: {e}"
        delay = min(CAP, BASE * (2 ** attempt)) * random.uniform(0.5, 1.5)  # jitter!
        print(f"attempt {attempt + 1}/{MAX_ATTEMPTS} ({reason}); sleeping {delay:.1f}s")
        time.sleep(delay)
    raise TimeoutError(f"{txn} not terminal after {MAX_ATTEMPTS} attempts")

if __name__ == "__main__":
    try:
        print(poll(sys.argv[1] if len(sys.argv) > 1 else "TXN123"))
    except TimeoutError as e:
        print(e, file=sys.stderr); sys.exit(3)     # distinct exit code → page on-call
```

**Talking points:** exponential backoff **with jitter** (herd of pollers must not synchronize — same reasoning as SQS/Lambda retries you've configured), cap on delay, distinct exit codes per failure mode, and "in Node this is my §9-P10 retry util — identical shape."

</details>

**Script 4 — MySQL backup (Shell).** _Nightly dump, compress, upload, prune; fail loudly._

<details>
<summary>✍️ Solution</summary>

```bash
#!/usr/bin/env bash
# db-backup.sh — cron: 30 2 * * * /opt/jobs/db-backup.sh >> /var/log/db-backup.log 2>&1
set -euo pipefail

DB="cheq_prod"; BACKUP_DIR="/backups"; KEEP_DAYS=14
STAMP="$(date +%F_%H%M)"                       # 2026-07-14_0230
OUT="$BACKUP_DIR/${DB}_${STAMP}.sql.gz"

trap 'echo "[FATAL] backup failed at line $LINENO" >&2' ERR   # loud failure for cron mail/alerts

mkdir -p "$BACKUP_DIR"

# credentials from ~/.my.cnf or env — NEVER inline -p'password' (visible in `ps`!)
mysqldump --single-transaction --routines --triggers "$DB" | gzip -6 > "$OUT"

# verify non-trivial size before trusting it
[ "$(stat -c%s "$OUT")" -gt 10240 ] || { echo "backup suspiciously small" >&2; exit 1; }

aws s3 cp "$OUT" "s3://cheq-db-backups/$(date +%Y/%m)/" --only-show-errors
# GCP equivalent: gsutil cp "$OUT" gs://cheq-db-backups/...

find "$BACKUP_DIR" -name "${DB}_*.sql.gz" -mtime +"$KEEP_DAYS" -delete -print
echo "[$(date -Is)] OK -> $OUT"
```

**Talking points:** `--single-transaction` = consistent InnoDB snapshot **without locking tables** (the line that proves you understand it); password never on the command line; size sanity check; `trap ... ERR`; offsite copy; and "a backup isn't a backup until you've tested restore — I'd schedule a monthly restore drill."

</details>

**Script 5 — Settlement report generator (Python).** _Query yesterday's transactions, aggregate by status, emit CSV + summary. Runnable via sqlite3; swap connector for MySQL._

<details>
<summary>✍️ Solution</summary>

```python
#!/usr/bin/env python3
"""settlement_report.py — daily 06:00 job. Uses sqlite3 so you can run it as-is;
in prod: import pymysql / mysql-connector and change the connect() line only."""
import csv, sqlite3
from datetime import date, timedelta

def main():
    conn = sqlite3.connect("payments.db")
    conn.row_factory = sqlite3.Row
    cur = conn.cursor()

    # --- demo seed (delete in prod) ---
    cur.executescript("""
      CREATE TABLE IF NOT EXISTS transactions(
        txn_id TEXT PRIMARY KEY, user_id INT, amount_paise INT,
        status TEXT, created_at TEXT);
      INSERT OR IGNORE INTO transactions VALUES
        ('T1', 1, 99950, 'SUCCESS', date('now','-1 day')),
        ('T2', 2, 450000, 'SUCCESS', date('now','-1 day')),
        ('T3', 1, 120000, 'FAILED',  date('now','-1 day')),
        ('T4', 3, 78000,  'PENDING', date('now','-1 day'));
    """)

    day = (date.today() - timedelta(days=1)).isoformat()
    cur.execute("""
        SELECT status, COUNT(*) AS n, COALESCE(SUM(amount_paise), 0) AS total_paise
        FROM transactions
        WHERE date(created_at) = ?          -- parameterized, never f-strings in SQL
        GROUP BY status ORDER BY status
    """, (day,))
    rows = cur.fetchall()

    out = f"settlement_{day}.csv"
    with open(out, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["date", "status", "count", "total_inr"])
        for r in rows:
            w.writerow([day, r["status"], r["n"], f'{r["total_paise"] / 100:.2f}'])

    total = sum(r["total_paise"] for r in rows if r["status"] == "SUCCESS")
    print(f"{out}: success volume ₹{total/100:,.2f} across {sum(r['n'] for r in rows)} txns")

if __name__ == "__main__":
    main()
```

**Talking points:** parameterized SQL (injection — even in batch jobs), yesterday-window logic, money formatting only at the output edge, and where it fits in the settlement flow (§5.6: this is the file ops/finance reconciles against the bank's).

</details>

**Script 6 — File watcher (Python).** _Watch an SFTP-drop directory; process new settlement files exactly once._

<details>
<summary>✍️ Solution</summary>

```python
#!/usr/bin/env python3
"""watch_inbox.py — stdlib polling watcher. Prod alternatives: `watchdog` lib
(inotify), or better: event-driven (S3 event → Lambda / GCS → Pub/Sub)."""
import shutil, time
from pathlib import Path

INBOX, PROCESSED, FAILED = Path("inbox"), Path("processed"), Path("failed")
for d in (INBOX, PROCESSED, FAILED): d.mkdir(exist_ok=True)

def is_stable(p: Path, wait: float = 2.0) -> bool:
    """Upload might still be in progress — size must be unchanged across `wait`."""
    s1 = p.stat().st_size; time.sleep(wait); return p.stat().st_size == s1

def process(p: Path) -> None:
    print(f"processing {p.name} ({p.stat().st_size} bytes)")
    # ... parse & load (Script 2's reconciler would be called here) ...

def main():
    print(f"watching {INBOX.resolve()}")
    while True:
        for p in sorted(INBOX.glob("*.csv")):
            if not is_stable(p):
                continue                      # still uploading; next pass
            try:
                process(p)
                shutil.move(str(p), PROCESSED / p.name)   # move = the "exactly once" marker
            except Exception as e:
                print(f"FAILED {p.name}: {e}")
                shutil.move(str(p), FAILED / p.name)      # quarantine, don't retry-loop
        time.sleep(5)

if __name__ == "__main__":
    main()
```

**Talking points:** the **partial-upload race** (`is_stable` — real SFTP-drop bug), move-after-process as the idempotency marker, quarantine directory instead of infinite retry, and the senior close: "if I control the source, I'd make this event-driven instead of polling."

</details>

**Script 7 — Bulk reminder job (Python).** _Send due-bill reminders in batches; rate-limited; idempotent per (user, bill, day); dry-run flag._

<details>
<summary>✍️ Solution</summary>

```python
#!/usr/bin/env python3
"""send_reminders.py — cron: 0 9 * * * (IST! set CRON_TZ=Asia/Kolkata)
usage: python3 send_reminders.py due_bills.csv [--dry-run]"""
import csv, sys, time
from datetime import date
from pathlib import Path

BATCH, PER_SECOND = 50, 10
SENT_LOG = Path(f"sent_{date.today().isoformat()}.log")   # per-day idempotency ledger

def already_sent() -> set:
    return set(SENT_LOG.read_text().split()) if SENT_LOG.exists() else set()

def send(user_id: str, bill_id: str, amount: str, dry: bool) -> None:
    if dry:
        print(f"[dry-run] would remind user={user_id} bill={bill_id} ₹{amount}")
        return
    # real impl: provider SDK / SMTP / push. Point to make: provider must get an
    # idempotency key too: f"reminder-{bill_id}-{date.today()}"
    print(f"sent -> user={user_id} bill={bill_id}")

def main():
    dry = "--dry-run" in sys.argv
    sent = already_sent()
    with open(sys.argv[1], newline="") as f:
        rows = [r for r in csv.DictReader(f) if r["bill_id"] not in sent]

    print(f"{len(rows)} to send ({len(sent)} already done today)")
    with SENT_LOG.open("a") as ledger:
        for i, r in enumerate(rows):
            send(r["user_id"], r["bill_id"], r["amount"], dry)
            if not dry:
                ledger.write(r["bill_id"] + "\n"); ledger.flush()  # checkpoint EVERY send
            if (i + 1) % PER_SECOND == 0: time.sleep(1)            # crude rate limit
            if (i + 1) % BATCH == 0: print(f"progress: {i + 1}/{len(rows)}")

if __name__ == "__main__":
    main()
```

**Talking points:** the **sent-ledger makes a crashed run resumable** (checkpointing — same pattern as your P&G batch fix), flush-per-send so a crash loses ≤1 record, dry-run as a batch-job norm, rate limiting to protect the notification provider, and timezone (9 AM IST, not UTC).

</details>

**Script 8 — Cleanup job (Shell).** _Purge temp/export files older than 7 days, warn on low disk; the "smallest real cron job" they might ask you to write live._

<details>
<summary>✍️ Solution</summary>

```bash
#!/usr/bin/env bash
# cleanup.sh — cron: 0 3 * * * /opt/jobs/cleanup.sh >> /var/log/cleanup.log 2>&1
set -euo pipefail

TARGETS=("/tmp/exports" "/var/myapp/tmp")
DAYS=7; DISK_ALERT=85

for dir in "${TARGETS[@]}"; do
  [ -d "$dir" ] || continue
  echo "[$(date -Is)] cleaning $dir"
  find "$dir" -type f -mtime +"$DAYS" -delete -print | wc -l | xargs echo "files removed:"
  find "$dir" -mindepth 1 -type d -empty -delete      # then empty dirs
done

USED=$(df --output=pcent / | tail -1 | tr -dc '0-9')
if [ "$USED" -ge "$DISK_ALERT" ]; then
  echo "[WARN] disk at ${USED}% (threshold ${DISK_ALERT}%)" >&2
  exit 1          # non-zero → alerting picks it up
fi
echo "[$(date -Is)] disk at ${USED}% — OK"
```

**Talking points:** arrays + quoting in bash, files-then-empty-dirs order, `df --output=pcent` parsing, threshold + non-zero exit as the alert hook. If asked to write shell live, this is the shape to reproduce.

</details>

---

## 5. Fintech Domain Primer — Speak CheQ's Language

> You don't need to be a payments veteran; you need to show you **think in payments failure modes**. Each concept below ends with the likely interview question it unlocks.

### 5.1 Credit card bill payment flow (CheQ's core loop)

```text
User (CheQ app)
  │ 1. Fetch bill (biller/BBPS* fetch: amount due, min due, due date)
  ▼
CheQ backend ── 2. create PaymentIntent (state=INITIATED, idempotency key) ──► DB
  │ 3. Collect funds: UPI / wallet / netbanking via PSP (payment gateway)
  ▼
PSP/Bank rails ── 4. webhook: payment.captured ──► CheQ (verify signature! §5.3)
  │ 5. Remit to card issuer via biller rails (BBPS/NPCI Bharat Connect for CC bills)
  ▼
Issuer posts credit to the card account (can take hours → user anxiety → status polling,
  proactive notifications, and a well-designed PENDING experience matter)
  │ 6. T+1/T+2: settlement files → reconciliation (§5.6) → rewards (CheQ Chips) release
```

_BBPS = Bharat Bill Payment System (NPCI's interoperable bill rails; credit-card bill category is why apps like CheQ/Cred can pay any bank's bill). Two-phase reality to internalize: **collection** (user→CheQ) and **remittance** (CheQ→issuer) are separate legs that fail independently — most of the hard engineering is in the gap between them._

> **Likely Q: "Design the happy path and the two ugliest failure modes of a bill payment."**
> Happy path above. Ugly #1: **collected but remittance failed** → money with us, bill unpaid → auto-retry remittance with backoff; if still failing, refund + alert; never leave the state ambiguous. Ugly #2: **webhook lost** (PSP sent, we were down) → payment stuck INITIATED → periodic **status-poll sweeper** for stale intents (poller = §4 Script 3) reconciles the truth from the PSP API. Both answers hinge on the state machine (§5.4) + idempotency (§5.2).

### 5.2 Idempotency keys — the #1 payments interview topic

**Problem:** user taps Pay, request times out, client retries → **double charge** without protection.
**Solution:** client generates a key (UUID) per logical payment; server stores the first result under that key and replays it for any retry.

```js
// Express middleware sketch — the shape matters more than the details
app.post('/payments', async (req, res) => {
  const key = req.get('Idempotency-Key');
  if (!key) return res.status(400).json({ error: { code: 'IDEMPOTENCY_KEY_REQUIRED' } });

  // Atomic claim: only ONE request per key wins the right to execute.
  // NX = only-if-absent; value marks "in progress"; TTL bounds crash leaks.
  const claimed = await redis.set(`idem:${key}`, 'PROCESSING', 'NX', 'EX', 86400);
  if (!claimed) {
    const saved = await redis.get(`idem:${key}`);
    if (saved === 'PROCESSING')
      return res.status(409).json({ error: { code: 'RETRY_LATER' } }); // original still running
    return res.status(200).json(JSON.parse(saved));                    // replay stored response
  }

  const result = await paymentService.execute(req.body);               // the real work, once
  await redis.set(`idem:${key}`, JSON.stringify(result), 'EX', 86400);
  res.status(201).json(result);
});
```

Details that score: the claim must be **atomic** (`SET NX`, or a DB unique constraint on the key column — the DB version survives Redis loss and is what I'd use for money); same key + _different_ body should be rejected (422) by storing a request hash; retries must also flow through to the **PSP** (gateways accept idempotency keys too — end-to-end, not just at your edge).

> **Likely Q: "User double-taps Pay — walk me through exactly why they aren't charged twice."** — Answer with the above, end-to-end: client key → server claim → PSP key.

### 5.3 Webhooks + signature verification

Webhooks are unauthenticated-by-default HTTP calls into your system claiming "money moved." Verify or be spoofed:

```js
const crypto = require('crypto');

// ⚠️ Must verify against the RAW body — re-serialized JSON breaks the HMAC.
app.post('/webhooks/psp', express.raw({ type: 'application/json' }), (req, res) => {
  const expected = crypto.createHmac('sha256', process.env.PSP_WEBHOOK_SECRET)
                         .update(req.body)              // req.body is a Buffer here
                         .digest('hex');
  const given = req.get('x-psp-signature') || '';
  const ok = given.length === expected.length &&
             crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  if (!ok) return res.status(401).end();

  const event = JSON.parse(req.body);
  enqueue(event);            // ack fast (2xx), process async — PSPs retry slow endpoints
  res.status(200).end();
});
```

Checklist: raw body, `timingSafeEqual` (timing attacks), **fast 2xx then async processing**, **idempotent handling** (PSPs deliver at-least-once — dedupe on event id), out-of-order tolerance (a `captured` can arrive after a `refunded`; let the state machine reject invalid transitions), and replay defense via a signed timestamp window.

> **Likely Q: "How do you secure and harden a payment webhook endpoint?"** — the checklist above, in that order.

### 5.4 Transaction state machines

Never a bare `status` string mutated ad hoc — an explicit machine with legal transitions:

```text
INITIATED ──► COLLECT_PENDING ──► COLLECTED ──► REMIT_PENDING ──► SUCCESS
     │               │                │               │             │
     ▼               ▼                ▼               ▼             ▼
  EXPIRED         FAILED          REFUND_PENDING ◄── REMIT_FAILED  REFUNDED
                                       └──────────► REFUNDED   (chargeback path too)
```

```js
const TRANSITIONS = {
  INITIATED:       ['COLLECT_PENDING', 'EXPIRED'],
  COLLECT_PENDING: ['COLLECTED', 'FAILED'],
  COLLECTED:       ['REMIT_PENDING', 'REFUND_PENDING'],
  REMIT_PENDING:   ['SUCCESS', 'REMIT_FAILED'],
  REMIT_FAILED:    ['REMIT_PENDING', 'REFUND_PENDING'],   // retry or bail out
  REFUND_PENDING:  ['REFUNDED'],
  SUCCESS: [], REFUNDED: [], FAILED: [], EXPIRED: [],     // terminal
};

async function transition(txnId, from, to) {
  if (!TRANSITIONS[from]?.includes(to))
    throw new AppError(409, 'ILLEGAL_TRANSITION', `${from} → ${to}`);
  // Optimistic-concurrency UPDATE: only succeeds if still in `from`.
  const [r] = await db.execute(
    'UPDATE transactions SET status = ?, updated_at = NOW() WHERE id = ? AND status = ?',
    [to, txnId, from]);
  if (r.affectedRows === 0) throw new AppError(409, 'STALE_STATE', 'concurrent update');
  await audit.log(txnId, from, to);          // append-only history — audit + debugging
}
```

Why it matters: makes duplicate/out-of-order webhooks harmless (illegal transition → rejected), makes "where can money get stuck?" answerable (every non-terminal state gets a sweeper + SLA), and the `WHERE status = ?` guard is your concurrency story in one line.

> **Likely Q: "Two webhooks for the same payment arrive at the same time — what happens?"** — Both try `COLLECT_PENDING → COLLECTED`; one row-update wins, the other affects 0 rows and is rejected as stale. No locks needed beyond the atomic UPDATE.

### 5.5 Double-entry basics (enough to sound literate)

Every money movement writes **two entries — a debit and a credit — that always sum to zero**. Nothing is ever UPDATE-d; corrections are new reversing entries (append-only ledger).

| Ledger entry (₹4,500 bill payment, ₹10 fee) | Debit | Credit |
|---|---|---|
| User wallet (liability ↓) | 4,510 | |
| Payable-to-issuer (liability ↑) | | 4,500 |
| Fee revenue | | 10 |

Why interviewers care: the invariant (`SUM(debits) = SUM(credits)`, always) makes bugs _detectable_ — if the books don't balance, code is wrong, full stop. Vocabulary: journal entry, account, posting, trial balance. One sentence of humility works: "I haven't built a ledger service, but I know the invariant and why fintechs insist on append-only double entries — and I'd never model balances as a mutable column that code `+=`s."

> **Likely Q: "How would you store user wallet balances?"** — Balance = **derived** from the entries (`SUM` over postings, with periodic snapshots for speed), not a source-of-truth column. Concurrency: append entries in a DB transaction; balance checks via `SELECT ... FOR UPDATE` on the snapshot or a constraint.

### 5.6 Reconciliation & settlement

- **Settlement:** the PSP/bank actually moving your money, in batches — T+1/T+2, cut-off times, MDR/fees deducted, one lump credit for thousands of transactions.
- **Reconciliation:** proving three views agree — **(1)** your DB, **(2)** PSP/gateway settlement file, **(3)** bank statement ("3-way recon"). Daily batch job (typically Python — this is _exactly_ the JD's batch/cron line) that classifies breaks:

| Break | Meaning | Action |
|---|---|---|
| In ours, not in PSP file | Stuck/failed payment we think succeeded | Status-poll API, fix state, maybe refund |
| In PSP file, not in ours | We lost a webhook / wrote nothing | Investigate, replay event |
| Amount/status mismatch | Partial capture, fee miscalc, currency/rounding | Manual queue + root-cause |

Your bridge: "§4 Script 2 is my hand-rolled version of this recon job; at P&G I wrote reconciliation scripts to verify a 100K-record migration — same discipline, different domain."

> **Likely Q: "The PSP says they paid you ₹1 crore yesterday; your DB says ₹98 lakh. Go."** — Don't guess an answer; describe the recon process: pull settlement file, diff by txn-id (set operations), classify breaks per the table, sweep stuck states, and report with evidence. Process > heroics.

### 5.7 Rate limiting & fraud checks (velocity thinking)

Beyond §3-Q30's mechanics, fintech adds **velocity rules**: N payment attempts per card per hour, M new payees per day, amount caps per KYC tier, OTP-request throttles (OTP-bombing is an India-specific abuse wave), device-fingerprint + IP-reputation signals, and step-up verification (extra OTP) rather than hard-block for gray cases. Architecture point: rules evaluate on **Redis counters/sorted sets** in the hot path (<10 ms budget), with async ML scoring downstream; borderline → step-up, clear fraud → block + case queue.

> **Likely Q: "How would you stop someone testing 500 stolen cards through us?"** — per-device/per-IP velocity counters in Redis, exponential cooldowns, BIN-country/device mismatch signals, step-up auth, and an async review queue; emphasize you'd tune thresholds with the fraud/risk team, not alone.

### 5.8 PCI DSS awareness (they are certified; you must not sound naive)

- **What it is:** the card industry's security standard (12 requirement families: network segmentation, encryption at rest/in transit, access control, logging/monitoring, vulnerability management, secure SDLC…). Applies to anyone storing/processing/transmitting **cardholder data**.
- **The developer's golden rule: shrink scope.** Never let raw PANs touch your systems — use the PSP's **tokenization** (India's RBI card-on-file tokenization mandate pushed this ecosystem-wide); store only tokens + last-4 + network. No PAN in logs (log-scrubbing middleware), no card data in analytics events, TLS everywhere, secrets in a manager (§3-Q29), quarterly scans + annual **VAPT**.
- **Your hook:** "I've been on the receiving end of VAPT audits at UTEC and remediated the findings — so PCI's requirements read to me like a checklist of things I've actually done: no sensitive data in logs, access reviews, patched dependencies, audit trails."

> **Likely Q: "Have you worked in a PCI environment?"** — "Not PCI-certified specifically, but I've done the engineering equivalent — VAPT-driven remediation, OWASP hardening, audit logging — and I know the developer-facing core: keep card data out of scope via tokenization, scrub logs, encrypt, least privilege."

### 5.9 Money in JavaScript — the trap question

```js
0.1 + 0.2 === 0.3            // false — IEEE-754 floats
19.99 * 100                  // 1998.9999999999998 😱
```

**Rules:** store and compute money as **integer minor units** (paise) in `INT/BIGINT` (or `DECIMAL` in SQL — never `FLOAT/DOUBLE`); convert to rupees only at the display edge; for amounts beyond `Number.MAX_SAFE_INTEGER` (~₹90 trillion in paise — fine for retail, but say you know the boundary) use `BigInt` or a decimal library; rounding policy (banker's vs half-up) is a **product decision written down once**, not per-call-site.

> **Likely Q: "Why is `0.1 + 0.2 !== 0.3` and what does that mean for our schema?"** — binary floats can't represent decimal tenths; therefore `amount_paise BIGINT` / `DECIMAL(12,2)`, integer math in code, format at the edge.

---

<!-- nav:start -->

---

[← Previous](./01-role-snapshot-strategy-to-node-js-deep-dive-30-q.md) · [Folder index](./README.md) · [Next →](./03-databases-20-q-a-6-sql-to-cloud-devops-aws-nativ.md)

<!-- nav:end -->
