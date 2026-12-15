---
title: DSA / live coding — 26 problems to SQL
description: 'Part 4 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: DSA / live coding — 26 problems; SQL —'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 4/9
---

# DSA / live coding — 26 problems to SQL

## 17. DSA / live coding — 26 problems

**Calibration first.** 🟢 Reported interview difficulty is **3.0–3.1 out of 5**, and reported coding is practical rather than competitive. This is **not** a FAANG algorithm loop. Do not spend a week on dynamic programming for this company. Spend it on arrays, strings, hash maps, and the async-JavaScript problems that a Node interviewer actually reaches for.

**Revision:** [08-DSA/01-arrays-strings](../../08-DSA/01-arrays-strings.md) · [02-hash-maps](../../08-DSA/02-hash-maps.md) · [03-two-pointers](../../08-DSA/03-two-pointers.md) · [04-stack-queue](../../08-DSA/04-stack-queue.md) · [05-sliding-window](../../08-DSA/05-sliding-window.md) · [06-linked-list](../../08-DSA/06-linked-list.md) · [10-binary-search](../../08-DSA/10-binary-search.md) · [11-mnc-frequently-asked](../../08-DSA/11-mnc-frequently-asked.md) · [12-prefix-sum](../../08-DSA/12-prefix-sum.md) · [03-pattern-based-must-know](../../01-JavaScript/03-pattern-based-must-know.md)

**Log every problem you solve in [16-DSA-Practice/LOG.md](../../16-DSA-Practice/LOG.md).** Per CLAUDE.md rule 1, a solved-and-logged problem is evidence; a read problem is not. That log currently sits at zero.

### 17.1 The core twelve — full treatment

<details>
<summary>**P1 — Two Sum** · hash map · Easy</summary>

**Brute force:** every pair, O(n²).
**Optimised:** one pass, storing value → index; for each `n`, look for `target - n` in the map.
**Complexity:** O(n) time, O(n) space.
**Edge cases:** no solution; duplicates (`[3,3]`, target 6); negatives; the same element must not be used twice.

```js
const twoSum = (nums, target) => {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);   // set AFTER the check — that ordering is the trap
  }
  return [];
};
```

**Follow-up:** "What if the array is sorted?" Two pointers, O(1) extra space. "All pairs, not one?" Then duplicate handling becomes the whole problem, and you must decide whether pairs are by index or by value.

</details>

<details>
<summary>**P2 — Longest substring without repeating characters** · sliding window · Medium</summary>

**Brute force:** every substring, check uniqueness. O(n³) or O(n²) with a set.
**Optimised:** sliding window with a map of character → last index. When you see a repeat _inside the window_, jump the left edge past it.
**Complexity:** O(n) time, O(min(n, charset)) space.
**Edge cases:** empty string; all identical; all distinct; spaces and non-ASCII.

```js
const lengthOfLongestSubstring = (s) => {
  const last = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    // only move left forward, never backward — the classic bug
    if (last.has(ch) && last.get(ch) >= left) left = last.get(ch) + 1;
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
};
```

**The bug to mention aloud:** without `last.get(ch) >= left`, a repeat from _before_ the window drags `left` backwards and the answer is wrong. Saying that unprompted is a strong signal.
**Follow-up:** "Return the substring, not the length." Track the best left index too.

</details>

<details>
<summary>**P3 — Valid parentheses** · stack · Easy</summary>

**Optimised:** push openers, and on a closer check the top matches. Valid only if the stack is empty at the end.
**Complexity:** O(n) / O(n).
**Edge cases:** empty string is valid; `"]"` alone; `"("` alone — the unclosed case is the one people forget.

```js
const isValid = (s) => {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;   // ← the forgotten line
};
```

**Follow-up:** "Return the index of the first invalid character," or "handle other characters between brackets."

</details>

<details>
<summary>**P4 — Palindrome check** · two pointers · Easy</summary>

**Optimised:** two pointers from both ends, skipping non-alphanumerics, comparing case-insensitively.
**Complexity:** O(n) time, **O(1) space** — which is the point, because the one-liner `s === [...s].reverse().join('')` is O(n) space.
**Edge cases:** empty and single-character are palindromes; punctuation and spaces; mixed case.

