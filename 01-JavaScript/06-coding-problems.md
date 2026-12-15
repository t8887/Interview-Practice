# PART 2: PRACTICAL CODING PROBLEMS — Sorting, Hash Maps, Arrays, Strings, Polyfills & More

> **Sources:** LeetCode, GreatFrontEnd, BigFrontEnd, GeeksforGeeks, HackerRank, Glassdoor, AmbitionBox
> **Companies:** Google, Amazon, Microsoft, Meta, Flipkart, Atlassian, Razorpay, CRED, Swiggy, Paytm, Meesho, PhonePe, Uber
> **Rule: Try solving BEFORE looking at the solution. Write it in your editor, not just read it.**
> 📂 **Solutions:** inside each problem, under “Solution”.

---

## SECTION 10: SORTING ALGORITHMS

### C49. Bubble Sort
**Where asked:** Wipro, Infosys, TCS, Accenture

Implement bubble sort that sorts an array in ascending order.
```javascript
function bubbleSort(arr) {
  // Your code here
}

// Test:
console.log(bubbleSort([64, 34, 25, 12, 22, 11, 90]));
// Expected: [11, 12, 22, 25, 34, 64, 90]
```

<details>
<summary>Solution</summary>

```javascript
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}
```
> **Time:** O(n²) worst/avg, O(n) best (already sorted with `swapped` optimization)
> **Space:** O(1) — in-place
> **Key Insight:** Repeatedly swaps adjacent elements. Largest element "bubbles" to the end each pass. The `swapped` flag exits early if no swaps happen (already sorted).

</details>

---

### C50. Selection Sort
**Where asked:** TCS, Cognizant, HCL

Implement selection sort that sorts an array in ascending order.
```javascript
function selectionSort(arr) {
  // Your code here
}

// Test:
console.log(selectionSort([29, 10, 14, 37, 13]));
// Expected: [10, 13, 14, 29, 37]
```

<details>
<summary>Solution</summary>

```javascript
function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  return arr;
}
```
> **Time:** O(n²) always | **Space:** O(1)
> **Key Insight:** Finds the minimum element in the unsorted portion and swaps it to the correct position. Fewer swaps than bubble sort.

</details>

---

### C51. Merge Sort (Divide & Conquer)
**Where asked:** Google, Amazon, Microsoft, Flipkart, Uber

Implement merge sort using divide and conquer.
```javascript
function mergeSort(arr) {
  // Your code here
}

function merge(left, right) {
  // Your code here
}

// Test:
console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
// Expected: [3, 9, 10, 27, 38, 43, 82]
```

<details>
<summary>Solution</summary>

```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}
```
> **Time:** O(n log n) always | **Space:** O(n)
> **Key Insight:** Divides array in half, recursively sorts each half, then merges. Stable sort. Preferred when you need guaranteed O(n log n).

</details>

---

### C52. Quick Sort
**Where asked:** Google, Amazon, Atlassian, Razorpay

Implement quick sort. Pick a pivot, partition, and recursively sort.
```javascript
function quickSort(arr) {
  // Your code here
}

// Test:
console.log(quickSort([10, 7, 8, 9, 1, 5]));
// Expected: [1, 5, 7, 8, 9, 10]
```

<details>
<summary>Solution</summary>

```javascript
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}
```
> **Time:** O(n log n) avg, O(n²) worst | **Space:** O(log n) stack
> **Key Insight:** Pick a pivot, partition into left (smaller) and right (larger), recursively sort. In-place version exists but this is cleaner for interviews.

</details>

---

### C53. Sort an array of 0s, 1s, and 2s (Dutch National Flag)
**Where asked:** Amazon, Microsoft, Flipkart, Paytm, PhonePe

Sort in a single pass using O(1) space. (Hint: three pointers)
```javascript
function sortColors(arr) {
  // Your code here
}

// Test:
console.log(sortColors([2, 0, 2, 1, 1, 0]));
// Expected: [0, 0, 1, 1, 2, 2]
```

<details>
<summary>Solution</summary>

```javascript
function sortColors(arr) {
  let low = 0, mid = 0, high = arr.length - 1;

  while (mid <= high) {
    if (arr[mid] === 0) {
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      low++;
      mid++;
    } else if (arr[mid] === 1) {
      mid++;
    } else {
      [arr[mid], arr[high]] = [arr[high], arr[mid]];
      high--;
    }
  }
  return arr;
}
```
> **Time:** O(n) single pass | **Space:** O(1)
> **Key Insight:** Three pointers — `low` for 0s boundary, `mid` for current, `high` for 2s boundary. Swaps elements into correct regions.

</details>

---

## SECTION 11: HASH MAP / OBJECT PROBLEMS

### C54. Two Sum (return indices)
**Where asked:** Google, Amazon, Meta, Microsoft, Uber, Flipkart (THE most asked problem)

Given an array and a target, return indices of two numbers that add up to target. Use a hash map for O(n).
```javascript
function twoSum(nums, target) {
  // Your code here
}

// Test:
console.log(twoSum([2, 7, 11, 15], 9));  // [0, 1]
console.log(twoSum([3, 2, 4], 6));       // [1, 2]
```

<details>
<summary>Solution</summary>

```javascript
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}
```
> **Time:** O(n) | **Space:** O(n)
> **Key Insight:** Store `{value: index}` in a Map. For each element, check if `target - current` exists in the Map. One-pass solution.

</details>

---

### C55. Frequency Counter (Count character occurrences)
**Where asked:** Amazon, Flipkart, Swiggy, CRED, Razorpay

Return an object with character frequencies for a given string.
```javascript
function charFrequency(str) {
  // Your code here
}

// Test:
console.log(charFrequency('javascript'));
// Expected: { j: 1, a: 2, v: 1, s: 1, c: 1, r: 1, i: 1, p: 1, t: 1 }
```

