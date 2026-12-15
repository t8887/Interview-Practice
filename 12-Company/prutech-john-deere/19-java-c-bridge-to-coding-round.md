---
title: Java & C# bridge to Coding round
description: 'Part 19 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): Java & C# bridge; Coding round'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 19/22
---

# Java & C# bridge to Coding round

## 10. Java & C# bridge

> **Why this matters:** Java and C# are explicitly _optional_ in the JD — but **Glassdoor reports say some Deere candidates got core-Java questions** (e.g. the methods of `Object`). One hour here converts a potential stumble into a composed answer. **Do not** spend more than an hour, and **do not** claim proficiency. **Est. study time: 1 hour.**

### 10.1 Rosetta table

| Concept | TypeScript | Java | C# |
|---|---|---|---|
| Type system | Structural, erased at runtime | Nominal, erased generics | Nominal, **reified** generics |
| Class | `class X {}` | `class X {}` | `class X {}` |
| Interface | Structural, compile-time only | Nominal, `implements` | Nominal, `:` |
| Generic constraint | `<T extends Base>` | `<T extends Base>` | `where T : Base` |
| Async model | **Single-threaded event loop**, promises | Threads; `CompletableFuture`; **virtual threads** (21+) | `Task`, `async/await`, thread pool |
| Errors | `throw` anything; all unchecked | **Checked + unchecked** | All unchecked |
| Collections | `Array`, `Map`, `Set` | `List`, `Map`, `Set` + implementations | `List<T>`, `Dictionary<K,V>`, LINQ |
| Null safety | `strictNullChecks`, `?.`, `??` | `Optional<T>`, `@Nullable` | Nullable reference types, `?.`, `??` |
| DI | Manual or NestJS | Spring (annotations) | Built-in `IServiceCollection` |
| Testing | Jest/Vitest | JUnit + Mockito | xUnit/NUnit + Moq |
| Build | npm/pnpm + tsc/esbuild | Maven/Gradle | dotnet CLI / MSBuild |
| Package registry | npm | Maven Central | NuGet |

### 10.2 The same endpoint, three ways

```ts
// Express + TypeScript
import express from 'express';
import { z } from 'zod';
const app = express();
app.use(express.json());

const Body = z.object({ machineId: z.string(), fuelPct: z.number().min(0).max(100) });

app.post('/v1/readings', async (req, res) => {
  const parsed = Body.safeParse(req.body);
  if (!parsed.success) return res.status(422).json({ errors: parsed.error.issues });
  const saved = await repo.save(parsed.data);
  res.status(201).location(`/v1/readings/${saved.id}`).json(saved);
});
```

```java
// Spring Boot
@RestController
@RequestMapping("/v1/readings")
public class ReadingController {
    private final ReadingRepository repo;
    public ReadingController(ReadingRepository repo) { this.repo = repo; }  // constructor injection

    @PostMapping
    public ResponseEntity<Reading> create(@Valid @RequestBody ReadingRequest body) {
        Reading saved = repo.save(body.toEntity());
        return ResponseEntity.created(URI.create("/v1/readings/" + saved.getId())).body(saved);
    }
}
```

```csharp
// ASP.NET Core minimal API
var app = WebApplication.Create(args);

app.MapPost("/v1/readings", async (ReadingRequest body, IReadingRepository repo) =>
{
    if (body.FuelPct is < 0 or > 100)
        return Results.UnprocessableEntity(new { error = "fuelPct out of range" });
    var saved = await repo.SaveAsync(body.ToEntity());
    return Results.Created($"/v1/readings/{saved.Id}", saved);
});

app.Run();
```

**What to say:** _"The shapes are the same — route, validate, delegate to a repository, return 201 with a Location. The differences are where validation lives and how dependencies arrive. I'd be productive reading and making small changes in either quickly; I wouldn't claim to be the right person to own a new Spring Boot service in month one."_

### 10.3 Concurrency models compared

| | Node.js | JVM | .NET |
|---|---|---|---|
| Model | **One event loop thread** + libuv thread pool | Many OS threads; virtual threads (21+) multiplex onto them | `Task` on a thread pool with work stealing |
| Shared mutable state | Effectively none in JS — no locks needed | **Yes** — needs `synchronized`, `volatile`, `java.util.concurrent` | Yes — `lock`, `Interlocked`, concurrent collections |
| Blocking a thread | **Catastrophic** — blocks everything | Costly but survivable | Costly but survivable |
| CPU-bound work | `worker_threads` or offload | Just use a thread | `Task.Run` |
| Scaling I/O | Excellent by default | Excellent with NIO/virtual threads | Excellent with async/await |

**The sentence that makes you sound like you understand both:** _"Node gives you concurrency without concurrency bugs, because there's no shared mutable state to race on — but the cost is that one blocking call stops everything. The JVM gives you real parallelism and hands you the locking problem in exchange. Virtual threads in Java 21 narrow the gap by making blocking cheap again, which is interesting because it arrives at Node's throughput story from the opposite direction."_

### 10.4 Core Java quick answers (the reported Deere questions)

<details>
<summary>**Methods of java.lang.Object** — the one actually reported</summary>

**Eleven** (nine if you count `wait` as one): `toString()`, `equals(Object)`, `hashCode()`, `getClass()`, `clone()`, `finalize()` (deprecated), `notify()`, `notifyAll()`, and three overloads of `wait()`.

**Memorise the grouping, not the list:** three you override (`toString`, `equals`, `hashCode`), three for threading (`wait`, `notify`, `notifyAll`), and the rest (`getClass`, `clone`, `finalize`).