```js
const isPalindrome = (s) => {
  let i = 0, j = s.length - 1;
  const ok = (c) => /[a-z0-9]/i.test(c);
  while (i < j) {
    while (i < j && !ok(s[i])) i++;
    while (i < j && !ok(s[j])) j--;
    if (s[i].toLowerCase() !== s[j].toLowerCase()) return false;
    i++; j--;
  }
  return true;
};
```

**Say this:** "The reverse-and-compare one-liner is fine and I would ship it for short strings. Two pointers is O(1) space and stops early on the first mismatch, so it is what I would use if the input can be large." Showing you know both, and when each is right, is worth more than either.

</details>

<details>
<summary>**P5 — Frequency counter** · hash map · Easy</summary>

**The most reused pattern on this list** — anagrams, duplicates, majority element, first unique, and character counts all reduce to it.

```js
const freq = (arr) => arr.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());
```

**Why `Map` and not an object:** any key type, no prototype-key collisions (a key literally named `constructor`), insertion order preserved, and `.size`.
**Follow-up:** "Are these two strings anagrams?" Compare frequency maps, or sort both — and state the trade-off: sorting is O(n log n) with no extra space, counting is O(n) time with O(k) space.

</details>

<details>
<summary>**P6 — Remove duplicates** · set · Easy</summary>

```js
const unique       = (arr) => [...new Set(arr)];                       // primitives
const uniqueBy     = (arr, key) => [...new Map(arr.map(o => [o[key], o])).values()];  // objects, last wins
const uniqueByFirst = (arr, key) => {
  const seen = new Set();
  return arr.filter(o => !seen.has(o[key]) && seen.add(o[key]));       // first wins
};
```

**The follow-up that always comes:** "these are objects, dedupe by `id`." `Set` compares by reference, so it does nothing for objects. Then: "do you keep the first or the last occurrence?" Both versions are above — asking that question yourself is the senior move.

</details>

<details>
<summary>**P7 — Count unique values in a sorted array** · two pointers · Easy</summary>

```js
const countUnique = (arr) => {
  if (arr.length === 0) return 0;   // the edge case that fails most attempts
  let i = 0;
  for (let j = 1; j < arr.length; j++) if (arr[i] !== arr[j]) arr[++i] = arr[j];
  return i + 1;
};
```

**The point of the exercise:** O(1) space, in-place, exploiting sortedness. If you reach for a `Set` here you have answered a different question — say that out loud, then give the two-pointer version.

</details>

<details>
<summary>**P8 — Merge two sorted arrays** · two pointers · Easy</summary>

```js
const merge = (a, b) => {
  const out = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  while (i < a.length) out.push(a[i++]);   // drain — both drains are required
  while (j < b.length) out.push(b[j++]);
  return out;
};
```

**Edge cases:** one array empty; different lengths; duplicates across both. Using `<=` rather than `<` keeps the merge **stable**, which matters when the elements are objects.
**Follow-up:** "Merge k sorted arrays." A min-heap gives O(n log k); pairwise merging is simpler and acceptable to state as the pragmatic option.

</details>

<details>
<summary>**P9 — Find the duplicate** · set · Easy</summary>

```js
const firstDuplicate = (arr) => {
  const seen = new Set();
  for (const x of arr) { if (seen.has(x)) return x; seen.add(x); }
  return null;
};
```

**Follow-up worth knowing:** "Constant space, given `n + 1` numbers in the range 1 to n." Floyd's cycle detection, treating values as pointers, in O(n) time and O(1) space. You do not need to code it here — knowing it exists and naming it is enough at this bar.

</details>

<details>
<summary>**P10 — Group anagrams** · hash map · Medium</summary>

```js
const groupAnagrams = (words) => {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');       // canonical form
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
};
```

**Complexity:** O(n · k log k) where k is the word length.
**Follow-up:** "Avoid the sort." Use a 26-slot count array as the key, giving O(n · k). Mention that the count key only holds for a known alphabet, which is the honest caveat.

</details>

<details>
<summary>**P11 — Flatten a nested array** · recursion · Easy–Medium</summary>

```js
// built-in
const flat = (arr, depth = Infinity) => arr.flat(depth);

// recursive — what they actually want to see
const flatten = (arr) =>
  arr.reduce((acc, x) => acc.concat(Array.isArray(x) ? flatten(x) : x), []);

// iterative — no stack-overflow risk on deep nesting
const flattenIter = (arr) => {
  const stack = [...arr], out = [];
  while (stack.length) {
    const x = stack.pop();
    Array.isArray(x) ? stack.push(...x) : out.push(x);
  }
  return out.reverse();
};
```