<details>
<summary>Solution</summary>

```javascript
function charFrequency(str) {
  const freq = {};
  for (const char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }
  return freq;
}
```
> **Key Insight:** `freq[char] = (freq[char] || 0) + 1` is the universal pattern for counting. Works with strings, arrays, anything.

</details>

---

### C56. Group Anagrams
**Where asked:** Google, Amazon, Meta, Uber

Group strings that are anagrams of each other.
```javascript
function groupAnagrams(strs) {
  // Your code here
}

// Test:
console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']));
// Expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
```

<details>
<summary>Solution</summary>

```javascript
function groupAnagrams(strs) {
  const map = new Map();

  for (const str of strs) {
    const key = str.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }

  return Array.from(map.values());
}
```
> **Time:** O(n * k log k) where k = max string length | **Space:** O(n)
> **Key Insight:** Anagrams have the same sorted characters. Use sorted string as the Map key.

</details>

---

### C57. First Non-Repeating Character
**Where asked:** Amazon, Microsoft, Goldman Sachs, Flipkart

Return the first character that appears only once. Return null if none.
```javascript
function firstNonRepeating(str) {
  // Your code here
}

// Test:
console.log(firstNonRepeating('aabbcdd')); // 'c'
console.log(firstNonRepeating('aabb'));     // null
```

<details>
<summary>Solution</summary>

```javascript
function firstNonRepeating(str) {
  const freq = {};
  for (const char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }
  for (const char of str) {
    if (freq[char] === 1) return char;
  }
  return null;
}
```
> **Time:** O(n) two passes | **Space:** O(1) — max 26 chars
> **Key Insight:** First pass builds frequency map, second pass finds the first char with count 1. Order matters — must iterate original string, not the object.

</details>

---

### C58. Find Duplicates in Array
**Where asked:** Flipkart, Paytm, Swiggy, Meesho

Return an array of elements that appear more than once.
```javascript
function findDuplicates(arr) {
  // Your code here
}

// Test:
console.log(findDuplicates([1, 2, 3, 2, 4, 5, 5, 6])); // [2, 5]
```

<details>
<summary>Solution</summary>

```javascript
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  for (const num of arr) {
    if (seen.has(num)) duplicates.add(num);
    else seen.add(num);
  }

  return [...duplicates];
}
```
> **Time:** O(n) | **Space:** O(n)
> **Key Insight:** Use a Set for O(1) lookups. If we've seen it before, it's a duplicate.

</details>

---

### C59. Most Frequent Element (Majority Element)
**Where asked:** Amazon, Google, Microsoft

Return the element that appears more than n/2 times.
```javascript
function majorityElement(nums) {
  // Your code here
}

// Test:
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2
```

<details>
<summary>Solution</summary>

```javascript
function majorityElement(nums) {
  const map = {};
  for (const num of nums) {
    map[num] = (map[num] || 0) + 1;
    if (map[num] > nums.length / 2) return num;
  }
}
```
> **Time:** O(n) | **Space:** O(n)
> **Key Insight:** Count frequencies, return the one that appears more than n/2 times. Can also use Boyer-Moore Voting Algorithm for O(1) space.

</details>

---

### C60. Intersection of Two Arrays
**Where asked:** Meta, Amazon, Flipkart

Return elements common to both arrays (unique).
```javascript
function intersection(arr1, arr2) {
  // Your code here
}

// Test:
console.log(intersection([1, 2, 2, 1], [2, 2]));      // [2]
console.log(intersection([4, 9, 5], [9, 4, 9, 8, 4])); // [9, 4]
```

<details>
<summary>Solution</summary>

```javascript
function intersection(arr1, arr2) {
  const set1 = new Set(arr1);
  return [...new Set(arr2.filter(item => set1.has(item)))];
}
```
> **Time:** O(n + m) | **Space:** O(n)
> **Key Insight:** Convert one array to a Set for O(1) lookups, then filter the other.

</details>

---

## SECTION 12: STRING MANIPULATION

### C61. Reverse a String (multiple ways)
**Where asked:** Every company (warm-up)

Implement at least 2 different approaches to reverse a string.
```javascript
// Method 1: Built-in
const reverse1 = str => { /* Your code */ };

// Method 2: Loop
function reverse2(str) { /* Your code */ }

// Method 3: Reduce
const reverse3 = str => { /* Your code */ };

// Test:
console.log(reverse1('hello'));  // 'olleh'
```
> **Follow-up:** Reverse without affecting special characters: `"a,b$c"` → `"c,b$a"`

<details>
<summary>Solution</summary>

```javascript
// Method 1: Built-in
const reverse1 = str => str.split('').reverse().join('');

// Method 2: Loop
function reverse2(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

// Method 3: Reduce
const reverse3 = str => str.split('').reduce((rev, char) => char + rev, '');
```
> **Follow-up:** Reverse without affecting special characters: `"a,b$c"` → `"c,b$a"`

</details>

---

### C62. Check if String is Palindrome
**Where asked:** Amazon, Infosys, TCS, Goldman Sachs

Handle: uppercase, spaces, special characters. Use two-pointer approach.
```javascript
function isPalindrome(str) {
  // Your code here
}

// Test:
console.log(isPalindrome('A man, a plan, a canal: Panama')); // true
console.log(isPalindrome('race a car'));                      // false
```

<details>
<summary>Solution</summary>

```javascript
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0, right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}
```
> **Time:** O(n) | **Space:** O(n) for cleaned string
> **Key Insight:** Remove non-alphanumeric chars, lowercase, then use two-pointer approach from both ends.

</details>

---

