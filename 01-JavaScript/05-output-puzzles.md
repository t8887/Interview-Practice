# JavaScript Tricky Output Puzzles — The Ultimate Interview List

> Sources: Lydia Hallie's JS Questions, GeeksforGeeks, AmbitionBox, Glassdoor, LeetCode Discuss, HackerRank, GreatFrontEnd
> Companies: Google, Amazon, Flipkart, Atlassian, Razorpay, CRED, Swiggy, Microsoft, Paytm, Meesho, PhonePe, Uber, Meta
> **Rule: Try to answer BEFORE looking at the output. That's how you actually learn.**
> 📂 **Answers:** inside each puzzle, under “Output and why”.

---

## SECTION 1: HOISTING & TEMPORAL DEAD ZONE (TDZ)

### P1. var hoisting vs let TDZ
```javascript
function sayHi() {
  console.log(name);
  console.log(age);
  var name = 'Lydia';
  let age = 21;
}
sayHi();
```

<details>
<summary>Output and why</summary>

**Output:** `undefined` then `ReferenceError: Cannot access 'age' before initialization`
**Why:** `var` declarations are hoisted and initialized as `undefined`. `let` is hoisted but NOT initialized — accessing it before declaration throws a ReferenceError (Temporal Dead Zone).

</details>

---

### P2. Function-scoped var hoisting trap
```javascript
var a = 1;
function foo() {
  console.log(a);
  var a = 2;
  console.log(a);
}
foo();
```

<details>
<summary>Output and why</summary>

**Output:** `undefined`, `2`
**Why:** `var a` inside `foo` is hoisted to the top of the function. The local `a` shadows the global one. First log sees hoisted `undefined`, second sees assigned `2`.

</details>

---

### P3. let TDZ inside function with outer const
```javascript
const randomValue = 21;
function getInfo() {
  console.log(typeof randomValue);
  const randomValue = 'Lydia';
}
getInfo();
```

<details>
<summary>Output and why</summary>

**Output:** `ReferenceError`
**Why:** Even `typeof` doesn't save you from TDZ. The local `const randomValue` shadows the outer one and is in TDZ at the time of access.

</details>

---

### P4. Function declaration vs expression hoisting
```javascript
console.log(foo());
console.log(bar());

function foo() { return 'foo'; }
var bar = function() { return 'bar'; };
```

<details>
<summary>Output and why</summary>

**Output:** `"foo"` then `TypeError: bar is not a function`
**Why:** Function declarations are fully hoisted (name + body). Function expressions assigned to `var` only hoist the variable as `undefined` — calling `undefined()` throws TypeError.

</details>

---

## SECTION 2: CLOSURES & SCOPE

### P5. The classic for-loop + var + setTimeout
```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1);
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 1);
}
```

<details>
<summary>Output and why</summary>

**Output:** `3 3 3` then `0 1 2`
**Why:** `var` is function-scoped — all callbacks share the SAME `i` (which is `3` after loop). `let` is block-scoped — each iteration gets its own `j`.

</details>

---

### P6. Closure + catch block scope
```javascript
(() => {
  let x, y;
  try {
    throw new Error();
  } catch (x) {
    (x = 1), (y = 2);
    console.log(x);
  }
  console.log(x);
  console.log(y);
})();
```

<details>
<summary>Output and why</summary>

**Output:** `1`, `undefined`, `2`
**Why:** The `catch(x)` creates a NEW block-scoped `x` that shadows the outer `x`. Inside catch, `x = 1` modifies the catch-scoped `x`, but `y = 2` modifies the outer `y`. Outside catch, the outer `x` is still `undefined`.

</details>

---

### P7. IIFE accidental global
```javascript
(() => {
  let x = (y = 10);
})();
console.log(typeof x);
console.log(typeof y);
```

<details>
<summary>Output and why</summary>

