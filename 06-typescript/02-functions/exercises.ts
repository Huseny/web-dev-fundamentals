/**
 * ============================================================================
 * EXERCISES: FUNCTIONS & CALLBACKS
 * ============================================================================
 * 
 * Instructions:
 * 1. Complete the challenges below.
 * 2. Run with: `npm run 02:exercises`
 */

// ============================================================================
// EXERCISE 1: Calculator Function with Optional Precision
// ============================================================================
// Goal: Write a function `divide(a: number, b: number, precision?: number): number`
// If precision is provided, round to that many decimal places.
// If b is 0, throw an Error("Division by zero").

export function divide(a: number, b: number, precision?: number): number {
  if (b === 0) {
    throw new Error("Division by zero");
  }
  const result = a / b;
  if (precision !== undefined) {
    return Number(result.toFixed(precision));
  }
  return result;
}

// ============================================================================
// EXERCISE 2: Predicate Filter Function
// ============================================================================
// Goal: Create a function type `Predicate<T>` that takes an item and returns a boolean.
// Then implement `customFilter<T>(items: T[], predicate: (item: T) => boolean): T[]`.

export type Predicate<T> = (item: T) => boolean;

export function customFilter<T>(items: T[], predicate: Predicate<T>): T[] {
  const result: T[] = [];
  for (const item of items) {
    if (predicate(item)) {
      result.push(item);
    }
  }
  return result;
}

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1 ---");
console.log("10 / 3 (default):", divide(10, 3));
console.log("10 / 3 (precision 2):", divide(10, 3, 2));

console.log("\n--- EXERCISE 2 ---");
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evens = customFilter(nums, (n) => n % 2 === 0);
console.log("Even numbers:", evens);