</details>

<details>
<summary>**The equals/hashCode contract**</summary>

If two objects are `equals`, they **must** have the same `hashCode`. The converse isn't required — different objects may collide. Break it and hash-based collections silently misbehave: you put an object in a `HashMap` and can't get it back, because the lookup goes to a different bucket. Rule: **always override both together**, and only on fields that don't mutate while the object is in a collection.

</details>

<details>
<summary>**Why are Strings immutable?**</summary>

Security (a path or connection string can't be changed after validation), thread safety without synchronisation, hash caching (the hash is computed once — important because Strings are the most common `HashMap` key), and the **string pool**, which lets identical literals share one instance. The consequence: concatenating in a loop creates a new object each time, which is why `StringBuilder` exists.

</details>

<details>
<summary>**HashMap internals**</summary>

An array of buckets; the key's hash (further mixed) picks the index. Collisions form a linked list, and since Java 8 a bucket with enough entries **converts to a red-black tree**, improving worst case from O(n) to O(log n). Default capacity 16, load factor 0.75, and exceeding it **resizes and rehashes everything**. `HashMap` isn't thread-safe — use `ConcurrentHashMap`, which locks per bin rather than the whole map.

</details>

<details>
<summary>**Checked vs unchecked exceptions**</summary>

**Checked** (extends `Exception`) must be declared or caught — the compiler enforces it; intended for recoverable conditions like `IOException`. **Unchecked** (`RuntimeException`) needn't be — programmer errors like `NullPointerException`. The debate: checked exceptions push error handling into the type system, and in practice produce a lot of `catch (Exception e) { }`. Note the parallel to §6.5: it's the same operational-vs-programmer error distinction, with the JVM enforcing it at compile time and Node leaving it to you.

</details>

<details>
<summary>**Interface vs abstract class**</summary>

A class implements many interfaces but extends one abstract class. An abstract class can hold state (fields) and constructors; an interface can't hold instance state, though since Java 8 it can have `default` and `static` methods. Use an interface for a capability ("this can be serialised"), an abstract class for shared implementation among genuinely related types.

</details>

<details>
<summary>**Streams basics**</summary>

`list.stream().filter(...).map(...).collect(Collectors.toList())`. **Lazy** — intermediate operations do nothing until a terminal operation runs. `.parallelStream()` uses the common ForkJoinPool, which is occasionally a win and frequently a trap (it's shared process-wide, so one bad parallel stream affects everything). The map/filter/reduce shape is identical to JavaScript's array methods, which is the easiest bridge to state.

</details>

### 10.5 C# basics

| Question | Answer |
|---|---|
| **Value vs reference types** | `struct`/primitives are copied on assignment and live on the stack (or inline); `class` variables are references to heap objects. Mutating a copied struct doesn't affect the original — the source of a lot of surprise |
| **LINQ** | Query operators over `IEnumerable<T>` (in-memory) or `IQueryable<T>` (translated to SQL by EF Core). Lazy until enumerated — and `IQueryable` silently becoming `IEnumerable` is how a query starts executing in memory over the whole table |
| **async/await with `Task`** | `Task` ≈ a promise; `await` yields to the scheduler. `Task.Run` for CPU-bound work. `ConfigureAwait(false)` in library code avoids capturing a synchronisation context |
| **`IDisposable` / `using`** | Deterministic cleanup for unmanaged resources; `using var x = ...` disposes at scope exit. The nearest Node equivalent is `try/finally` — there's no GC-driven equivalent |

### 10.6 Java on Lambda, and the honest positioning script

**Java on Lambda:** cold starts are the headline problem — JVM startup plus class loading plus framework initialisation can be seconds, which is why **SnapStart** exists: it snapshots an initialised environment and restores from it, cutting cold start dramatically. It launched for Java and later added other runtimes 📌 — verify the current matrix. GraalVM native images are the other route. Frameworks matter enormously: Micronaut and Quarkus do more at build time than Spring Boot does, which is why they're common in serverless Java.

**The script — say this once, calmly, and move on:**

> _"Java and C# aren't my languages — my depth is Node and TypeScript, and I'd rather be straight with you than discover it in week two. What I do have is the adjacent understanding: I know the runtime differences that actually matter for design — real threads and a shared heap versus a single event loop, and what that changes about handling CPU-bound work. I can read Java well enough to work in a codebase that has it and make small changes early on. If the role needs someone to own new Java services from day one, I'm not that person. If it needs someone strong on Node and AWS who can work alongside Java services and grow into them, I am."_

**Why this works:** it's honest, it demonstrates real adjacent knowledge, and it reframes the question toward what the role actually needs. Attempting to bluff core Java in front of a Java engineer is the fastest way to lose a round.

---

## 11. Coding round

> **Why this matters:** Glassdoor reports for Deere software roles mention **DSA/problem solving and hands-on coding**. You're actively studying DSA in JavaScript, so this section is about _interview execution_ — thinking aloud, complexity analysis, edge cases — plus the practical Node utilities that a senior backend round is far more likely to ask than a hard graph problem. **Est. study time: 5 hours.** The repo's DSA material is in [08-DSA/](../../08-DSA/README.md) and [16-DSA-Practice/](../../16-DSA-Practice/README.md).

### 11.1 How to think aloud

**The seven steps. Say each one out loud. Interviewers score the process, not just the output.**

1. **Clarify (60–90 s).** Restate the problem in your own words. Ask about input size, types, duplicates, negatives, empty input, whether the input is sorted, whether you can mutate it. _"Can I assume the array fits in memory?"_ is a great question because it opens the door to a streaming answer.
2. **Examples.** Write one normal case and one edge case _before_ coding. Walk the expected output by hand.
3. **Brute force, stated but not written.** _"The naive approach is nested loops, O(n²). Let me see if I can do better."_ This proves you understand the problem and buys you thinking time.
4. **Optimise, and name the technique.** _"Since I need to find pairs, a hash map trades O(n) space for O(n) time."_ Naming the technique (hashing, two pointers, sliding window, binary search on the answer) signals pattern recognition.
5. **Code.** Narrate as you go, but don't narrate every keystroke. Use real variable names. Handle the edge cases you identified in step 2 — don't leave them as a promise.
6. **Test by hand.** Walk your own code through your examples, out loud, including an edge case. **Finding your own bug is a positive signal**, not a negative one.
7. **Complexity.** Time and space, and _why_. Then: _"If the input were 10⁹ elements I'd need to stream it — does that case matter here?"_

**Things that lose points:** silence; jumping to code; hard-coding for the example; ignoring edge cases; claiming O(n) when you have a nested `includes()` (that's O(n²) hiding inside a method call); and getting defensive when given a hint. **Take every hint immediately and gratefully** — hints are the interviewer investing in you.

### 11.2 Ten DSA problems in TypeScript

---

**P1 🔴 Hashing — two sum**
> Given `nums` and `target`, return indices of two numbers adding to `target`. Exactly one solution.

<details>
<summary>Approach, code, complexity</summary>

**Approach:** brute force is O(n²). Instead, one pass with a map from value → index: for each element, check whether its complement has already been seen. The insight is that "have I seen X" is a hash-map question.

```ts
function twoSum(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>();      // value → index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    const j = seen.get(need);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);                      // set AFTER checking: handles target = 2*x correctly
  }
  throw new Error('no solution');
}
```

**Complexity:** O(n) time, O(n) space.
**Edge cases:** duplicate values (`[3,3]`, target 6 — works because we check before inserting); negatives; the same element used twice (prevented by the ordering).
**Follow-up:** _"What if the array is sorted?"_ → two pointers, O(n) time and **O(1) space**. _"What if you need all pairs?"_ → don't early-return, and handle duplicate pairs.

</details>

---

**P2 🔴 Two pointers — container with most water**
> Heights `h[i]`; pick two lines forming a container with the x-axis holding the most water.

<details>
<summary>Approach, code, complexity</summary>

**Approach:** brute force checks all pairs, O(n²). Two pointers from both ends: area is `min(h[l], h[r]) × (r - l)`. Moving the **taller** pointer inward can never increase the area (width shrinks and height is still capped by the shorter line), so always move the shorter one. That argument is the answer — say it.

```ts
function maxArea(h: number[]): number {
  let l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
    if (h[l] < h[r]) l++; else r--;            // move the SHORTER line
  }
  return best;
}
```

**Complexity:** O(n) time, O(1) space.
**Edge cases:** fewer than 2 elements; all equal heights; zeros.
**Follow-up:** _"Prove moving the shorter pointer is safe."_ — Because width strictly decreases, any better area must come from greater height, and the shorter line caps the height, so keeping it can't help.

</details>

---

**P3 🔴 Sliding window — longest substring without repeating characters**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** a window `[left, right]` holding only unique characters. Extend right; when a repeat appears, jump `left` past the previous occurrence — jump, don't crawl, which is what makes it O(n).

```ts
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    const prev = lastSeen.get(c);
    // Math.max matters: a stale occurrence BEFORE `left` must not drag the window backwards.
    if (prev !== undefined && prev >= left) left = prev + 1;
    lastSeen.set(c, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

**Complexity:** O(n) time, O(min(n, alphabet)) space.
**Edge cases:** empty string; all identical; all unique; the `prev >= left` guard (drop it and `"abba"` returns the wrong answer — mention that you specifically checked it).
**Follow-up:** _"At most K distinct characters?"_ — Same window with a frequency map, shrinking while `map.size > K`.

</details>

---

**P4 🟠 Stack — valid parentheses / min stack**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** push openers, and on a closer check the top matches. A stack is the right structure because the most recent unclosed bracket is the one that must close first — LIFO by definition.

```ts
function isValid(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];
  for (const c of s) {
    if (c === '(' || c === '[' || c === '{') stack.push(c);
    else if (c in pairs) { if (stack.pop() !== pairs[c]) return false; }
  }
  return stack.length === 0;                   // unclosed openers remain → invalid
}

// The common follow-up: O(1) getMin by storing the running min alongside each value.
class MinStack {
  private items: Array<{ val: number; min: number }> = [];
  push(v: number) {
    const min = this.items.length ? Math.min(v, this.items[this.items.length - 1].min) : v;
    this.items.push({ val: v, min });
  }
  pop() { return this.items.pop()?.val; }
  top() { return this.items[this.items.length - 1]?.val; }
  getMin() { return this.items[this.items.length - 1]?.min; }
}
```

**Complexity:** O(n) time, O(n) space.
**Edge cases:** empty string (valid); a closer first; leftover openers.

</details>

---

**P5 🔴 Binary search — search in a rotated sorted array**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** at every midpoint, **one half is always sorted**. Determine which, then check whether the target lies inside that sorted half; if yes, search it, otherwise search the other. That invariant is the whole problem.

```ts
function search(nums: number[], target: number): number {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);          // avoids overflow; a habit worth showing
    if (nums[mid] === target) return mid;

    if (nums[lo] <= nums[mid]) {                // left half sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                                    // right half sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}
```

**Complexity:** O(log n) time, O(1) space.
**Edge cases:** no rotation; single element; target absent; **duplicates** — with duplicates the worst case degrades to O(n) because you can't tell which half is sorted. Say that; it's the follow-up.

</details>

---

**P6 🔴 Intervals — merge intervals**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** sort by start, then sweep: if the next interval starts before the current one ends, extend the end; otherwise close it out and start a new one. Sorting is what makes a single pass sufficient.

```ts
function merge(intervals: Array<[number, number]>): Array<[number, number]> {
  if (intervals.length === 0) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);   // copy: don't mutate the input
  const out: Array<[number, number]> = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = out[out.length - 1];
    const [s, e] = sorted[i];
    if (s <= last[1]) last[1] = Math.max(last[1], e);          // Math.max: the nested-interval case
    else out.push([s, e]);
  }
  return out;
}
```

**Complexity:** O(n log n) time (the sort dominates), O(n) space for the output.
**Edge cases:** touching intervals (`[1,2],[2,3]` — is that a merge? **ask**); a fully nested interval (`[1,10],[2,3]` — the `Math.max` handles it); empty input.
**Follow-up:** _"Insert one interval into an already-sorted list."_ — O(n), no sort needed. _"Maximum overlapping intervals?"_ — Sweep line with +1/−1 events, or a min-heap of end times.

</details>

---

**P7 🟠 Heap — top K frequent elements**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** count with a map, then take the top K. Sorting all counts is O(n log n); a **min-heap of size K** is O(n log K), which matters when K ≪ n. For this specific problem **bucket sort by frequency is O(n)** — frequencies are bounded by n, so you can index by count.

```ts
function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);

  // Bucket sort: index = frequency. Frequency can't exceed nums.length.
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);

  const out: number[] = [];
  for (let c = buckets.length - 1; c >= 1 && out.length < k; c--) {
    for (const num of buckets[c]) {
      out.push(num);
      if (out.length === k) break;
    }
  }
  return out;
}
```

**Complexity:** O(n) time, O(n) space.
**Edge cases:** k larger than the number of distinct values; ties (which do you return? **ask**); empty input.
**Follow-up:** _"What if the data is a stream too large for memory?"_ — That's the real-world version: a **count-min sketch** for approximate frequencies plus a bounded heap. Mentioning that is a strong signal for a data-heavy role.

</details>

---

**P8 🔴 Grid BFS — number of islands / shortest path**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** scan the grid; on each unvisited land cell, run BFS (or DFS) to sink the whole island, counting one. BFS over DFS for large grids because a recursive DFS can blow the stack — mention that; it's a practical distinction.

```ts
function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;
  const rows = grid.length, cols = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let count = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== '1') continue;
      count++;
      const queue: Array<[number, number]> = [[r, c]];
      grid[r][c] = '0';                        // mark on ENQUEUE, not on dequeue — avoids duplicates
      while (queue.length) {
        const [cr, cc] = queue.shift()!;       // note: shift() is O(n); use an index pointer for big grids
        for (const [dr, dc] of dirs) {
          const nr = cr + dr, nc = cc + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
          if (grid[nr][nc] !== '1') continue;
          grid[nr][nc] = '0';
          queue.push([nr, nc]);
        }
      }
    }
  }
  return count;
}
```

**Complexity:** O(rows × cols) time; O(min(rows, cols)) space for the BFS queue in the worst case.
**Edge cases:** empty grid; all water; all land (one island); a single cell.
**Note to make:** mutating the input is a choice — if you can't, use a separate `visited` set. **Ask.**
**Follow-up:** _"Shortest path between two cells"_ — BFS gives it because BFS explores in order of distance; track the level count.

</details>

---

**P9 🟠 Topological sort — course schedule / build order**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** Kahn's algorithm — build an adjacency list and in-degree counts, start with all zero-in-degree nodes, and repeatedly remove one and decrement its neighbours. **If you can't place every node, there's a cycle.** That cycle detection is usually the actual question.

```ts
function findOrder(numCourses: number, prerequisites: Array<[number, number]>): number[] {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  const indeg = new Array<number>(numCourses).fill(0);
  for (const [course, prereq] of prerequisites) { adj[prereq].push(course); indeg[course]++; }

  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) queue.push(i);

  const order: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    order.push(node);
    for (const next of adj[node]) if (--indeg[next] === 0) queue.push(next);
  }
  return order.length === numCourses ? order : [];   // short → cycle
}
```

**Complexity:** O(V + E) time and space.
**Edge cases:** no prerequisites (any order); a self-loop (immediate cycle); disconnected components (handled — all zero-in-degree nodes seed the queue).
**Real-world hook:** this is dependency resolution — CloudFormation resolving resource dependencies, or a build system deciding task order. Saying that makes it concrete.

</details>

---

**P10 🟠 Simple DP — house robber / climbing stairs**

<details>
<summary>Approach, code, complexity</summary>

**Approach:** at each house, the choice is rob-it-and-skip-the-previous, or skip-it. `best[i] = max(best[i-1], best[i-2] + nums[i])`. Because only the last two values are ever needed, collapse the table to two variables — O(1) space.

```ts
function rob(nums: number[]): number {
  let prev2 = 0;   // best up to i-2
  let prev1 = 0;   // best up to i-1
  for (const n of nums) {
    const cur = Math.max(prev1, prev2 + n);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
```

**Complexity:** O(n) time, **O(1) space**.
**Edge cases:** empty array (0); one house; all negatives (if allowed, the recurrence needs care — **ask** whether values can be negative).
**How to present DP:** say the recurrence first, _then_ say "and since it only looks back two steps, I don't need the table". Interviewers want the recurrence; the space optimisation is the bonus.
**Follow-up:** _"Houses in a circle"_ — run it twice: excluding the first house, and excluding the last; take the max.

</details>

---

### 11.3 Eight practical Node/TS utilities

> **These are more likely than the DSA problems in a senior backend round**, because they're the code you'd actually write. Each is a plausible "implement this on a shared screen" task.

---

**U1 🔴 Promise pool / concurrency limiter** — _the single most useful one; it's the fix for §6.3's unbounded `Promise.all`._

```ts
export async function mapWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  if (limit < 1) throw new RangeError('limit must be >= 1');
  const results = new Array<R>(items.length);
  let next = 0;

  // `limit` workers pulling from a shared cursor. No queue object needed.
  const worker = async (): Promise<void> => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await fn(items[i], i);
    }
  };

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;   // order preserved: indexed by position, not by completion
}
```

**Test:**

```ts
it('never exceeds the concurrency limit and preserves order', async () => {
  let active = 0, peak = 0;
  const out = await mapWithConcurrency([1,2,3,4,5,6,7,8], 3, async (n) => {
    active++; peak = Math.max(peak, active);
    await new Promise(r => setTimeout(r, 10));
    active--;
    return n * 2;
  });
  expect(peak).toBeLessThanOrEqual(3);
  expect(out).toEqual([2,4,6,8,10,12,14,16]);
});
```

**Talk about:** order preservation (index into a pre-sized array), what happens on rejection (this version rejects the whole thing — mention an `allSettled` variant), and why this matters in Lambda (10,000 concurrent DynamoDB writes will throttle; 25 at a time won't).

---

**U2 🔴 Retry with exponential backoff + full jitter** — _§4.14 Q105 in code._

```ts
export interface RetryOptions {
  attempts?: number; baseMs?: number; capMs?: number;
  isRetryable?: (err: unknown) => boolean;
  signal?: AbortSignal;
  onRetry?: (err: unknown, attempt: number, delayMs: number) => void;
}

