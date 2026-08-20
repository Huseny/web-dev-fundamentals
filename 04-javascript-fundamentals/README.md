# ⚡ 04. JavaScript Core Fundamentals (Beginner's Guide)

> **💡 What is JavaScript?**
> JavaScript is the only programming language natively understood by web browsers. While HTML creates elements and CSS colors them, JavaScript gives web pages a **brain**: it reacts to user clicks, calculates totals, fetches data from cloud servers in the background, and dynamically updates the screen without reloading.

---

## 📦 1. Variables: "Labeled Storage Boxes in RAM"

Think of a variable as a labeled storage box inside your computer's memory (RAM):

```text
       ┌───────────────┐
       │   "Sarah"     │   const userName = "Sarah";  (Value NEVER changes)
       └───────┬───────┘
               │ Label: userName

       ┌───────────────┐
       │      25       │   let score = 25;            (Value CAN change later)
       └───────┬───────┘   score = 30; // ✅ Allowed
               │ Label: score
```

* **`const` (Constant)**: Default choice for 90% of your code! The variable cannot be reassigned.
* **`let`**: Use only when you know the value will change (e.g. counters, loop iterators).
* **`var`**: ⚠️ **Obsolete legacy syntax**. Avoid using `var` in modern JavaScript due to confusing scope behavior.

---

## 🎭 2. Data Types: Primitives vs. Reference Objects

```text
┌───────────────────────────────────────┬──────────────────────────────────────────┐
│        Primitive Types (Simple)       │         Reference Types (Complex)        │
├───────────────────────────────────────┼──────────────────────────────────────────┤
│ • string:   "Hello World"             │ • Array:   ["Apple", "Banana", "Orange"] │
│ • number:   42 or 3.14159             │ • Object:  { name: "Alex", age: 28 }     │
│ • boolean:  true or false             │ • Function: () => { ... }                │
│ • null:     Intentional empty value   │                                          │
│ • undefined: Variable with no value   │                                          │
└───────────────────────────────────────┴──────────────────────────────────────────┘
```

> **⚠️ The Golden Rule of Equality**: Always use **Strict Equality (`===`)** instead of Loose Equality (`==`).
> - `5 === "5"` ➔ `false` (Correct! A number is NOT a string).
> - `5 == "5"` ➔ `true` (Danger! JavaScript silently converts types, causing hidden bugs).

---

## 🍳 3. Functions: "Reusable Recipes"

A function is a recipe that takes ingredients (arguments/parameters), does some work, and returns a finished dish:

```javascript
// 1. Function Declaration
function calculateDiscount(price, discountPercent = 10) {
  const discountAmount = price * (discountPercent / 100);
  return price - discountAmount;
}

// 2. Modern Arrow Function (Shorter, cleaner syntax)
const formatPrice = (amount) => `$${amount.toFixed(2)}`;

// Using the functions:
const finalPrice = calculateDiscount(100, 20); // 80
console.log(formatPrice(finalPrice));          // "$80.00"
```

---

## 🌳 4. The DOM: How JavaScript Interacts with HTML

The browser converts your HTML document into a living JavaScript tree called the **DOM (Document Object Model)**:

```javascript
// 1. SELECT an element from the page:
const myButton = document.querySelector("#submit-btn");
const messageBox = document.querySelector(".message");

// 2. LISTEN for user events (click, input, submit):
myButton.addEventListener("click", () => {
  // 3. CHANGE the DOM in response:
  messageBox.textContent = "Button was clicked! 🎉";
  messageBox.classList.add("active");
});
```

---

## ⏳ 5. Asynchronous JavaScript & REST APIs (`async / await`)

When your app asks a server for data across the internet, the request takes a few milliseconds or seconds. JavaScript uses **Promises** and **`async / await`** so your user interface doesn't freeze while waiting:

```javascript
// 1. Mark the function as async:
async function loadUserData() {
  try {
    // 2. Use `await` to pause inside this function until data arrives:
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    
    // 3. Parse JSON body:
    const user = await response.json();
    console.log("User name:", user.name);
  } catch (error) {
    // 4. Handle network failures gracefully:
    console.error("Failed to load user:", error);
  }
}
```

---

## 📂 Lessons & Examples in this Module

1. **[`01-basics-and-syntax.js`](./01-basics-and-syntax.js)**: Types, strict equality, arrow functions.
2. **[`02-dom-manipulation/`](./02-dom-manipulation/)**: Interactive counter app modifying DOM elements.
3. **[`04-es6-and-modules/`](./04-es6-and-modules/)**: Higher-order array methods (`map`, `filter`, `reduce`) and destructuring.
4. **[`05-async-and-fetch/`](./05-async-and-fetch/)**: Real-world `fetch()` REST API integration with loading and error states.
5. **[`exercises/`](./exercises/)**: Complete CRUD Task App with browser `localStorage` persistence.