**Output:** `"undefined"`, `"number"`
**Why:** `y = 10` has no `let/var/const` — it becomes an implicit global. `let x` is scoped to the IIFE. Outside, `x` doesn't exist but `y` does.

</details>

---

### P8. Memoization closure cache
```javascript
const add = () => {
  const cache = {};
  return num => {
    if (num in cache) {
      return `From cache! ${cache[num]}`;
    } else {
      const result = num + 10;
      cache[num] = result;
      return `Calculated! ${result}`;
    }
  };
};

const addFunction = add();
console.log(addFunction(10));
console.log(addFunction(10));
console.log(addFunction(5 * 2));
```

<details>
<summary>Output and why</summary>

**Output:** `"Calculated! 20"`, `"From cache! 20"`, `"From cache! 20"`
**Why:** First call calculates and caches `10 → 20`. Second call finds `10` in cache. Third call: `5 * 2 = 10`, also found in cache. The closure keeps `cache` alive across calls.

</details>

---

## SECTION 3: `this` KEYWORD TRAPS

### P9. Arrow function this in object
```javascript
const shape = {
  radius: 10,
  diameter() {
    return this.radius * 2;
  },
  perimeter: () => 2 * Math.PI * this.radius,
};
console.log(shape.diameter());
console.log(shape.perimeter());
```

<details>
<summary>Output and why</summary>

**Output:** `20`, `NaN`
**Why:** `diameter()` is a regular method — `this` refers to `shape`. `perimeter` is an arrow function — `this` refers to the surrounding (global/module) scope, where `this.radius` is `undefined`. `2 * Math.PI * undefined = NaN`.

</details>

---

### P10. this with call() inside setTimeout
```javascript
var status = '😎';
setTimeout(() => {
  const status = '😍';
  const data = {
    status: '🥑',
    getStatus() {
      return this.status;
    },
  };
  console.log(data.getStatus());
  console.log(data.getStatus.call(this));
}, 0);
```

<details>
<summary>Output and why</summary>

**Output:** `"🥑"`, `"😎"`
**Why:** `data.getStatus()` — `this` is `data`, so `"🥑"`. `.call(this)` — the `this` in the arrow function callback is the outer `this` (global/window where `var status = '😎'`).

</details>

---

### P11. Arrow function in object method
```javascript
const user = {
  email: "my@email.com",
  updateEmail: email => {
    this.email = email;
  }
};
user.updateEmail("new@email.com");
console.log(user.email);
```

<details>
<summary>Output and why</summary>

**Output:** `"my@email.com"`
**Why:** Arrow functions don't have their own `this`. `this.email = email` modifies `this` from the enclosing scope (global), NOT `user`. The `user.email` property is untouched.

</details>

---

### P12. Constructor returning an object
```javascript
function Car() {
  this.make = 'Lamborghini';
  return { make: 'Maserati' };
}
const myCar = new Car();
console.log(myCar.make);
```

<details>
<summary>Output and why</summary>

**Output:** `"Maserati"`
**Why:** When a constructor explicitly returns an object, that object replaces the default `this`. If it returns a primitive, the `this` is used instead.

</details>

---

## SECTION 4: TYPE COERCION & OPERATORS

### P13. String + Number concatenation chain
```javascript
console.log(1 + "2" + "2");
console.log(1 + +"2" + "2");
console.log("A" - "B" + "2");
console.log("A" - "B" + 2);
```

<details>
<summary>Output and why</summary>

**Output:** `"122"`, `"32"`, `"NaN2"`, `NaN`
**Why:**
- `1 + "2"` → `"12"` + `"2"` → `"122"` (string concat)
- `+"2"` is unary plus → `2`, so `1 + 2 = 3`, then `3 + "2"` → `"32"`
- `"A" - "B"` → `NaN`, then `NaN + "2"` → `"NaN2"` (string concat)
- `NaN + 2` → `NaN` (number operation)

</details>

---