export async function retry<T>(fn: () => Promise<T>, opts: RetryOptions = {}): Promise<T> {
  const { attempts = 4, baseMs = 100, capMs = 10_000, signal, onRetry } = opts;
  const isRetryable = opts.isRetryable ?? defaultRetryable;
  let lastErr: unknown;

  for (let attempt = 0; attempt < attempts; attempt++) {
    signal?.throwIfAborted();
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      // Don't burn attempts on errors that will fail identically every time.
      if (!isRetryable(err) || attempt === attempts - 1) throw err;
      // FULL JITTER: random(0, min(cap, base * 2^attempt)) — AWS Builders' Library.
      const ceiling = Math.min(capMs, baseMs * 2 ** attempt);
      const delay = Math.random() * ceiling;
      onRetry?.(err, attempt + 1, delay);
      await sleep(delay, signal);
    }
  }
  throw lastErr;
}

function defaultRetryable(err: unknown): boolean {
  const e = err as { $metadata?: { httpStatusCode?: number }; name?: string; code?: string };
  const status = e.$metadata?.httpStatusCode;
  if (status && (status === 429 || status >= 500)) return true;
  return ['ThrottlingException', 'ProvisionedThroughputExceededException',
          'ETIMEDOUT', 'ECONNRESET', 'EAI_AGAIN'].includes(e.name ?? e.code ?? '');
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(t); reject(signal.reason); }, { once: true });
  });
}
```

**Talk about:** why jitter (synchronised retry waves), why `isRetryable` (a 400 will never succeed), the abort path, and **not stacking retries** at every layer.

---

**U3 🔴 Token-bucket rate limiter** — _§5.6 A in code._

```ts
export class TokenBucket {
  private tokens: number;
  private lastRefill = Date.now();