### C63. Longest Substring Without Repeating Characters
**Where asked:** Google, Amazon, Meta, Microsoft, Uber (very frequently asked)

Return the length of the longest substring without repeating characters.
```javascript
function lengthOfLongestSubstring(s) {
  // Your code here
}

// Test:
console.log(lengthOfLongestSubstring('abcabcbb')); // 3 ('abc')
console.log(lengthOfLongestSubstring('bbbbb'));     // 1
console.log(lengthOfLongestSubstring('pwwkew'));    // 3 ('wke')
```

<details>
<summary>Solution</summary>

```javascript
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let maxLen = 0;
  let start = 0;

  for (let end = 0; end < s.length; end++) {
    if (seen.has(s[end]) && seen.get(s[end]) >= start) {
      start = seen.get(s[end]) + 1;
    }
    seen.set(s[end], end);
    maxLen = Math.max(maxLen, end - start + 1);
  }

  return maxLen;
}
```
> **Time:** O(n) | **Space:** O(min(n, 26))
> **Key Insight:** Sliding window with a Map tracking last-seen index. When a repeat is found, slide the window start forward.

</details>

---

### C64. Check if Two Strings are Anagrams
**Where asked:** Amazon, Goldman Sachs, Flipkart, Paytm

Return true if both strings are anagrams of each other.
```javascript
function isAnagram(s, t) {
  // Your code here
}

// Test:
console.log(isAnagram('anagram', 'nagaram')); // true
console.log(isAnagram('rat', 'car'));          // false
```

<details>
<summary>Solution</summary>

```javascript
function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const freq = {};
  for (const char of s) freq[char] = (freq[char] || 0) + 1;
  for (const char of t) {
    if (!freq[char]) return false;
    freq[char]--;
  }
  return true;
}
```
> **Time:** O(n) | **Space:** O(1) — max 26 lowercase letters
> **Key Insight:** Build frequency map from first string, decrement for second. If any goes below 0 or is missing, not an anagram.

</details>

---

### C65. String Compression
**Where asked:** Amazon, Microsoft, Bloomberg

`"aabcccccaaa"` → `"a2bc5a3"`. Return original if compressed isn't shorter.
```javascript
function compressString(str) {
  // Your code here
}

// Test:
console.log(compressString('aabcccccaaa')); // 'a2bc5a3'
console.log(compressString('abc'));          // 'abc' (no compression needed)
```

<details>
<summary>Solution</summary>

```javascript
function compressString(str) {
  let compressed = '';
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      compressed += str[i] + (count > 1 ? count : '');
      count = 1;
    }
  }

  return compressed.length < str.length ? compressed : str;
}
```
> **Key Insight:** Count consecutive chars. Only append count if > 1. Return original if compressed isn't shorter.

</details>

---

### C66. Title Case a String
**Where asked:** Swiggy, CRED, Meesho

Capitalize the first letter of each word.
```javascript
function titleCase(str) {
  // Your code here
}

// Test:
console.log(titleCase('the quick brown fox')); // 'The Quick Brown Fox'
```

<details>
<summary>Solution</summary>

```javascript
function titleCase(str) {
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
```

</details>

---

## SECTION 13: ARRAY MANIPULATION

### C67. Flatten a Nested Array (any depth)
**Where asked:** Google, Amazon, Meta, Flipkart, Razorpay

Flatten deeply nested arrays. Implement without using `.flat()`.
```javascript
function flatten(arr) {
  // Your code here
}

// Test:
console.log(flatten([1, [2, [3, [4]], 5]])); // [1, 2, 3, 4, 5]
```

<details>
<summary>Solution</summary>

```javascript
// Method 1: Recursive
function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}

// Method 2: Using reduce
function flattenReduce(arr) {
  return arr.reduce(
    (acc, item) =>
      acc.concat(Array.isArray(item) ? flattenReduce(item) : item),
    []
  );
}

// Method 3: Built-in (know this exists but interviewers may ask you to implement)
// arr.flat(Infinity)
```
> **Time:** O(n) where n = total elements | **Space:** O(n)
> **Key Insight:** Recursively spread nested arrays. Interviewers love this because it tests recursion + array methods.

</details>

---

### C68. Remove Duplicates from Sorted Array (in-place)
**Where asked:** Google, Amazon, Meta, Microsoft

Modify the array in-place. Return the count of unique elements.
```javascript
function removeDuplicates(nums) {
  // Your code here
}

// Test:
const arr = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
const k = removeDuplicates(arr);
console.log(k, arr.slice(0, k)); // 5, [0, 1, 2, 3, 4]
```

<details>
<summary>Solution</summary>

```javascript
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;

  let i = 0;
  for (let j = 1; j < nums.length; j++) {
    if (nums[j] !== nums[i]) {
      i++;
      nums[i] = nums[j];
    }
  }
  return i + 1;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Two-pointer technique. Slow pointer `i` tracks unique elements, fast pointer `j` scans forward.

</details>

---

### C69. Move Zeroes to End
**Where asked:** Meta, Amazon, Microsoft, Flipkart

Move all zeroes to end while maintaining order of non-zero elements. In-place.
```javascript
function moveZeroes(nums) {
  // Your code here
}

// Test:
console.log(moveZeroes([0, 1, 0, 3, 12]));   // [1, 3, 12, 0, 0]
console.log(moveZeroes([0, 0, 1]));           // [1, 0, 0]
```

<details>
<summary>Solution</summary>

```javascript
function moveZeroes(nums) {
  let insertPos = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[insertPos], nums[i]] = [nums[i], nums[insertPos]];
      insertPos++;
    }
  }
  return nums;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Maintain `insertPos` for the next non-zero element. Swap non-zero elements to the front.

</details>

---

