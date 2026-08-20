/**
 * ============================================================================
 * EXERCISES: ARRAYS, TUPLES & ENUMS
 * ============================================================================
 * 
 * Instructions:
 * 1. Complete the challenges below.
 * 2. Run with: `npm run 04:exercises`
 */

// ============================================================================
// EXERCISE 1: Readonly Transaction History
// ============================================================================
// Goal: Create a type `Transaction` with `id: string`, `amount: number`.
// Then write a function `calculateBalance(history: readonly Transaction[]): number`
// that sums up all amounts without modifying the original array.

export type Transaction = {
  id: string;
  amount: number;
};

export function calculateBalance(history: readonly Transaction[]): number {
  return history.reduce((acc, tx) => acc + tx.amount, 0);
}

// ============================================================================
// EXERCISE 2: RGB to Hex Tuple Converter
// ============================================================================
// Goal: Define a tuple type `RGB` consisting of 3 numbers: `[r: number, g: number, b: number]`.
// Implement `rgbToHex(rgb: RGB): string` that returns "#RRGGBB".

export type RGB = [r: number, g: number, b: number];

export function rgbToHex(rgb: RGB): string {
  const [r, g, b] = rgb;
  const hex = ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  return `#${hex.toUpperCase()}`;
}

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1: Transactions ---");
const ledger: Transaction[] = [
  { id: "tx-1", amount: 150 },
  { id: "tx-2", amount: -50 },
  { id: "tx-3", amount: 200 },
];
console.log("Total Balance:", calculateBalance(ledger));

console.log("\n--- EXERCISE 2: RGB to Hex ---");
const pureBlue: RGB = [0, 0, 255];
console.log("RGB [0, 0, 255] in Hex:", rgbToHex(pureBlue));