**Follow-up:** "What breaks the recursive version?" Very deep nesting overflows the call stack, which is why the iterative version exists. Naming the failure mode is the whole point of the question.

</details>

<details>
<summary>**P12 — Array intersection** · set · Easy</summary>

```js
const intersection = (a, b) => {
  const set = new Set(b);
  return [...new Set(a)].filter(x => set.has(x));
};
```

**Complexity:** O(n + m). The nested-loop version is O(n · m) — state that you rejected it.
**Follow-up:** "Preserve duplicate counts." Then it is a frequency-map problem (P5), decrementing counts as you match. **Ask which one they want** rather than guessing; the ambiguity is deliberate.

</details>

### 17.2 The async twelve — where a Node interview actually goes

These matter more for Particle41 than tree traversal does. 🔵 The role is Node-heavy, and these are the problems Node interviewers reach for.

<details>
<summary>**P13 — Debounce** ✍️ — on the top-15 list</summary>

```js
function debounce(fn, wait = 300, { leading = false } = {}) {
  let timer = null;
  return function (...args) {
    const callNow = leading && timer === null;
    clearTimeout(timer);
    timer = setTimeout(() => { timer = null; if (!leading) fn.apply(this, args); }, wait);
    if (callNow) fn.apply(this, args);
  };
}
```

**Traps:** using an arrow for the returned function loses `this`; forgetting `clearTimeout`; not forwarding arguments.
**Follow-up:** "Add `cancel()` and `flush()`." Both are a few lines, and knowing why a real library has them shows you have used one.

</details>

<details>
<summary>**P14 — Throttle** ✍️ — on the top-15 list</summary>

```js
function throttle(fn, limit = 300) {
  let last = 0, timer = null;
  return function (...args) {
    const now = Date.now();
    const remaining = limit - (now - last);
    if (remaining <= 0) { last = now; fn.apply(this, args); }
    else if (!timer) {                       // trailing call — do not drop the last event
      timer = setTimeout(() => { last = Date.now(); timer = null; fn.apply(this, args); }, remaining);
    }
  };
}
```

**The distinction, said in one line:** debounce waits for quiet, throttle enforces a rate.

</details>

<details>
<summary>**P15 — Promise concurrency limiter** ✍️ — the best single senior-signal problem on this list</summary>

**Requirement:** run n async tasks with at most k in flight.

```js
async function mapWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;

  const worker = async () => {
    while (next < items.length) {
      const i = next++;                 // claim an index — sync, so no race
      results[i] = await fn(items[i], i);
    }
  };

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
```

**Why this is the good version:** k workers pulling from a shared cursor keeps exactly k in flight at all times, whereas chunking into batches of k idles while it waits for the slowest member of each batch. Say that difference out loud.
**Edge cases:** empty input; `limit` greater than the item count; `limit` of 0 should throw rather than hang forever; one task rejecting kills the whole thing unless you wrap with `allSettled` semantics.
**Follow-ups:** "Preserve input order?" It already does, because results are written by index. "Fail fast or collect errors?" Both are legitimate — ask which they want.
**Real relevance:** this is exactly the shape of "call a third-party API for 5,000 records without being rate-limited," which is UTEC's ten-plus integrations.

</details>

<details>
<summary>**P16 — Retry with exponential backoff** ✍️ — on the top-15 list</summary>

```js
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function retry(fn, { attempts = 3, base = 200, factor = 2, jitter = true } = {}) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn(i);
    } catch (err) {
      lastErr = err;
      if (err.retryable === false || i === attempts - 1) break;
      const delay = base * factor ** i;
      await sleep(jitter ? delay * (0.5 + Math.random() / 2) : delay);
    }
  }
  throw lastErr;
}
```

**The three points that earn the mark:**

1. **Jitter**, so a thousand clients retrying do not synchronise into a thundering herd.
2. **Do not retry non-idempotent operations** blindly. A retried POST can charge a card twice — pair it with the idempotency key from §21.
3. **Do not retry a 400.** Retry timeouts, 429 and 5xx; a validation failure will fail identically forever.

Raising point 2 unprompted is a genuinely senior signal.

</details>

<details>
<summary>**P17 — Async task runner / sequential pipeline**</summary>

```js
const pipeline = (...fns) => (input) => fns.reduce((p, f) => p.then(f), Promise.resolve(input));
```