### C70. Maximum Subarray Sum (Kadane's Algorithm)
**Where asked:** Google, Amazon, Microsoft, Goldman Sachs, Uber

Find the contiguous subarray with the maximum sum. (Hint: Kadane's Algorithm)
```javascript
function maxSubArray(nums) {
  // Your code here
}

// Test:
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6 (subarray: [4,-1,2,1])
console.log(maxSubArray([1]));                                // 1
console.log(maxSubArray([-1]));                               // -1
```

<details>
<summary>Solution</summary>

```javascript
function maxSubArray(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** At each position, decide: start a new subarray here, or extend the previous one. This is Kadane's Algorithm — a MUST KNOW.

</details>

---

### C71. Rotate Array by K positions
**Where asked:** Amazon, Microsoft, Flipkart

Rotate right by k steps. Do it in O(1) space. (Hint: three-reverse trick)
```javascript
function rotateArray(nums, k) {
  // Your code here
}

// Test:
console.log(rotateArray([1, 2, 3, 4, 5, 6, 7], 3)); // [5, 6, 7, 1, 2, 3, 4]
```

<details>
<summary>Solution</summary>

```javascript
function rotateArray(nums, k) {
  k = k % nums.length;

  function reverse(arr, start, end) {
    while (start < end) {
      [arr[start], arr[end]] = [arr[end], arr[start]];
      start++;
      end--;
    }
  }

  reverse(nums, 0, nums.length - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, nums.length - 1);

  return nums;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Three-reverse trick. `k % n` handles cases where k > array length.

</details>

---

### C72. Product of Array Except Self
**Where asked:** Google, Amazon, Meta, Microsoft, Uber

Return an array where each element is the product of all other elements. No division allowed.
```javascript
function productExceptSelf(nums) {
  // Your code here
}

// Test:
console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]
console.log(productExceptSelf([-1, 1, 0, -3, 3])); // [0, 0, 9, 0, 0]
```

<details>
<summary>Solution</summary>

```javascript
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  let leftProduct = 1;
  for (let i = 0; i < n; i++) {
    result[i] = leftProduct;
    leftProduct *= nums[i];
  }

  let rightProduct = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= rightProduct;
    rightProduct *= nums[i];
  }

  return result;
}
```
> **Time:** O(n) | **Space:** O(1) — output array doesn't count
> **Key Insight:** Two passes — left products then right products. Each position gets (product of all left) * (product of all right). No division needed.

</details>

---

### C73. Find Missing Number (0 to n)
**Where asked:** Amazon, Microsoft, Goldman Sachs

Array contains n distinct numbers from 0 to n. Find the missing one.
```javascript
function missingNumber(nums) {
  // Your code here
}

// Test:
console.log(missingNumber([3, 0, 1]));    // 2
console.log(missingNumber([0, 1]));       // 2
console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])); // 8
```

<details>
<summary>Solution</summary>

```javascript
function missingNumber(nums) {
  const n = nums.length;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((sum, num) => sum + num, 0);
  return expectedSum - actualSum;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Sum of 0..n = n*(n+1)/2. Subtract actual sum to find the missing one. Or use XOR approach.

</details>

---

### C74. Merge Two Sorted Arrays
**Where asked:** Google, Amazon, Meta

Merge two sorted arrays into one sorted array.
```javascript
function mergeSorted(arr1, arr2) {
  // Your code here
}

// Test:
console.log(mergeSorted([1, 3, 5], [2, 4, 6])); // [1, 2, 3, 4, 5, 6]
```

<details>
<summary>Solution</summary>

```javascript
function mergeSorted(arr1, arr2) {
  const result = [];
  let i = 0, j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) result.push(arr1[i++]);
    else result.push(arr2[j++]);
  }

  while (i < arr1.length) result.push(arr1[i++]);
  while (j < arr2.length) result.push(arr2[j++]);

  return result;
}
```
> **Time:** O(n + m) | **Space:** O(n + m)
> **Key Insight:** Two-pointer approach — compare heads of both arrays, push the smaller one.

</details>

---

## SECTION 14: TWO POINTERS & SLIDING WINDOW

### C75. Valid Parentheses
**Where asked:** Google, Amazon, Meta, Microsoft, Goldman Sachs (very frequently asked)

Return true if the string has valid matching brackets. (Hint: stack)
```javascript
function isValid(s) {
  // Your code here
}

// Test:
console.log(isValid('()[]{}')); // true
console.log(isValid('(]'));     // false
console.log(isValid('{[]}'));   // true
```

<details>
<summary>Solution</summary>

```javascript
function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };

  for (const char of s) {
    if (char in map) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }

  return stack.length === 0;
}
```
> **Time:** O(n) | **Space:** O(n)
> **Key Insight:** Use a stack. Push opening brackets, pop for closing brackets. If the popped bracket doesn't match, invalid.

</details>

---

### C76. Container With Most Water
**Where asked:** Google, Amazon, Meta, Uber

Find two lines that together with the x-axis form a container holding the most water.
```javascript
function maxArea(height) {
  // Your code here
}

// Test:
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); // 49
```

<details>
<summary>Solution</summary>

```javascript
function maxArea(height) {
  let left = 0, right = height.length - 1;
  let maxWater = 0;

  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    maxWater = Math.max(maxWater, area);

    if (height[left] < height[right]) left++;
    else right--;
  }

  return maxWater;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Two pointers from both ends. Move the shorter wall inward (keeping the taller one gives better chance of larger area).

</details>

---

### C77. Maximum Sum Subarray of Size K (Sliding Window)
**Where asked:** Amazon, Microsoft, Flipkart

Find the maximum sum of any contiguous subarray of size k.
```javascript
function maxSumSubarray(arr, k) {
  // Your code here
}

// Test:
console.log(maxSumSubarray([2, 1, 5, 1, 3, 2], 3)); // 9 (subarray: [5, 1, 3])
```