### P14. Tricky equality and typeof
```javascript
console.log(typeof null);
console.log(typeof undefined);
console.log(null == undefined);
console.log(null === undefined);
```

<details>
<summary>Output and why</summary>

**Output:** `"object"`, `"undefined"`, `true`, `false`
**Why:** `typeof null` is `"object"` (historic JS bug). `null == undefined` is `true` (spec rule). `null === undefined` is `false` (different types).

</details>

---

### P15. Double negation and typeof trap
```javascript
console.log(!typeof name === 'object');
console.log(!typeof name === 'string');
```

<details>
<summary>Output and why</summary>

**Output:** `false`, `false`
**Why:** `typeof name` returns `"string"`. `!"string"` → `false` (truthy string negated). `false === 'object'` → `false`. `false === 'string'` → `false`. Operator precedence: `!` runs before `===`.

</details>

---

### P16. typeof typeof
```javascript
console.log(typeof typeof 1);
```

<details>
<summary>Output and why</summary>

**Output:** `"string"`
**Why:** `typeof 1` → `"number"` (a string). `typeof "number"` → `"string"`.

</details>

---

### P17. Unary plus, negation, and boolean
```javascript
console.log(+true);
console.log(!'Lydia');
```

<details>
<summary>Output and why</summary>

**Output:** `1`, `false`
**Why:** `+true` converts boolean to number → `1`. `!'Lydia'` → any non-empty string is truthy, negated → `false`.

</details>

---

### P18. new Number() vs primitive
```javascript
let a = 3;
let b = new Number(3);
let c = 3;

console.log(a == b);
console.log(a === b);
console.log(b === c);
```

<details>
<summary>Output and why</summary>

**Output:** `true`, `false`, `false`
**Why:** `a == b` → coercion makes them equal. `a === b` → `a` is primitive, `b` is object → `false`. `b === c` → same thing, object vs primitive.

</details>

---

### P19. Falsy values trap
```javascript
console.log(!!0);
console.log(!!new Number(0));
console.log(!!'');
console.log(!!new Boolean(false));
console.log(!!undefined);
```

<details>
<summary>Output and why</summary>

**Output:** `false`, `true`, `false`, `true`, `false`
**Why:** `0`, `''`, `undefined` are falsy. But `new Number(0)` and `new Boolean(false)` are OBJECTS — all objects are truthy, even if they wrap a falsy value!

</details>

---

## SECTION 5: OBJECTS, REFERENCES & MUTATION

### P20. Object as key (toString trap)
```javascript
const a = {};
const b = { key: 'b' };
const c = { key: 'c' };

a[b] = 123;
a[c] = 456;

console.log(a[b]);
```

<details>
<summary>Output and why</summary>

**Output:** `456`
**Why:** Object keys are strings. Both `b` and `c` get converted to `"[object Object]"`. So `a["[object Object]"]` is first set to `123`, then overwritten to `456`.

</details>

---

### P21. Reference vs value assignment
```javascript
let person = { name: 'Lydia' };
const members = [person];
person = null;

console.log(members);
```

<details>
<summary>Output and why</summary>

**Output:** `[{ name: "Lydia" }]`
**Why:** `person = null` reassigns the `person` variable, but the object `{ name: "Lydia" }` still exists in `members[0]`. The array holds a reference to the OBJECT, not to the variable.

</details>

---

### P22. Object.freeze shallow freeze
```javascript
const person = {
  name: 'Lydia',
  address: { street: '100 Main St' },
};
Object.freeze(person);
person.address.street = '101 Main St';
console.log(person.address.street);
```

<details>
<summary>Output and why</summary>

**Output:** `"101 Main St"`
**Why:** `Object.freeze()` is shallow — it freezes top-level properties. Nested objects are NOT frozen. `person.address` is a reference that can still be mutated.

</details>

---

