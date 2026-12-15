---
title: Debounce and throttle practice
description: A hand-written debounce and throttle attempt, kept as written.
tags: [javascript, practice, debounce]
level: beginner
status: draft
updated: 2026-08-19
---

# Debounce and throttle practice

What this is: a scratchpad file converted from `debounce-throttle.js`; the code below is the original text, unchanged.

```js
const deBounceFunc = (fn, delay) => {
    let timeoutId;

    return (...args) => {
        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
};

function throttle(func, delay) {
    let isThrottled = false;

    return function (...args) {
        // If locked, ignore the function call
        if (isThrottled) return;

        // Execute the main function
        func.apply(this, args);
        isThrottled = true;

        // Reset the lock after the delay expires
        setTimeout(() => {
            isThrottled = false;
        }, delay);
    };
}
```

<!-- nav:start -->

---

[← Previous](./01-scratchpad.md) · [Folder index](./README.md)

<!-- nav:end -->