<details>
<summary>Solution</summary>

```javascript
function maxSumSubarray(arr, k) {
  let maxSum = 0;
  let windowSum = 0;

  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }
  maxSum = windowSum;

  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Sliding window of fixed size. Instead of recalculating sum, add the new element and subtract the element leaving the window.

</details>

---

### C78. Three Sum (find triplets that sum to 0)
**Where asked:** Google, Amazon, Meta, Microsoft (VERY frequently asked)

Find all unique triplets that sum to zero. No duplicate triplets.
```javascript
function threeSum(nums) {
  // Your code here
}

// Test:
console.log(threeSum([-1, 0, 1, 2, -1, -4])); // [[-1, -1, 2], [-1, 0, 1]]
```

<details>
<summary>Solution</summary>

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1, right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}
```
> **Time:** O(n²) | **Space:** O(1) ignoring output
> **Key Insight:** Sort first, fix one element, then use two-pointer for the remaining pair. Skip duplicates to avoid duplicate triplets.

</details>

---

## SECTION 15: POLYFILLS & UTILITY IMPLEMENTATIONS

### C79. Implement Array.prototype.map
**Where asked:** Flipkart, Razorpay, CRED, Swiggy, Meesho, PhonePe

Must handle: `thisArg`, index, original array reference, sparse arrays.
```javascript
Array.prototype.myMap = function(callback, thisArg) {
  // Your code here
};

// Test:
console.log([1, 2, 3].myMap(x => x * 2)); // [2, 4, 6]
console.log([1, 2, 3].myMap((x, i) => x + i)); // [1, 3, 5]
```

<details>
<summary>Solution</summary>

```javascript
Array.prototype.myMap = function(callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }
  return result;
};
```
> **Key Insight:** Must handle: `thisArg`, index parameter, original array reference, sparse arrays (`i in this`).

</details>

---

### C80. Implement Array.prototype.filter
**Where asked:** Flipkart, Razorpay, CRED, Swiggy
```javascript
Array.prototype.myFilter = function(callback, thisArg) {
  // Your code here
};

// Test:
console.log([1, 2, 3, 4, 5].myFilter(x => x > 3)); // [4, 5]
```

<details>
<summary>Solution</summary>

```javascript
Array.prototype.myFilter = function(callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
```

</details>

---

### C81. Implement Array.prototype.reduce
**Where asked:** Google, Flipkart, Razorpay, CRED

Handle: no initial value (use first element), throw on empty array with no initial value.
```javascript
Array.prototype.myReduce = function(callback, initialValue) {
  // Your code here
};

// Test:
console.log([1, 2, 3, 4].myReduce((acc, curr) => acc + curr, 0)); // 10
console.log([1, 2, 3, 4].myReduce((acc, curr) => acc + curr));    // 10
```

<details>
<summary>Solution</summary>

```javascript
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (accumulator === undefined) {
    if (this.length === 0) throw new TypeError('Reduce of empty array with no initial value');
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};
```
> **Key Insight:** Handle the case when no `initialValue` is provided — use first element and start from index 1. Throw on empty array with no initial value.

</details>

---

### C82. Implement debounce
**Where asked:** Google, Amazon, Flipkart, Razorpay, CRED, Swiggy, Paytm (extremely popular)

Only execute after delay with no new calls. Must preserve `this` context.
```javascript
function debounce(fn, delay) {
  // Your code here
}

// Test:
const search = debounce((query) => console.log('Searching:', query), 300);
search('h');
search('he');
search('hel');
search('hello'); // Only "Searching: hello" fires after 300ms
```

<details>
<summary>Solution</summary>

```javascript
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
```
> **Key Insight:** Clears previous timer on every call. Only executes after the specified delay with no new calls. Must preserve `this` context with `apply`.

</details>

---

### C83. Implement throttle
**Where asked:** Google, Amazon, Flipkart, Razorpay, CRED

Execute immediately, block further calls until time limit passes.
```javascript
function throttle(fn, limit) {
  // Your code here
}

// Test:
const log = throttle(() => console.log('Scrolled!'), 1000);
// Calling log() rapidly will only fire once per second
```

<details>
<summary>Solution</summary>

```javascript
function throttle(fn, limit) {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}
```
> **Key Insight:** Executes immediately, then blocks further calls until the time limit passes. Debounce delays execution; throttle limits frequency.

</details>

---

### C84. Implement Function.prototype.bind
**Where asked:** Google, Flipkart, Razorpay, CRED, PhonePe

Must support partial application (pre-filled args).
```javascript
Function.prototype.myBind = function(context, ...boundArgs) {
  // Your code here
};

// Test:
const person = { name: 'Alice' };
function greet(greeting, punct) {
  return `${greeting}, ${this.name}${punct}`;
}
const bound = greet.myBind(person, 'Hello');
console.log(bound('!')); // 'Hello, Alice!'
```

<details>
<summary>Solution</summary>

```javascript
Function.prototype.myBind = function(context, ...boundArgs) {
  const fn = this;
  return function(...callArgs) {
    return fn.apply(context, [...boundArgs, ...callArgs]);
  };
};
```
> **Key Insight:** Must support partial application (pre-filled args). Use `apply` to set `this` context.

</details>

---

### C85. Implement Function.prototype.call and apply
**Where asked:** Flipkart, Razorpay, CRED
```javascript
Function.prototype.myCall = function(context, ...args) {
  // Your code here
};

Function.prototype.myApply = function(context, args = []) {
  // Your code here
};

// Test:
function greet(greeting) { return `${greeting}, ${this.name}`; }
console.log(greet.myCall({ name: 'Bob' }, 'Hi'));     // 'Hi, Bob'
console.log(greet.myApply({ name: 'Bob' }, ['Hi']));  // 'Hi, Bob'
```

