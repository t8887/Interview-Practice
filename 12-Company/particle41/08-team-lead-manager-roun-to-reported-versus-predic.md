---
title: Team lead / manager round to Reported versus predicted question bank
description: 'Part 8 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: Team lead / manager round; HR round; Questions you should ask; Mock…'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 8/9
---

# Team lead / manager round to Reported versus predicted question bank

## 34. Team lead / manager round

🟢 A lead or team-lead conversation appears in two independent reports. Treat it as a real gate.

**The register to hit:** you are ~6 years in, interviewing for a senior individual-contributor role at a consultancy that staffs senior people onto client teams. They are checking that you can be put in front of a client, make a decision without supervision, and not need managing.

| Topic | The answer, compressed |
|---|---|
| **Architecture decisions** | Have one you owned end to end, and be able to name what you rejected and why. Nested stacks (§30.1) or the EY agentic re-architecture |
| **Ownership** | The 500-resource-limit story — you found it before it became an outage |
| **Mentoring** | The Vkonnect junior. Emphasise leaving a document behind, not just pairing |
| **Code review** | §26.1 — the six-step order, ranked by severity, delivered constructively. "I block on security and correctness; everything else is a comment, not a gate" |
| **Production incidents** | The Vkonnect evening-peak incident. **Mitigate before diagnosing**, communicate on a cadence, blameless postmortem, fix the detection gap not just the bug |
| **Deadlines** | The UTEC three-week OpenSearch demo: daily milestones, critical path first, explicitly deprioritised autocomplete and facets, core shipped day 12, facets day 18, three days for testing |
| **Technical debt** | "I argue for debt in the currency the business uses — risk and speed. 'This will slow every future change in this module by roughly a day' beats 'this is ugly.' And I fix debt in the path of work I am already doing rather than asking for a refactor sprint, which almost never gets approved" |
| **Refactoring** | Behaviour-preserving, tests first so you can prove it, and in small merged increments rather than a long-lived branch |
| **Requirement changes** | Expected, not a grievance. Re-estimate visibly and in writing, name what moves out, let the client choose. In services, a silent slip becomes an escalation |
| **Disagreement** | The EY spike-with-numbers story. Concede a real drawback of your own proposal — that is what makes it persuasive |
| **Agile** | Sprint planning with estimates from the team rather than for them, explicit spike tickets for unknowns, standups as blockers rather than status theatre, and retros that produce one change rather than ten |
| **Learning new tech** | Your real method: official docs, then build something small that is not a tutorial, then read the source of a library using it, then write it down. The Agentic AI work is the worked example |
| **Working with clients** | UTEC demos, defending estimates, closing VAPT findings with the client's security team. **This is your strongest fit signal for a consultancy** |
| **Remote work** | Written communication as the default, over-communicate status, overlap hours agreed explicitly. **Ask what their overlap expectation is** — a US-headquartered client base makes this a real question |
| **Ambiguous requirements** | "I write down what I think was asked, including what I have assumed, and send it back before building. Assumptions in writing get corrected; assumptions in your head get discovered at the demo" |

**The question most likely to catch you out 🟠:** _"You're joining a client team as an embedded engineer. Their code is a mess and their architecture is wrong. What do you do in week one?"_

> "Nothing structural. In week one I would ship something small and useful and learn why the code is the way it is — most 'wrong' architecture is a reasonable decision under constraints I cannot see yet, and an engineer who arrives and starts rewriting burns the credibility they need to change anything. I would keep a private list of what I would change and why. Then once I have shipped a few things and earned some trust, I would raise the two items with the highest cost-to-risk ratio, with evidence, and offer to do them inside work already planned rather than asking for permission to refactor. Being right in week one and ignored is worse than being right in month two and heard."

That answer is specifically calibrated to an embedded-consultancy model, which is what Particle41 sells.

- [ ] One prepared answer per row
- [ ] The week-one embedded-engineer question
- [ ] Technical debt framed in business currency
- [ ] Ready to **ask** about their overlap hours and client model

---

## 35. HR round

🟢 Reported: the HR screen covers background, interests and **salary expectations**, and one report has salary discussed again at the end. Be ready at both ends.

