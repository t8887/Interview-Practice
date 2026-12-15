---
title: 7. React
description: 'Part 17 of 22 of PruTech Solutions → John Deere — Full Stack Developer (Node.js + AWS): React'
tags: [aws, nodejs, typescript, system-design, serverless, dynamodb]
status: active
updated: 2026-12-15
part: 17/22
---

# 7. React

> **Why this matters:** React is listed as _desirable_, not required, and the real requirement line doesn't mention it. Expect one or two questions in a full-stack round, or a small machine-coding task. **Est. study time: 2 hours. Do not let this eat AWS time.** Your React is already adequate for this bar; this section is a refresher plus one exercise.

## 7.1 Fifteen Q&A

**Q🔴 What are the rules of hooks and why do they exist?**
<details>
<summary>Answer</summary>

Call hooks only at the top level of a component or another hook, never inside conditions, loops or nested functions, and only from React functions. The reason is the implementation: hook state is stored in an ordered list per component instance and matched by **call order**, not by name. A conditional hook shifts the order between renders and React hands you the wrong state. The linter rule isn't style — it's correctness.

</details>

**Q🔴 `useEffect` dependencies — what actually goes wrong?**
<details>
<summary>Answer</summary>

Three failures. **Missing dependency → stale closure:** the effect captured the values from the render it ran in, so it reads an old `count` or an old `props.id` forever. **Unstable dependency → infinite loop:** an object, array or function literal is a new reference every render, so the effect re-runs every render; fix with `useMemo`/`useCallback` or by moving the value outside the component. **No cleanup → leak or race:** a subscription or fetch that isn't cancelled keeps running after unmount, and two in-flight fetches can resolve out of order so the older response overwrites the newer.

```tsx
useEffect(() => {
  const ac = new AbortController();
  fetch(`/api/machines/${id}`, { signal: ac.signal })
    .then(r => r.json())
    .then(setData)
    .catch(e => { if (e.name !== 'AbortError') setError(e); });
  return () => ac.abort();   // cancels on unmount AND on id change — fixes the race
}, [id]);
```

The rule I follow: **include everything the effect reads**, and if that causes a loop, fix the reference stability rather than lying to the dependency array.

</details>

**Q🔴 When should you _not_ use `useMemo`/`useCallback`?**
<details>
<summary>Answer</summary>

Most of the time. They cost memory and a comparison on every render, and they only pay off when (a) the computation is genuinely expensive, or (b) the value is a dependency of a memoised child or an effect, where reference stability is the point. Wrapping every function in `useCallback` by reflex makes code noisier and slower. The honest sequence is: **measure with the Profiler, then memoise the thing that showed up.** Note that React 19's compiler changes this calculus 📌 — verify what's stable before claiming it.

</details>

**Q🟠 `useRef` — two different jobs.**
<details>
<summary>Answer</summary>

DOM access (`<input ref={inputRef} />`) and **mutable state that must not trigger a render** — a timer ID, a previous value, a "has this already run" flag, a WebSocket instance. The distinction from `useState`: changing `ref.current` never re-renders, so it's wrong for anything the UI displays and right for everything the UI doesn't.

</details>

**Q🟠 `useState` vs `useReducer`.**
<details>
<summary>Answer</summary>

`useReducer` when the next state depends on the previous one in non-trivial ways, when several values change together, or when there are enough transitions that a state machine is clearer than five setters. It also makes the update logic testable as a pure function and keeps `dispatch` reference-stable, which helps with memoised children. A fetch state (`idle | loading | success | error` with data and error) is the classic case where a reducer removes a whole family of impossible states.

</details>

**Q🟠 Context performance — what's the trap?**
<details>
<summary>Answer</summary>

**Every consumer re-renders when the context value changes**, and if the provider passes an object literal, the value is a new reference on every provider render — so everything re-renders always. Fixes: `useMemo` the value; **split contexts** so rapidly-changing state (a search term) isn't in the same context as stable state (the current user); or put the frequently-changing state in a dedicated store (Zustand, Redux Toolkit) that lets components subscribe to slices. Context is a dependency-injection mechanism, not a state manager.

</details>

**Q🟠 `React.memo` — when does it not help?**
<details>
<summary>Answer</summary>

When the props aren't referentially stable, which is most of the time unless you've also memoised the callbacks and objects being passed. A `memo` component receiving `onClick={() => ...}` re-renders every time anyway — and now you pay for a shallow comparison as well. Also unhelpful when the component is cheap: comparison costs more than the render.

</details>

**Q🔴 Keys and reconciliation — why is `key={index}` wrong?**
<details>
<summary>Answer</summary>

