---
title: Worker threads vs cluster vs child process to HTML/CSS — the reported round
description: 'Part 3 of 9 of Particle41 — Full Stack JavaScript & Database Developer — Interview Prep: Worker threads vs cluster vs child process; React —; HTML/CSS — the…'
tags: [company, prep]
status: active
updated: 2026-12-15
part: 3/9
---

# Worker threads vs cluster vs child process to HTML/CSS — the reported round

## 14. Worker threads vs cluster vs child process

🟡 A predictable follow-up to §12, and 🔵 justified by the JD's performance and optimisation language.

**Revision:** [03-NodeJS/03-streams-workers.md](../../03-NodeJS/03-streams-workers.md)

### 14.1 Why Node handles I/O concurrency without any of them

Because I/O concurrency was never a threading problem. When you `await` a query, your JavaScript yields, the socket is registered with the OS, and the loop serves other requests until the OS says the data is ready. Ten thousand waiting requests cost ten thousand cheap registrations, not ten thousand threads. **Adding threads to an I/O-bound Node service usually makes it slower**, because you have added coordination cost to solve a problem that did not exist.

### 14.2 When CPU work breaks that model

There is one JavaScript thread. A three-second synchronous hash occupies it for three seconds, during which nothing else runs — not other requests, not timers, not health checks. Concurrency collapses to one. This is why a single expensive endpoint can take down an otherwise healthy service, and why event-loop lag is the metric that reveals it.

### 14.3 The comparison

| | **Worker Threads** | **Cluster** | **Child Process** | **Async I/O** |
|---|---|---|---|---|
| Unit | Thread inside the process | Forked Node processes | A separate process, any program | No extra unit |
| Memory | Separate heaps, shared via `SharedArrayBuffer` | Fully separate | Fully separate | Shared, one heap |
| Startup cost | Low (~ms) | Higher | Highest | None |
| Communication | `postMessage`, structured clone | IPC | IPC, stdio, pipes | n/a |
| Use it for | **CPU-bound work in-process** — hashing, image resizing, parsing, compression | **Using all cores for the same HTTP server** | **Running another program** — ffmpeg, a Python script, a shell tool | **Everything I/O** — the default |
| Do not use for | I/O | CPU-bound work in one request | Anything you can do in-process | CPU-bound work |

**The distinction interviewers actually want:** cluster gives you _more of the same server_; worker threads give you _somewhere to put the expensive thing_ so the server stays responsive. They solve different problems and are often used together.

### 14.4 Scenario questions

<details>
<summary>**"Image and video processing is blocking API requests. What do you change?"** 🟠</summary>

Answer in two tiers, and say the tiers out loud.

**If it must be synchronous to the request** — the user waits for a thumbnail — put the CPU work in a **worker-thread pool** sized near the core count, keep the HTTP handler as a thin async caller, and set a timeout so one pathological file cannot occupy a worker forever. The event loop stays free and other endpoints keep their latency.

**But the better answer for video is usually not to do it in the request at all.** Accept the upload, write it to object storage, enqueue a job, return `202 Accepted` with a status URL, and process it in a separate worker service, notifying via webhook or WebSocket when it is ready. That gives you retries, back-pressure, independent scaling, and an API that cannot be taken down by a large file.

**Then make it concrete from your own work:** _"That is essentially what we did at UTEC. S3 thumbnail generation and watermarking were separate Lambdas triggered by upload events rather than work in the request path, and the notification engine used SNS fan-out into SQS so a slow channel could not block the others. Serverless made the split obvious, but the same reasoning applies to a container: put CPU work behind a queue unless the user genuinely has to wait for it."_

**Expect the pushback:** "Isn't a queue over-engineering for thumbnails?" Concede honestly — for small images with a fast library, an in-process worker pool is simpler and correct. The queue earns its complexity when jobs are slow, failure-prone, or need retrying. Judgement, not dogma, is what is being scored.

</details>

<details>
<summary>**"CSV export of a million rows times out. What do you do?"** 🟠</summary>

Do not build the string in memory. Stream the query, transform to CSV rows in a `Transform` stream, and pipe to the response with `Content-Disposition` set. Memory stays flat regardless of row count.

If it still exceeds a sensible request lifetime, make it a job: enqueue, generate to S3, deliver a presigned URL by email or notification. **You built the presigned-URL service at UTEC**, so this is a story rather than a theory. Note the trade-off honestly: a streamed download is simpler and gives instant feedback, but it cannot be retried and it holds a connection open.