| Question | Your answer |
|---|---|
| **Tell me about yourself** | §32, 30-second version |
| **Why Particle41?** | §6.3. Lead with the embedded-team model matching how you have worked, then the stack, then the AI-delivery angle |
| **Why are you looking?** | ⚠️ **Sensitive — use your prepared script.** Per your notes, the EY Risk.ai division restructured and your team was affected; it was not performance-related. Keep it to two sentences, no negativity, then pivot forward to what you have been building since. Full script: [10-Interview-Prep/01-stories-behavioral.md](../../10-Interview-Prep/01-stories-behavioral.md) |
| **Current compensation** | Do not volunteer it. "I'd rather anchor on the role — my expectation is [X]. Happy to share current comp during documentation." If pressed, **state it honestly** — background verification and payslips will confirm it, and an inflated number is fatal — then immediately re-anchor on scope and market |
| **Expected compensation** | ⚠️ **Decide your number before the screen.** Your most recent anchor in this repo is **[figure kept offline]PA** (coforge, lead-scope). Particle41 is a mid-size consultancy rather than a large services firm, and this is a senior individual-contributor role, so calibrate deliberately. Script: _"Based on ~6 years across Node, React and AWS, with serverless architecture and security remediation ownership, I'm targeting ₹[X] LPA. I'm open to discussing the overall package."_ Full negotiation material: [tcs-L2-hr §9](../tcs-l2-hr/README.md) |
| **Notice period** | **Immediate joiner** — a genuine advantage for a consultancy staffing a client engagement. Say it early and unprompted; it is a differentiator, not a footnote |
| **Location** | Pune. They have a real Pune office and most India roles are listed remote, so this is a fit rather than a problem |
| **Remote or hybrid?** | Ask rather than assume — the current posting says India Remote, but a hybrid Pune role has also appeared on their board. **Also ask about working-hours overlap**, since the client base is US-centred |
| **Why should we hire you?** | "Three things. The stack is what I already do — Node, TypeScript, React, AWS, and both SQL and NoSQL, which your title asks for specifically. I've worked embedded with clients, which is your delivery model, including running demos and closing a security audit with a client's team. And I've built the evaluation and audit layer for a production agentic AI system, which is the hard half of the AI-augmented delivery you're selling" |
| **Strengths** | Backend depth with genuine architecture ownership; the security mindset from VAPT; and that you close the loop — you measure whether the thing you shipped actually worked |
| **Weakness** | Give a real one with the correction attached. The Olay under-estimate is ideal: you owned it, re-estimated with evidence, and now time-box a spike before committing a number on unknown integrations. **Do not use a fake weakness** — a lead round will see through it |
| **Career goal** | "Staying technical. Senior engineer to tech lead or architect on the individual-contributor track — deeper architecture ownership and mentoring, not people management" |
| **Competing offers** | Be honest without bluffing. "I have other conversations in progress; I'm not going to use them as leverage. If timelines matter on your side, tell me and I'll be transparent about mine." Bluffing an offer that does not exist is the one thing that can end a process outright |

- [ ] **Salary number decided and rehearsed** ⚠️
- [ ] Layoff script, two sentences, no negativity
- [ ] Immediate availability mentioned early
- [ ] A real weakness with a real correction
- [ ] Questions ready about hours and client model

---

## 36. Questions you should ask

Ask two or three per round. Nothing here is answerable from their homepage, which is the whole test.

### For the technical interviewer

- Which client engagement would this role sit on, and what is that team's actual stack? (**The most valuable question you can ask here** — a consultancy's "stack" varies per client, which is the lesson the [Kaiser file §0](../kaiser-permanente/README.md) had to learn.)
- Is the JavaScript work mostly greenfield builds or modernising existing systems? The posting mentions application modernisation and those are quite different jobs.
- How much of the role is backend versus frontend in practice? The title says full stack and database, and I want to know where the weight really sits.
- Where does GraphQL actually appear in your work, versus REST?
- What does your testing setup look like on a typical engagement — is there a standard, or does it follow the client?

### For the team lead

- How do you onboard someone onto a client codebase you did not write? What does week one look like?
- What is the review bar? Who approves, and what blocks a merge?
- What is the on-call situation, and who owns production for client work?
- What is the hardest technical problem your team has hit in the last six months?
- When an engineer disagrees with a client's architectural decision, how does that conversation actually go?