React diffs children by key. With `key={index}`, inserting or removing an item shifts every subsequent key, so React thinks the _contents_ changed rather than the list — it reuses the wrong component instances, which corrupts local state (a checked checkbox or a focused input follows the wrong row) and wastes DOM work. With a stable business ID, React moves the existing nodes. Index keys are only safe for a list that is static and never reordered — at which point they buy nothing anyway.

</details>

**Q🟠 Controlled vs uncontrolled inputs.**
<details>
<summary>Answer</summary>

Controlled: React state is the source of truth (`value` + `onChange`) — needed for validation as you type, formatting, or cross-field logic, at the cost of a render per keystroke. Uncontrolled: the DOM holds the value and you read it via a ref or `FormData` on submit — fewer renders, simpler for large forms. For a big form I'd use an uncontrolled library (react-hook-form) precisely because it avoids re-rendering the whole form on every character.

</details>

**Q🟠 Error boundaries and Suspense.**
<details>
<summary>Answer</summary>

An **error boundary** is a class component with `getDerivedStateFromError`/`componentDidCatch` that catches render-phase errors in its subtree and shows a fallback instead of unmounting the whole app. It does **not** catch errors in event handlers, async code or the boundary itself — those need try/catch. **Suspense** shows a fallback while a child is "not ready", used with `React.lazy` for code splitting and with data libraries that support it. Together: Suspense for the loading state, an error boundary for the failure state, per meaningful region of the UI rather than one at the root.

</details>

**Q🟢 Transitions — what problem do they solve?**
<details>
<summary>Answer</summary>

They separate urgent updates (typing) from non-urgent ones (filtering a 5,000-row list). `startTransition` marks the expensive update as interruptible so typing stays responsive, and `useDeferredValue` gives you a lagging copy of a value for the expensive render. It's a scheduling answer to jank, not a performance fix — the render is still expensive, it just no longer blocks input.

</details>

**Q🟢 React 19 — what changed?** 📌
<details>
<summary>Answer</summary>

📌 **Verify before quoting.** The themes: the **React Compiler** auto-memoising so manual `useMemo`/`useCallback` become largely unnecessary; **Actions** and `useActionState`/`useFormStatus` for form submission with pending and error states; `use()` for reading promises and context; `ref` as a regular prop (no more `forwardRef` for most cases); and improved document metadata handling. Say "I've read about it; I haven't shipped it" if that's true — precision beats bluffing on a version question.

</details>

**Q🟠 How do you choose a state management approach?**
<details>
<summary>Answer</summary>

| Need | Choose |
|---|---|
| Used by one component | `useState` / `useReducer` |
| A few components in one subtree | Lift state up |
| App-wide but rarely changes (user, theme, locale) | **Context** |
| **Server data** (fetch, cache, refetch, invalidate) | **TanStack Query** — and this is most "global state" in a CRUD app |
| Complex client state, many slices, time-travel debugging | Redux Toolkit |
| Complex client state, less ceremony | Zustand |

The insight worth stating: **most apps that reach for Redux actually have a server-cache problem, not a state problem.** Once TanStack Query owns fetching, caching, background refetch and invalidation, the remaining genuinely-client state is usually small enough for Context plus local state.

</details>

**Q🟠 Profiling and long lists.**
<details>
<summary>Answer</summary>

React DevTools **Profiler** to find which components render and why (the "why did this render" feature), then fix the cause: an unstable prop, a context value, a missing key. For genuinely long lists, **virtualisation** (react-window / TanStack Virtual) renders only what's visible — a 10,000-row fleet table must be virtualised; no amount of memoisation makes 10,000 DOM rows fast.

</details>

**Q🟠 Accessibility and testing.**
<details>
<summary>Answer</summary>

Semantic HTML first — a real `<table>` with `<th scope="col">`, real `<button>`s, labels tied to inputs. Then: keyboard reachability for every interactive element, visible focus, `aria-live` for async status so a screen reader announces "12 machines found", and `aria-sort` on sortable columns. For testing: **React Testing Library** queries by role and accessible name (`getByRole('button', { name: /refresh/i })`), which means a test that passes is also evidence the thing is reachable by assistive tech. **MSW** mocks at the network layer so components are tested against realistic responses rather than mocked hooks.

</details>

**Q🔴 XSS and token storage in a React app.**
<details>
<summary>Answer</summary>