### P23. Object.defineProperty hidden property
```javascript
const person = { name: 'Lydia' };
Object.defineProperty(person, 'age', { value: 21 });

console.log(person);
console.log(Object.keys(person));
```

<details>
<summary>Output and why</summary>

**Output:** `{ name: "Lydia", age: 21 }`, `["name"]`
**Why:** `Object.defineProperty` defaults `enumerable` to `false`. The property exists but won't show up in `Object.keys()`, `for...in`, or `JSON.stringify`.

</details>

---

### P24. Duplicate keys in object literal
```javascript
const obj = { a: 'one', b: 'two', a: 'three' };
console.log(obj);
```

<details>
<summary>Output and why</summary>

**Output:** `{ a: "three", b: "two" }`
**Why:** Duplicate keys in an object literal — the last one wins. The first `a` is silently overwritten.

</details>

---

### P25. Pass by reference vs value
```javascript
function getInfo(member, year) {
  member.name = 'Lydia';
  year = '1998';
}

const person = { name: 'Sarah' };
const birthYear = '1997';

getInfo(person, birthYear);
console.log(person, birthYear);
```

<details>
<summary>Output and why</summary>

**Output:** `{ name: "Lydia" }`, `"1997"`
**Why:** Objects are passed by reference — mutating `member.name` changes the original. Primitives (strings) are passed by value — `year = '1998'` creates a local copy.

</details>

---

## SECTION 6: EVENT LOOP, PROMISES & ASYNC

### P26. setTimeout order
```javascript
const foo = () => console.log('First');
const bar = () => setTimeout(() => console.log('Second'));
const baz = () => console.log('Third');

bar();
foo();
baz();
```

<details>
<summary>Output and why</summary>

**Output:** `"First"`, `"Third"`, `"Second"`
**Why:** `bar()` schedules `"Second"` to the macrotask queue. `foo()` logs immediately. `baz()` logs immediately. After call stack is empty, the setTimeout callback runs.

</details>

---

### P27. Promise vs setTimeout execution order
```javascript
console.log('Start');

setTimeout(() => console.log('Timeout'), 0);

Promise.resolve().then(() => console.log('Promise'));

console.log('End');
```

<details>
<summary>Output and why</summary>

**Output:** `"Start"`, `"End"`, `"Promise"`, `"Timeout"`
**Why:** Synchronous code runs first (`Start`, `End`). Microtasks (Promises) run before macrotasks (setTimeout). So `Promise` before `Timeout`.

</details>

---

### P28. Async function returns a Promise
```javascript
async function getData() {
  return await Promise.resolve('I made it!');
}
const data = getData();
console.log(data);
```

<details>
<summary>Output and why</summary>

**Output:** `Promise {<pending>}`
**Why:** `async` functions ALWAYS return a Promise. Without `await` on the caller side, you get the pending Promise object, not the resolved value.

</details>

---

### P29. Promise.all with rejection
```javascript
const promise1 = Promise.resolve('First');
const promise2 = Promise.resolve('Second');
const promise3 = Promise.reject('Third');
const promise4 = Promise.resolve('Fourth');

const runPromises = async () => {
  const res1 = await Promise.all([promise1, promise2]);
  const res2 = await Promise.all([promise3, promise4]);
  return [res1, res2];
};

runPromises()
  .then(res => console.log(res))
  .catch(err => console.log(err));
```

<details>
<summary>Output and why</summary>

**Output:** `"Third"`
**Why:** `Promise.all` rejects as soon as ANY promise rejects. `res1` resolves fine. `res2` contains `promise3` which rejects — the whole `runPromises` rejects, caught by `.catch()`.

</details>

---

### P30. Complex microtask/macrotask ordering
```javascript
const myPromise = Promise.resolve(Promise.resolve('Promise'));

function funcOne() {
  setTimeout(() => console.log('Timeout 1!'), 0);
  myPromise.then(res => res).then(res => console.log(`${res} 1!`));
  console.log('Last line 1!');
}

async function funcTwo() {
  const res = await myPromise;
  console.log(`${res} 2!`);
  setTimeout(() => console.log('Timeout 2!'), 0);
  console.log('Last line 2!');
}

funcOne();
funcTwo();
```

