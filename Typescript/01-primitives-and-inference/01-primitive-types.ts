/**
 * ============================================================================
 * LESSON 1.1: PRIMITIVE TYPES IN TYPESCRIPT
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * In JavaScript, types exist only at runtime in the computer's memory.
 * In TypeScript, we add "Type Annotations" during coding so the compiler
 * acts as a protective shield against bugs before your code even runs.
 * 
 * Syntax: `let variableName: Type = value;`
 */

// ----------------------------------------------------------------------------
// 1. THE 3 CORE PRIMITIVES: string, number, boolean
// ----------------------------------------------------------------------------

// Strings: Text data (single, double quotes, or backticks)
let studentName: string = "Husen";
let greeting: string = `Hello, ${studentName}!`;

// Numbers: Both integers and floating point numbers (no int vs float distinction in JS/TS)
let age: number = 25;
let accountBalance: number = 149.99;
let hexCode: number = 0xff; // 255 in hex

// Booleans: true or false (not 1 or 0, not "true")
let isEnrolled: boolean = true;
let hasGraduated: boolean = false;

console.log("👉 1. Core Primitives:", { studentName, age, isEnrolled });

// ----------------------------------------------------------------------------
// 2. NULL AND UNDEFINED
// ----------------------------------------------------------------------------
// - undefined: A variable that has been declared but not yet assigned a value.
// - null: An intentional absence of any object value.

let unassignedData: undefined = undefined;
let emptyResult: null = null;

// ----------------------------------------------------------------------------
// 3. BIGINT & SYMBOL (Modern JavaScript primitives)
// ----------------------------------------------------------------------------

// BigInt: For integers larger than 2^53 - 1 (Number.MAX_SAFE_INTEGER)
const largeNumber: bigint = 9007199254740991n;

// Symbol: Unique identifier
const secretKey: symbol = Symbol("apiKey");

console.log("👉 2. BigInt sample:", largeNumber);

// ----------------------------------------------------------------------------
// 4. COMMON BEGINNER MISTAKE: String vs string (Uppercase vs Lowercase)
// ----------------------------------------------------------------------------
// ⚠️ ALWAYS use lowercase: `string`, `number`, `boolean`.
// ❌ DO NOT use uppercase `String`, `Number`, `Boolean` (these refer to JS Wrapper Objects!).

let correctWay: string = "clean code";
// let incorrectWay: String = "avoid this";