React escapes interpolated values by default, so the XSS risk comes from the exceptions: `dangerouslySetInnerHTML` (sanitise with DOMPurify or don't do it), `href={userInput}` allowing `javascript:` URLs, and injecting user data into a `<script>` or a style attribute. Then token storage, where there is no free option:

| | `localStorage` | httpOnly cookie | In-memory |
|---|---|---|---|
| XSS exposure | **Readable by any script** | Not readable by JS | Readable while running |
| CSRF exposure | None | **Yes — needs SameSite + CSRF token** | None |
| Survives refresh | Yes | Yes | No (needs silent refresh) |

My preference: **httpOnly, Secure, SameSite=Lax/Strict cookie** for the refresh token, access token in memory, silent refresh on load. It trades XSS exposure for CSRF, which has better standard defences. The wrong answer is claiming any option is simply "secure".

</details>

## 7.2 React on AWS

| Concern | Answer |
|---|---|
| **Hosting** | **S3 + CloudFront with OAC** (§4.6 Q58) — bucket private, SPA fallback mapping 403/404 → `/index.html` with a 200, long `max-age` on hashed assets and `no-cache` on `index.html`. Or **Amplify Hosting** for the managed version: git-connected builds, preview environments, the CDN wired for you — less control, much less setup |
| **My hook** | ✅ **Reapmind** — AWS Amplify for frontend deploys, CodeCommit repos, a separate pipeline for the backend |
| **Per-stage config** | Build-time env vars bake the API URL into the bundle, which means one build per environment — contradicting "build once, promote once" (§4.13). The fix: fetch a small `/config.json` at runtime, so one artifact works everywhere. Worth mentioning; it's a real trade-off people get wrong |
| **Auth flow** | Cognito Hosted UI or Amplify Auth → Authorization Code + PKCE → tokens → send the **access token** as `Authorization: Bearer` to API Gateway, where the JWT/Cognito authorizer validates it before your Lambda runs |
| **CORS** | Configured at API Gateway, not in the app; remember gateway responses need CORS headers too (§4.3 Q28) |

## 7.3 Machine-coding exercise — fleet status dashboard

> **The brief:** a table of machines with debounced search, a status filter, cursor pagination, 30-second polling, and proper loading/error/empty states. Accessible. 45 minutes.
>
> **Do it cold first, with a timer.** Then compare. The gap between your version and this one is your actual study list.

**The custom data hook** — this is where the marks are:

```tsx
// useMachines.ts
import { useCallback, useEffect, useRef, useState } from 'react';

export type MachineStatus = 'RUNNING' | 'IDLE' | 'FAULT' | 'OFFLINE';
export interface Machine {
  id: string; name: string; status: MachineStatus;
  lastSeenAt: string; fuelPct: number;
}
interface Page { items: Machine[]; cursor?: string }
type State =
  | { phase: 'loading' }
  | { phase: 'error'; error: string }
  | { phase: 'ready'; items: Machine[]; cursor?: string; stale: boolean };

export function useMachines(query: string, status: MachineStatus | 'ALL', pollMs = 30_000) {
  const [state, setState] = useState<State>({ phase: 'loading' });
  const [cursor, setCursor] = useState<string | undefined>();
  // Guards against out-of-order responses: only the newest request may set state.
  const requestId = useRef(0);

  const load = useCallback(async (nextCursor?: string, isPoll = false) => {
    const id = ++requestId.current;
    const ac = new AbortController();
    if (!isPoll) setState(s => (s.phase === 'ready' ? { ...s, stale: true } : { phase: 'loading' }));

    try {
      const params = new URLSearchParams({ limit: '25' });
      if (query) params.set('q', query);
      if (status !== 'ALL') params.set('status', status);
      if (nextCursor) params.set('cursor', nextCursor);

      const res = await fetch(`/api/v1/machines?${params}`, { signal: ac.signal });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const page: Page = await res.json();

      if (id !== requestId.current) return;   // a newer request superseded this one
      setState({ phase: 'ready', items: page.items, cursor: page.cursor, stale: false });
    } catch (err) {
      if ((err as Error).name === 'AbortError' || id !== requestId.current) return;
      // A failed POLL must not blow away good data already on screen.
      setState(s => (isPoll && s.phase === 'ready' ? { ...s, stale: true }
                                                   : { phase: 'error', error: (err as Error).message }));
    }
    return () => ac.abort();
  }, [query, status]);

  useEffect(() => { setCursor(undefined); void load(undefined); }, [load]);
  useEffect(() => { if (cursor !== undefined) void load(cursor); }, [cursor, load]);

  useEffect(() => {
    const t = setInterval(() => { void load(cursor, true); }, pollMs);
    return () => clearInterval(t);          // cleanup — or you get a new interval per render
  }, [load, cursor, pollMs]);

  return { state, next: () => state.phase === 'ready' && setCursor(state.cursor),
           retry: () => load(cursor) };
}

// useDebounced.ts — debounce the INPUT, not the request, so typing stays instant.
export function useDebounced<T>(value: T, ms = 300): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}
```

**The component:**

```tsx
// FleetDashboard.tsx
import { useState } from 'react';
import { useMachines, useDebounced, type MachineStatus } from './useMachines';

const STATUSES: Array<MachineStatus | 'ALL'> = ['ALL', 'RUNNING', 'IDLE', 'FAULT', 'OFFLINE'];

export function FleetDashboard() {
  const [raw, setRaw] = useState('');
  const [status, setStatus] = useState<MachineStatus | 'ALL'>('ALL');
  const q = useDebounced(raw, 300);
  const { state, next, retry } = useMachines(q, status);

  return (
    <section aria-labelledby="fleet-h">
      <h1 id="fleet-h">Fleet status</h1>

      <div role="search">
        <label htmlFor="q">Search machines</label>
        <input id="q" type="search" value={raw} onChange={e => setRaw(e.target.value)}
               placeholder="Name or ID" />

        <label htmlFor="status">Status</label>
        <select id="status" value={status}
                onChange={e => setStatus(e.target.value as MachineStatus | 'ALL')}>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Screen readers get told what happened, not just sighted users. */}
      <p aria-live="polite">
        {state.phase === 'loading' && 'Loading machines…'}
        {state.phase === 'error' && `Error: ${state.error}`}
        {state.phase === 'ready' && `${state.items.length} machines${state.stale ? ' (refreshing)' : ''}`}
      </p>

      {state.phase === 'loading' && <TableSkeleton />}

      {state.phase === 'error' && (
        <div role="alert">
          <p>Could not load machines. {state.error}</p>
          <button onClick={retry}>Retry</button>
        </div>
      )}

      {state.phase === 'ready' && state.items.length === 0 && (
        <p>No machines match “{q || 'your filters'}”. Try clearing the filters.</p>
      )}

      {state.phase === 'ready' && state.items.length > 0 && (
        <>
          <table>
            <caption className="sr-only">Machines, most recently seen first</caption>
            <thead>
              <tr>
                <th scope="col">Machine</th><th scope="col">Status</th>
                <th scope="col">Fuel</th><th scope="col">Last seen</th>
              </tr>
            </thead>
            <tbody>
              {state.items.map(m => (
                <tr key={m.id}>{/* stable business id, never the index */}
                  <th scope="row">{m.name}</th>
                  <td><StatusBadge status={m.status} /></td>
                  <td>{m.fuelPct}%</td>
                  <td><time dateTime={m.lastSeenAt}>{formatRelative(m.lastSeenAt)}</time></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={next} disabled={!state.cursor}>
            {state.cursor ? 'Load more' : 'No more results'}
          </button>
        </>
      )}
    </section>
  );
}
```

**Three RTL tests:**

```tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { FleetDashboard } from './FleetDashboard';

const server = setupServer(
  http.get('/api/v1/machines', ({ request }) => {
    const q = new URL(request.url).searchParams.get('q');
    return HttpResponse.json({
      items: q === 'zzz' ? [] : [{ id: 'm1', name: 'Combine 1', status: 'RUNNING', fuelPct: 62, lastSeenAt: new Date().toISOString() }],
      cursor: undefined,
    });
  }),
);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

it('renders machines returned by the API', async () => {
  render(<FleetDashboard />);
  expect(await screen.findByRole('row', { name: /Combine 1/ })).toBeInTheDocument();
});

it('shows an empty state when the search matches nothing', async () => {
  const user = userEvent.setup();
  render(<FleetDashboard />);
  await user.type(screen.getByRole('searchbox', { name: /search machines/i }), 'zzz');
  expect(await screen.findByText(/no machines match/i)).toBeInTheDocument();
});

it('shows an actionable error and recovers on retry', async () => {
  server.use(http.get('/api/v1/machines', () => new HttpResponse(null, { status: 500 })));
  render(<FleetDashboard />);
  expect(await screen.findByRole('alert')).toHaveTextContent(/could not load/i);

  server.use(http.get('/api/v1/machines', () => HttpResponse.json({ items: [], cursor: undefined })));
  await userEvent.click(screen.getByRole('button', { name: /retry/i }));
  await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
});
```

**"What I'd improve next" — say this at the end of the exercise; it's worth as much as the code:**

1. **Replace the hand-rolled hook with TanStack Query** — it gives caching, background refetch, request deduplication, and retry with backoff for free, and the request-ID race guard I wrote by hand is exactly the class of bug it eliminates.
2. **Virtualise the table** once it's more than a few hundred rows.
3. **Pause polling when the tab is hidden** (`document.visibilityState`) — 30-second polling in 50 background tabs is real load for no value.
4. **Switch polling to WebSocket push** for status changes (§5.2 deep dive 3), keeping polling as the fallback.
5. **URL-sync the filters** so a filtered view is shareable and survives a refresh.
6. **Optimistic UI** for any action buttons, with rollback on failure.

---

<!-- nav:start -->

---

[← Previous](./16-node-js-deep-dive.md) · [Folder index](./README.md) · [Next →](./18-databases-to-docker-kubernetes.md)

<!-- nav:end -->