**Follow-up:** "Now add a per-step timeout." `Promise.race` against a rejecting timer — and note that the losing promise still runs, since JavaScript promises are not cancellable, which is why `AbortController` exists for real cancellation.

</details>

<details>
<summary>**P18 — Promisify a callback API**</summary>

```js
const promisify = (fn) => (...args) =>
  new Promise((res, rej) => fn(...args, (err, val) => (err ? rej(err) : res(val))));
```

**Follow-up:** "What does Node's own `util.promisify` add?" It honours `util.promisify.custom`, and it handles callbacks that yield multiple values. Knowing the built-in exists is part of the answer.

</details>

<details>
<summary>**P19 — Implement Promise.all**</summary>

```js
const promiseAll = (promises) =>
  new Promise((resolve, reject) => {
    const out = new Array(promises.length);
    let done = 0;
    if (promises.length === 0) return resolve([]);        // the forgotten base case
    promises.forEach((p, i) => {
      Promise.resolve(p).then(                            // wrap — entries may not be promises
        (v) => { out[i] = v; if (++done === promises.length) resolve(out); },
        reject                                            // first rejection wins
      );
    });
  });
```

**Three details that are marked:** the empty-array case resolves immediately; `Promise.resolve(p)` handles non-promise entries; results are written **by index**, not pushed, so order is preserved regardless of completion order.

</details>

<details>
<summary>**P20 — Deep clone**</summary>

```js
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);            // cycle handling

  let out;
  if (Array.isArray(value))    out = [];
  else if (value instanceof Date) return new Date(value);
  else if (value instanceof Map)  out = new Map();
  else if (value instanceof Set)  out = new Set();
  else out = Object.create(Object.getPrototypeOf(value));

  seen.set(value, out);
  if (out instanceof Map) for (const [k, v] of value) out.set(k, deepClone(v, seen));
  else if (out instanceof Set) for (const v of value) out.add(deepClone(v, seen));
  else for (const k of Reflect.ownKeys(value)) out[k] = deepClone(value[k], seen);
  return out;
}
```

**Open by saying `structuredClone` exists and is the right production answer**, then write this because they want to see the recursion, the cycle handling via `WeakMap`, and the special cases.

</details>

<details>
<summary>**P21 — Event emitter**</summary>

```js
class Emitter {
  #listeners = new Map();
  on(evt, fn)   { (this.#listeners.get(evt) ?? this.#listeners.set(evt, []).get(evt)).push(fn); return this; }
  off(evt, fn)  { this.#listeners.set(evt, (this.#listeners.get(evt) ?? []).filter(f => f !== fn)); return this; }
  once(evt, fn) { const w = (...a) => { this.off(evt, w); fn(...a); }; return this.on(evt, w); }
  emit(evt, ...a) {
    // copy before iterating — a handler may unsubscribe during emit
    for (const fn of [...(this.#listeners.get(evt) ?? [])]) fn(...a);
    return this;
  }
}
```

**The detail that scores:** copying the array before iterating, because a listener that removes itself during `emit` would otherwise corrupt the iteration. **Tie it to §13:** every `on` needs a matching `off`, or you have the listener leak.

</details>

<details>
<summary>**P22 — Memoize with a cache key**</summary>

```js
const memoize = (fn, keyFn = (...a) => JSON.stringify(a)) => {
  const cache = new Map();
  return (...args) => {
    const k = keyFn(...args);
    if (!cache.has(k)) cache.set(k, fn(...args));
    return cache.get(k);
  };
};
```

**The follow-up that matters most, and it is §13 again:** "What is wrong with this in a long-running server?" The cache is unbounded — it is a memory leak. Production needs an LRU with a max size and a TTL. You have [lru-cache.js](../../16-DSA-Practice/design/01-lru-cache.md) to point at.

</details>

<details>
<summary>**P23 — Chunk an array / batch API calls**</summary>

```js
const chunk = (arr, size) => {
  if (size < 1) throw new RangeError('size must be >= 1');   // guard against an infinite loop
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};
```

**Why it appears in Node interviews:** every batch API has a maximum items-per-call. **Story hook:** the UTEC notification engine batched SQS at 10 for high priority and 100 for low priority, deliberately, to trade latency against invocation cost.

</details>

<details>
<summary>**P24 — Deep get / safe path access**</summary>

