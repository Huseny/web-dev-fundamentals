/**
 * ============================================================================
 * LESSON 2.3: FUNCTION TYPES & CALLBACKS
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Just like you can define a type for an object or a number, you can define
 * a "Type Signature" for a function itself!
 * 
 * Syntax: `type MyFunction = (arg1: Type1, arg2: Type2) => ReturnType;`
 */

// ----------------------------------------------------------------------------
// 1. DEFINING FUNCTION TYPE ALIASES
// ----------------------------------------------------------------------------

type MathOperation = (a: number, b: number) => number;

const addOp: MathOperation = (a, b) => a + b;
const subtractOp: MathOperation = (a, b) => a - b;
const multiplyOp: MathOperation = (a, b) => a * b;

console.log("👉 Add op:", addOp(10, 5));
console.log("👉 Subtract op:", subtractOp(10, 5));


// ----------------------------------------------------------------------------
// 2. HIGHER-ORDER FUNCTIONS & CALLBACKS
// ----------------------------------------------------------------------------
// Passing typed functions as arguments to other functions:

type Formatter = (value: string) => string;

function processNames(names: string[], formatter: Formatter): string[] {
  return names.map(formatter);
}

const uppercaseFormatter: Formatter = (text) => text.toUpperCase();
const badgeFormatter: Formatter = (text) => `[VIP: ${text}]`;

const users = ["alice", "bob", "charlie"];

console.log("👉 Uppercase names:", processNames(users, uppercaseFormatter));
console.log("👉 Badged names:", processNames(users, badgeFormatter));