<details>
<summary>Output and why</summary>

**Output:** `"Last line 1!"`, `"Promise 2!"`, `"Last line 2!"`, `"Promise 1!"`, `"Timeout 1!"`, `"Timeout 2!"`
**Why:**
1. `funcOne()`: setTimeout → macrotask queue. Promise `.then` → microtask queue. `"Last line 1!"` logs immediately.
2. `funcTwo()`: hits `await` → pauses, yields to microtask queue.
3. Microtask: `funcTwo` resumes → `"Promise 2!"`, schedules Timeout 2, `"Last line 2!"`.
4. Microtask: `funcOne`'s `.then` chain completes → `"Promise 1!"`.
5. Macrotasks: `"Timeout 1!"`, `"Timeout 2!"`.

</details>

---

## SECTION 7: ARRAYS & BUILT-IN METHODS

### P31. push() returns length, not array
```javascript
let newList = [1, 2, 3].push(4);
console.log(newList.push(5));
```

<details>
<summary>Output and why</summary>

**Output:** `TypeError: newList.push is not a function`
**Why:** `[1,2,3].push(4)` returns `4` (the new length), NOT the array. So `newList = 4`. `4.push(5)` → TypeError because numbers don't have a `push` method.

</details>

---

### P32. reduce without initial value
```javascript
[1, 2, 3, 4].reduce((x, y) => console.log(x, y));
```

<details>
<summary>Output and why</summary>

**Output:** `1 2`, `undefined 3`, `undefined 4`
**Why:** No initial accumulator — first element (`1`) is used as initial `x`. `console.log` returns `undefined`, which becomes the new accumulator for next iteration.

</details>

---

### P33. map with implicit return
```javascript
[1, 2, 3].map(num => {
  if (typeof num === 'number') return;
  return num * 2;
});
```

<details>
<summary>Output and why</summary>

**Output:** `[undefined, undefined, undefined]`
**Why:** `typeof num === 'number'` is always `true` for all elements. `return;` (no value) returns `undefined`. The second `return` is never reached.

</details>

---

### P34. indexOf returns 0 (falsy!)
```javascript
const groceries = ['banana', 'apple', 'peanuts'];

if (groceries.indexOf('banana')) {
  console.log('We have to buy bananas!');
} else {
  console.log("We don't have to buy bananas!");
}
```

<details>
<summary>Output and why</summary>

**Output:** `"We don't have to buy bananas!"`
**Why:** `indexOf('banana')` returns `0` (found at index 0). `0` is falsy! The `if` condition fails. Use `indexOf() !== -1` or `.includes()` instead.

</details>

---

### P35. splice vs slice
```javascript
const fruit = ['🍌', '🍊', '🍎'];
fruit.slice(0, 1);
fruit.splice(0, 1);
fruit.unshift('🍇');
console.log(fruit);
```

<details>
<summary>Output and why</summary>

**Output:** `['🍇', '🍊', '🍎']`
**Why:** `slice(0,1)` returns `['🍌']` but does NOT mutate. `splice(0,1)` removes `'🍌'` (mutates). `unshift('🍇')` adds to start. Result: `['🍇', '🍊', '🍎']`.

</details>

---

## SECTION 8: PROTOTYPES, CLASSES & MISC

### P36. Static method not on instance
```javascript
class Chameleon {
  static colorChange(newColor) {
    this.newColor = newColor;
    return this.newColor;
  }
  constructor({ newColor = 'green' } = {}) {
    this.newColor = newColor;
  }
}
const freddie = new Chameleon({ newColor: 'purple' });
console.log(freddie.colorChange('orange'));
```

<details>
<summary>Output and why</summary>