```js
const get = (obj, path, fallback) => {
  const keys = Array.isArray(path) ? path : path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let cur = obj;
  for (const k of keys) {
    if (cur == null) return fallback;
    cur = cur[k];
  }
  return cur === undefined ? fallback : cur;
};
```

**Follow-up:** "Why not just use `?.`?" Because optional chaining needs the path at author time. This is for a path known only at runtime, from configuration or a query string.

</details>

### 17.3 The remaining pattern coverage

Skim these, do not grind them. Each links to the repo file that teaches it.

| # | Problem | Pattern | Difficulty | Note |
|---|---|---|---|---|
| P25 | Maximum subarray (Kadane) | running sum | Medium | [prefix-sum](../../08-DSA/12-prefix-sum.md) |
| P26 | Move zeroes to the end, in place | two pointers | Easy | [two-pointers](../../08-DSA/03-two-pointers.md) |
| P27 | Best time to buy and sell stock | single pass min | Easy | Track the minimum so far |
| P28 | Binary search + first/last occurrence | binary search | Easy–Med | [variants](../../08-DSA/15-binary-search-variants.md) |
| P29 | Merge overlapping intervals | intervals | Medium | Sort by start, then merge |
| P30 | Reverse a linked list | linked list | Easy | [linked-list](../../08-DSA/06-linked-list.md) — iterative three-pointer |
| P31 | Detect a cycle in a linked list | fast/slow | Easy | Floyd's |
| P32 | Min stack (O(1) minimum) | stack | Medium | [stack-queue](../../08-DSA/04-stack-queue.md) |
| P33 | Queue from two stacks | stack | Easy | Amortised O(1) — say "amortised" |
| P34 | First non-repeating character | frequency map | Easy | Two passes |
| P35 | Longest common prefix | strings | Easy | Vertical scan |
| P36 | Rotate an array by k, in place | reversal trick | Medium | Reverse all, then the two parts |

**Sanity rule:** if you cannot finish a problem in 25 minutes, it is above the reported bar for this company. Move on.

- [ ] P1–P12 solved from blank, logged in [LOG.md](../../16-DSA-Practice/LOG.md) ✍️
- [ ] P13–P16 solved from blank — **the highest-yield four for a Node role** ✍️
- [ ] P17–P24 read, and at least four typed ✍️
- [ ] P25–P36 skimmed, patterns recognised

---

## 18. SQL

**Why this ranks so high here:** 🔵 the job title itself is **"Full Stack Javascript & Database Developer."** _Database_ is in the title. That is the strongest single signal in the posting, and it is why SQL sits at P1 in the assessment ranking rather than P3.

**Revision:** [01-joins-indexing](../../06-SQL-MySQL-MongoDB/01-joins-indexing.md) · [02-transactions-isolation](../../06-SQL-MySQL-MongoDB/02-transactions-isolation.md) · [04-explain-performance-tuning](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) · [05-mnc-frequently-asked](../../06-SQL-MySQL-MongoDB/05-mnc-frequently-asked.md)

### 18.1 Use the playground — you already built it

This is your unfair advantage and almost nobody has one: [06-SQL-MySQL-MongoDB/playground/](../../06-SQL-MySQL-MongoDB/playground/README.md) is a **runnable MySQL environment** with a deterministic seed and a checker.

```bash
cd 06-SQL-MySQL-MongoDB/playground
./q.sh --status                      # connectivity + row counts — run this first
./q.sh -f mine.sql                   # run your attempt
./q.sh -f mine.sql --check solutions/01-second-highest-salary.sql   # compare RESULT SETS
./q.sh -x "SELECT …"                 # EXPLAIN ANALYZE
```

**Six reference solutions already exist**, each targeting a trap the seed data deliberately plants:
[01 second-highest salary](../../06-SQL-MySQL-MongoDB/playground/solutions/01-second-highest-salary.sql) (the tie trap) · [02 departments with no employees](../../06-SQL-MySQL-MongoDB/playground/solutions/02-departments-with-no-employees.sql) (anti-join) · [03 customers with no orders](../../06-SQL-MySQL-MongoDB/playground/solutions/03-customers-with-no-orders.sql) (**the `NOT IN` + NULL trap**) · [04 products never ordered](../../06-SQL-MySQL-MongoDB/playground/solutions/04-products-never-ordered.sql) · [05 employees out-earning their manager](../../06-SQL-MySQL-MongoDB/playground/solutions/05-employees-out-earning-manager.sql) (self-join) · [06 top 5 customers by revenue](../../06-SQL-MySQL-MongoDB/playground/solutions/06-top-5-customers-by-revenue.sql) (join fan-out plus tie-break).

