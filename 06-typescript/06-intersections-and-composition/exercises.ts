/**
 * ============================================================================
 * EXERCISES: INTERSECTIONS
 * ============================================================================
 * 
 * Instructions:
 * 1. Solve the challenges below by composing types with `&`.
 * 2. Run with: `npx tsx 02-intersections/exercises.ts`
 */

// ============================================================================
// EXERCISE 1: Composing a User Profile
// ============================================================================
// Goal: Create 3 modular types:
// - `Identity`: id (number), username (string)
// - `Contact`: email (string), optional phone (string)
// - `Preferences`: theme ("light" | "dark"), notificationsEnabled (boolean)
// Then combine them into `UserProfile` using intersections.

export type Identity = {
  id: number;
  username: string;
};

export type Contact = {
  email: string;
  phone?: string;
};

export type Preferences = {
  theme: "light" | "dark";
  notificationsEnabled: boolean;
};

export type UserProfile = Identity & Contact & Preferences;

// Test assignment:
export const userAlice: UserProfile = {
  id: 1,
  username: "alice_dev",
  email: "alice@example.com",
  theme: "dark",
  notificationsEnabled: true,
};

// ============================================================================
// EXERCISE 2: WithTimestamps Helper Function
// ============================================================================
// Goal: Write a function `attachTimestamps` that takes any object `data`
// and returns that object merged with `{ createdAt: Date; updatedAt: Date }`.

export type Timestamps = {
  createdAt: Date;
  updatedAt: Date;
};

export function attachTimestamps<T extends object>(data: T): T & Timestamps {
  const now = new Date();
  return {
    ...data,
    createdAt: now,
    updatedAt: now,
  };
}

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1 ---");
console.log("User Profile:", userAlice);

console.log("\n--- EXERCISE 2 ---");
const article = { title: "TypeScript Mastery", author: "Husen" };
const stampedArticle = attachTimestamps(article);
console.log("Stamped Article:", stampedArticle);
console.log("Title accessible:", stampedArticle.title);
console.log("Timestamp accessible:", stampedArticle.createdAt.toISOString());