  constructor(private readonly capacity: number, private readonly refillPerSec: number) {
    this.tokens = capacity;
  }

  /** Lazy refill: compute tokens from elapsed time rather than running a timer. */
  private refill(): void {
    const now = Date.now();
    const elapsedSec = (now - this.lastRefill) / 1000;
    if (elapsedSec <= 0) return;
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.refillPerSec);
    this.lastRefill = now;
  }

  tryRemove(count = 1): boolean {
    this.refill();
    if (this.tokens >= count) { this.tokens -= count; return true; }
    return false;
  }

  /** Seconds until `count` tokens are available — the value for a Retry-After header. */
  retryAfterSec(count = 1): number {
    this.refill();
    if (this.tokens >= count) return 0;
    return (count - this.tokens) / this.refillPerSec;
  }
}
```

**Talk about:** lazy refill (no timers, so it works in Lambda where timers freeze); burst capacity vs sustained rate; and that **distributed** rate limiting needs this state in Redis with an atomic Lua script — an in-process bucket limits per instance, so N instances allow N× the rate.

---

**U4 🟠 LRU cache with TTL**

```ts
interface Entry<V> { value: V; expiresAt: number }

export class LruTtlCache<K, V> {
  // JS Map preserves insertion order — re-inserting moves a key to the end (most recent).
  private map = new Map<K, Entry<V>>();