</details>

<details>
<summary>**"A regex is pinning CPU at 100%. What is happening?"** 🟠</summary>

Catastrophic backtracking — nested quantifiers over a crafted input, which is a real denial-of-service vector called ReDoS. It presents as one core pinned with event-loop lag through the roof. Fixes: rewrite the pattern to avoid ambiguous nesting, anchor it, bound the input length before matching, or use a linear-time engine. **Relevant to you:** input validation and sanitisation at the edge was part of the UTEC VAPT work, and bounding input length before an expensive operation is the cheap general defence.

</details>

- [ ] Can explain why I/O needs no threads
- [ ] The four-column comparison table
- [ ] The two-tier answer for the image/video question
- [ ] Streaming as the answer to large exports

---

## 15. React

🟢 **Reported directly**: React featured in the live-coding round for a Software Developer, together with CSS and frontend architecture. 🔵 React is also named first in the JD's framework list.

**Revision:** [01-hooks-deep-dive](../../04-React/01-hooks-deep-dive.md) · [02-rendering-reconciliation](../../04-React/02-rendering-reconciliation.md) · [03-memoization-performance](../../04-React/03-memoization-performance.md) · [04-state-management](../../04-React/04-state-management.md) · [05-patterns-interview-questions](../../04-React/05-patterns-interview-questions.md) · [06-mnc-frequently-asked](../../04-React/06-mnc-frequently-asked.md) · [08-testing](../../04-React/07-testing.md) · [Redux](../../05-Redux/01-redux-toolkit-fundamentals.md)

### 15.1 The five they are most likely to probe

**1. Why did this component re-render?** A component re-renders when its state changes, when its context value changes, or when its parent re-renders — **not** because its props "changed," since a parent re-render re-renders children regardless of prop equality unless you memoise. Fixes in order of preference: move state down so fewer components sit below it; lift the expensive subtree into a prop so it does not re-create; then `React.memo`, `useMemo`, `useCallback`. Reach for memoisation _last_, because it has a real cost and most badly-performing React is badly-shaped state.

**2. The `useEffect` dependency array and the stale closure.** An effect captures the values from the render in which it ran. Give it `[]` and it captures the first render forever.

```jsx
// ❌ logs 0 forever — count is captured from the first render
useEffect(() => {
  const id = setInterval(() => console.log(count), 1000);
  return () => clearInterval(id);
}, []);

// ✅ fix 1 — functional update, no dependency on the value at all
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []);

// ✅ fix 2 — a ref holding the latest value, when you need to read it
const latest = useRef(count);
useEffect(() => { latest.current = count; });
```

**Two fixes, named, is the senior answer.** Name the third too if pushed: put `count` in the deps and accept that the interval is torn down and recreated each change, which is correct but wasteful.

**3. Cleanup and race conditions in data fetching.** The bug: two rapid searches, the slower first response arrives last and overwrites the newer one.

```jsx
useEffect(() => {
  const ctl = new AbortController();
  let alive = true;
  (async () => {
    try {
      const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctl.signal });
      if (alive) setResults(await r.json());
    } catch (e) {
      if (e.name !== 'AbortError' && alive) setError(e);
    }
  })();
  return () => { alive = false; ctl.abort(); };
}, [q]);
```

**4. `useMemo` vs `useCallback` vs `React.memo`.** `useMemo` caches a computed value; `useCallback` caches a function identity; `React.memo` skips a child's re-render when props are shallow-equal. They only work _together_ — `React.memo` on a child is useless if the parent passes a fresh inline arrow every render, which is the single most common wasted optimisation in React code, and a great thing to spot in a code review (§26).

**5. Keys and reconciliation.** Keys tell React which element is which across renders. Using the array index as a key breaks the moment the list can reorder, insert or delete — state gets attached to the wrong row, inputs keep the previous row's text. Use a stable id. Deeper: [02-rendering-reconciliation.md](../../04-React/02-rendering-reconciliation.md).

**Also be ready for:** controlled vs uncontrolled inputs, lifting state, Context (and why it re-renders every consumer when the value identity changes), `useReducer` for state with interdependent transitions, error boundaries, `React.lazy` with `Suspense` for route-level code splitting, and custom hooks as the way you share logic rather than duplicating effects.

### 15.2 Ten live React exercises

🟢 Live coding is reported. **Type these. Reading them is worth almost nothing.** Each lists the requirement, the trap, and the follow-up you should expect.