### For the engineering manager

- Your site describes an "Agentic Software Factory" — what does that mean concretely for an engineer day to day? Which parts of delivery are actually agent-driven now, and what is the review process before anything reaches a client?
- How do you keep quality consistent across engagements when engineers rotate between clients?
- What does progression look like on the individual-contributor track, and what distinguishes the level above this one?
- How is utilisation handled — is there time for internal work, or is everything billable?
- What does a successful first ninety days look like in this role?

### For HR

- Remote or hybrid for this role, and what working-hours overlap is expected with US clients?
- How long is a typical client engagement, and how are people moved between them?
- What are the remaining stages and the expected timeline? (🟢 Reported processes range from about 3 to 12 days, so it is a fair question.)
- What is the split between fixed and variable compensation?

**Have three ready at all times, and prefer one that follows from something they just said.** Reading a list aloud is worse than asking one good spontaneous question.

---

## 37. Mock 1 — the assessment

**Rules: 75 minutes, timer running, no reference material, no AI, no autocomplete.** Write answers down before expanding anything. Score at the end.

### Section A — JavaScript output (5 questions, 5 min)

**A1**

```js
console.log(typeof null, typeof undefined, typeof NaN, typeof []);
```

<details>
<summary>Answer</summary>

`object undefined number object` — `typeof null` is the famous historical bug; `NaN` is a number; arrays are objects. Use `Array.isArray()`.</details>

**A2**

```js
const o = { a: 1 };
const arr = [o, o];
arr[0].a = 2;
console.log(arr[1].a, JSON.stringify(arr));
```

<details>
<summary>Answer</summary>

`2 [{"a":2},{"a":2}]` — both entries are the same reference.</details>

**A3**

```js
setTimeout(() => console.log('t'), 0);
Promise.resolve().then(() => console.log('p1')).then(() => console.log('p2'));
queueMicrotask(() => console.log('q'));
console.log('s');
```

<details>
<summary>Answer</summary>

`s p1 q p2 t` — sync first. Then the microtask queue drains **in order**: `p1` was queued before `q`, and `p2` is only queued once `p1` resolves, so it lands after `q`. The timer is last.</details>

**A4**

```js
function f() { return this; }
const g = f.bind({ x: 1 }).bind({ x: 2 });
console.log(g().x);
```

<details>
<summary>Answer</summary>

`1` — **a bound function cannot be rebound.** The second `bind` wraps the first, whose `this` is already fixed.</details>

**A5**

```js
const a = [1, 2, 3];
const b = a;
a.length = 0;
console.log(b, a === b);
```

<details>
<summary>Answer</summary>

`[] true` — setting `length = 0` truncates in place, and `b` is the same array.</details>

### Section B — JavaScript coding (3 questions, 25 min)

**B1 (5 min)** Write `groupBy(arr, keyFn)` returning an object of arrays.
<details>
<summary>Solution</summary>

```js
const groupBy = (arr, keyFn) =>
  arr.reduce((acc, item) => {
    const k = keyFn(item);
    (acc[k] ??= []).push(item);
    return acc;
  }, Object.create(null));   // null prototype — a key named "constructor" cannot collide
```

Mention `Object.groupBy` exists in modern runtimes.

</details>

**B2 (8 min)** Write `debounce(fn, wait)` with a working `cancel()`.
<details>
<summary>Solution</summary>

§17 P13, plus `wrapped.cancel = () => { clearTimeout(timer); timer = null; }`. Traps: `this` forwarding, argument forwarding, `clearTimeout` on every call.</details>

**B3 (12 min)** Given an array of orders `{id, customerId, total, status}`, return the top 3 customers by total value of `paid` orders, each with their order count. Sort by total descending, breaking ties by customer id ascending.
<details>
<summary>Solution</summary>

```js
const topCustomers = (orders, n = 3) => {
  const totals = new Map();
  for (const o of orders) {
    if (o.status !== 'paid') continue;
    const cur = totals.get(o.customerId) ?? { customerId: o.customerId, total: 0, count: 0 };
    cur.total += o.total;
    cur.count += 1;
    totals.set(o.customerId, cur);
  }
  return [...totals.values()]
    .sort((a, b) => b.total - a.total || String(a.customerId).localeCompare(String(b.customerId)))
    .slice(0, n);
};
```

