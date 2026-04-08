export const jscoding = [
  {
    category: "JS-Coding",
    question: "Find duplicates in an array",
    answer:
      "To find duplicates, we can use `filter` with `indexOf` to check if the current index is not the first occurrence of the element.",
    code: `
const arr = [1, 2, 3, 2, 4, 5, 4];
const duplicates = arr.filter((item, index) => arr.indexOf(item) !== index);
console.log(duplicates); // [2, 4]
    `,
  },
  {
    category: "JS-Coding",
    question: "Reverse a string",
    answer:
      "Convert the string to an array, reverse it, and join it back into a string.",
    code: `
const reverseString = (str) => str.split('').reverse().join('');
console.log(reverseString("hello")); // "olleh"
    `,
  },
  {
    category: "JS-Coding",
    question: "Check if a string is a palindrome",
    answer:
      "Compare the original string with its reversed version. If they match, it's a palindrome.",
    code: `
const isPalindrome = (str) => str === str.split('').reverse().join('');
console.log(isPalindrome("madam")); // true
    `,
  },
  {
    category: "JS-Coding",
    question: "Find the largest/smallest element in an array",
    answer:
      "Use `Math.max` and `Math.min` with the spread operator to find the largest/smallest value.",
    code: `
const arr = [3, 1, 4, 2, 5];
const max = Math.max(...arr); // 5
const min = Math.min(...arr); // 1
    `,
  },
  {
    category: "JS-Coding",
    question: "FizzBuzz",
    answer:
      "Loop from 1 to 100. Print 'Fizz' for multiples of 3, 'Buzz' for multiples of 5, and 'FizzBuzz' for both.",
    code: `
for (let i = 1; i <= 100; i++) {
  let output = '';
  if (i % 3 === 0) output += 'Fizz';
  if (i % 5 === 0) output += 'Buzz';
  console.log(output || i);
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Two Sum (Find pairs that add up to a target)",
    answer:
      "Use a hash map to store visited numbers and check if the complement (target - current number) exists.",
    code: `
const twoSum = (nums, target) => {
  const map = {};
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map[complement] !== undefined) return [map[complement], i];
    map[nums[i]] = i;
  }
};
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
    `,
  },
  {
    category: "JS-Coding",
    question: "Merge two sorted arrays",
    answer:
      "Combine the arrays and sort them, or use a two-pointer approach for optimal performance.",
    code: `
const mergeSortedArrays = (arr1, arr2) => [...arr1, ...arr2].sort((a, b) => a - b);
console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6])); // [1, 2, 3, 4, 5, 6]
    `,
  },
  {
    category: "JS-Coding",
    question: "Flatten a nested array",
    answer:
      "Use `Array.flat(Infinity)` or a recursive approach to flatten deeply nested arrays.",
    code: `
const flattenArray = (arr) => arr.flat(Infinity);
console.log(flattenArray([1, [2, [3, [4]]])); // [1, 2, 3, 4]
    `,
  },
  {
    category: "JS-Coding",
    question: "Find the first non-repeating character in a string",
    answer:
      "Use a frequency map to count occurrences, then loop through the string to find the first character with count 1.",
    code: `
const firstNonRepeating = (str) => {
  const freq = {};
  for (const char of str) freq[char] = (freq[char] || 0) + 1;
  for (const char of str) if (freq[char] === 1) return char;
  return null;
};
console.log(firstNonRepeating("swiss")); // "w"
    `,
  },
  {
    category: "JS-Coding",
    question: "Implement `debounce` function",
    answer:
      "Debounce delays a function's execution until after a specified time has elapsed since the last call.",
    code: `
const debounce = (func, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};
    `,
  },

  {
    category: "JS-Coding",
    question: "Check if a string is a prefix of any string in an array",
    answer:
      "Use `Array.some()` to check if any string in the array starts with the given prefix.",
    code: `
const isPrefix = (prefix, arr) => arr.some(str => str.startsWith(prefix));
console.log(isPrefix("ord", ["order", "ordinary", "word"])); // true ("order")
    `,
  },
  {
    category: "JS-Coding",
    question:
      "Check if one string is a rotation of another (e.g., 'tokyo' and 'kyoto')",
    answer:
      "Concatenate the first string with itself and check if the second string is a substring.",
    code: `
const isRotation = (a, b) => a.length === b.length && (a + a).includes(b);
console.log(isRotation("tokyo", "kyoto")); // true
    `,
  },
  {
    category: "JS-Coding",
    question: "Count occurrences of each character in a string",
    answer:
      "Use a frequency map (object) to tally each character's occurrences.",
    code: `
const charCount = (str) => {
  const freq = {};
  for (const char of str) freq[char] = (freq[char] || 0) + 1;
  return freq;
};
console.log(charCount("hello")); // { h: 1, e: 1, l: 2, o: 1 }
    `,
  },
  {
    category: "JS-Coding",
    question: "Remove duplicates from a string",
    answer:
      "Convert the string to a Set (which automatically removes duplicates) and back to a string.",
    code: `
const removeDuplicates = (str) => [...new Set(str)].join('');
console.log(removeDuplicates("aabbcc")); // "abc"
    `,
  },

  // New Array Manipulation Questions
  {
    category: "JS-Coding",
    question: "Find the intersection of two arrays",
    answer:
      "Filter the first array to only include elements present in the second array.",
    code: `
const intersection = (arr1, arr2) => arr1.filter(item => arr2.includes(item));
console.log(intersection([1, 2, 3], [2, 3, 4])); // [2, 3]
    `,
  },
  {
    category: "JS-Coding",
    question: "Chunk an array into smaller arrays of a specified size",
    answer:
      "Loop through the array and slice it into chunks using `Array.from` or a loop.",
    code: `
const chunkArray = (arr, size) => 
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => 
    arr.slice(i * size, i * size + size)
  );