<details>
<summary>**1. Search with debounce** — the most likely React live exercise</summary>

**Requirement:** an input that queries an API only after the user stops typing for 300 ms, with loading and error states, and no stale results.

```jsx
function useDebounced(value, ms = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);   // ← the whole trick is this cleanup
  }, [value, ms]);
  return v;
}

function Search() {
  const [q, setQ] = useState('');
  const [state, setState] = useState({ loading: false, error: null, items: [] });
  const dq = useDebounced(q, 300);

  useEffect(() => {
    if (!dq) { setState({ loading: false, error: null, items: [] }); return; }
    const ctl = new AbortController();
    setState(s => ({ ...s, loading: true, error: null }));
    fetch(`/api/search?q=${encodeURIComponent(dq)}`, { signal: ctl.signal })
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(items => setState({ loading: false, error: null, items }))
      .catch(e => { if (e.name !== 'AbortError') setState({ loading: false, error: e.message, items: [] }); });
    return () => ctl.abort();
  }, [dq]);

  return (
    <div>
      <input value={q} onChange={e => setQ(e.target.value)} aria-label="Search" />
      {state.loading && <p>Loading…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      <ul>{state.items.map(i => <li key={i.id}>{i.name}</li>)}</ul>
    </div>
  );
}
```

**Edge cases:** empty query should not fire a request; the in-flight request must be aborted; trailing whitespace; the user clearing the box mid-flight.
**Follow-ups:** "Debounce or throttle here, and why?" Debounce, because you only care about the final value. "Where would you put the debounce if this were a real app?" A custom hook, as above, so it is testable. "What does the abort actually prevent?" The out-of-order response overwriting a newer one, which is a correctness bug, not a performance one.

</details>

<details>
<summary>**2. Pagination**</summary>

**Requirement:** page through a list with previous and next, disabled at the boundaries, keeping the page in the URL.

**Trap:** deriving `totalPages` without guarding a zero-item result, giving "Page 1 of 0"; and not resetting to page 1 when a filter changes.
**Follow-up:** "Offset or cursor pagination on the backend?" This is where a full-stack candidate scores by crossing the boundary — see §21.4. Say that offset breaks under concurrent inserts because rows shift between pages, and gets slow at high offsets because the database still scans everything it skips.

</details>

<details>
<summary>**3. Todo list**</summary>

**Requirement:** add, toggle, delete, filter by all/active/done.
**Trap:** using the array index as a key, which breaks on delete; mutating state with `push` instead of returning a new array.
**Follow-up:** "When would you switch to `useReducer`?" Once transitions get interdependent — undo, bulk operations, optimistic updates — a reducer keeps the transition logic in one testable place.

</details>

<details>
<summary>**4. Modal**</summary>

**Requirement:** open and close, close on Escape and on backdrop click, do not close on content click.
**Trap:** forgetting `stopPropagation` on the content; leaving the Escape listener registered after unmount, which is a small memory leak and exactly §13.
**Follow-up:** "Accessibility?" `role="dialog"`, `aria-modal`, focus moved into the modal on open, focus restored on close, focus trapped while open. Say this even briefly. 🔵 The JD names responsive, user-friendly interfaces, and accessibility awareness is rare enough to be a differentiator.

</details>

<details>
<summary>**5. Tabs**</summary>

**Requirement:** a tab list where only the active panel renders.
**Trap:** losing panel state on switch when that was not intended, and no keyboard support.
**Follow-up:** "Controlled or uncontrolled?" Offer both and say why a library exposes both — uncontrolled is simpler, controlled is needed once the parent must drive or persist the selection.

</details>

<details>
<summary>**6. Fetch with loading and error states**</summary>

**Requirement:** load data on mount, showing loading, error with retry, empty, and success.
**Trap:** three separate `useState` calls that can express impossible combinations such as loading and error simultaneously. A single status union — `'idle' | 'loading' | 'error' | 'success'` — cannot.
**Follow-up:** "Would you use React Query?" Yes for real applications, because server state is not client state — caching, deduplication, refetch and stale-while-revalidate are not things worth rebuilding. **Story hook from your notes:** on Vkonnect, moving fetch state into query caching deleted about a third of the Redux code.

</details>

<details>
<summary>**7. Infinite scroll**</summary>

