/**
 * ============================================================================
 * EXERCISES: INTERFACES & TYPE ALIASES
 * ============================================================================
 * 
 * Instructions:
 * 1. Complete the challenges below.
 * 2. Run with: `npm run 03:exercises`
 */

// ============================================================================
// EXERCISE 1: Blog Post Interface Hierarchy
// ============================================================================
// Goal: Create an interface `Post` with:
// - id: string
// - title: string
// - content: string
// - tags?: string[]
// Then create an interface `PublishedPost` that extends `Post` with:
// - publishedAt: Date
// - author: string

export interface Post {
  id: string;
  title: string;
  content: string;
  tags?: string[];
}

export interface PublishedPost extends Post {
  publishedAt: Date;
  author: string;
}

export const post1: PublishedPost = {
  id: "post_100",
  title: "Understanding TypeScript Interfaces",
  content: "Interfaces allow you to define object structures cleanly...",
  tags: ["typescript", "beginners"],
  publishedAt: new Date(),
  author: "Husen",
};

// ============================================================================
// EXERCISE 2: User Settings Type Alias
// ============================================================================
// Goal: Create a type `UserSettings` with:
// - readonly userId: number
// - theme: "light" | "dark" | "system"
// - emailNotifications: boolean

export type UserSettings = {
  readonly userId: number;
  theme: "light" | "dark" | "system";
  emailNotifications: boolean;
};

export const userSettings: UserSettings = {
  userId: 42,
  theme: "dark",
  emailNotifications: true,
};

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1: Published Post ---");
console.log(post1.title, "by", post1.author);

console.log("\n--- EXERCISE 2: User Settings ---");
console.log("User Settings:", userSettings);