console.log(chunkArray([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]
    `,
  },
  {
    category: "JS-Coding",
    question: "Group objects by a property (e.g., group people by age)",
    answer:
      "Use `Array.reduce()` to create an object where keys are property values.",
    code: `
const groupBy = (arr, key) => 
  arr.reduce((acc, obj) => {
    const groupKey = obj[key];
    acc[groupKey] = acc[groupKey] || [];
    acc[groupKey].push(obj);
    return acc;
  }, {});

const people = [
  { name: "Alice", age: 21 },
  { name: "Bob", age: 21 },
  { name: "Charlie", age: 22 }
];
console.log(groupBy(people, "age"));
// Output: { 21: [{name: "Alice", age: 21}, {name: "Bob", age: 21}], 22: [{name: "Charlie", age: 22}] }
    `,
  },

  // New Object Manipulation Questions
  {
    category: "JS-Coding",
    question: "Merge two objects deeply (nested properties)",
    answer: "Recursively merge objects, handling nested structures and arrays.",
    code: `
const deepMerge = (target, source) => {
  for (const key in source) {
    if (source[key] instanceof Object && target[key]) {
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
};

const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { b: { d: 3 }, e: 4 };
console.log(deepMerge(obj1, obj2)); // { a: 1, b: { c: 2, d: 3 }, e: 4 }
    `,
  },
  {
    category: "JS-Coding",
    question: "Check if two objects are equal (deep comparison)",
    answer:
      "Recursively compare properties and values, handling primitives, objects, and arrays.",
    code: `
const deepEqual = (a, b) => {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  const keysA = Object.keys(a), keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => keysB.includes(key) && deepEqual(a[key], b[key]));
};

const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { a: 1, b: { c: 2 } };
console.log(deepEqual(obj1, obj2)); // true
    `,
  },
  {
    category: "JS-Coding",
    question: "Implement `Promise.all` from scratch",
    answer:
      "`Promise.all` takes an array of promises and resolves when all promises resolve, or rejects if any promise rejects.",
    code: `
Promise.myAll = (promises) => {
  return new Promise((resolve, reject) => {
    let results = [];
    let completed = 0;
    promises.forEach((promise, i) => {
      Promise.resolve(promise)
        .then((res) => {
          results[i] = res;
          completed++;
          if (completed === promises.length) resolve(results);
        })
        .catch(reject);
    });
  });
};
    `,
  },
  {
    category: "JS-Coding",
    question: "Deep clone an object",
    answer:
      "Use `JSON.parse(JSON.stringify(obj))` for simple cases, or a recursive function for complex objects with functions/circular references.",
    code: `
const deepClone = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  const cloned = Array.isArray(obj) ? [] : {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) cloned[key] = deepClone(obj[key]);
  }
  return cloned;
};
    `,
  },
  {
    category: "JS-Coding",
    question: "Implement `bind` function (Polyfill)",
    answer:
      "`Function.prototype.bind` creates a new function with a fixed `this` context and optional pre-filled arguments.",
    code: `
Function.prototype.myBind = function (context, ...args) {
  const fn = this;
  return function (...innerArgs) {
    return fn.apply(context, [...args, ...innerArgs]);
  };
};
    `,
  },
  {
    category: "JS-Coding",
    question: "Find the longest substring without repeating characters",
    answer:
      "Use a sliding window approach with a hash map to track the last seen index of each character.",
    code: `
const longestSubstring = (s) => {
  let max = 0, start = 0;
  const map = {};
  for (let end = 0; end < s.length; end++) {
    if (map[s[end]] !== undefined) start = Math.max(start, map[s[end]] + 1);
    map[s[end]] = end;
    max = Math.max(max, end - start + 1);
  }
  return max;
};
console.log(longestSubstring("abcabcbb")); // 3 ("abc")
    `,
  },
  {
    category: "JS-Coding",
    question: "Implement a `memoize` function",
    answer:
      "Memoization caches function results to avoid redundant calculations for the same inputs.",
    code: `
const memoize = (fn) => {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache[key]) return cache[key];
    cache[key] = fn(...args);
    return cache[key];
  };
};
    `,
  },

  // ********************************************NEW QUESTIONS ************

  {
    category: "JS-Coding",
    question: "Remove duplicates from an array",
    answer: "Given an array, return a new array with unique values.",
    code: `
