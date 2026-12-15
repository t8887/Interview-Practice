---
title: JavaScript — MNC & Product Company Frequently Asked Questions
description: Notes on JavaScript — MNC & Product Company Frequently Asked Questions.
tags: [javascript, notes]
level: intermediate
status: draft
updated: 2026-04-15
---

# JavaScript — MNC & Product Company Frequently Asked Questions

> Sources: Glassdoor, AmbitionBox, GreatFrontend, Stackademic, GeeksforGeeks, LinkedIn interview experiences
> Companies: Google, Amazon, Flipkart, Atlassian, Razorpay, CRED, Swiggy, Zerodha, Microsoft, Paytm, PhonePe

---

## Output-Based Questions (Most Repeated Category)

### Q1. What is the output?

```js
console.log(typeof null);        // ?
console.log(typeof undefined);   // ?
console.log(null == undefined);  // ?
console.log(null === undefined); // ?
```

<details>
<summary>Answer</summary>

`"object"`, `"undefined"`, `true`, `false`
`typeof null` is a famous JS bug (since JS v1). `==` does type coercion, `===` does not.

</details>

### Q2. What is the output?

```js
console.log(1 + "2" + "2");   // ?
console.log(1 + +"2" + "2");  // ?
console.log("A" - "B" + "2"); // ?
console.log("A" - "B" + 2);   // ?
```

<details>
<summary>Answer</summary>

`"122"`, `"32"`, `"NaN2"`, `NaN`
`+` with string = concatenation. `-` always converts to number. `+"2"` is unary plus = `2`.

</details>

### Q3. What is the output?

```js
var a = 1;
function foo() {
    console.log(a); // ?
    var a = 2;
    console.log(a); // ?
}
foo();
```

**Where asked:** Flipkart, Razorpay

<details>
<summary>Answer</summary>

`undefined`, `2`
`var a` is hoisted to top of function (declaration, not assignment). First log sees hoisted `undefined`.

</details>

### Q4. What is the output?

```js
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 1000);
}
```

**Where asked:** Google, Amazon

<details>
<summary>Answer</summary>

`3, 3, 3` — `var` has function scope, all closures share the same `i` which is `3` after loop.
**Follow-up: How to fix?** Use `let`, IIFE, or `setTimeout` 3rd arg: `setTimeout(console.log, 1000, i)`

</details>

### Q5. What is the output?

```js
const obj = { a: 1, b: 2, c: 3 };
const { a, ...rest } = obj;
console.log(rest); // ?
```

**Where asked:** Atlassian

<details>
<summary>Answer</summary>

`{ b: 2, c: 3 }` — destructuring with rest collects remaining properties.

</details>

### Q6. What is the output?

```js
console.log([] == false);   // ?
console.log([] == ![]);     // ?
console.log('' == false);   // ?
console.log(0 == '');       // ?
```

<details>
<summary>Answer</summary>

`true`, `true`, `true`, `true`
All due to type coercion. `![]` = `false`, `[]` converts to `""` → `0`, `false` → `0`.

</details>

## Closures & Scope (Asked at Almost Every Company)

### Q7. Create a function that runs only once

<details>
<summary>Answer</summary>

```js
function once(fn) {
    let called = false;
    return function (...args) {
        if (!called) {
            called = true;
            return fn.apply(this, args);
        }
    };
}
```

> **Where asked:** Flipkart, Razorpay, PhonePe, Amazon

</details>

### Q8. Explain closure with a practical example

<details>
<summary>Answer</summary>

A closure is a function that remembers variables from its outer (enclosing) scope even after the outer function has returned. Practical uses: data privacy, function factories, event handlers, memoization, module pattern.

</details>

### Q9. Implement a counter using closures

<details>
<summary>Answer</summary>

```js
function createCounter() {
    let count = 0;
    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count,
    };
}
```

> **Where asked:** Swiggy, Paytm, Intuit

</details>

### Q10. What is the Temporal Dead Zone (TDZ)?

<details>
<summary>Answer</summary>

The period between entering a scope and the point where a `let`/`const` variable is declared. Accessing the variable in this zone throws `ReferenceError`. `var` doesn't have TDZ — it's hoisted with `undefined`.

</details>

## Promises & Async (Top 3 Most Asked Topic)

### Q11. What is the output?

```js
console.log('start');
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
console.log('end');
```

**Where asked:** Every single company. Period.

<details>
<summary>Answer</summary>

`start`, `end`, `promise`, `timeout`
Microtasks (Promises) execute before macrotasks (setTimeout).

</details>

### Q12. Implement Promise.all from scratch

<details>
<summary>Answer</summary>

```js
function promiseAll(promises) {
    return new Promise((resolve, reject) => {
        const results = [];
        let completed = 0;
        if (promises.length === 0) return resolve([]);

        promises.forEach((p, i) => {
            Promise.resolve(p).then(value => {
                results[i] = value;
                completed++;
                if (completed === promises.length) resolve(results);
            }).catch(reject);
        });
    });
}
```

