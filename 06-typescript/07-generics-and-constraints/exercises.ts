/**
 * ============================================================================
 * EXERCISES: GENERICS
 * ============================================================================
 * 
 * Instructions:
 * 1. Implement the generic types and functions below.
 * 2. Run with: `npx tsx 03-generics/exercises.ts`
 */

// ============================================================================
// EXERCISE 1: Generic Paginated Result
// ============================================================================
// Goal: Create a generic interface `PaginatedResult<T>` that has:
// - items: T[]
// - totalCount: number
// - page: number
// - pageSize: number
// - hasNextPage: boolean

export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

export type Book = { title: string; isbn: string };

export const bookPage: PaginatedResult<Book> = {
  items: [{ title: "The Pragmatic Programmer", isbn: "978-0135957059" }],
  totalCount: 1,
  page: 1,
  pageSize: 10,
  hasNextPage: false,
};

// ============================================================================
// EXERCISE 2: Generic Key-Value Cache
// ============================================================================
// Goal: Create a generic `SimpleCache<K, V>` class that has:
// - `set(key: K, value: V): void`
// - `get(key: K): V | undefined`
// - `has(key: K): boolean`

export class SimpleCache<K extends string | number, V> {
  private storage = new Map<K, V>();

  set(key: K, value: V): void {
    this.storage.set(key, value);
  }

  get(key: K): V | undefined {
    return this.storage.get(key);
  }

  has(key: K): boolean {
    return this.storage.has(key);
  }
}

// ============================================================================
// EXERCISE 3: Generic Array Shuffler / Picker
// ============================================================================
// Goal: Write a function `getRandomElement<T>(arr: T[]): T | undefined`
// that returns a random element from the array without losing the item's type!

export function getRandomElement<T>(arr: T[]): T | undefined {
  if (arr.length === 0) return undefined;
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1: Paginated Result ---");
console.log("Books in page:", bookPage.items[0].title);

console.log("\n--- EXERCISE 2: Generic Cache ---");
const cache = new SimpleCache<string, number>();
cache.set("points", 1500);
console.log("Points in cache:", cache.get("points"));
console.log("Has 'points':", cache.has("points"));
console.log("Has 'level':", cache.has("level"));

console.log("\n--- EXERCISE 3: Random Element ---");
const fruits = ["🍎 Apple", "🍌 Banana", "🍊 Orange", "🍇 Grape"];
console.log("Random fruit:", getRandomElement(fruits));
const numbers = [10, 20, 30, 40, 50];
console.log("Random number:", getRandomElement(numbers));