⚠️ **Per `_meta/state.json`, those six have never been run against a live database.** Running them is a 20-minute task that converts six unverified files into six verified ones, and it is the highest-value SQL prep available to you. Set the MySQL credentials in `~/.my.cnf` inside WSL, then `./q.sh --status`, then `./verify.sh`.

### 18.2 The sixteen problems

Problems 1–6 have runnable reference solutions above. Write your own first, then `--check`.

<details>
<summary>**1. Second highest salary** — the most-asked SQL interview question in existence</summary>

```sql
-- Portable, and correct on ties (DISTINCT matters)
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Window-function version — MySQL 8 / PostgreSQL
SELECT DISTINCT salary
FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rk FROM employees) t
WHERE rk = 2;
```

**The trap:** `LIMIT 1 OFFSET 1` returns the second _row_, not the second distinct _salary_. If the top salary is shared by two people it returns the top salary again. The playground seed plants this tie deliberately.
**Follow-up:** "Return NULL when there is no second salary." The `MAX` version already does; the `LIMIT` version returns an empty set, which is a different thing and often breaks the caller.

</details>

<details>
<summary>**2. Nth highest salary**</summary>

```sql
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) rk FROM employees
) t WHERE rk = :n;
```

**Say the difference, it is a favourite:** `ROW_NUMBER` never ties and gives 1,2,3,4. `RANK` ties and **skips**, giving 1,1,3. `DENSE_RANK` ties and does **not** skip, giving 1,1,2. For "Nth highest salary" `DENSE_RANK` is nearly always the intended semantics.

</details>

<details>
<summary>**3. Find duplicate records**</summary>

```sql
SELECT email, COUNT(*) AS n
FROM customers
GROUP BY email
HAVING COUNT(*) > 1;
```

**The concept they are checking:** `WHERE` filters rows _before_ grouping; `HAVING` filters groups _after_. You cannot use an aggregate in `WHERE`.

</details>

<details>
<summary>**4. Delete duplicates, keeping the lowest id**</summary>

```sql
-- MySQL 8 / PostgreSQL
WITH ranked AS (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) rn
  FROM customers
)
DELETE FROM customers WHERE id IN (SELECT id FROM ranked WHERE rn > 1);

-- Classic self-join form
DELETE c1 FROM customers c1
JOIN customers c2 ON c1.email = c2.email AND c1.id > c2.id;
```

**Say this before running anything:** "I would run it as a `SELECT` first to see exactly what it would delete, inside a transaction, and I would confirm the uniqueness rule with whoever owns the data — because 'duplicate' is a business definition, not a technical one." That sentence is worth more than the query.

</details>

<details>
<summary>**5. Latest record per user** — the top-N-per-group pattern</summary>

```sql
-- Window function — the modern answer
SELECT * FROM (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, id DESC) rn
  FROM orders o
) t WHERE rn = 1;

-- Correlated-subquery form, portable to older MySQL
SELECT o.* FROM orders o
WHERE o.order_date = (SELECT MAX(o2.order_date) FROM orders o2 WHERE o2.customer_id = o.customer_id);
```

**The trap:** the second form returns **two rows** for a customer with two orders at the same timestamp. The window version with a tie-breaking `id` returns exactly one. Mentioning that unprompted is a strong signal.
**Index that makes it fast:** `(customer_id, order_date DESC)`.

</details>

<details>
<summary>**6. Top 3 employees per department**</summary>

```sql
SELECT department_id, name, salary FROM (
  SELECT e.*, DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) rk
  FROM employees e
) t
WHERE rk <= 3
ORDER BY department_id, salary DESC;
```

**Follow-up:** "`DENSE_RANK` or `ROW_NUMBER` here?" It depends on whether ties should all be included. `DENSE_RANK` can return four rows for "top 3" when two salaries tie — which is usually what a human means by top three, but you should say the choice out loud rather than let it be an accident.

</details>

<details>
<summary>**7. Users with no orders** — the NULL trap</summary>