  constructor(private readonly maxSize: number, private readonly ttlMs: number) {}

  get(key: K): V | undefined {
    const e = this.map.get(key);
    if (!e) return undefined;
    if (Date.now() > e.expiresAt) { this.map.delete(key); return undefined; }
    this.map.delete(key); this.map.set(key, e);   // mark as most-recently-used
    return e.value;
  }

  set(key: K, value: V): void {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.maxSize) {
      const oldest = this.map.keys().next().value as K;   // first key = least recently used
      this.map.delete(oldest);
    }
    this.map.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  get size(): number { return this.map.size; }
}
```

**Talk about:** why `Map` gives you LRU for free (insertion order + O(1) delete/set); lazy expiry vs a sweeper (lazy leaks memory for never-read keys — mention it); and where this is used in Lambda (caching a JWKS or a secret at module scope with a TTL, §4.1 Q5).

---

**U5 🟠 Debounce and throttle** — _know the difference cold; it's a favourite._

```ts
/** DEBOUNCE: run once, T ms after activity STOPS. Search-as-you-type. */
export function debounce<A extends unknown[]>(fn: (...a: A) => void, waitMs: number) {
  let t: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: A) => {
    if (t) clearTimeout(t);
    t = setTimeout(() => { t = undefined; fn(...args); }, waitMs);
  };
  debounced.cancel = () => { if (t) clearTimeout(t); t = undefined; };
  return debounced;
}