**Marked on:** filtering before aggregating, the explicit tie-break (which the question asked for and most candidates skip), and O(n log k) rather than sorting inside a loop. Edge cases: empty input, no paid orders, fewer than three customers, floating-point totals on money.

</details>

### Section C — Node.js (2 questions, 10 min)

**C1** An endpoint takes 4 seconds and blocks every other request while it runs. Name three possible causes and the fix for each.
<details>
<summary>Answer</summary>

Any three from §12.3, with the fix: a synchronous filesystem or crypto call → the async form; a CPU-heavy loop or huge `JSON.parse` → worker thread or a queued job; catastrophic regex backtracking → rewrite and bound the input. The key phrase is **event-loop blocking**, and the diagnostic is **event-loop lag high while CPU may be low**.</details>

**C2** What is wrong with this, and what happens in production?

```js
app.get('/users', async (req, res) => {
  const users = await User.find({});
  res.json(users);
});
```

<details>
<summary>Answer</summary>

No pagination — the whole collection is loaded into memory and serialised, so memory scales with the table and the event loop blocks during serialisation. No error handling, so a database failure produces an unhandled rejection and a hanging request in Express 4. No field projection, so password hashes and internal fields may be returned. No limit on the response size. Fix: cursor pagination with a hard maximum limit, an explicit projection, and the async wrapper.</details>

### Section D — SQL (2 problems, 15 min)

**D1** Given `employees(id, name, department_id, salary)`, return each department's second-highest salary.
<details>
<summary>Solution</summary>

```sql
SELECT department_id, salary AS second_highest FROM (
  SELECT department_id, salary,
         DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) rk
  FROM employees
) t
WHERE rk = 2;
```

`DENSE_RANK` so ties are treated as one salary level. Departments with only one distinct salary correctly return no row — say that out loud, because the interviewer is checking whether you noticed.

</details>

**D2** `orders(id, customer_id, created_at, total)` has 20 million rows. This is slow — diagnose and fix it.

```sql
SELECT * FROM orders
WHERE YEAR(created_at) = 2026 AND customer_id = 42
ORDER BY created_at DESC LIMIT 20;
```

<details>
<summary>Solution</summary>

Two problems. `YEAR(created_at)` wraps the column in a function, making the predicate **non-sargable**, so no index on `created_at` can be used. And `SELECT *` prevents a covering index and moves unnecessary data.

```sql
SELECT id, customer_id, created_at, total FROM orders
WHERE customer_id = 42
  AND created_at >= '2026-01-01' AND created_at < '2027-01-01'
ORDER BY created_at DESC LIMIT 20;
```

Index: `(customer_id, created_at DESC)` — equality first, then the range and sort column, per ESR. Then confirm with `EXPLAIN ANALYZE`. Bonus: for deep paging, keyset rather than OFFSET.

</details>

### Section E — React (1 task, 12 min)

**E1** Build a component that fetches `/api/items` on mount and renders loading, error with a retry button, empty, and success states.
<details>
<summary>Solution sketch + what is marked</summary>

Use a single status union rather than three booleans; `AbortController` cleanup; a `reload` function for retry; a `key`ed list with stable ids; `!r.ok` throwing so HTTP errors are not treated as success. **The most commonly missed points:** the empty state as distinct from loading, and the cleanup. See §15.2 exercise 6.

</details>

### Section F — Debugging (1 task, 8 min)

**F1** Find every bug.

```js
router.post('/transfer', async (req, res) => {
  const { from, to, amount } = req.body;
  const acct = await db.get(from);
  if (acct.balance > amount) {
    await db.update(from, { balance: acct.balance - amount });
    await db.update(to,   { balance: (await db.get(to)).balance + amount });
    res.json({ ok: true });
  }
});
```

<details>
<summary>Answer</summary>