```sql
-- LEFT JOIN anti-join — usually the best plan
SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

-- NOT EXISTS — equally good, and NULL-safe
SELECT c.id FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);

-- ⚠️ NOT IN — silently returns ZERO ROWS if any customer_id is NULL
SELECT c.id FROM customers c WHERE c.id NOT IN (SELECT customer_id FROM orders);
```

**Explain why:** `NOT IN` with a NULL in the list evaluates to UNKNOWN for every row, never TRUE, so the result is empty. This is the single most valuable SQL gotcha to be able to explain, and your playground seed plants it on purpose.

</details>

<details>
<summary>**8. Running total**</summary>

```sql
SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM payments;
```

**Follow-up:** "Per customer?" Add `PARTITION BY customer_id`. "What if two payments share a date?" The default frame with `ORDER BY` alone is `RANGE`, which lumps peer rows together and gives the same total to both. Writing `ROWS` explicitly, as above, is the fix — and knowing the `ROWS` versus `RANGE` distinction is a genuinely senior detail.

</details>

<details>
<summary>**9. Monthly sales report**</summary>

```sql
SELECT DATE_FORMAT(order_date, '%Y-%m') AS month,
       COUNT(*)      AS orders,
       SUM(total)    AS revenue,
       AVG(total)    AS avg_order_value
FROM orders
WHERE order_date >= '2026-01-01'
GROUP BY DATE_FORMAT(order_date, '%Y-%m')
ORDER BY month;
```

**The performance trap to raise:** wrapping the indexed column in a function, as in `WHERE YEAR(order_date) = 2026`, makes the predicate **non-sargable** and prevents the index being used. Keeping the column bare on the left of a range comparison, as above, keeps the index in play. Note the `GROUP BY` expression is fine, because it is not the filter.
**Follow-up:** "Months with no orders are missing." True — you need a calendar table or a generated series and a LEFT JOIN. Spotting the gap yourself is the point.

</details>

<details>
<summary>**10. Month-over-month growth**</summary>

```sql
WITH monthly AS (
  SELECT DATE_FORMAT(order_date, '%Y-%m') AS month, SUM(total) AS revenue
  FROM orders GROUP BY 1
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 2) AS pct_change
FROM monthly;
```

**The detail that scores:** `NULLIF(x, 0)` to avoid division by zero. Also know `LEAD` as the forward-looking twin.

</details>

<details>
<summary>**11. Employees earning more than their manager** — self-join</summary>

```sql
SELECT e.name AS employee, m.name AS manager, e.salary, m.salary AS manager_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
```

**Note:** this is an INNER JOIN, so employees with no manager are excluded — which is usually correct here, but say it, because "does this include the CEO?" is the obvious follow-up.

</details>

<details>
<summary>**12. Second-order aggregate — customers above the average order value**</summary>

```sql
WITH per_customer AS (
  SELECT customer_id, AVG(total) AS avg_total FROM orders GROUP BY customer_id
)
SELECT c.name, p.avg_total
FROM per_customer p
JOIN customers c ON c.id = p.customer_id
WHERE p.avg_total > (SELECT AVG(total) FROM orders);
```

**Concept:** you cannot nest aggregates directly (`AVG(AVG(x))` is invalid), so you need a CTE or a derived table. That is precisely what is being tested.

</details>

<details>
<summary>**13. Pagination — offset versus cursor**</summary>

```sql
-- Offset — fine for page 3, terrible for page 3000
SELECT * FROM orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 60;

-- Keyset / cursor — constant cost regardless of depth
SELECT * FROM orders
WHERE (created_at, id) < (:last_created_at, :last_id)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

**Two problems with OFFSET, and say both:** the database still reads and discards every skipped row, so page 3000 scans 60,000 rows; and under concurrent inserts rows **shift between pages**, so a user sees an item twice or never. Keyset pagination fixes both, at the cost of losing "jump to page 50."
**Index required:** `(created_at DESC, id DESC)` — the same columns as the sort, in the same order.

</details>

<details>
<summary>**14. The N+1 problem, in SQL terms**</summary>

```sql
-- ❌ what an ORM does lazily: 1 + N queries
SELECT * FROM orders WHERE customer_id = 1;      -- then, per row:
SELECT * FROM order_items WHERE order_id = ?;    -- × N

-- ✅ one query
SELECT o.id, i.* FROM orders o
JOIN order_items i ON i.order_id = o.id
WHERE o.customer_id = 1;