/** THROTTLE: run at most once per T ms, regardless of call rate. Scroll, resize, progress. */
export function throttle<A extends unknown[]>(fn: (...a: A) => void, intervalMs: number) {
  let last = 0;
  let pending: A | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (...args: A) => {
    const now = Date.now();
    const remaining = intervalMs - (now - last);
    if (remaining <= 0) { last = now; fn(...args); return; }
    // Trailing edge: don't drop the LAST call — that's usually the one that matters.
    pending = args;
    if (!timer) {
      timer = setTimeout(() => {
        last = Date.now(); timer = undefined;
        if (pending) { fn(...pending); pending = undefined; }
      }, remaining);
    }
  };
}
```

**The one-liner:** _"Debounce waits for quiet; throttle enforces a maximum rate."_

---

**U6 🟠 Typed EventEmitter**

```ts
type Handler<T> = (payload: T) => void;

export class TypedEmitter<Events extends Record<string, unknown>> {
  private handlers: { [K in keyof Events]?: Set<Handler<Events[K]>> } = {};

  on<K extends keyof Events>(event: K, fn: Handler<Events[K]>): () => void {
    (this.handlers[event] ??= new Set()).add(fn);
    return () => this.off(event, fn);           // return an unsubscribe — prevents listener leaks
  }
  off<K extends keyof Events>(event: K, fn: Handler<Events[K]>): void {
    this.handlers[event]?.delete(fn);
  }
  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    // Copy before iterating: a handler that unsubscribes during emit would mutate the set.
    for (const fn of [...(this.handlers[event] ?? [])]) {
      try { fn(payload); } catch (err) { console.error('handler failed', { event, err }); }
    }
  }
}

// Usage: the event name AND its payload type are both checked.
const bus = new TypedEmitter<{
  'machine.fault': { machineId: string; code: string };
  'machine.online': { machineId: string };
}>();
bus.on('machine.fault', p => console.log(p.code));     // p is typed
// bus.emit('machine.fault', { machineId: 'm1' });     // ✗ compile error: missing `code`
```

**Talk about:** returning an unsubscribe function (the #1 listener-leak fix, §6.5), isolating handler errors so one bad listener doesn't break the rest, and copying the set before iteration.

---

**U7 🟠 `Promise.all` / `allSettled` polyfills** — _tests whether you understand promises, not whether you've memorised the spec._

```ts
export function promiseAll<T>(promises: Array<T | PromiseLike<T>>): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const results = new Array<T>(promises.length);
    let remaining = promises.length;
    if (remaining === 0) return resolve([]);     // the edge case people forget

    promises.forEach((p, i) => {
      // Promise.resolve() normalises non-promises and thenables.
      Promise.resolve(p).then(
        (v) => { results[i] = v; if (--remaining === 0) resolve(results); },
        reject,                                   // first rejection wins; later ones are ignored
      );
    });
  });
}