**Six.** (1) **Race condition** — read-then-write, so concurrent transfers overdraw (§25 B9). (2) **Not atomic** — the first update can succeed and the second fail, destroying money; it needs a transaction. (3) **`>` should be `>=`** — an exact-balance transfer is rejected. (4) **No else branch** — insufficient funds sends no response at all, so the request hangs. (5) **No validation** — `amount` could be negative, which reverses the transfer, or a string, which concatenates. (6) **No authorisation** — nothing checks that the caller owns the `from` account. Also: no idempotency key, so a client retry transfers twice.

Finding the missing `else` and the negative-amount case is what distinguishes a strong answer.

</details>

### Scoring

| Section | Max | Yours |
|---|---|---|
| A — output | 5 | |
| B — coding | 15 | |
| C — Node | 10 | |
| D — SQL | 15 | |
| E — React | 10 | |
| F — debugging | 10 | |
| **Total** | **65** | |

**52+ (80%)** ready · **39–51** revise the weak section then re-sit · **under 39** you have a foundation gap; work §8, §11 and §18 before anything else.

---

## 38. Mock 2 — technical round, 60 minutes

Have someone run this, or self-administer aloud with a timer and a recorder.

**0–5 · Introduction**

1. Tell me about yourself. (§32, 60-second version.)
2. Which project are you proudest of, and what was _your_ part in it?

**5–15 · JavaScript**
3. Explain the event loop. Where do microtasks fit?
4. Predict the output — §37 A3.
5. `Promise.all` versus `allSettled` — when would you choose the second?
6. What is a closure? Give one from your own code.
7. Shallow versus deep copy. What does the JSON round-trip destroy?
8. Arrow functions and `this` — when does that bite you?

**15–25 · Node.js**
9. Is Node single-threaded? (**The trap question. §11.1.**)
10. What uses the libuv thread pool, and what does not?
11. Worker threads versus cluster.
12. How does Express error handling work, and what breaks with async handlers?
13. An API is fine at 100 users and dies at 10,000. Walk me through it. (**§12 — the big one, expect 5+ minutes.**)
14. How would you find a memory leak?

**25–40 · Live coding** ✍️
15. Implement a function that takes an array of async task functions and a concurrency limit, and runs them with at most `limit` in flight, preserving result order. (§17 P15.)
    - Follow-up: what if one rejects?
    - Follow-up: how would you test this? (Fake timers — §24.5.)
16. If time remains: longest substring without repeating characters. (§17 P2.)

**40–50 · React and databases**
17. Why does a component re-render, and how do you stop an unnecessary one?
18. What is a stale closure in `useEffect`? Show two fixes.
19. Second-highest salary in SQL, and the trap in the naive version.
20. Composite index on `(a, b, c)` — which queries can use it?
21. Embed or reference in MongoDB, and how do you decide?
22. Explain the N+1 problem in three different places it appears.

**50–57 · Project**
23. Walk me through the UTEC architecture. Why serverless?
24. What was the hardest bug you have debugged there?
25. What would you change if you rebuilt it? (**§27.1 — the shared IAM role answer.**)

**57–60 · Your questions** — §36, technical-interviewer set.

**Self-assessment:** did you narrate while coding? Ask clarifying questions before writing? State complexity unprompted? Say "I don't know" cleanly where true and offer how you would find out?

---

## 39. Mock 3 — team lead round, 60 minutes

Calibrated to ~6 years. **No fresher questions here** — these are judgement questions, and there is rarely one right answer. What is scored is whether you name trade-offs.

**Architecture (12 min)**

1. Design a multi-channel notification service. (**§28.2 — you have built this. Lead with it.**)
2. Why SNS fan-out into SQS rather than direct invocation? What does that cost you?
3. Same requirements, but on a single EC2 box with no AWS managed services. What changes?
4. Where would this design fall over at 100× volume?

**Performance (8 min)**
5. p95 went from 200 ms to 2 s over three months with no deploys. Where do you look?
6. The database is at 90% CPU. Walk me through it. (§19.)
7. When is caching the wrong answer?

**Production debugging (8 min)**
8. It is 2 a.m., checkout is failing for some users, and you are on call. What do you do in the first ten minutes? (**Mitigate before diagnosing. Communicate on a cadence. §30.3.**)
9. How do you run a postmortem so that it changes something?
10. Tell me about an incident you actually owned.

