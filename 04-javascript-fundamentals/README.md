# ⚡ 04. JavaScript Core Fundamentals (ES6+)

JavaScript is the programming language of the Web. It powers interactivity, state management, asynchronous data fetching, and animations. This module builds strong coding muscle memory from basic variables and control flow to the DOM and modern asynchronous ES6+ features.

---

## 🎯 Learning Objectives

By the end of this module, you will be able to:
1. Understand JavaScript types, scope (`let`, `const`, `var`), truthy/falsy values, and equality (`===` vs `==`).
2. Manipulate the Document Object Model (DOM) dynamically (`querySelector`, `createElement`, `classList`, `setAttribute`).
3. Handle browser **Events** (`click`, `submit`, `input`, `keydown`, event bubbling and `e.preventDefault()`).
4. Master Modern **ES6+ Features** (Arrow functions, Template literals, Destructuring, Spread/Rest operators, Array methods: `map`, `filter`, `reduce`).
5. Write Asynchronous code with **Promises** and **`async`/`await`** to fetch data from REST APIs.

---

## 🧠 Mental Models for Beginners

### 1. The DOM (Document Object Model) Tree
The browser turns your HTML document into a living JavaScript object tree that you can inspect and modify in real-time:
```text
               window
                 │
              document
                 │
              <html>
             ┌───┴───┐
          <head>   <body>
                     │
              ┌──────┴──────┐
            <h1>           <button>
        "Welcome"       "Click Me"
```

### 2. Synchronous vs. Asynchronous (The Restaurant Analogy)
* **Synchronous (Blocking)**: A chef takes an order, cooks it for 20 minutes while everyone in line waits doing nothing.
* **Asynchronous (Non-Blocking / Promises)**: A chef places the pizza in the oven, gives the customer a buzzer (Promise), and serves the next 10 customers. When the pizza is done, the buzzer goes off (`.then()` or `await`)!

---

## 📂 Lessons & Interactive Demos in this Module

1. **[`01-basics-and-syntax.js`](./01-basics-and-syntax.js)**:
   - Data types, conditions, functions, and array/object basics. Run with `node`.
2. **[`02-dom-manipulation/`](./02-dom-manipulation/)**:
   - Live interactive counter and DOM element creation.
3. **[`03-events-and-forms/`](./03-events-and-forms/)**:
   - Form submission handling, input validation, and `e.preventDefault()`.
4. **[`04-es6-and-modules/`](./04-es6-and-modules/)**:
   - Destructuring arrays and objects, spread operator, and higher-order array methods (`map`, `filter`, `reduce`).
5. **[`05-async-and-fetch/`](./05-async-and-fetch/)**:
   - Working with REST APIs using `fetch()`, handling JSON, loading states, and error try/catch blocks.
6. **[`exercises/`](./exercises/)**:
   - Build a full CRUD Todo/Task list application with local state.

---

## 🚀 How to Run

```bash
# Run JS terminal scripts
node 04-javascript-fundamentals/01-basics-and-syntax.js
node 04-javascript-fundamentals/04-es6-and-modules/array-methods.js

# Open interactive DOM lessons in your browser
xdg-open 04-javascript-fundamentals/02-dom-manipulation/index.html
xdg-open 04-javascript-fundamentals/05-async-and-fetch/index.html
```
