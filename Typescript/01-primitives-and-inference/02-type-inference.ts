/**
 * ============================================================================
 * LESSON 1.2: TYPE INFERENCE ("TYPESCRIPT'S INTELLECT")
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * You do NOT need to write types for everything! TypeScript is smart enough
 * to deduce ("infer") the type based on the initial value you assign.
 * 
 * Golden Rule: Let TypeScript infer types when obvious; annotate when necessary!
 */

// ----------------------------------------------------------------------------
// 1. AUTOMATIC INFERENCE WITH `let`
// ----------------------------------------------------------------------------

// TypeScript sees "TypeScript Bootcamp" and infers: `courseTitle: string`
let courseTitle = "TypeScript Bootcamp"; 

// courseTitle = 123; 
// ❌ Error: Type 'number' is not assignable to type 'string'.

// ----------------------------------------------------------------------------
// 2. `const` VS `let` INFERENCE (LITERAL TYPES)
// ----------------------------------------------------------------------------

// With `let`, TypeScript infers the broader primitive type (because it can change):
let currentRole = "guest"; // Type is `string`
currentRole = "admin";     // Allowed

// With `const`, TypeScript infers the exact literal value (because it CANNOT change):
const fixedRole = "guest"; // Type is strictly `"guest"`, NOT `string`!

console.log("👉 1. Inferred Types:", { courseTitle, currentRole, fixedRole });

// ----------------------------------------------------------------------------
// 3. WHEN SHOULD YOU EXPLICITLY ANNOTATE?
// ----------------------------------------------------------------------------

// 1) When declaring a variable without an immediate value:
let score: number;
score = 95; // ✅ TypeScript enforces number

// 2) When a variable might hold multiple types (Union):
let id: string | number = "USER_1";

// 3) Function parameters (TypeScript cannot guess parameter types!):
function calculateTotal(price: number, taxRate: number) {
  return price + (price * taxRate); // Inferred return type is `number`
}

console.log("👉 2. Calculated total:", calculateTotal(100, 0.15));