**API design (7 min)**
11. Design the orders API. Why those verbs and status codes?
12. A client retries a POST after a timeout and gets charged twice. Fix it.
13. Would you use GraphQL here? (**§22 — the honest positioning answer.**)

**Database (7 min)**
14. When would you choose MongoDB over PostgreSQL, and when have you been wrong about that?
15. A table has 20 million rows and a query has gone from 150 ms to 2 s. (§19.)
16. How do you do a zero-downtime schema migration on a live table?

**AWS (6 min)**
17. Make this Node API highly available. What does it cost? (§27.1.)
18. Lambda or containers for this workload, and why?
19. How do you handle secrets and least privilege across many functions?

**Project deep dive (7 min)**
20. Take one architectural decision you made and defend it. Then argue the opposite case.
21. What is the biggest technical mistake you have made, and what changed afterwards?

**Leadership (5 min)**
22. You join a client team and their architecture is wrong. Week one? (**§34 — the calibrated answer.**)
23. How do you handle a junior who keeps ignoring review feedback?
24. A client wants a feature you think is a bad idea. What do you do?
25. How do you argue for paying down technical debt?

**Your questions (3 min)** — §36, team-lead and manager sets.

**The bar:** at this level, "it depends" is a _correct_ opening — provided you immediately say what it depends on. An answer with no trade-off in it reads as inexperience regardless of how confident it sounds.

---

## 40. Live-coding communication framework

🟢 Live coding is reported, and 🟢 roughly four in ten candidates report a poor interview experience, which means **communication is doing a lot of the work here.** How you talk through the problem is being scored alongside the code.

### The eleven steps

1. **Restate the problem** in your own words. Cheap, and it catches a misread before it costs you fifteen minutes.
2. **Ask clarifying questions.** Input size? Types guaranteed? Duplicates? Sorted? Can I mutate the input? What should an empty input return?
3. **State inputs and outputs** explicitly, including the exact return shape.
4. **Name edge cases out loud** before coding: empty, single element, all identical, negatives, very large.
5. **Give the brute force**, with its complexity, and say you are not going to write it. This proves you can see the problem whole.
6. **Give the better approach** and why it is better. Get agreement before typing.
7. **Write the code**, narrating intent rather than syntax. "I'm using a Map for O(1) lookup by id," not "now I write const."
8. **Run an example by hand**, out loud, on the smallest meaningful input.
9. **Test the edge cases** you named in step 4. Actually run them.
10. **State the complexity**, time and space, unprompted.
11. **Refactor or improve** if time remains — and say what you would do with more time if it does not.

### What to say when you are stuck

Silence is the only genuinely wrong answer. Use these:

> "Let me think about this out loud for a moment."
> "The brute force here is O(n²). I think there's a hash-map version — let me work out what I'd store as the key."
> "I'm going to write the working version first and optimise after, if that's alright."
> "I've hit something I'm unsure about. Can I check an assumption with you?"
> "I don't know that off the top of my head. What I'd do is [approach], and I'd verify with [source]."

**That last one is worth more than a bluffed answer.** An interviewer can tell, and a confident wrong answer costs far more than an honest gap.

### A worked conversation

> **Interviewer:** Given an array of integers and a target, return the indices of two numbers that sum to the target.
>
> **You:** "So I'm returning indices, not the values themselves. A couple of questions: can I assume exactly one solution exists, or should I handle none and multiple? Can the same element be used twice? And can the array contain negatives?"
>
> **Interviewer:** One solution, can't reuse the same element, negatives are possible.
>
> **You:** "Good — negatives rule out anything that assumes sortedness or positivity. Edge cases I'd want to handle: an array shorter than two elements, and duplicates like `[3,3]` with target 6, where both indices are valid and distinct.
>
> Brute force is two nested loops checking every pair, O(n²) time and O(1) space. I won't write that unless you want it, because there's a one-pass version. As I walk the array, for each number I know exactly what I need — target minus the current value. So I keep a map from value to index, and for each element I check whether its complement is already in the map. That's O(n) time and O(n) space. The one detail I need to get right is inserting _after_ checking, otherwise an element could match itself when the target is double that value.
>
> Let me write it." _(writes the §17 P1 solution, narrating)_
>
> "Now let me trace it. `[2,7,11,15]`, target 9. i=0, value 2, I need 7, map is empty so no match, store 2 → 0. i=1, value 7, I need 2, that's in the map at index 0, so I return `[0,1]`. Correct.
>
> Edge case `[3,3]`, target 6: i=0 needs 3, not stored yet, store 3 → 0. i=1 needs 3, found at 0, returns `[0,1]`. Correct, and that's the case the insert-after ordering protects.
>
> O(n) time, O(n) space, one pass. If memory were constrained and I could sort, two pointers would be O(1) extra space at O(n log n) time — but sorting destroys the original indices, so I'd have to carry them along, which loses most of the saving. I'd keep the map."