const removeDuplicates = (arr) => [...new Set(arr)];
// or using filter:
const unique = arr => arr.filter((v, i) => arr.indexOf(v) === i);

removeDuplicates([1, 2, 2, 3, 4, 4]); // [1, 2, 3, 4]
    `,
  },
  {
    category: "JS-Coding",
    question: "Reverse a string",
    answer: "Reverse the characters of a string.",
    code: `
const reverseString = str => str.split('').reverse().join('');

reverseString("anup"); // "puna"
    `,
  },
  {
    category: "JS-Coding",
    question: "Flatten a nested array (one level)",
    answer: "Convert [1, [2, 3], [4, 5]] to [1, 2, 3, 4, 5]",
    code: `
const flatten = arr => arr.flat();
// OR:
const flatten = arr => arr.reduce((acc, val) => acc.concat(val), []);

flatten([1, [2, 3], [4, 5]]); // [1, 2, 3, 4, 5]
    `,
  },
  {
    category: "JS-Coding",
    question: "Find the most frequent element in an array",
    answer: "Input: [1,2,2,3,3,3,4], Output: 3",
    code: `
function mostFrequent(arr) {
  const map = {};
  let max = 0, res;
  for (let num of arr) {
    map[num] = (map[num] || 0) + 1;
    if (map[num] > max) {
      max = map[num];
      res = num;
    }
  }
  return res;
}

mostFrequent([1,2,2,3,3,3,4]); // 3
    `,
  },
  {
    category: "JS-Coding",
    question: "Create a delay function using async/await",
    answer: "Implement a wait(ms) function that pauses execution.",
    code: `
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  console.log("Start");
  await wait(1000);
  console.log("1 second later");
})();
    `,
  },
  {
    category: "JS-Coding",
    question: "Group array of objects by a key",
    answer:
      "Input: [{city: 'Nagpur'}, {city: 'Delhi'}, {city: 'Nagpur'}], Group by city.",
    code: `
function groupBy(arr, key) {
  return arr.reduce((acc, obj) => {
    const value = obj[key];
    acc[value] = acc[value] || [];
    acc[value].push(obj);
    return acc;
  }, {});
}

groupBy([{city: "Nagpur"}, {city: "Delhi"}, {city: "Nagpur"}], 'city');
    `,
  },
  {
    category: "JS-Coding",
    question: "Debounce function",
    answer: "Write a debounce function that delays execution until inactivity.",
    code: `
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const log = debounce(() => console.log("Typed!"), 500);
    `,
  },
  {
    category: "JS-Coding",
    question: "Deep clone an object",
    answer: "Clone an object deeply, including nested structures.",
    code: `
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Merge two objects deeply",
    answer: "Merge nested objects like config or theme objects.",
    code: `
function deepMerge(obj1, obj2) {
  const result = { ...obj1 };
  for (let key in obj2) {
    if (obj2[key] instanceof Object && key in obj1) {
      result[key] = deepMerge(obj1[key], obj2[key]);
    } else {
      result[key] = obj2[key];
    }
  }
  return result;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Implement a once() function",
    answer:
      "Write a function that runs only once, regardless of how many times it's called.",
    code: `
function once(fn) {
  let called = false;
  return function (...args) {
    if (!called) {
      called = true;
      return fn(...args);
    }
  };
}

const sayHi = once(() => console.log("Hi!"));
sayHi(); // Hi!
sayHi(); // nothing
    `,
  },
  {
    category: "JS-Coding",
    question: "Reverse words in a sentence",
    answer:
      'Given: "hello world this is JS", Expected: "JS is this world hello"',
    code: `
function reverseWords(sentence) {
  return sentence.split(" ").reverse().join(" ");
}

