/**
 * ============================================================================
 * LESSON 1.2: TYPE INFERENCE ("TYPESCRIPT'S INTELLECT")
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * You do NOT have to write types for every single line of code!
 * TypeScript possesses powerful **Type Inference** — it automatically deduces
 * what type a variable is based on the initial value you assign to it.
 * 
 * Golden Rule: Let TypeScript infer types when obvious; annotate when necessary!
 */

// ----------------------------------------------------------------------------
// 1. AUTOMATIC TYPE INFERENCE WITH `let`
// ----------------------------------------------------------------------------

// TypeScript looks at the value "TypeScript Bootcamp" and automatically infers: `courseTitle: string`
let courseTitle = "TypeScript Bootcamp"; 

// If you try to assign a number later, TypeScript protects you:
// courseTitle = 123; 
// ❌ Compile Error: Type 'number' is not assignable to type 'string'.


// ----------------------------------------------------------------------------
// 2. `const` VS `let` INFERENCE (LITERAL TYPES)
// ----------------------------------------------------------------------------

// A) With `let`: Variable can be reassigned, so TypeScript infers the broad primitive type `string`:
let currentRole = "guest"; // Type is `string`
currentRole = "admin";     // ✅ Allowed

// B) With `const`: Variable CANNOT be reassigned, so TypeScript infers the exact literal value:
const lockedRole = "guest"; // Type is strictly `"guest"`, NOT `string`!

console.log("👉 1. Inferred Types:", { courseTitle, currentRole, lockedRole });


// ----------------------------------------------------------------------------
// 3. WHEN SHOULD YOU EXPLICITLY ANNOTATE TYPES?
// ----------------------------------------------------------------------------

// Scenario 1: When declaring a variable without an immediate initial value:
let userFinalScore: number;
userFinalScore = 95; // ✅ Valid!

// Scenario 2: When a variable can hold multiple types (Union):
let databaseId: string | number = "USR_8981";
databaseId = 404; // ✅ Valid!

// Scenario 3: Function parameters (TypeScript CANNOT guess parameter types):
function calculateInvoiceTotal(subtotal: number, taxRate: number) {
  return subtotal + (subtotal * taxRate); // Inferred return type is `number`
}

console.log("👉 2. Calculated invoice total:", calculateInvoiceTotal(100, 0.15));