> **Where asked:** Google, Amazon, Flipkart, Atlassian, Microsoft

</details>

### Q13. Implement Promise.allSettled from scratch

<details>
<summary>Answer</summary>

```js
function promiseAllSettled(promises) {
    return Promise.all(
        promises.map(p =>
            Promise.resolve(p)
                .then(value => ({ status: 'fulfilled', value }))
                .catch(reason => ({ status: 'rejected', reason }))
        )
    );
}
```

</details>

### Q14. What is the difference between Promise.all, Promise.allSettled, Promise.race, Promise.any?

<details>
<summary>Answer</summary>

| Method | Resolves when... | Rejects when... |
|--------|-----------------|-----------------|
| `all` | All resolve | First rejection |
| `allSettled` | All settle (resolve or reject) | Never rejects |
| `race` | First to settle (resolve OR reject) | First to settle if it rejects |
| `any` | First to resolve | All reject (AggregateError) |

</details>

### Q15. Implement retry with exponential backoff

<details>
<summary>Answer</summary>

```js
async function retry(fn, retries = 3, delay = 1000) {
    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (err) {
            if (i === retries - 1) throw err;
            await new Promise(r => setTimeout(r, delay * Math.pow(2, i)));
        }
    }
}
```

> **Where asked:** Amazon, Razorpay, Atlassian

</details>

## `this` Keyword & Binding (Trick Question Favorite)

### Q16. What is the output?

```js
const obj = {
    name: 'Alice',
    greet: function () { console.log(this.name); },
    greetArrow: () => { console.log(this.name); },
};
obj.greet();       // ?
obj.greetArrow();  // ?
```

<details>
<summary>Answer</summary>

`"Alice"`, `undefined`
Arrow functions don't have their own `this` — they use the enclosing lexical `this` (window/global).

</details>

### Q17. What is the output?

```js
const obj = {
    name: 'Bob',
    greet() { console.log(this.name); }
};
const fn = obj.greet;
fn(); // ?
```

<details>
<summary>Answer</summary>

`undefined` (strict mode: `TypeError`). When extracted, `this` is lost.
**Fix:** `const fn = obj.greet.bind(obj);`

</details>

### Q18. Implement Function.prototype.bind polyfill

<details>
<summary>Answer</summary>

```js
Function.prototype.myBind = function (context, ...args) {
    const fn = this;
    return function (...innerArgs) {
        return fn.apply(context, [...args, ...innerArgs]);
    };
};
```

> **Where asked:** Flipkart, Amazon, Zerodha, PhonePe, Razorpay

</details>

## Prototypes & Inheritance

### Q19. What is the prototype chain?

<details>
<summary>Answer</summary>

Every object has `__proto__` pointing to its constructor's `prototype`. When accessing a property, JS walks up the chain: `obj → Object.getPrototypeOf(obj) → ... → Object.prototype → null`.

</details>

### Q20. What is the output?

```js
function Person(name) { this.name = name; }
Person.prototype.greet = function () { return `Hi, I'm ${this.name}`; };

const p = new Person('Alice');
console.log(p.hasOwnProperty('name'));  // ?
console.log(p.hasOwnProperty('greet')); // ?
```

<details>
<summary>Answer</summary>

`true`, `false` — `name` is own property, `greet` is on the prototype.

</details>

## Event Loop & Async Execution (Senior Level Filter)

### Q21. What is the output?

```js
async function foo() {
    console.log('foo start');
    await bar();
    console.log('foo end');
}

async function bar() {
    console.log('bar');
}

