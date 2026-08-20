/**
 * ============================================================================
 * EXERCISES: PRIMITIVES & TYPE INFERENCE
 * ============================================================================
 * 
 * Instructions:
 * 1. Complete the challenges below by typing variables and functions.
 * 2. Run with: `npm run 01:exercises`
 */

// ============================================================================
// EXERCISE 1: Annotating Basic Profile Variables
// ============================================================================
// Goal: Explicitly declare the types of these 4 variables.

export const developerName: string = "Sarah";
export const yearsOfExperience: number = 4;
export const isRemoteWorker: boolean = true;
export const skillsList: string[] = ["HTML", "CSS", "JS", "TS"];

// ============================================================================
// EXERCISE 2: Safe Handling of `unknown` Input
// ============================================================================
// Goal: Write a function `processInput(input: unknown): string` that:
// - If input is a string, returns `input.toUpperCase()`
// - If input is a number, returns `Number: ${input * 2}`
// - Otherwise returns `"Unsupported input type"`

export function processInput(input: unknown): string {
  if (typeof input === "string") {
    return input.toUpperCase();
  }
  if (typeof input === "number") {
    return `Number: ${input * 2}`;
  }
  return "Unsupported input type";
}

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1 ---");
console.log({ developerName, yearsOfExperience, isRemoteWorker, skillsList });

console.log("\n--- EXERCISE 2 ---");
console.log(processInput("hello typescript"));
console.log(processInput(25));
console.log(processInput(true));
