/**
 * ============================================================================
 * EXERCISES: UNIONS & DISCRIMINATED UNIONS
 * ============================================================================
 * 
 * Instructions:
 * 1. Solve the challenges below by fixing or writing the types and functions.
 * 2. Run with: `npx tsx 01-unions/exercises.ts`
 * 3. Check the solution at the bottom if you get stuck.
 */

// ============================================================================
// EXERCISE 1: Literal Unions & Formatting
// ============================================================================
// Goal: Create a type `HttpVerb` that only allows "GET", "POST", "PUT", "DELETE".
// Then write a function `makeRequest` that accepts a url (string) and method (HttpVerb).

// TODO: Define HttpVerb type here
export type HttpVerb = "GET" | "POST" | "PUT" | "DELETE";

export function makeRequest(url: string, method: HttpVerb): string {
  return `Making ${method} request to ${url}`;
}

// ============================================================================
// EXERCISE 2: Type Narrowing with Primitive Unions
// ============================================================================
// Goal: Complete `formatPrice` which accepts a number (e.g. 29.99) or string ("29.99" or "$29.99")
// and always returns a clean string formatted as "$X.XX" (e.g. "$29.99").

export function formatPrice(price: string | number): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  
  // Clean string if it starts with $
  const cleaned = price.startsWith("$") ? price.slice(1) : price;
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? "$0.00" : `$${parsed.toFixed(2)}`;
}

// ============================================================================
// EXERCISE 3: Discriminated Union for Shape Calculations
// ============================================================================
// Goal: Create a discriminated union `Shape` that supports:
// - Circle (kind: "circle", radius: number)
// - Rectangle (kind: "rectangle", width: number, height: number)
// - Square (kind: "square", sideLength: number)
// Then implement `calculateArea(shape: Shape): number`.

export type Circle = {
  kind: "circle";
  radius: number;
};

export type Rectangle = {
  kind: "rectangle";
  width: number;
  height: number;
};

export type Square = {
  kind: "square";
  sideLength: number;
};

export type Shape = Circle | Rectangle | Square;

export function calculateArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "rectangle":
      return shape.width * shape.height;
    case "square":
      return shape.sideLength * shape.sideLength;
    default:
      const _exhaustive: never = shape;
      return _exhaustive;
  }
}

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1 ---");
console.log(makeRequest("/api/users", "GET"));

console.log("\n--- EXERCISE 2 ---");
console.log("Number price (19.5):", formatPrice(19.5));
console.log("String price ('49.9'):", formatPrice("49.9"));
console.log("Dollar string ('$15'):", formatPrice("$15"));

console.log("\n--- EXERCISE 3 ---");
console.log("Circle area (r=5):", calculateArea({ kind: "circle", radius: 5 }).toFixed(2));
console.log("Rectangle area (4x6):", calculateArea({ kind: "rectangle", width: 4, height: 6 }));
console.log("Square area (5x5):", calculateArea({ kind: "square", sideLength: 5 }));
