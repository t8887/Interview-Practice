---
title: React Rendering & Reconciliation — Deep Dive
description: Notes on React Rendering & Reconciliation — Deep Dive.
tags: [react, rendering, reconciliation]
level: intermediate
status: draft
updated: 2026-12-15
---

# React Rendering & Reconciliation — Deep Dive

## How React Renders

### Rendering Pipeline

```text
Trigger → Render Phase → Commit Phase → Browser Paint

1. TRIGGER: State change, prop change, parent re-render, context change
2. RENDER PHASE (pure, no side effects):
   - React calls your component function
   - Returns new Virtual DOM (React elements)
   - React diffs old vs new VDOM (reconciliation)
3. COMMIT PHASE:
   - Apply minimal DOM changes
   - Run useLayoutEffect
4. BROWSER PAINT → Run useEffect
```

The same pipeline, as a diagram — the render phase can be interrupted/discarded (that's Fiber, below); the commit phase cannot:

_Figure: Rendering Pipeline._

```mermaid
flowchart LR
    accTitle: Rendering Pipeline
    accDescr: Diagram of rendering pipeline.
    T["Trigger — state/prop/context change"] --> R["Render Phase — pure, interruptible"]
    R --> Rec["Reconciliation — diff old vs new tree"]
    Rec --> C["Commit Phase — apply DOM changes"]
    C --> LE["useLayoutEffect — runs synchronously here"]
    LE --> P["Browser Paint"]
    P --> E["useEffect — runs after paint"]
```

**Why `useLayoutEffect` vs `useEffect` matters, in one line:** anything in `useLayoutEffect` blocks the paint until it finishes; `useEffect` runs after the user has already seen the frame — that's the entire reason both exist.

#### Q1. What Triggers a Re-render?

<details>
<summary>Answer</summary>

```jsx
// 1. setState / setCount
const [count, setCount] = useState(0);
setCount(1); // triggers re-render

// 2. Parent re-renders → children re-render (even if props unchanged!)
function Parent() {
    const [count, setCount] = useState(0);
    return <Child />; // Child re-renders every time Parent re-renders
}

// 3. Context value changes
// Every consumer re-renders when provider value changes

// 4. forceUpdate (class components)
```

</details>

### What Does NOT Trigger Re-render

```jsx
// Mutating state directly
const [items, setItems] = useState([1, 2, 3]);
items.push(4);     // ❌ No re-render — same reference
setItems(items);   // ❌ Still same reference!
setItems([...items, 4]); // ✅ New reference → re-renders

// Changing refs
const countRef = useRef(0);
countRef.current++; // ❌ No re-render — refs don't trigger renders
```

## Reconciliation Algorithm (Diffing)

### React's Heuristics

1. **Different element types** → tear down old tree, build new tree
2. **Same element type** → keep DOM node, update changed attributes
3. **Children** → use `key` prop for efficient reordering

### Keys Are Critical

```jsx
// BAD: Using index as key — breaks with reorder/delete
{items.map((item, index) => (
    <Item key={index} data={item} /> // ❌
))}

// GOOD: Stable unique ID
{items.map(item => (
    <Item key={item.id} data={item} /> // ✅
))}

// WHY it matters:
// Without stable keys, React can't match old items to new items
// It may reuse DOM of item A for item B → state leaks, wrong data
```

### How Diffing Works

```text
Old Tree:          New Tree:
<div>              <div>
  <A key="1" />      <A key="1" />  ← same key, update
  <B key="2" />      <C key="3" />  ← new key, mount C
  <C key="3" />      <B key="2" />  ← same key, moved
</div>             </div>

React: keeps A, mounts new C, moves B, doesn't recreate them
Without keys: React compares by position → updates all props in-place → broken state
```

## Batching

```jsx
// React 18: ALL state updates are batched (inside and outside events)
function handleClick() {
    setCount(c => c + 1);  // queued
    setFlag(f => !f);       // queued
    setName('Tyson');       // queued
    // → ONE re-render with all three updates
}

// Even in async:
async function handleSubmit() {
    await saveToAPI(data);
    setLoading(false);     // batched in React 18
    setData(newData);      // batched in React 18
    // → ONE re-render
}

// To force synchronous update (rare):
import { flushSync } from 'react-dom';
flushSync(() => setCount(c => c + 1));
// DOM is updated immediately here
```

## Fiber Architecture

### Recommended Video — Fiber, Visually

[![Watch: A Cartoon Intro to Fiber - React Conf 2017](https://img.youtube.com/vi/ZCuYPiUIONs/hqdefault.jpg)](https://www.youtube.com/watch?v=ZCuYPiUIONs)

**A Cartoon Intro to Fiber** — Lin Clark, React Conf 2017 (Meta Developers)
**Level:** 🟡 Intermediate · **Watch after:** the pipeline diagram above · **Key topics:** `Fiber` · `interruptible rendering` · `reconciliation` · `priority`

**Why watch:** This is the talk that introduced Fiber to the React community, and it's still the clearest explanation of _why_ it exists — interruptible units of work, not just a rename of the old reconciler. Genuinely a Meta/React-team-adjacent source, not a third-party guess at internals.
**⚠️ Version note:** recorded in 2017, before React 18's concurrent features (`useTransition`, `useDeferredValue`, §"Concurrent Features" below) existed as public APIs. The Fiber architecture explained here is the same foundation those features are built on — nothing in the talk is wrong, it's simply the "why Fiber" story, not the "what you can do with it today" story. Read this file's Concurrent Features section for the modern API surface.

```text
Fiber = unit of work in React's reconciliation

Before Fiber (React < 16):
- Reconciliation was synchronous and uninterruptible
- Long updates blocked the main thread → janky UI

With Fiber (React 16+):
- Work broken into small units (fibers)
- React can pause, resume, abort reconciliation
- Enables concurrent features (Suspense, transitions)

Each Fiber node represents:
- A component instance
- Links to parent, child, sibling fibers
- Pending props, state, effects
- Priority level
```

## Concurrent Features (React 18)

### useTransition

```jsx
function SearchResults() {
    const [query, setQuery] = useState('');
    const [isPending, startTransition] = useTransition();

    function handleChange(e) {
        // HIGH priority: update input immediately
        setQuery(e.target.value);

        // LOW priority: update results (can be interrupted)
        startTransition(() => {
            setSearchResults(filterResults(e.target.value));
        });
    }

    return (
        <>
            <input value={query} onChange={handleChange} />
            {isPending ? <Spinner /> : <Results data={searchResults} />}
        </>
    );
}
```

### useDeferredValue

```jsx
function SearchResults({ query }) {
    const deferredQuery = useDeferredValue(query);

    // deferredQuery lags behind query during fast updates
    // React renders with old value first (instant), then updates with new value
    const results = useMemo(() => filterResults(deferredQuery), [deferredQuery]);

    return <ResultList items={results} />;
}
```

### Suspense

```jsx
function App() {
    return (
        <Suspense fallback={<Loading />}>
            <UserProfile />   {/* can "suspend" while loading data */}
        </Suspense>
    );
}

// With React.lazy for code splitting
const Dashboard = React.lazy(() => import('./Dashboard'));

function App() {
    return (
        <Suspense fallback={<Loading />}>
            <Dashboard />
        </Suspense>
    );
}
```

## Interview Questions

### Q2. What is Virtual DOM and why does React use it?

<details>
<summary>Answer</summary>

Virtual DOM is a lightweight JS representation of the real DOM. React creates a new VDOM tree on each render, diffs it against the previous one (reconciliation), and applies only the minimal set of real DOM changes. This is faster than directly manipulating the DOM for complex UIs because DOM operations are expensive.

</details>

### Q3. Why shouldn't you mutate state directly?

<details>
<summary>Answer</summary>

React uses reference equality (===) to detect changes. If you mutate an object/array, the reference stays the same, so React thinks nothing changed and skips the re-render. Always create new references.

</details>

### Q4. How does Fiber improve React's performance?

<details>
<summary>Answer</summary>

Fiber breaks rendering work into small units that can be paused, resumed, or aborted. This prevents long renders from blocking the main thread, enabling features like concurrent rendering, Suspense, and transitions. High-priority updates (user input) can interrupt low-priority updates (data fetching results).

</details>

### Q5. When does a child component re-render?

<details>
<summary>Answer</summary>

Whenever its parent re-renders, regardless of whether props changed. To prevent this, use React.memo (checks props shallowly), or lift state up/down to minimize the re-rendering tree.
</details>

<!-- nav:start -->

---

[← Previous](./01-hooks-deep-dive.md) · [Folder index](./README.md) · [Next →](./03-memoization-performance.md)

<!-- nav:end -->