**Requirement:** load the next page when a sentinel element scrolls into view.
**Trap:** using a scroll listener instead of `IntersectionObserver`; firing multiple loads for the same page because the guard is missing; never disconnecting the observer.
**Follow-up:** "Infinite scroll or pagination?" Infinite scroll for feeds; pagination when users need to find and return to a specific position. Also note that infinite scroll makes the footer unreachable, which is a real product cost.

</details>

<details>
<summary>**8. Form validation**</summary>

**Requirement:** email and password with per-field errors, validating on blur and on submit, with submit disabled while invalid.
**Trap:** validating on every keystroke from the first render, so the form is red before the user has typed anything. Track "touched."
**Follow-up:** "At scale?" `react-hook-form` because uncontrolled inputs avoid a re-render per keystroke, plus a Zod schema shared with the backend so validation has one source of truth. **Story hook:** the Vkonnect patient-intake forms, where shared schemas killed the whole class of "frontend allows it, backend rejects it" bugs.

</details>

<details>
<summary>**9. Memoized expensive list**</summary>

**Requirement:** a list of 5,000 rows with a filter that stays responsive.
**Trap:** `React.memo` on the row while the parent passes `onClick={() => …}` inline, which defeats it completely. Wrap the handler in `useCallback` and the derived list in `useMemo`.
**Follow-up:** "What if it is 100,000 rows?" Memoisation stops being the answer; you virtualise, rendering only the visible window. Knowing where the technique runs out is the senior signal.

</details>

<details>
<summary>**10. The Particle41-style CSS layout exercise** 🟢 — see §16.5</summary>

Reconstructed from the reported round. Do it there, with your hands.

</details>

### 15.3 Next.js and Angular — the conceptual answer

Both are in the JD. Your repo has neither, and pretending otherwise fails on the first follow-up. Prepare **comparison**, not depth.

**On Next.js** — you have real adjacent experience, and there is a Next.js app in this very repository at `prepverse/` (since removed from this repo) if you need something concrete to point at:

> "I have not shipped a large Next.js application, but I have made the decision it exists to serve. The real question is where rendering happens. Server-rendering earns its keep when first paint and SEO are revenue — a commerce storefront — and costs you a render tier to run and scale. For an authenticated dashboard there is no SEO benefit and the added operational surface is not free. Concretely: the Olay storefront was the SSR case, and UTEC, which is entirely behind a login, was correctly a single-page app behind CloudFront. Same stack, opposite decisions, and the reason is the workload rather than the fashion. On the App Router specifically, the thing I would be learning is the server-component boundary — what can no longer use hooks or browser APIs, and where the serialisation boundary sits."

**On Angular:**

> "I have not worked in Angular. What I would say is that the difference that matters is not syntax — it is that Angular is opinionated and batteries-included, with dependency injection, RxJS and structure prescribed, whereas React gives you a rendering library and leaves architecture to you. That is a genuine trade: Angular gives consistency across a large team for free, and React gives flexibility you then have to govern yourself. Coming from React with strong TypeScript I would expect RxJS to be the real learning curve, not the templates."

**Do not bluff either one.** 🟢 The reported loop includes a team-lead conversation, and inflated claims are exactly what a lead round is for.

- [ ] The five probable topics, spoken
- [ ] Stale closure — two fixes named
- [ ] Fetch with abort, written from blank ✍️
- [ ] Exercises 1, 6, 8, 9 typed and run ✍️
- [ ] Next.js and Angular comparison answers rehearsed

---

## 16. HTML/CSS — the reported round

> **Read this section twice.** It is the highest-risk area in this entire file, for one reason: 🟢 CSS layout and div positioning is the **most specifically reported thing** in a Particle41 interview, and ❌ your repository contains essentially **nothing** on it. Every other section here is revision. This one is new work.

**Repo reality check:** searching the whole repository for `grid-template` and `flex-direction` returns **zero matches**. `flexbox` and `z-index` appear only in passing inside two React files. You have no CSS notes.

**After this interview, create `04-React/10-css-layout-fundamentals.md`** and move the durable parts of this section there, per CLAUDE.md rule 4.

### 16.1 The reported exercise

🟢 A Software Developer candidate reported a live-coding task involving building a visual layout with three elements or images positioned **diagonally within a 3 × 3 arrangement**.

⚠️ **The reconstruction below is mine, not the original problem.** I do not have the original wording, only the description of its shape. Do not walk in expecting this exact task.

**What is actually being evaluated — and this matters more than the puzzle:**

> Can the candidate read a visual requirement, explain an approach _before_ coding, implement it live, style it correctly, and keep talking the whole time?