console.log('start');
foo();
console.log('end');
```

**Where asked:** Google, Flipkart

<details>
<summary>Answer</summary>

`start`, `foo start`, `bar`, `end`, `foo end`
`await` pauses `foo`, schedules rest as microtask. Sync code continues first.

</details>

### Q22. What is the output?

```js
setTimeout(() => console.log(1), 0);
setImmediate(() => console.log(2));
process.nextTick(() => console.log(3));
Promise.resolve().then(() => console.log(4));
console.log(5);
```

<details>
<summary>Answer</summary>

`5`, `3`, `4`, `1`, `2` (1 and 2 order may vary in main module)
**Priority:** Sync → nextTick → Promise → setTimeout → setImmediate

</details>

## Polyfills (Coding Round Staple)

### Q23. Implement Array.prototype.map polyfill

<details>
<summary>Answer</summary>

```js
Array.prototype.myMap = function (cb, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (i in this) result[i] = cb.call(thisArg, this[i], i, this);
    }
    return result;
};
```

> **Where asked:** Almost every product company in India

</details>

### Q24. Implement Array.prototype.reduce polyfill

<details>
<summary>Answer</summary>

```js
Array.prototype.myReduce = function (cb, initialValue) {
    let acc = initialValue;
    let startIndex = 0;
    if (acc === undefined) {
        acc = this[0];
        startIndex = 1;
    }
    for (let i = startIndex; i < this.length; i++) {
        acc = cb(acc, this[i], i, this);
    }
    return acc;
};
```

</details>

### Q25. Implement debounce and throttle

<details>
<summary>Answer</summary>

```js
// Debounce: wait until user stops calling for `delay` ms
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// Throttle: call at most once every `limit` ms
function throttle(fn, limit) {
    let inThrottle = false;
    return function (...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}
```

> **Where asked:** Swiggy, Flipkart, Razorpay, Amazon, Atlassian, CRED

</details>

### Q26. Implement Array.prototype.flat (deep flatten)

<details>
<summary>Answer</summary>

```js
function flatten(arr, depth = 1) {
    return depth > 0
        ? arr.reduce((acc, val) =>
            acc.concat(Array.isArray(val) ? flatten(val, depth - 1) : val), [])
        : arr.slice();
}
```

</details>

## ES6+ Features (Quick Fire)

### Q27. What is the difference between `var`, `let`, and `const`?

<details>
<summary>Answer</summary>

| Feature | `var` | `let` | `const` |
|---------|-------|-------|---------|
| Scope | Function | Block | Block |
| Hoisting | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Re-declaration | Yes | No | No |
| Re-assignment | Yes | Yes | No |
| Global object property | Yes | No | No |

</details>

### Q28. What are generators and when would you use them?

<details>
<summary>Answer</summary>

Functions that can pause/resume execution with `yield`. Use cases: lazy evaluation, infinite sequences, async iteration, custom iterators.

</details>

### Q29. What is the difference between `==` and `===`?

<details>
<summary>Answer</summary>

`==` does type coercion before comparison. `===` checks type AND value without coercion. Always use `===` except when intentionally comparing with `null` (`val == null` catches both `null` and `undefined`).

</details>

### Q30. What are WeakMap and WeakSet?

<details>
<summary>Answer</summary>

Collections that hold "weak" references to objects — they don't prevent garbage collection. Keys in `WeakMap` must be objects. Not iterable. Use cases: storing metadata about objects, private data, DOM node data.

</details>

## DOM & Browser (Frontend Rounds)

### Q31. What is event delegation?

**Where asked:** Flipkart, Amazon

<details>
<summary>Answer</summary>

Attaching a single event listener to a **parent** element instead of multiple children. Works because of event **bubbling**. More memory-efficient, handles dynamically added elements.

</details>

### Q32. What is the difference between `stopPropagation()` and `preventDefault()`?

<details>
<summary>Answer</summary>

`stopPropagation()` stops the event from bubbling up to parent elements. `preventDefault()` stops the default browser action (form submit, link navigation) but event still bubbles.

</details>

### Q33. Explain event capturing vs event bubbling

<details>
<summary>Answer</summary>

**Capturing** (top-down): event goes from `window → document → ... → target`. **Bubbling** (bottom-up): event goes from `target → ... → document → window`. Default is bubbling. Use `addEventListener(event, fn, true)` for capturing.

</details>

## Miscellaneous Must-Know

### Q34. What is the difference between deep copy and shallow copy?

<details>
<summary>Answer</summary>

**Shallow copy** copies top-level properties (spread, `Object.assign`). Nested objects are still shared references. **Deep copy** recursively copies everything (`structuredClone()`, `JSON.parse(JSON.stringify(obj))` with caveats).

</details>

### Q35. What is currying? Implement a curry function

<details>
<summary>Answer</summary>

```js
function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }
        return function (...args2) {
            return curried.apply(this, [...args, ...args2]);
        };
    };
}
// Usage: curry(add)(1)(2)(3) === 6
```

> **Where asked:** Flipkart, Swiggy, Intuit, Atlassian

</details>

### Q36. What is memoization? Implement it

<details>
<summary>Answer</summary>

```js
function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) return cache.get(key);
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}
```

> **Where asked:** Google, Amazon, Razorpay

</details>

### Q37. Implement `pipe` and `compose`

<details>
<summary>Answer</summary>

```js
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
```

</details>

### Q38. What is the difference between `call`, `apply`, and `bind`?

<details>
<summary>Answer</summary>

All set `this` context.

- `call(context, arg1, arg2)` — invokes immediately, args individually
- `apply(context, [arg1, arg2])` — invokes immediately, args as array
- `bind(context, arg1)` — returns new function, doesn't invoke immediately

</details>

### Q39. What are the different ways to create objects in JavaScript?

<details>
<summary>Answer</summary>

1. Object literal: `{}`
2. `new Object()`
3. `Object.create(proto)`
4. Constructor function: `new Person()`
5. Class: `new class Person {}`
6. Factory function

</details>

### Q40. Implement `Promise.race` from scratch

<details>
<summary>Answer</summary>

```js
function promiseRace(promises) {
    return new Promise((resolve, reject) => {
        promises.forEach(p => {
            Promise.resolve(p).then(resolve).catch(reject);
        });
    });
}
```

</details>

<!-- nav:start -->

---

[← Previous](./03-pattern-based-must-know.md) · [Folder index](./README.md) · [Next →](./05-output-puzzles.md)

<!-- nav:end -->