**Output:** `TypeError: freddie.colorChange is not a function`
**Why:** `static` methods live on the class itself, NOT on instances. `Chameleon.colorChange('orange')` would work, but `freddie.colorChange()` throws.

</details>

---

### P37. Arrow function has no prototype
```javascript
function giveLydiaPizza() {
  return 'Here is pizza!';
}
const giveLydiaChocolate = () =>
  "Here's chocolate...";

console.log(giveLydiaPizza.prototype);
console.log(giveLydiaChocolate.prototype);
```

<details>
<summary>Output and why</summary>

**Output:** `{ constructor: ... }`, `undefined`
**Why:** Regular functions have a `prototype` property. Arrow functions do NOT — they can't be used as constructors.

</details>

---

### P38. Symbol uniqueness
```javascript
console.log(Number(2) === Number(2));
console.log(Boolean(false) === Boolean(false));
console.log(Symbol('foo') === Symbol('foo'));
```

<details>
<summary>Output and why</summary>

**Output:** `true`, `true`, `false`
**Why:** `Number(2)` and `Boolean(false)` as functions (without `new`) return primitives → same value = equal. Every `Symbol()` call creates a unique, guaranteed-different symbol.

</details>

---

### P39. hasOwnProperty with number keys & Set
```javascript
const obj = { 1: 'a', 2: 'b', 3: 'c' };
const set = new Set([1, 2, 3, 4, 5]);

console.log(obj.hasOwnProperty('1'));
console.log(obj.hasOwnProperty(1));
console.log(set.has('1'));
console.log(set.has(1));
```

<details>
<summary>Output and why</summary>

**Output:** `true`, `true`, `false`, `true`
**Why:** Object keys are always strings — both `'1'` and `1` work with `hasOwnProperty` because `1` is coerced to `'1'`. Sets use strict equality (`===`) — `'1' !== 1`.

</details>

---

### P40. Automatic semicolon insertion (ASI)
```javascript
function nums(a, b) {
  if (a > b) console.log('a is bigger');
  else console.log('b is bigger');
  return
  a + b;
}
console.log(nums(4, 2));
console.log(nums(1, 2));
```

<details>
<summary>Output and why</summary>

**Output:** `"a is bigger"` then `undefined`, `"b is bigger"` then `undefined`
**Why:** JavaScript's ASI inserts a semicolon after `return`. So `return;` returns `undefined`. The `a + b` is unreachable dead code. Always put the return value on the same line!

</details>

---

## BONUS SECTION: MIND-BENDERS

### P41. Logical operators with truthy/falsy objects
```javascript
const one = false || {} || null;
const two = null || false || '';
const three = [] || 0 || true;

console.log(one, two, three);
```

<details>
<summary>Output and why</summary>

**Output:** `{}`, `""`, `[]`
**Why:** `||` returns the first truthy value (or the last value if all falsy).
- `false || {}` → `{}` (truthy, stops here)
- `null || false || ''` → `''` (all falsy, returns last)
- `[] || 0` → `[]` (empty array is truthy!)

</details>

---

### P42. Template literal tagged function
```javascript
function getPersonInfo(one, two, three) {
  console.log(one);
  console.log(two);
  console.log(three);
}

const person = 'Lydia';
const age = 21;

getPersonInfo`${person} is ${age} years old`;
```

<details>
<summary>Output and why</summary>

**Output:** `["", " is ", " years old"]`, `"Lydia"`, `21`
**Why:** Tagged templates pass the string parts as an array first, then each interpolated value as separate arguments.

</details>

---

### P43. for...in vs for...of
```javascript
const arr = ['☕', '💻', '🍷', '🍫'];

for (let item in arr) {
  console.log(item);
}
for (let item of arr) {
  console.log(item);
}
```

<details>
<summary>Output and why</summary>