export function promiseAllSettled<T>(
  promises: Array<T | PromiseLike<T>>,
): Promise<Array<{ status: 'fulfilled'; value: T } | { status: 'rejected'; reason: unknown }>> {
  return promiseAll(promises.map(p =>
    Promise.resolve(p).then(
      (value) => ({ status: 'fulfilled' as const, value }),
      (reason) => ({ status: 'rejected' as const, reason }),
    ),
  ));
}
```

**Talk about:** the empty-array case; why results are indexed rather than pushed (completion order ≠ input order); and that `allSettled` is just `all` over promises that can't reject — an elegant answer worth stating.

---

**U8 🔴 Async memoize with in-flight deduplication** — _this one impresses; it's the cache-stampede fix._

```ts
export function memoizeAsync<A extends unknown[], R>(
  fn: (...args: A) => Promise<R>,
  opts: { keyFn?: (...args: A) => string; ttlMs?: number } = {},
) {
  const keyFn = opts.keyFn ?? ((...a: A) => JSON.stringify(a));
  const ttlMs = opts.ttlMs ?? 60_000;
  const settled = new Map<string, { value: R; expiresAt: number }>();
  const inFlight = new Map<string, Promise<R>>();

  return async (...args: A): Promise<R> => {
    const key = keyFn(...args);

    const hit = settled.get(key);
    if (hit && Date.now() < hit.expiresAt) return hit.value;

    // THE POINT: 100 concurrent callers for a cold key share ONE underlying call.
    const existing = inFlight.get(key);
    if (existing) return existing;

    const p = fn(...args)
      .then((value) => { settled.set(key, { value, expiresAt: Date.now() + ttlMs }); return value; })
      .finally(() => { inFlight.delete(key); });   // never cache a rejection

    inFlight.set(key, p);
    return p;
  };
}
```

**Test:**

```ts
it('deduplicates concurrent calls for the same key', async () => {
  let calls = 0;
  const load = memoizeAsync(async (id: string) => { calls++; await sleep(20); return `v-${id}`; });
  const out = await Promise.all([load('a'), load('a'), load('a'), load('b')]);
  expect(calls).toBe(2);                 // one per distinct key, not one per call
  expect(out).toEqual(['v-a','v-a','v-a','v-b']);
});
```

**Talk about:** why failures must not be cached (`finally`, not `then`); that this is stampede protection **within one process**, and the distributed version needs a Redis lock (§4.7 Q65); and the real use case — fetching a secret or a config value from 200 concurrent handlers.

### 11.4 The 45-minute live API task

> **The brief:** a telemetry-readings ingestion and query API. Express or Fastify, zod validation, an idempotency key, cursor pagination, a DynamoDB repository behind an interface, Jest + supertest tests.
>
> **Do it cold with a timer before reading the solution.**

**Plan your 45 minutes out loud at the start — interviewers love this:** 5 min types and interfaces, 10 min repository, 15 min routes and validation, 10 min tests, 5 min talking about what's missing.

```ts
// ── domain.ts ─────────────────────────────────────────────────────────────
import { z } from 'zod';

export const ReadingInput = z.object({
  machineId: z.string().min(1).max(64),
  occurredAt: z.string().datetime(),
  fuelPct: z.number().min(0).max(100),
  engineHours: z.number().nonnegative(),
  faultCodes: z.array(z.string()).max(50).default([]),
});
export type ReadingInput = z.infer<typeof ReadingInput>;
export type Reading = ReadingInput & { id: string; receivedAt: string };

export const ListQuery = z.object({
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(25),   // capped SERVER-side
  cursor: z.string().optional(),
});

export interface Page<T> { items: T[]; cursor?: string }

// The interface is the point: routes never know it's DynamoDB.
export interface ReadingRepository {
  put(reading: Reading): Promise<void>;
  listByMachine(machineId: string, q: z.infer<typeof ListQuery>): Promise<Page<Reading>>;
}
export interface IdempotencyStore {
  /** true if this caller is the first to claim the key. */
  claim(key: string, bodyHash: string): Promise<{ first: boolean; stored?: unknown; conflict?: boolean }>;
  complete(key: string, response: unknown): Promise<void>;
}
```

```ts
// ── dynamo-repository.ts ──────────────────────────────────────────────────
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import type { Reading, ReadingRepository, Page } from './domain';

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export class DynamoReadingRepository implements ReadingRepository {
  constructor(private readonly table = process.env.TABLE_NAME!) {}

  async put(r: Reading): Promise<void> {
    await ddb.send(new PutCommand({
      TableName: this.table,
      Item: { pk: `MACHINE#${r.machineId}`, sk: `READING#${r.occurredAt}#${r.id}`, ...r },
      // Idempotent at the data layer too — belt and braces with the key store.
      ConditionExpression: 'attribute_not_exists(pk) AND attribute_not_exists(sk)',
    })).catch((e: { name?: string }) => {
      if (e.name !== 'ConditionalCheckFailedException') throw e;   // duplicate = success
    });
  }

  async listByMachine(machineId: string, q: { from?: string; to?: string; limit: number; cursor?: string }): Promise<Page<Reading>> {
    const res = await ddb.send(new QueryCommand({
      TableName: this.table,
      KeyConditionExpression: q.from || q.to
        ? 'pk = :pk AND sk BETWEEN :from AND :to'
        : 'pk = :pk',
      ExpressionAttributeValues: {
        ':pk': `MACHINE#${machineId}`,
        ...(q.from || q.to ? { ':from': `READING#${q.from ?? '0000'}`, ':to': `READING#${q.to ?? '9999'}` } : {}),
      },
      ScanIndexForward: false,
      Limit: q.limit,
      ExclusiveStartKey: decodeCursor(q.cursor),
    }));
    return { items: (res.Items ?? []) as Reading[], cursor: encodeCursor(res.LastEvaluatedKey) };
  }
}

const encodeCursor = (k?: Record<string, unknown>) =>
  k ? Buffer.from(JSON.stringify(k)).toString('base64url') : undefined;
const decodeCursor = (c?: string) =>
  c ? JSON.parse(Buffer.from(c, 'base64url').toString()) : undefined;
```

```ts
// ── app.ts ────────────────────────────────────────────────────────────────
import express, { type Request, type Response, type NextFunction } from 'express';
import { randomUUID, createHash } from 'node:crypto';
import { ReadingInput, ListQuery, type ReadingRepository, type IdempotencyStore } from './domain';