That transcript is the target. Notice: no code was written until the approach was agreed, the trap was named before it could become a bug, and the trade-off was volunteered at the end.

- [ ] Eleven steps memorised
- [ ] Practised narrating on three problems, out loud, recorded ✍️
- [ ] The stuck-phrases feel natural rather than rehearsed

---

## 41. Preparation priority matrix

Adjusted from the default ordering using the evidence in this file. **Three changes, each justified:**

| Priority | Topic | Why this rank |
|---|---|---|
| 🔥🔥🔥🔥🔥 | **JavaScript** | Universal, and your strongest asset. §8, §9 |
| 🔥🔥🔥🔥🔥 | **Node.js** | 🔵 core to the role, and your strongest backend area. §11–§14 |
| 🔥🔥🔥🔥🔥 | **Live coding** | 🟢 reported directly. §17, §40 |
| 🔥🔥🔥🔥🔥 | **SQL / databases** | ⬆️ **raised** — 🔵 _"Database"_ is in the job title. §18, §19 |
| 🔥🔥🔥🔥 | **React** | 🟢 reported in the live round. §15 |
| 🔥🔥🔥🔥 | **HTML/CSS** | ⬆️⬆️ **raised sharply from 🔥🔥** — 🟢 the single most specifically reported item, and ❌ a total repo gap. §16 |
| 🔥🔥🔥🔥 | **APIs (REST)** | 🔵 a named responsibility. §21 |
| 🔥🔥🔥🔥 | **Project architecture** | 🟢 a lead round is reported. §30 |
| 🔥🔥🔥 | **Debugging / code review** | ⬆️ **raised** — 🔵 "identify and resolve defects, code smells" plus the AI-review positioning. §25, §26 |
| 🔥🔥🔥 | **TypeScript** | 🔵 named. §10 |
| 🔥🔥🔥 | **MongoDB** | 🔵 named. §20 |
| 🔥🔥🔥 | **Auth / security** | 🔵 OAuth and JWT named; your VAPT story is strong. §23 |
| 🔥🔥🔥 | **Performance** | 🔵 named explicitly. §12, §19 |
| 🔥🔥🔥 | **AWS** | 🔵 named; your strongest cloud. §27 |
| 🔥🔥🔥 | **Testing** | 🔵 named twice, ❌ repo gap. §24 |
| 🔥🔥🔥 | **GraphQL** | ⬆️ **raised** — 🔵 a named responsibility, ❌ near-zero repo coverage. §22 |
| 🔥🔥 | **System design** | 🟡 likely in the lead round, but scoped to one service. §28 |
| 🔥🔥 | **Behavioral / HR** | 🟢 reported at both ends of the process. §33, §35 |
| 🔥🔥 | **AI-assisted engineering** | 🟡 company-level positioning, 🟠 not in this JD. §29 |
| 🔥 | **Next.js / Angular** | 🔵 named, but conceptual comparison is sufficient. §15.3 |

**If you only have one day:** §16 CSS drill, §9 output quiz, §17 P13–P16, §18 problems 1–7, §12 spoken, §30 project answers, §32 introduction.

---

## 42. Reported versus predicted question bank

The distinction this table draws is the most important thing in this file. **Do not treat a 🟠 row as though it were 🟢.**