That is a communication test wearing a CSS costume. A candidate who narrates a slightly clumsy Grid solution beats a silent candidate who produces a perfect one.

### 16.2 The Grid solution — learn this one first

```html
<div class="grid">
  <div class="cell a">1</div>
  <div class="cell b">2</div>
  <div class="cell c">3</div>
</div>
```

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 8px;
  aspect-ratio: 1;          /* keeps the 3×3 square as it scales */
  max-width: 480px;
}

/* explicit placement — row then column, 1-indexed */
.a { grid-area: 1 / 1; }
.b { grid-area: 2 / 2; }
.c { grid-area: 3 / 3; }

.cell {
  display: grid;
  place-items: center;      /* the shortest centring in CSS */
  background: #4f46e5;
  color: #fff;
  border-radius: 8px;
}
```

**Say while typing:** _"I'm using Grid because the requirement is explicitly two-dimensional — rows and columns — and Grid lets me place each item by coordinate rather than fake it with margins. `grid-area: 1 / 1` is row-start / column-start. `aspect-ratio: 1` keeps it square as it scales, so the diagonal stays a diagonal."_

That short narration demonstrates: correct tool choice, knowledge of the syntax, and awareness of responsive behaviour. Those are the three things being marked.

### 16.3 The four variations — prepare all of them

**A. The opposite diagonal (top-right to bottom-left):**

```css
.a { grid-area: 1 / 3; }
.b { grid-area: 2 / 2; }
.c { grid-area: 3 / 1; }
```

**B. Dynamic N × N, generated in React** — the follow-up most likely to be asked, because it turns a CSS question into a full-stack one:

```jsx
function Diagonal({ n = 3, reverse = false }) {
  const items = Array.from({ length: n }, (_, i) => ({
    id: i,
    row: i + 1,
    col: reverse ? n - i : i + 1,
  }));

  return (
    <div
      className="grid"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${n}, 1fr)`,
        gridTemplateRows: `repeat(${n}, 1fr)`,
        gap: 8,
        aspectRatio: '1',
      }}
    >
      {items.map(({ id, row, col }) => (
        <div key={id} className="cell" style={{ gridRow: row, gridColumn: col }}>
          {id + 1}
        </div>
      ))}
    </div>
  );
}
```

**Note what makes this a good answer:** only the diagonal cells are rendered at all, rather than rendering all n² cells and hiding most of them. If asked to render the full grid with the diagonal highlighted, that is the version where the index-to-coordinate maths is `row === col`, and for the anti-diagonal `row + col === n + 1`.

**C. Flexbox alternative** — worth knowing, and worth being honest that it is the worse tool here:

```css
.flex-grid { display: flex; flex-direction: column; gap: 8px; }
.row       { display: flex; gap: 8px; flex: 1; }
.slot      { flex: 1; aspect-ratio: 1; }         /* invisible spacer */
.slot.filled { background: #4f46e5; border-radius: 8px; }
```

**Say:** _"Flexbox is one-dimensional, so I have to build rows and then fill each row with placeholder slots to hold the position. It works, and it is what we did before Grid, but I am now describing the layout in terms of spacers rather than coordinates, which is more code and less intent. If the requirement is a grid, Grid is the honest answer."_ Being able to argue the trade-off is worth more than either implementation.

**D. Absolute positioning** — mention only to reject it: it requires a positioned ancestor and hard-coded percentages, and it does not survive a change to n. Naming a solution you rejected, with the reason, is a strong senior habit.

### 16.4 CSS fundamentals you must not fumble

| Topic | The answer that must be instant |
|---|---|
| **Box model** | content → padding → border → margin. `box-sizing: border-box` makes width include padding and border, which is why almost every stylesheet sets it globally |
| **`position`** | `static` default · `relative` offset from its normal spot, **and creates a containing block for absolute children** · `absolute` removed from flow, positioned against the nearest positioned ancestor · `fixed` against the viewport · `sticky` relative until a scroll threshold, then fixed within its parent |
| **Why sticky "doesn't work"** | Three usual causes: no threshold given (`top: 0` is required), an ancestor with `overflow: hidden` or `auto`, or the parent being too short to scroll within |
| **Specificity** | inline (1,0,0,0) > id (0,1,0,0) > class/attribute/pseudo-class (0,0,1,0) > element/pseudo-element (0,0,0,1). `!important` overrides all of it and is a debt you take on |
| **`z-index`** | Only applies to positioned elements (or flex/grid children). It is **scoped to a stacking context** — so `z-index: 9999` inside a context loses to a sibling context with a lower one. Contexts are created by `position` plus a `z-index`, and also by `opacity < 1`, `transform`, `filter`, `will-change`. **The `transform` case is the one that catches people** |
| **Centring** | Grid: `place-items: center`. Flex: `justify-content: center; align-items: center`. Absolute: `inset: 0; margin: auto` on a sized box |
| **Flex axes** | `justify-content` runs along the **main** axis, `align-items` across the **cross** axis. `flex-direction: column` swaps which is which. This is the most common flexbox confusion, so say it deliberately |
| **`flex: 1`** | Shorthand for `flex-grow: 1; flex-shrink: 1; flex-basis: 0%`. The `0%` basis is why `flex: 1` gives equal widths and `flex-grow: 1` alone does not |
| **`display`** | `block` · `inline` (ignores width/height and vertical margins) · `inline-block` · `flex` · `grid` · `none` removes it from the layout entirely, unlike `visibility: hidden` which keeps its space |
| **Overflow** | `visible` · `hidden` clips **and creates a scroll container, which breaks sticky descendants** · `scroll` always shows bars · `auto` shows them when needed |
| **Responsive** | Mobile-first: base styles, then `@media (min-width: …)` to add. Prefer intrinsic sizing — `minmax()`, `auto-fit`, `clamp()` — over breakpoint proliferation |
| **Semantic HTML** | `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`, `button` for actions and `a` for navigation. Free accessibility and free SEO |
| **Accessibility basics** | Alt text, label every input, keyboard reachability, visible focus, sufficient contrast, do not disable outlines without a replacement |

**The one-line responsive grid worth memorising** — it impresses out of proportion to its length:

```css
grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
```

No media query, no breakpoints: the grid fits as many 240px-minimum columns as will fit and shares the leftover space.

### 16.5 The drill

Set a timer. **Twenty minutes, one HTML file, no framework, no Google.**

1. 3 × 3 grid, three items on the main diagonal, responsive, square. **Narrate aloud the whole time, as if screen-sharing.**
2. Without stopping, flip it to the opposite diagonal.
3. Convert to a React component taking `n` and `reverse` as props.
4. Answer out loud: "why Grid and not Flexbox here?"

- [ ] Ran the 20-minute drill, narrating ✍️
- [ ] Grid solution written from memory, no reference ✍️
- [ ] React N × N version written ✍️
- [ ] Flexbox alternative, plus the honest trade-off
- [ ] Every row of the §16.4 table answered instantly
- [ ] The `auto-fit` / `minmax` one-liner memorised
- [ ] Can explain `z-index` failing inside a `transform`ed ancestor

### 16.6 Likely CSS interview questions

1. Centre a div horizontally and vertically — give three ways.
2. Difference between `display: none`, `visibility: hidden`, and `opacity: 0`. (Layout removed; space kept but invisible; visible-space and **still interactive**, which is the one people forget.)
3. Explain the box model and what `border-box` changes.
4. When Grid, when Flexbox? (Two dimensions versus one; content-driven versus layout-driven.)
5. How does `position: sticky` work and why does it silently fail?
6. What creates a stacking context?
7. `em` versus `rem` versus `%` versus `vh/vw` versus `clamp()`.
8. How would you make this layout responsive without media queries?
9. What is specificity, and how do you fix a specificity war? (Lower it — do not escalate with `!important`.)
10. CSS Modules, styled-components, or Tailwind — and why? (Scoping strategy, runtime cost, and team consistency.)

### 16.7 Tailwind and Bootstrap

Both are named in the JD; neither is in your repo. One paragraph is enough:

> "Tailwind is utility-first: you compose styles in the markup and the build strips everything unused, so the shipped CSS stays small and there is no naming debate. The cost is verbose markup and a real dependency on the extraction step. Bootstrap is component-first — you get a design system and a grid immediately, which is why it wins for internal tools and admin panels, and why it loses when the design is custom, since you spend your time overriding it. I have worked mostly with CSS Modules and plain CSS. What carries across is that all three are answers to the same question, which is how you scope styles so one team's CSS cannot break another's."

---

<!-- nav:start -->

---

[← Previous](./02-javascript-output-quiz-to-node-js-memory-leaks.md) · [Folder index](./README.md) · [Next →](./04-dsa-live-coding-26-pro-to-sql.md)

<!-- nav:end -->
