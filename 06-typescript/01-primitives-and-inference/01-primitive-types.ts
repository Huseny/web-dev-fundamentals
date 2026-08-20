/**
 * ============================================================================
 * LESSON 1.1: PRIMITIVE TYPES IN TYPESCRIPT
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * In JavaScript, types only exist at runtime inside the computer's memory.
 * In TypeScript, we add "Type Annotations" during coding so the TypeScript
 * compiler acts as an intelligent shield, catching typos and mistakes BEFORE
 * your code ever runs in a browser!
 * 
 * Basic Syntax: `let variableName: Type = initialValue;`
 */

// ----------------------------------------------------------------------------
// 1. THE 3 CORE PRIMITIVES: string, number, boolean
// ----------------------------------------------------------------------------

// A) String: Text data enclosed in single quotes, double quotes, or template backticks (``)
let studentName: string = "Husen";
let welcomeMessage: string = `Hello, ${studentName}! Welcome to TypeScript.`;

// B) Number: Both whole integers (25) and floating-point decimals (149.99).
// In JS and TS, there is NO separate `int` or `float` type; all numbers are 64-bit floats.
let studentAge: number = 25;
let accountBalance: number = 149.99;
let hexColorValue: number = 0xff; // 255 in hexadecimal

// C) Boolean: Strictly `true` or `false` (Not 1 or 0, not "true" string)
let isEnrolledInCourse: boolean = true;
let hasSubmittedAssignment: boolean = false;

console.log("👉 1. Core Primitives:", { studentName, studentAge, isEnrolledInCourse });


// ----------------------------------------------------------------------------
// 2. NULL AND UNDEFINED
// ----------------------------------------------------------------------------
// - `undefined`: A variable that has been declared in memory but has NOT been given a value yet.
// - `null`: An INTENTIONAL empty or non-existent value assigned on purpose.

let pendingDatabaseResult: null = null;
let unassignedVariable: undefined = undefined;


// ----------------------------------------------------------------------------
// 3. BIGINT & SYMBOL (Modern JavaScript Primitives)
// ----------------------------------------------------------------------------
// BigInt: For numbers larger than 2^53 - 1 (Number.MAX_SAFE_INTEGER)
const astronomicalNumber: bigint = 9007199254740991n;

// Symbol: Guaranteed unique identifier
const uniqueApiKey: symbol = Symbol("apiKey");

console.log("👉 2. BigInt sample:", astronomicalNumber);


// ----------------------------------------------------------------------------
// 4. COMMON BEGINNER TRAP: `string` VS `String` (LOWERCASE VS UPPERCASE)
// ----------------------------------------------------------------------------
// ⚠️ ALWAYS use lowercase: `string`, `number`, `boolean`.
// ❌ DO NOT use uppercase `String`, `Number`, `Boolean`!
// (Uppercase refers to the rare JavaScript Object wrapper, not the primitive type!).

let correctPrimitive: string = "Always use lowercase string";
// let incorrectWrapper: String = "Avoid this!";