| Question / topic | Area | Source type | Probability | Difficulty |
|---|---|---|---|---|
| React + CSS live layout, div positioning | Frontend | 🟢 **REPORTED** (Software Developer) | High | Medium |
| Frontend architecture discussion | Frontend | 🟢 **REPORTED** | High | Medium |
| Expected to open an IDE / online coding environment | Process | 🟢 REPORTED pattern (⚠️ different roles; the 2026 Data Engineer report is **user-supplied and unverified**) | High | — |
| HR screen: background, interests, **salary** | HR | 🟢 **REPORTED** | Very high | Low |
| Team-lead discussion near the decision | Process | 🟢 **REPORTED** (two roles) | High | Medium |
| Multiple technical rounds | Process | 🟢 REPORTED (QA roles; **not confirmed for Full Stack**) | Probable | — |
| Node.js architecture, event loop | Backend | 🔵 OFFICIAL JD → predicted question | High | Medium |
| SQL joins, indexing, optimisation | Database | 🔵 **OFFICIAL JD — "Database" is in the job title** | High | Medium |
| MongoDB schema design | Database | 🔵 OFFICIAL JD → predicted | High | Medium |
| REST API design | Backend | 🔵 OFFICIAL JD (a named responsibility) | High | Medium |
| REST versus GraphQL | Backend | 🔵 OFFICIAL JD → predicted | Medium-high | Medium |
| JWT and OAuth | Security | 🔵 OFFICIAL JD → predicted | Medium-high | Medium |
| Unit versus integration testing, Jest | Testing | 🔵 OFFICIAL JD (named twice) → predicted | Medium-high | Medium |
| Performance bottlenecks, code smells | Performance | 🔵 OFFICIAL JD (verbatim) → predicted | Medium-high | Hard |
| React hooks, `useEffect`, re-renders | Frontend | 🔵 JD + 🟢 reported React focus | High | Medium |
| TypeScript: types, generics, narrowing | Language | 🔵 OFFICIAL JD → predicted | Medium | Medium |
| Design patterns, SOLID | Practices | 🔵 OFFICIAL JD → predicted | Medium | Medium |
| Agile: sprints, standups, reviews | Practices | 🔵 OFFICIAL JD → predicted | Medium | Low |
| Mentoring juniors | Behavioural | 🔵 OFFICIAL JD → predicted | Medium | Low |
| AWS / Azure / GCP architecture | Cloud | 🔵 OFFICIAL JD → predicted | Medium | Medium |
| ELITE values behavioural questions | Behavioural | 🔵 **OFFICIAL JD (verbatim in the posting)** | Medium-high | Low |
| Next.js and Angular comparison | Frontend | 🔵 OFFICIAL JD → predicted | Medium | Low |
| Tailwind / Bootstrap | Frontend | 🔵 OFFICIAL JD → predicted | Low-medium | Low |
| OpenAPI / API documentation | Backend | 🔵 OFFICIAL JD → predicted | Low-medium | Low |
| JavaScript output prediction | Language | 🟠 PREDICTED (universal for JS assessments) | High for the assessment | Medium |
| Debounce / throttle from scratch | Language | 🟠 PREDICTED | Medium-high | Medium |
| Promise concurrency limiter | Async | 🟠 PREDICTED | Medium | Hard |
| Find-the-bug exercises | Debugging | 🟠 PREDICTED (from the JD's "resolve defects") | Medium | Medium |
| Code review of flawed code | Review | 🟠 PREDICTED (from the Agentic Software Factory positioning) | Medium | Medium |
| **Reviewing AI-generated code** | AI | 🟠 **PREDICTED — company positioning only. ⚠️ Not in either JD I fetched** | Medium | Medium |
| System design of a single service | Design | 🟠 PREDICTED (lead round) | Medium | Hard |
| Docker / Kubernetes | DevOps | 🔴 LOW-CONFIDENCE — not in this JD; it appears in their _separate_ DevOps roles | Low | — |
| Python / data engineering | Data | 🔴 LOW-CONFIDENCE — a different role family entirely | Very low | — |
| .NET | Backend | 🔴 LOW-CONFIDENCE — their .NET role is a **separate posting** | Very low | — |

---

<!-- nav:start -->

---

[← Previous](./07-system-design-to-behavioral-the-elite-v.md) · [Folder index](./README.md) · [Next →](./09-top-50-questions-to-pr-to-post-interview-close-t.md)

<!-- nav:end -->