<details>
<summary>Solution</summary>

```javascript
Function.prototype.myCall = function(context, ...args) {
  context = context || globalThis;
  const uniqueKey = Symbol();
  context[uniqueKey] = this;
  const result = context[uniqueKey](...args);
  delete context[uniqueKey];
  return result;
};

Function.prototype.myApply = function(context, args = []) {
  context = context || globalThis;
  const uniqueKey = Symbol();
  context[uniqueKey] = this;
  const result = context[uniqueKey](...args);
  delete context[uniqueKey];
  return result;
};
```
> **Key Insight:** Temporarily attach the function to the context object using a Symbol (no collision), invoke it, then clean up.

</details>

---

### C86. Deep Clone an Object
**Where asked:** Google, Amazon, Flipkart, Razorpay, CRED

Handle: nested objects, arrays, Date, RegExp. Use recursion.
```javascript
function deepClone(obj) {
  // Your code here
}

// Test:
const original = { a: 1, b: { c: 2, d: [3, 4] }, e: new Date() };
const cloned = deepClone(original);
cloned.b.c = 99;
console.log(original.b.c); // 2 (unchanged)
console.log(cloned.b.c);   // 99
```

<details>
<summary>Solution</summary>

```javascript
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof RegExp) return new RegExp(obj);

  const clone = Array.isArray(obj) ? [] : {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }
  return clone;
}
```
> **Key Insight:** Recursively clone. Handle special types (Date, RegExp). Use `hasOwnProperty` to skip prototype chain. For circular refs, use a WeakMap.

</details>

---

### C87. Implement Promise.all
**Where asked:** Google, Amazon, Meta, Flipkart, Razorpay

Track results by index, count completions, reject on first failure.
```javascript
function promiseAll(promises) {
  // Your code here
}

// Test:
promiseAll([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3),
]).then(console.log); // [1, 2, 3]

promiseAll([
  Promise.resolve(1),
  Promise.reject('Error!'),
  Promise.resolve(3),
]).catch(console.log); // 'Error!'
```

<details>
<summary>Solution</summary>

```javascript
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;

    if (promises.length === 0) {
      resolve(results);
      return;
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(value => {
          results[index] = value;
          completed++;
          if (completed === promises.length) resolve(results);
        })
        .catch(reject);
    });
  });
}
```
> **Key Insight:** Track results by index (not push order). Count completions. Reject immediately on first failure. Wrap with `Promise.resolve()` to handle non-promise values.

</details>

---

### C88. Implement curry
**Where asked:** Google, Amazon, Flipkart, CRED, Razorpay

Compare collected args with function arity (`fn.length`). Collect until enough.
```javascript
function curry(fn) {
  // Your code here
}

// Test:
function add(a, b, c) { return a + b + c; }
const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3));   // 6
console.log(curriedAdd(1, 2)(3));   // 6
console.log(curriedAdd(1)(2, 3));   // 6
console.log(curriedAdd(1, 2, 3));   // 6
```

<details>
<summary>Solution</summary>

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function(...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}
```
> **Key Insight:** Compare collected args length with the function's expected arity (`fn.length`). If enough args, execute. Otherwise, return a function that collects more.

</details>

---

### C89. Implement memoize
**Where asked:** Google, Amazon, Flipkart, Razorpay

Cache results keyed by arguments. Return cached value if available.
```javascript
function memoize(fn) {
  // Your code here
}

// Test:
const factorial = memoize(function f(n) {
  if (n <= 1) return 1;
  return n * f(n - 1);
});

console.log(factorial(5)); // 120 (computed)
console.log(factorial(5)); // 120 (from cache)
```

<details>
<summary>Solution</summary>

```javascript
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
```
> **Key Insight:** Cache results keyed by stringified arguments. `JSON.stringify` works for most cases. For complex objects, consider a WeakMap or custom hashing.

</details>

---

### C90. Implement Array.prototype.flat
**Where asked:** Flipkart, Razorpay, Swiggy

Respect depth parameter. Default depth = 1. `Infinity` flattens completely.
```javascript
Array.prototype.myFlat = function(depth = 1) {
  // Your code here
};

// Test:
console.log([1, [2, [3, [4]]]].myFlat());          // [1, 2, [3, [4]]]
console.log([1, [2, [3, [4]]]].myFlat(2));          // [1, 2, 3, [4]]
console.log([1, [2, [3, [4]]]].myFlat(Infinity));   // [1, 2, 3, 4]
```

<details>
<summary>Solution</summary>

```javascript
Array.prototype.myFlat = function(depth = 1) {
  const result = [];

  const flatten = (arr, d) => {
    for (const item of arr) {
      if (Array.isArray(item) && d > 0) {
        flatten(item, d - 1);
      } else {
        result.push(item);
      }
    }
  };

  flatten(this, depth);
  return result;
};
```
> **Key Insight:** Respects depth parameter. Decrements depth on each recursive level. `Infinity` flattens completely.

</details>

---

### C91. Implement pipe and compose
**Where asked:** Razorpay, CRED, Flipkart

`pipe`: left-to-right. `compose`: right-to-left.
```javascript
const pipe = /* Your code */;
const compose = /* Your code */;

// Test:
const add1 = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

console.log(pipe(add1, double, square)(2));    // 36 → (2+1)=3, *2=6, ^2=36
console.log(compose(square, double, add1)(2)); // 36 → (2+1)=3, *2=6, ^2=36
```

<details>
<summary>Solution</summary>

```javascript
// pipe: left to right
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);

