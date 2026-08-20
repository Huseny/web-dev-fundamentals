/**
 * ============================================================================
 * LESSON 2.1: FUNCTION BASICS & RETURN TYPES
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Functions are like input-output machines. 
 * TypeScript lets you specify what materials go in (parameter types)
 * and what product comes out (return type).
 * 
 * Syntax: `function name(param: Type): ReturnType { ... }`
 */

// ----------------------------------------------------------------------------
// 1. TYPING FUNCTION PARAMETERS AND RETURN TYPES
// ----------------------------------------------------------------------------

function add(a: number, b: number): number {
  return a + b;
}

// Arrow function syntax:
const multiply = (x: number, y: number): number => {
  return x * y;
};

console.log("👉 Add (5 + 3):", add(5, 3));
console.log("👉 Multiply (4 * 6):", multiply(4, 6));

// ❌ TypeScript catches wrong argument types immediately:
// add("5", 3); // Error: Argument of type 'string' is not assignable to 'number'


// ----------------------------------------------------------------------------
// 2. RETURN TYPE INFERENCE
// ----------------------------------------------------------------------------
// If a return type is simple, TypeScript can infer it automatically:

function greet(name: string) {
  return `Hello, ${name}!`; // Inferred return type is `string`
}

const message = greet("Alice"); // 🔍 Inferred as string
console.log("👉 Greeting:", message);


// ----------------------------------------------------------------------------
// 3. ASYNC FUNCTIONS & PROMISES
// ----------------------------------------------------------------------------
// Async functions always return a `Promise<T>`:

async function fetchUserScore(userId: number): Promise<number> {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => resolve(userId * 100), 50);
  });
}

fetchUserScore(7).then((score) => {
  console.log("👉 Fetched Async Score:", score);
});