-- ✅ or two, which is often better than a wide join with fan-out
SELECT * FROM order_items WHERE order_id IN (:ids);
```

**The senior nuance:** a JOIN duplicates the parent row once per child, so for a wide parent with many children the two-query `IN` batch transfers less data and is frequently faster. Detect it in development with a query-count-per-request metric. **Story hook:** the Olay GraphQL resolvers used DataLoader batching from day one for exactly this reason (§22).

</details>

<details>
<summary>**15. Optimise a slow query** — the process, not the answer</summary>

```sql
EXPLAIN ANALYZE
SELECT o.* FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE c.country = 'IN' AND o.status = 'pending'
ORDER BY o.created_at DESC LIMIT 20;
```

**What to look for, in order:** the access `type` (`ALL` means a full scan), `rows` examined versus rows returned, `Using filesort` and `Using temporary`, and whether the chosen index is the one you expected. Full walkthrough: [04-explain-performance-tuning.md](../../06-SQL-MySQL-MongoDB/04-explain-performance-tuning.md) — see §19 for the scripted version of this scenario.

</details>

<details>
<summary>**16. Transactions and isolation**</summary>

```sql
START TRANSACTION;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
```

**ACID in one line each:** Atomicity, all or nothing. Consistency, constraints hold at the boundaries. Isolation, concurrent transactions do not see each other's partial work. Durability, a commit survives a crash.

| Level | Prevents | Still allows |
|---|---|---|
| Read uncommitted | nothing | dirty reads |
| Read committed | dirty reads | non-repeatable reads, phantoms |
| **Repeatable read** (MySQL/InnoDB default) | dirty + non-repeatable | phantoms in the standard; InnoDB largely prevents them with gap locks |
| Serializable | everything | nothing, at a throughput cost |

**PostgreSQL's default is Read Committed; MySQL's is Repeatable Read.** Knowing that the two differ by default is a good detail for a role naming both.
**Deadlock, in one sentence:** two transactions each hold what the other needs; the database detects the cycle and kills one, so **your application must be prepared to retry**. Prevent them by acquiring locks in a consistent order and keeping transactions short.
Deeper: [02-transactions-isolation.md](../../06-SQL-MySQL-MongoDB/02-transactions-isolation.md)

</details>

### 18.3 Indexing — the answers that must be instant

| Concept | Answer |
|---|---|
| What an index is | A B+ tree ordered on the key. Point lookups and **range scans** are fast because leaves are linked. That is why an index helps `ORDER BY` and `BETWEEN`, not just equality |
| **Composite index order** | Leftmost-prefix rule. An index on `(a, b, c)` serves `a`, `(a,b)`, `(a,b,c)` — **not** `b` alone. This is the single most-asked indexing question |
| **ESR rule** | Equality first, then Sort, then Range. `WHERE status = ? AND created_at > ? ORDER BY created_at` wants `(status, created_at)` |
| Covering index | The index contains every column the query needs, so the engine never touches the row. Shows as `Using index` |
| Selectivity | Distinct values over total rows. Indexing a boolean is usually pointless; indexing an email is excellent. A low-selectivity leading column wastes a composite index |
| **Why not index everything** | Every index slows every write, occupies memory and disk, and gives the planner more chances to choose wrongly. Indexes are a read-write trade you make deliberately |
| Non-sargable predicates | `WHERE YEAR(d) = 2026`, `WHERE col LIKE '%x'`, and implicit type coercion all disable the index. Rewrite as a range |
| Clustered index | InnoDB stores the row _in_ the primary-key tree, so secondary indexes carry the PK and need a second lookup. That is why a huge or random PK, such as a random UUID, hurts everything |

- [ ] Ran `./q.sh --status` and `./verify.sh` against a live database ✍️
- [ ] Solved problems 1–6 myself, then `--check`ed against the reference solutions ✍️
- [ ] Can explain the `NOT IN` NULL trap
- [ ] `ROW_NUMBER` versus `RANK` versus `DENSE_RANK`, instantly
- [ ] Leftmost-prefix rule and the ESR rule
- [ ] Offset versus cursor pagination, with both failure modes
- [ ] Isolation levels, and the MySQL/PostgreSQL default difference

---

<!-- nav:start -->

---

[← Previous](./03-worker-threads-vs-clus-to-html-css-the-reported.md) · [Folder index](./README.md) · [Next →](./05-database-performance-t-to-authentication-securit.md)

<!-- nav:end -->