// compose: right to left
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
```
> **Key Insight:** `pipe` uses `reduce` (left→right), `compose` uses `reduceRight` (right→left). Both are functional programming essentials.

</details>

---

## SECTION 16: RECURSION & DYNAMIC PROGRAMMING

### C92. Fibonacci (Multiple Approaches)
**Where asked:** Every company

Implement three ways: naive recursive, memoized, iterative.
```javascript
// Recursive (naive)
function fibRecursive(n) { /* Your code */ }

// Memoized
function fibMemo(n, memo = {}) { /* Your code */ }

// Iterative
function fibIterative(n) { /* Your code */ }

// Test:
console.log(fibIterative(10)); // 55
console.log(fibMemo(10));      // 55
```

<details>
<summary>Solution</summary>

```javascript
// Recursive (naive) — O(2^n)
function fibRecursive(n) {
  if (n <= 1) return n;
  return fibRecursive(n - 1) + fibRecursive(n - 2);
}

// Memoized — O(n)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

// Iterative — O(n), O(1) space
function fibIterative(n) {
  if (n <= 1) return n;
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}
```
> **Key Insight:** Naive recursion is O(2ⁿ). Memoization brings it to O(n). Iterative is O(n) with O(1) space. Know all three approaches.

</details>

---

### C93. Climbing Stairs (DP)
**Where asked:** Google, Amazon, Microsoft, Flipkart

You can climb 1 or 2 steps at a time. How many distinct ways to reach step n?
```javascript
function climbStairs(n) {
  // Your code here
}

// Test:
console.log(climbStairs(5));  // 8
console.log(climbStairs(10)); // 89
```

<details>
<summary>Solution</summary>

```javascript
function climbStairs(n) {
  if (n <= 2) return n;
  let prev = 1, curr = 2;

  for (let i = 3; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }

  return curr;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Same as Fibonacci! `ways(n) = ways(n-1) + ways(n-2)`. You can take 1 or 2 steps at a time.

</details>

---

### C94. Coin Change (Minimum Coins)
**Where asked:** Google, Amazon, Goldman Sachs

Given coin denominations and a target amount, find the fewest coins to make that amount. Return -1 if impossible.
```javascript
function coinChange(coins, amount) {
  // Your code here
}

// Test:
console.log(coinChange([1, 5, 10, 25], 30)); // 2 (25 + 5)
console.log(coinChange([2], 3));              // -1
```

<details>
<summary>Solution</summary>

```javascript
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
```
> **Time:** O(amount × coins) | **Space:** O(amount)
> **Key Insight:** Bottom-up DP. `dp[i]` = minimum coins to make amount `i`. For each amount, try every coin.

</details>

---

## SECTION 17: LINKED LIST (IN JAVASCRIPT)

### C95. Reverse a Linked List
**Where asked:** Google, Amazon, Meta, Microsoft, Flipkart

Use three pointers: `prev`, `current`, `next`.
```javascript
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseList(head) {
  // Your code here
}

// Helper to create list from array
function createList(arr) {
  let head = null;
  for (let i = arr.length - 1; i >= 0; i--) {
    head = new ListNode(arr[i], head);
  }
  return head;
}

function listToArray(head) {
  const result = [];
  while (head) {
    result.push(head.val);
    head = head.next;
  }
  return result;
}

// Test:
const list = createList([1, 2, 3, 4, 5]);
console.log(listToArray(reverseList(list))); // [5, 4, 3, 2, 1]
```

<details>
<summary>Solution</summary>

```javascript
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseList(head) {
  let prev = null;
  let current = head;

  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}

// Helper to create list from array
function createList(arr) {
  let head = null;
  for (let i = arr.length - 1; i >= 0; i--) {
    head = new ListNode(arr[i], head);
  }
  return head;
}

function listToArray(head) {
  const result = [];
  while (head) {
    result.push(head.val);
    head = head.next;
  }
  return result;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Three pointers: `prev`, `current`, `next`. At each step, reverse the pointer and advance.

</details>

---

### C96. Detect Cycle in Linked List (Floyd's Algorithm)
**Where asked:** Google, Amazon, Microsoft

Tortoise and Hare: slow moves 1, fast moves 2. If they meet, cycle exists.
```javascript
function hasCycle(head) {
  // Your code here
}
```

<details>
<summary>Solution</summary>

```javascript
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }

  return false;
}
```
> **Time:** O(n) | **Space:** O(1)
> **Key Insight:** Tortoise and Hare algorithm. Slow moves 1 step, fast moves 2 steps. If they meet, there's a cycle. If fast reaches null, no cycle.

</details>

---

## SECTION 18: MISCELLANEOUS INTERVIEW FAVORITES

### C97. Event Emitter
**Where asked:** Google, Amazon, Meta, Flipkart, Atlassian

Implement `on`, `off`, `emit`, and `once` methods.
```javascript
class EventEmitter {
  constructor() {
    // Your code here
  }

  on(event, listener) { /* Your code */ }
  off(event, listener) { /* Your code */ }
  emit(event, ...args) { /* Your code */ }
  once(event, listener) { /* Your code */ }
}

// Test:
const emitter = new EventEmitter();
const greet = name => console.log(`Hello, ${name}!`);
emitter.on('greet', greet);
emitter.emit('greet', 'Alice'); // 'Hello, Alice!'
emitter.off('greet', greet);
emitter.emit('greet', 'Bob');   // (nothing)
```

<details>
<summary>Solution</summary>

```javascript
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
    return this;
  }

  off(event, listener) {
    if (!this.events[event]) return this;
    this.events[event] = this.events[event].filter(l => l !== listener);
    return this;
  }

  emit(event, ...args) {
    if (!this.events[event]) return false;
    this.events[event].forEach(listener => listener(...args));
    return true;
  }

  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
    return this;
  }
}
```
> **Key Insight:** Store listeners in an object keyed by event name. `once` wraps the listener to auto-remove after first invocation.

</details>

---

### C98. Implement get (safe deep property access)
**Where asked:** Flipkart, Razorpay, CRED, Atlassian

Handle dot notation and bracket notation: `'a.b[0].c'`
```javascript
function get(obj, path, defaultValue) {
  // Your code here
}