console.log(reverseWords("hello world this is JS"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Check if string is a palindrome",
    answer: 'Example: "madam" → true',
    code: `
function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("madam"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Find second largest number in an array",
    answer: "Input: [10, 5, 8, 10, 2], Output: 8",
    code: `
function secondLargest(arr) {
  const unique = [...new Set(arr)];
  unique.sort((a, b) => b - a);
  return unique[1];
}

console.log(secondLargest([10, 5, 8, 10, 2]));
    `,
  },
  {
    category: "JS-Coding",
    question: "Capitalize each word in a sentence",
    answer: '"hello world" → "Hello World"',
    code: `
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("hello world"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Count vowels in a string",
    answer: 'Input: "hello", Output: 2',
    code: `
function countVowels(str) {
  return str.match(/[aeiou]/gi)?.length || 0;
}

console.log(countVowels("hello"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Sum of all digits in a number",
    answer: "Input: 1234, Output: 10",
    code: `
function sumDigits(num) {
  return num.toString().split("").reduce((acc, digit) => acc + +digit, 0);
}

console.log(sumDigits(1234)); // 10
    `,
  },
  {
    category: "JS-Coding",
    question: "Check if two strings are anagrams",
    answer: '"listen" & "silent" → true',
    code: `
function areAnagrams(a, b) {
  return (
    a.split("").sort().join("") === b.split("").sort().join("")
  );
}

console.log(areAnagrams("listen", "silent"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Chunk an array",
    answer: "[1,2,3,4,5], size = 2 → [[1,2],[3,4],[5]]",
    code: `
function chunkArray(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

console.log(chunkArray([1,2,3,4,5], 2));
    `,
  },
  {
    category: "JS-Coding",
    question: "Remove falsy values from array",
    answer: "Input: [0, 1, false, 2, '', 3], Output: [1, 2, 3]",
    code: `
function cleanArray(arr) {
  return arr.filter(Boolean);
}

console.log(cleanArray([0, 1, false, 2, "", 3]));
    `,
  },
  {
    category: "JS-Coding",
    question: "Get intersection of two arrays",
    answer: "Input: [1, 2, 3], [2, 3, 4], Output: [2, 3]",
    code: `
function intersection(a, b) {
  return a.filter(value => b.includes(value));
}

console.log(intersection([1, 2, 3], [2, 3, 4]));
    `,
  },
  {
    category: "JS-Coding",
    question: "Find sum of nested array elements",
    answer: "[1, [2, [3, [4]]]] → 10",
    code: `
function deepSum(arr) {
  return arr.flat(Infinity).reduce((a, b) => a + b, 0);
}

console.log(deepSum([1, [2, [3, [4]]]]));
    `,
  },
  {
    category: "JS-Coding",
    question: "Convert string to camelCase",
    answer: '"hello world here" → helloWorldHere',
    code: `
function toCamelCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word, i) =>
      i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join("");
}

console.log(toCamelCase("hello world here"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Implement Array.prototype.map()",
    answer: "Custom implementation of array map method",
    code: `
Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

console.log([1, 2, 3].myMap(x => x * 2));
    `,
  },
  {
    category: "JS-Coding",
    question: "Check if object is empty",
    answer: "Input: {}, Output: true",
    code: `
function isEmpty(obj) {
  return Object.keys(obj).length === 0;
}

console.log(isEmpty({})); // true
    `,
  },
  {
    category: "JS-Coding",
    question: "Count occurrences of characters",
    answer: 'Input: "aabbccddaaa" → {a: 4, b: 2, c: 2, d: 2}',
    code: `
function charFrequency(str) {
  return str.split("").reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
  }, {});
}

console.log(charFrequency("aabbccddaaa"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Retry failed async function",
    answer:
      "Retry an async function a specified number of times before failing",
    code: `
async function retry(fn, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries - 1) throw err;
    }
  }
}

const apiCall = () => fetch("https://api.example.com");

retry(apiCall).then(console.log).catch(console.error);
    `,
  },
  {
    category: "JS-Coding",
    question: "Convert array to object by key",
    answer: "[{id: 1, name: 'a'}, {id: 2, name: 'b'}] → {1: {...}, 2: {...}}",
    code: `
function arrayToObject(arr, key) {
  return arr.reduce((acc, item) => {
    acc[item[key]] = item;
    return acc;
  }, {});
}

console.log(arrayToObject([{ id: 1, name: "a" }, { id: 2, name: "b" }], "id"));
    `,
  },
  {
    category: "JS-Coding",
    question: "Print numbers from 1 to 5 with delay using closure",
    answer: "Print numbers 1 to 5 with 1 second delay between each",
    code: `
for (var i = 1; i <= 5; i++) {
  ((x) => {
    setTimeout(() => console.log(x), x * 1000);
  })(i);
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Remove a specific property from an object",
    answer: "Input: {a: 1, b: 2}, 'b' → Output: {a: 1}",
    code: `
function removeProp(obj, prop) {
  const { [prop]: _, ...rest } = obj;
  return rest;
}

console.log(removeProp({ a: 1, b: 2 }, "b")); // { a: 1 }
    `,
  },
  {
    category: "JS-Coding",
    question: "Validate balanced parentheses",
    answer: '"(())()" → true, "(()" → false',
    code: `
function isBalanced(str) {
  let stack = [];
  for (let ch of str) {
    if (ch === "(") stack.push(ch);
    else if (ch === ")") {
      if (!stack.length) return false;
      stack.pop();
    }
  }
  return stack.length === 0;
}

console.log(isBalanced("(())()")); // true
console.log(isBalanced("(()")); // false
    `,
  },
  {
    category: "JS-Coding",
    question: "Find the factorial of a number",
    answer: "Compute the factorial of a given number using recursion",
    code: `
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Check if a number is prime",
    answer: "Determine if a number is prime",
    code: `
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Find the nth Fibonacci number",
    answer: "Find the nth number in the Fibonacci sequence using recursion",
    code: `
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Find all duplicates in an array",
    answer: "Return an array of duplicate values",
    code: `
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();
  for (let val of arr) {
    if (seen.has(val)) duplicates.add(val);
    seen.add(val);
  }
  return [...duplicates];
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Flatten a nested object",
    answer: "Flatten a deeply nested object with dot notation for keys",
    code: `
function flattenObject(obj, prefix = '', result = {}) {
  for (let key in obj) {
    const newKey = prefix ? \`\${prefix}.\${key}\` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Shuffle an array",
    answer: "Randomize the order of items in an array",
    code: `
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Get unique objects by key in array",
    answer: "Filter an array of objects to remove duplicates by a specific key",
    code: `
function uniqueByKey(arr, key) {
  const seen = new Set();
  return arr.filter(item => {
    if (seen.has(item[key])) return false;
    seen.add(item[key]);
    return true;
  });
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Get average of numbers in an array",
    answer: "Calculate the average of numbers in an array",
    code: `
function average(arr) {
  return arr.reduce((sum, val) => sum + val, 0) / arr.length;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Convert number to binary string",
    answer: "Convert a number to its binary representation",
    code: `
function toBinary(num) {
  return num.toString(2);
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Convert binary string to decimal",
    answer: "Convert a binary string to its decimal equivalent",
    code: `
function fromBinary(str) {
  return parseInt(str, 2);
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Get max occurring character in a string",
    answer: "Find the character that appears most frequently in a string",
    code: `
function maxChar(str) {
  const map = {};
  let max = 0;
  let maxChar = '';
  for (let char of str) {
    map[char] = (map[char] || 0) + 1;
    if (map[char] > max) {
      max = map[char];
      maxChar = char;
    }
  }
  return maxChar;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Implement throttle",
    answer: "Control the rate at which a function is invoked",
    code: `
function throttle(fn, delay) {
  let lastCall = 0;
  return (...args) => {
    const now = new Date().getTime();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Deep compare two objects",
    answer: "Check if two objects are deeply equal",
    code: `
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  if (Object.keys(a).length !== Object.keys(b).length) return false;

  for (let key in a) {
    if (!deepEqual(a[key], b[key])) return false;
  }

  return true;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Create an array with range of numbers",
    answer: "range(3, 7) → [3, 4, 5, 6, 7]",
    code: `
function range(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Convert a 2D array into a CSV string",
    answer: "Convert array of arrays to comma-separated string",
    code: `
function toCSV(arr) {
  return arr.map(row => row.join(",")).join("\n");
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Memoize a function",
    answer: "Optimize function calls by storing results",
    code: `
function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache[key]) return cache[key];
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Escape special HTML characters",
    answer: "Convert special characters to their HTML entities",
    code: `
function escapeHTML(str) {
  return str.replace(/[&<>\"]/g, tag => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[tag]
  ));
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Delay execution using Promise",
    answer: "Create a delay function using Promises",
    code: `
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Count the number of words in a string",
    answer: "Count words in a string (split by whitespace)",
    code: `
function wordCount(str) {
  return str.trim().split(/\s+/).length;
}
    `,
  },
  {
    category: "JS-Coding",
    question: "Get the current timestamp in milliseconds",
    answer: "Get current time in milliseconds since epoch",
    code: `
function getTimestamp() {
  return Date.now();
}
    `,
  },
];