**Output:** `"0" "1" "2" "3"` then `"☕" "💻" "🍷" "🍫"`
**Why:** `for...in` iterates over enumerable property KEYS (indices as strings). `for...of` iterates over iterable VALUES.

</details>

---

### P44. Destructuring rename trap
```javascript
const { firstName: myName } = { firstName: 'Lydia' };
console.log(firstName);
```

<details>
<summary>Output and why</summary>

**Output:** `ReferenceError: firstName is not defined`
**Why:** `{ firstName: myName }` extracts `firstName` and renames it to `myName`. The variable `firstName` is never created — only `myName` exists.

</details>

---

### P45. setInterval persists after null assignment
```javascript
let config = {
  alert: setInterval(() => {
    console.log('Alert!');
  }, 1000),
};
config = null;
```

<details>
<summary>Output and why</summary>

**Output:** `"Alert!"` keeps logging every second forever
**Why:** `setInterval` returns a timer ID and registers the callback with the runtime. Setting `config = null` loses the reference to the ID, but the timer is still active. You'd need `clearInterval(config.alert)` BEFORE nullifying.

</details>

---

### P46. Promise.resolve + then vs async/await order
```javascript
const myPromise = () => Promise.resolve('I have resolved!');

function firstFunction() {
  myPromise().then(res => console.log(res));
  console.log('second');
}

async function secondFunction() {
  console.log(await myPromise());
  console.log('second');
}

firstFunction();
secondFunction();
```

<details>
<summary>Output and why</summary>

**Output:** `"second"`, `"I have resolved!"`, `"I have resolved!"`, `"second"`
**Why:**
- `firstFunction`: `.then()` is async (microtask), `"second"` logs immediately.
- `secondFunction`: `await` pauses execution, resumes after microtask.
- Order: sync `"second"` → microtask from firstFunction's `.then` → microtask from secondFunction's `await` → `"second"` from secondFunction.

</details>

---

### P47. Getter returns undefined
```javascript
const config = {
  languages: [],
  set language(lang) {
    return this.languages.push(lang);
  },
};
console.log(config.language);
```

<details>
<summary>Output and why</summary>

**Output:** `undefined`
**Why:** There's a `set` but no `get` for `language`. When you access a property that has only a setter, it returns `undefined`.

</details>

---

### P48. JSON.stringify with replacer array
```javascript
const settings = {
  username: 'lydiahallie',
  level: 19,
  health: 90,
};
const data = JSON.stringify(settings, ['level', 'health']);
console.log(data);
```

<details>
<summary>Output and why</summary>

**Output:** `'{"level":19,"health":90}'`
**Why:** The second argument to `JSON.stringify` is a replacer. When it's an array, only those keys are included in the output.

</details>

---

## QUICK REFERENCE: CONCEPTS COVERED

| # | Concept | Puzzles |
|---|---------|---------|
| 1 | Hoisting & TDZ | 1, 2, 3, 4 |
| 2 | Closures & Scope | 5, 6, 7, 8 |
| 3 | `this` keyword | 9, 10, 11, 12 |
| 4 | Type Coercion & Operators | 13, 14, 15, 16, 17, 18, 19 |
| 5 | Objects, References & Mutation | 20, 21, 22, 23, 24, 25 |
| 6 | Event Loop, Promises & Async | 26, 27, 28, 29, 30, 46 |
| 7 | Arrays & Built-in Methods | 31, 32, 33, 34, 35 |
| 8 | Prototypes, Classes & Misc | 36, 37, 38, 39, 40 |
| 9 | Bonus Mind-Benders | 41, 42, 43, 44, 45, 47, 48 |

---

> **Study Strategy:**
> 1. Cover each puzzle WITHOUT looking at the answer first
> 2. Run the code in the browser console to verify
> 3. Understand the WHY — the concept matters more than the answer
> 4. Revisit the ones you got wrong after 2-3 days (spaced repetition)
> 5. Once comfortable, these concepts will click in bigger coding problems too