// Test:
const data = { a: { b: [{ c: 42 }] } };
console.log(get(data, 'a.b[0].c'));          // 42
console.log(get(data, 'a.b[1].c', 'N/A'));  // 'N/A'
console.log(get(data, 'x.y.z', 'default')); // 'default'
```

<details>
<summary>Solution</summary>

```javascript
function get(obj, path, defaultValue) {
  const keys = Array.isArray(path) ? path : path.replace(/\[(\d+)\]/g, '.$1').split('.');

  let result = obj;
  for (const key of keys) {
    if (result == null) return defaultValue;
    result = result[key];
  }

  return result === undefined ? defaultValue : result;
}
```
> **Key Insight:** Parse the path string, handle both dot notation and bracket notation. Bail out early if any intermediate value is null/undefined.

</details>

---

### C99. Implement setInterval using setTimeout
**Where asked:** Flipkart, Razorpay
```javascript
function mySetInterval(callback, delay) {
  // Your code here
  // Return an object with a clear() method
}
```

<details>
<summary>Solution</summary>

```javascript
function mySetInterval(callback, delay) {
  let timerId;

  function repeat() {
    callback();
    timerId = setTimeout(repeat, delay);
  }

  timerId = setTimeout(repeat, delay);

  return {
    clear: () => clearTimeout(timerId),
  };
}
```

</details>

---

### C100. LRU Cache
**Where asked:** Google, Amazon, Meta, Microsoft (very popular)

Implement `get(key)` and `put(key, value)` in O(1). (Hint: JS Map preserves insertion order)
```javascript
class LRUCache {
  constructor(capacity) {
    // Your code here
  }

  get(key) { /* Your code */ }
  put(key, value) { /* Your code */ }
}

// Test:
const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1)); // 1
cache.put(3, 3);           // evicts key 2
console.log(cache.get(2)); // -1
```

<details>
<summary>Solution</summary>

```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }
}
```
> **Time:** O(1) for both get and put | **Space:** O(capacity)
> **Key Insight:** JavaScript `Map` preserves insertion order. Delete + re-set moves a key to the end. First key = least recently used.

</details>

---

### C101. Implement Promise.allSettled
**Where asked:** Flipkart, Razorpay, CRED

Unlike `Promise.all`, this waits for ALL promises (fulfilled OR rejected).
```javascript
function promiseAllSettled(promises) {
  // Your code here
}

// Test:
promiseAllSettled([
  Promise.resolve(1),
  Promise.reject('Error'),
  Promise.resolve(3),
]).then(console.log);
// [{status:'fulfilled', value:1}, {status:'rejected', reason:'Error'}, {status:'fulfilled', value:3}]
```

<details>
<summary>Solution</summary>

```javascript
function promiseAllSettled(promises) {
  return Promise.all(
    promises.map(promise =>
      Promise.resolve(promise)
        .then(value => ({ status: 'fulfilled', value }))
        .catch(reason => ({ status: 'rejected', reason }))
    )
  );
}
```

</details>

---

### C102. Flatten an Object (nested to dot notation)
**Where asked:** Flipkart, Razorpay, CRED, Atlassian

`{ a: { b: 1, c: { d: 2 } } }` → `{ 'a.b': 1, 'a.c.d': 2 }`
```javascript
function flattenObject(obj, prefix = '', result = {}) {
  // Your code here
}

// Test:
console.log(flattenObject({ a: { b: 1, c: { d: 2 } }, e: 3 }));
// { 'a.b': 1, 'a.c.d': 2, e: 3 }
```

<details>
<summary>Solution</summary>

```javascript
function flattenObject(obj, prefix = '', result = {}) {
  for (const key in obj) {
    if (!obj.hasOwnProperty(key)) continue;

    const newKey = prefix ? `${prefix}.${key}` : key;

    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}
```

</details>

---

## QUICK REFERENCE: ALL PROBLEMS

| # | Problem | Category |
|---|---------|----------|
| 49-53 | Bubble, Selection, Merge, Quick, Dutch Flag | Sorting |
| 54-60 | Two Sum, Frequency, Anagrams, Non-Repeat, Dups, Majority, Intersection | Hash Map |
| 61-66 | Reverse, Palindrome, Longest Substr, Anagram Check, Compress, Title | Strings |
| 67-74 | Flatten, Remove Dups, Move Zeroes, Kadane, Rotate, Product, Missing, Merge | Arrays |
| 75-78 | Valid Parens, Container Water, Max Sum K, Three Sum | Two Ptr / Window |
| 79-91 | map, filter, reduce, debounce, throttle, bind, call/apply, clone, Promise.all, curry, memo, flat, pipe | Polyfills |
| 92-94 | Fibonacci, Climbing Stairs, Coin Change | Recursion / DP |
| 95-96 | Reverse List, Cycle Detection | Linked List |
| 97-102 | Event Emitter, _.get, setInterval, LRU Cache, allSettled, Flatten Obj | Misc |

---

> **Study Strategy:**
> 1. Attempt EVERY problem in your editor before checking `06-answers.md`
> 2. Time yourself — aim for 15-20 min per problem
> 3. If stuck after 20 min, check the hint in the problem description, then try again
> 4. Only check the full answer after a genuine attempt
> 5. Revisit problems you couldn't solve after 2-3 days (spaced repetition)
> 6. For polyfills: write them from memory at least 3 times
