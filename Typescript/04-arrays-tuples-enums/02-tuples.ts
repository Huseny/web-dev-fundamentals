/**
 * ============================================================================
 * LESSON 4.2: TUPLES ("FIXED-LENGTH, ORDERED ARRAYS")
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * A regular array can have any number of items of the same type (e.g. `number[]`).
 * A Tuple is a fixed-length array where each position has a specific type!
 * 
 * Think of:
 * - Coordinates: `[latitude: number, longitude: number]`
 * - Key-Value pair: `[key: string, value: any]`
 * - React `useState` hook return value: `[value, setterFunction]`
 */

// ----------------------------------------------------------------------------
// 1. DEFINING TUPLES
// ----------------------------------------------------------------------------

// A 2-element tuple: [string, number]
let userScorePair: [string, number];

userScorePair = ["Alice", 95]; // ✅ Valid!
// userScorePair = [95, "Alice"]; // ❌ Error: Type 'number' is not assignable to type 'string'

console.log("👉 User:", userScorePair[0], "| Score:", userScorePair[1]);


// ----------------------------------------------------------------------------
// 2. NAMED TUPLES (Great for readability)
// ----------------------------------------------------------------------------

type GeoCoordinate = [latitude: number, longitude: number];

const tokyoLocation: GeoCoordinate = [35.6762, 139.6503];
console.log("👉 Tokyo Coordinates:", tokyoLocation);


// ----------------------------------------------------------------------------
// 3. READONLY TUPLES & `as const`
// ----------------------------------------------------------------------------
// Using `as const` turns regular arrays into readonly tuples of exact literals!

const rgbRed = [255, 0, 0] as const; 
// Type is `readonly [255, 0, 0]`

// rgbRed[0] = 200; // ❌ Error: Cannot assign to '0' because it is a read-only property
console.log("👉 Readonly RGB Red:", rgbRed);
