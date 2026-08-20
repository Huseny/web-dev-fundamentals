/**
 * ============================================================================
 * LESSON 3.1: GENERICS - TYPE PARAMETERS & REUSABLE FUNCTIONS
 * ============================================================================
 *
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Think of regular function parameters as VARIABLES FOR VALUES:
 *   function greet(name) -> `name` will hold "Alice" or "Bob" at runtime.
 *
 * Generics are VARIABLES FOR TYPES:
 *   function wrap<T>(value: T) -> `T` will hold `string`, `number`, or `User`!
 *
 * Instead of writing 10 versions of the same function or using `any`,
 * Generics let you write ONE flexible, type-safe function.
 */

// ----------------------------------------------------------------------------
// 1. THE PROBLEM: Why NOT `any`?
// ----------------------------------------------------------------------------

// ❌ Using `any`: We lose all autocomplete and type safety!
function getFirstItemAny(items: any[]): any {
  return items[0];
}

const num1 = getFirstItemAny([10, 20, 30]); // Type of num1 is `any` (no safety!)
// num1.toExponential(); // TypeScript won't catch spelling mistakes here!

// ✅ Using Generics `<T>`:
// TypeScript captures whatever type you pass in and remembers it!
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNum = getFirstItem([10, 20, 30]); // 🔍 TypeScript knows: `number | undefined`
const firstStr = getFirstItem(["apple", "banana"]); // 🔍 TypeScript knows: `string | undefined`

console.log("👉 First number:", firstNum);
console.log("👉 First string:", firstStr);

// ----------------------------------------------------------------------------
// 2. MULTIPLE GENERIC TYPE PARAMETERS (<T, U>)
// ----------------------------------------------------------------------------

// A function that creates a 2-item tuple of any two different types:
function makePair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

// TypeScript automatically infers T = string, U = number:
const pair1 = makePair("Score", 100);

// Explicit generic arguments (optional, but good to know):
const pair2 = makePair<boolean, string[]>(true, ["admin", "editor"]);

console.log("👉 Pair 1:", pair1);
console.log("👉 Pair 2:", pair2);

// ----------------------------------------------------------------------------
// 3. GENERIC INTERFACES & API WRAPPERS (The Real-World Pattern)
// ----------------------------------------------------------------------------
// When fetching data from an API, the envelope is always the same:
// { status: number, message: string, data: ... }
// Only the `data` changes!

export interface ApiResponse<TData> {
  statusCode: number;
  success: boolean;
  message: string;
  data: TData;
}

// User model:
type User = {
  id: number;
  username: string;
};

// Product model:
type Product = {
  sku: string;
  price: number;
};

// Reusing ApiResponse cleanly with different inner data types:
const userResponse: ApiResponse<User> = {
  statusCode: 200,
  success: true,
  message: "User fetched successfully",
  data: { id: 1, username: "john_doe" },
};

const productResponse: ApiResponse<Product[]> = {
  statusCode: 200,
  success: true,
  message: "Products fetched",
  data: [
    { sku: "KEY-01", price: 49.99 },
    { sku: "MOU-02", price: 29.99 },
  ],
};

console.log("👉 User from API:", userResponse.data.username);
console.log("👉 Product count:", productResponse.data.length);