export function createApp(repo: ReadingRepository, idem: IdempotencyStore) {
  const app = express();
  app.use(express.json({ limit: '256kb' }));
  app.use((req, _res, next) => { (req as any).correlationId =
    req.header('x-correlation-id') ?? randomUUID(); next(); });

  app.post('/v1/readings', async (req, res, next) => {
    try {
      const parsed = ReadingInput.safeParse(req.body);
      if (!parsed.success) {
        // RFC 9457 problem details, not a bespoke error envelope.
        return res.status(422).type('application/problem+json').json({
          type: 'https://errors.example.com/validation',
          title: 'Validation failed', status: 422,
          errors: parsed.error.issues,
        });
      }

      const key = req.header('idempotency-key');
      const bodyHash = createHash('sha256').update(JSON.stringify(parsed.data)).digest('hex');

      if (key) {
        const claim = await idem.claim(key, bodyHash);
        if (claim.conflict) {
          return res.status(422).json({ title: 'Idempotency-Key reused with a different body', status: 422 });
        }
        if (!claim.first) return res.status(201).json(claim.stored);   // replay the stored response
      }

      const reading = { ...parsed.data, id: randomUUID(), receivedAt: new Date().toISOString() };
      await repo.put(reading);
      if (key) await idem.complete(key, reading);

      res.status(201).location(`/v1/machines/${reading.machineId}/readings`).json(reading);
    } catch (err) { next(err); }
  });

  app.get('/v1/machines/:machineId/readings', async (req, res, next) => {
    try {
      const q = ListQuery.safeParse(req.query);
      if (!q.success) return res.status(422).json({ title: 'Invalid query', errors: q.error.issues });
      const page = await repo.listByMachine(req.params.machineId, q.data);
      res.json(page);
    } catch (err) { next(err); }
  });

  // Error handler LAST, and it must have four arguments or Express won't recognise it.
  app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
    console.error(JSON.stringify({ msg: 'unhandled', correlationId: (req as any).correlationId, err: err.message }));
    res.status(500).json({ title: 'Internal Server Error', status: 500 });
  });

  return app;
}
```

```ts
// ── app.test.ts ───────────────────────────────────────────────────────────
import request from 'supertest';
import { createApp } from './app';

// An in-memory fake — this is why the repository is an interface.
const makeFakes = () => {
  const items: any[] = [];
  const keys = new Map<string, { hash: string; stored?: unknown }>();
  return {
    repo: {
      put: async (r: any) => { items.push(r); },
      listByMachine: async (id: string, q: any) => ({ items: items.filter(i => i.machineId === id).slice(0, q.limit) }),
    },
    idem: {
      claim: async (key: string, hash: string) => {
        const e = keys.get(key);
        if (!e) { keys.set(key, { hash }); return { first: true }; }
        if (e.hash !== hash) return { first: false, conflict: true };
        return { first: false, stored: e.stored };
      },
      complete: async (key: string, response: unknown) => { keys.get(key)!.stored = response; },
    },
    items,
  };
};

const valid = { machineId: 'm1', occurredAt: '2026-09-19T10:00:00.000Z', fuelPct: 62, engineHours: 1200 };

it('creates a reading', async () => {
  const f = makeFakes();
  const res = await request(createApp(f.repo as any, f.idem as any)).post('/v1/readings').send(valid);
  expect(res.status).toBe(201);
  expect(res.body.id).toBeDefined();
});

it('rejects an out-of-range fuel percentage with 422', async () => {
  const f = makeFakes();
  const res = await request(createApp(f.repo as any, f.idem as any))
    .post('/v1/readings').send({ ...valid, fuelPct: 140 });
  expect(res.status).toBe(422);
});

it('is idempotent: the same key writes once and replays the response', async () => {
  const f = makeFakes();
  const app = createApp(f.repo as any, f.idem as any);
  const a = await request(app).post('/v1/readings').set('Idempotency-Key', 'k1').send(valid);
  const b = await request(app).post('/v1/readings').set('Idempotency-Key', 'k1').send(valid);
  expect(f.items).toHaveLength(1);
  expect(b.body.id).toBe(a.body.id);
});

it('returns 422 when a key is reused with a different body', async () => {
  const f = makeFakes();
  const app = createApp(f.repo as any, f.idem as any);
  await request(app).post('/v1/readings').set('Idempotency-Key', 'k2').send(valid);
  const res = await request(app).post('/v1/readings').set('Idempotency-Key', 'k2').send({ ...valid, fuelPct: 10 });
  expect(res.status).toBe(422);
});
```

**What interviewers look for in this task — in priority order:**

| Signal | Why it matters |
|---|---|
| **Validation at the boundary** with a schema, and a 422 not a 500 | Shows you don't trust input |
| **Repository behind an interface** | Testability and a clean seam; it's why the tests need no AWS at all |
| **Cursor pagination with a server-side cap** | Shows production thinking, not tutorial thinking |
| **Idempotency handled correctly** — claim before work, replay stored response, reject key reuse | This is the senior differentiator in this task |
| **Error handler registered last, 4 arguments** | Express-specific knowledge that only comes from use |
| **Correlation ID** | Observability instinct |
| **Tests that test behaviour**, including the failure paths | Anyone can test the happy path |
| **Saying what's missing** | See below — this is worth as much as the code |

**"What I'd add with more time"** — say this at the end:

1. **Auth** — a JWT authorizer and tenant scoping on every query (§5.5).
2. **Rate limiting** per machine and per tenant.
3. **A TTL** on readings plus S3 archival (§5.2).
4. **Structured logging** with the correlation ID on every line, and EMF metrics.
5. **Graceful shutdown** and a `/health` + `/ready` split (§6.5).
6. **Integration tests** against LocalStack, because the unit tests prove nothing about IAM or the key schema.
7. **OpenAPI** generated from the zod schemas, so the docs can't drift.

---

<!-- nav:start -->

---

[← Previous](./18-databases-to-docker-kubernetes.md) · [Folder index](./README.md) · [Next →](./20-behavioral-star.md)

<!-- nav:end -->
