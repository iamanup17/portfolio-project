export const newJs = [
  {
    category: "JAVASCRIPT",
    question: "What is the difference between var, let, and const?",
    answer:
      "These are all used to declare variables in javascript, but deiffers in scope, hoisting and reassignment \n - Var —  function scoped, hoisted and can be redeclared \n - Let —  Block scoped, hoisted (but not initialized) and cannot  be redeclared in same scope \n - const — Block scoped, cannot be re-declared or reassigned. \n\n  📌 Real-life Analogy: \n  Think of a shopping list:var is like a whiteboard that anyone can overwrite anytime.let is like a notebook page — you can write once and edit, but you can’t rewrite the whole page.const is like a printed receipt — you can't change anything once it's printed.\n\n 🧠 Use in Development:\nUse const by default to ensure immutability.\n Use let when the value needs to change. \nAvoid var in modern JavaScript — it causes confusion with hoisting and scope bugs",
    code: `
function example() {
  if (true) {
    var a = 10;
    let b = 20;
    const c = 30;
  }
  
  console.log(a); // 10
  console.log(b); // Error: b is not defined
  console.log(c); // Error: c is not defined
}
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is an Arrow Function?",
    answer:
      "Arrow functions are a shorter syntax for writing functions in JavaScript, and they do not bind their own `this`.",
    code: `
const add = (a, b) => a + b;
console.log(add(2, 3)); // 5
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What are the Features of ES6?",
    answer:
      "ES6 introduced many features like let & const, arrow functions, template literals, default parameters, destructuring, rest/spread, classes, promises, modules, and more.",
    code: `
// Example: Template literals & arrow functions
const name = "John";
const greet = () => \`Hello, \${name}!\`;
console.log(greet());
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is hoisting in JavaScript ?",
    answer:
      "Hoisting is javascripts behaviour of moving the declarartion on top of the current scope ( Functions or global ) Only the declaration is hoisted not the initializations \n\n 📌 Real-life Analogy: \n Imagine walking into a kitchen blindfolded. You can smell the food cooking (declaration), but you can’t taste it (use the value) until you reach the stove (initialization).",
    code: `
console.log(name); // undefined
var name = "Anup";

// Equivalent to:
var name;
console.log(name); // undefined
name = "Anup";

// With let and const

console.log(age); // ReferenceError
let age = 25;
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is a Closure?",
    answer:
      "Closure is a function that retains access to the variables in its outer scope even after the outer function has returned. This allows the inner function to remember the variables from the outer scope. \n\n 📌 Real-life Analogy:\nThink of a child who remembers what their parent taught them, even if the parent is no longer around. \n\n 🧠 Use in Development: \n Used in React hooks (useState, useEffect) \n Helps create private variables \n Powers function factories, memoization, and custom hooks",
    code: `
function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();
counter(); // 1
counter(); // 2
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "Explain the this keyword in JavaScript.",
    answer: `The "this" keyword reffers to the context in which it is executed, It changes based on how the function is called.
    
      📌 Real-life Analogy:
    this is like "I" — it means different people based on who's speaking.

    🧠 Use in Development:
Common in class components, event handlers
Important in React for handling this.setState in older class-based components
Can be controlled using .bind(), call(), apply()
      `,
    code: `
  const person = {
  name: "Anup",
  greet() {
    console.log("Hello, I am " + this.name);
  }
};

person.greet(); // Hello, I am Anup
const greetFunc = person.greet;
greetFunc(); // Hello, I am undefined (in non-strict mode, this refers to window)
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is a Promise?",

    answer: `A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has three states: pending, fulfilled, and rejected.
    
      📌 Real-life Analogy:
Think of ordering food online — you get a promise that food will be delivered. You don’t wait doing nothing — you continue with your tasks.

   🧠 Use in Development:
API calls
Async data fetching in React apps (useEffect)
Replacing deeply nested callbacks (callback hell)
      `,
    code: `
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Done!"), 1000);
});

promise.then(result => console.log(result));
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is the difference between == and === in JavaScript?",
    answer: `== is the loose equality operator that allows type coercion.\n=== is the strict equality operator that compares both value and type.\n\n📌 Real-life Analogy:\nImagine comparing a ₹500 note (===) with a $500 note (==). They look similar in number, but their currency (type) is different.`,
    code: `
console.log(5 == "5");  // true
console.log(5 === "5"); // false
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "Explain the Event Loop in JavaScript.",
    answer: `The Event Loop is a mechanism that allows JavaScript to perform non-blocking operations by delegating tasks to the browser and then putting callback functions back into the execution queue.\n\n📌 Real-life Analogy:\nThink of a chef (JavaScript engine) with an order counter (call stack) and waiters (Web APIs). The chef takes an order, prepares it, and continues. When a waiter gets the dish from the kitchen (callback), it goes back to the chef when he's free.`,
    code: `
console.log("Start");

setTimeout(() => {
  console.log("Async Task");
}, 0);

console.log("End");

// Output: Start → End → Async Task
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is the difference between null and undefined?",
    answer: `null is an intentional absence of value.\nundefined means a variable has been declared but has not been assigned a value.\n\n📌 Real-life Analogy:\nundefined is like an empty box you've never opened.\nnull is like an empty box where you’ve intentionally removed its contents.`,
    code: `
let a;
console.log(a); // undefined

let b = null;
console.log(b); // null
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is a callback function?",
    answer: `A callback is a function passed into another function as an argument, which is then invoked inside the outer function to complete a routine or action.\n\n📌 Real-life Analogy:\nImagine you order coffee and tell the barista, "Call me when it’s ready." That’s a callback.`,
    code: `
function greet(name, callback) {
  console.log("Hi " + name);
  callback();
}

greet("Anup", () => {
  console.log("Welcome to the interview!");
});
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "Explain map(), filter(), and reduce().",
    answer: `map() transforms each item in an array.\nfilter() removes items based on a condition.\nreduce() aggregates array elements into a single value.\n\n📌 Real-life Analogy:\nmap() → applying a discount to each product.\nfilter() → selecting products under ₹500.\nreduce() → calculating total cart value.`,
    code: `
const prices = [100, 200, 300];

const discounted = prices.map(p => p * 0.9);       // [90, 180, 270]
const affordable = prices.filter(p => p < 250);    // [100, 200]
const total = prices.reduce((sum, p) => sum + p);  // 600
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is async/await in JavaScript?",
    answer: `async/await is syntactic sugar over Promises, allowing asynchronous code to be written in a synchronous-looking way.\n\n📌 Real-life Analogy:\nIt’s like waiting for a delivery before continuing your day. Instead of getting multiple updates (then/catch), you just wait until it arrives.`,
    code: `
async function fetchData() {
  const response = await fetch("https://api.example.com/data");
  const data = await response.json();
  console.log(data);
}

fetchData();
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is destructuring in JavaScript?",
    answer: `Destructuring allows you to unpack values from arrays or properties from objects into distinct variables.\n\n📌 Real-life Analogy:\nImagine unpacking a lunchbox and assigning each item to a plate directly.`,
    code: `
const person = { name: "Anup", age: 28 };
const { name, age } = person;
console.log(name, age); // Anup 28
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is a shallow copy vs deep copy?",
    answer: `Shallow copy copies the top-level properties, but nested objects remain references.\nDeep copy duplicates all levels of the object.\n\n📌 Real-life Analogy:\nShallow copy: Copying a document link — you change the original.\nDeep copy: Printing a physical copy — changes don’t affect the original.`,
    code: `
// Shallow Copy
const user = { name: "Anup", address: { city: "Nagpur" } };
const copy = { ...user };
copy.address.city = "Delhi";

console.log(user.address.city); // Delhi (modified)

// Deep Copy
const deep = JSON.parse(JSON.stringify(user));
deep.address.city = "Pune";

console.log(user.address.city); // Delhi (not affected)
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is Event Bubbling & Event Capturing?",
    answer:
      "Event Bubbling means the event is first captured and handled by the innermost element and then propagated to outer elements. Event Capturing is the opposite – it starts from outer to inner.",
    code: `
document.getElementById("child").addEventListener(
  "click",
  () => console.log("Child clicked"),
  false // bubbling
);

document.getElementById("parent").addEventListener(
  "click",
  () => console.log("Parent clicked"),
  true // capturing
);
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is optional chaining (?.) in JavaScript?",
    answer: `Optional chaining lets you safely access nested properties without throwing an error if an intermediate value is null or undefined.\n\n📌 Real-life Analogy:\nLike asking: “If Anup has an address, and it has a city, show it. Otherwise, ignore.”`,
    code: `
const user = { name: "Anup", address: null };
console.log(user.address?.city); // undefined, no error
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is currying in JavaScript?",
    answer: `Currying is a technique of transforming a function with multiple arguments into a sequence of functions each taking a single argument.\n\n📌 Real-life Analogy:\nOrdering food step by step:\nChoose dish → Choose size → Choose toppings`,
    code: `
function curry(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(curry(1)(2)(3)); // 6
    `,
  },

  {
    category: "JAVASCRIPT",
    question: "What is Scope in JavaScript?",
    answer: `Scope determines the accessibility of variables. It refers to where variables can be accessed or modified.\n\n📌 Analogy:\nThink of scope like rooms in a house—some things are visible only in certain rooms (local scope), others are visible throughout the house (global scope).`,
    code: `
function outer() {
  let a = 10;
  function inner() {
    console.log(a); // accessible
  }
  inner();
}
inner(); // Error: inner is not defined
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is the Temporal Dead Zone (TDZ)?",
    answer: `The time between entering scope and variable declaration where let/const variables can't be accessed.\n\n📌 Analogy:\nYou arrive early to a restaurant (scope) but the menu (variable) isn’t handed out yet. You know it exists, but you can’t access it.`,
    code: `
console.log(x); // ReferenceError
let x = 5;
    `,
  },
  {
    category: "JAVASCRIPT",
    question:
      "What is the difference between function declaration and function expression?",
    answer: `Function Declaration: named function defined with function keyword.\nFunction Expression: function assigned to a variable.\n\n📌 Analogy:\nDeclaration is a fully prepared dish. Expression is like saving the recipe and preparing it later.`,
    code: `
// Declaration
function greet() {}

// Expression
const greet = function () {};
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is IIFE (Immediately Invoked Function Expression)?",
    answer: `A function that runs immediately after it's defined.\n\n📌 Analogy:\nIt’s like cooking something and eating it immediately—no storage, no re-use.`,
    code: `
(function () {
  console.log("Runs immediately");
})();
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What are higher-order functions?",
    answer: `A function that takes another function as an argument or returns a function.\n\n📌 Analogy:\nA chef who takes another chef’s recipe and enhances it.`,
    code: `
function greet(fn) {
  fn();
}
greet(() => console.log("Hi!"));
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is event delegation?",
    answer: `A technique where one event handler is attached to a parent element to handle events for its children.\n\n📌 Analogy:\nInstead of assigning a teacher to every student, assign one teacher to watch the entire classroom.`,
    code: `
document.getElementById("parent").addEventListener("click", (e) => {
  if (e.target.matches(".child")) {
    console.log("Child clicked!");
  }
});
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is memoization?",
    answer: `Caching the result of expensive function calls to avoid recalculating them.\n\n📌 Analogy:\nSaving a friend's contact so you don’t have to ask again.`,
    code: `
function memoize(fn) {
  const cache = {};
  return function (x) {
    if (cache[x]) return cache[x];
    cache[x] = fn(x);
    return cache[x];
  };
}
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is the call stack?",
    answer: `A data structure that tracks function execution in LIFO order.\n\n📌 Analogy:\nLike a stack of plates; the last one placed is the first one taken off.`,
    code: `
function one() {
  two();
}
function two() {
  console.log("Hi");
}
one();
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is a promise chain?",
    answer: `Using .then() successively to handle multiple async tasks in sequence.\n\n📌 Analogy:\nDomino effect — when one task finishes, the next starts.`,
    code: `
fetch("/api")
  .then(res => res.json())
  .then(data => console.log(data));
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is the difference between apply, call, and bind?",
    answer: `call: invokes function with context and args\napply: same as call but args as array\nbind: returns a new function with context set\n\n📌 Analogy:\nYou're borrowing someone else’s car (context) and deciding how to drive it (args).`,
    code: `
function sayHello() {
  console.log("Hello " + this.name);
}
const user = { name: "Anup" };
sayHello.call(user); // Hello Anup
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What are generator functions?",
    answer: `Functions that can be paused and resumed using the yield keyword.\n\n📌 Analogy:\nLike watching a series — pause and continue from where you left off.`,
    code: `
function* counter() {
  yield 1;
  yield 2;
}
const gen = counter();
console.log(gen.next().value); // 1
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is composition vs inheritance?",
    answer: `Inheritance: one object inherits another's properties\nComposition: combine small pieces of behavior\n\n📌 Analogy:\nInheritance: child gets parents' traits. Composition: you mix traits from many people to form a personality.`,
    code: `
const flyer = { fly: () => console.log("flying") };
const swimmer = { swim: () => console.log("swimming") };
const flyingFish = { ...flyer, ...swimmer };
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is the difference between spread and rest operators?",
    answer: `Spread (...) expands elements\nRest (...) collects elements into an array\n\n📌 Analogy:\nSpread: unpacking luggage. Rest: packing luggage.`,
    code: `
const [first, ...rest] = [1, 2, 3];
// first = 1, rest = [2, 3]
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is debouncing and throttling?",
    answer: `Debounce: wait before executing a function\nThrottle: execute function every X ms\n\n📌 Analogy:\nDebounce: you call someone only after they stop talking. Throttle: you call them every 3 seconds max.`,
    code: `
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What is garbage collection?",
    answer: `Automatic memory management that reclaims unused memory.\n\n📌 Analogy:\nCleaning up your desk by throwing away papers you no longer need.`,
    code: `
let user = { name: "Anup" };
user = null; // eligible for GC
    `,
  },
  {
    category: "JAVASCRIPT",
    question: "What causes memory leaks in JavaScript?",
    answer: `When objects are no longer needed but still referenced and not garbage collected.\n\n📌 Analogy:\nYou have unused clothes still taking space in your wardrobe because you forgot to donate them.`,
    code: `
let cache = {};
function addItem(key, value) {
  cache[key] = value; // never removed = memory leak
}
    `,
  },
];
