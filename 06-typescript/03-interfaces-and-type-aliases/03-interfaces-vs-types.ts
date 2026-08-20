/**
 * ============================================================================
 * LESSON 3.3: INTERFACES VS. TYPE ALIASES (WHEN TO USE WHICH?)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Both `interface` and `type` can describe object shapes!
 * 
 * Key Differences:
 * | Feature                  | `interface`                       | `type` Alias                      |
 * |--------------------------|-----------------------------------|-----------------------------------|
 * | Object shapes            | ✅ Yes                            | ✅ Yes                            |
 * | Primitives / Unions      | ❌ No                             | ✅ Yes (`type ID = string | num`) |
 * | Extending                | `interface A extends B`           | `type A = B & C` (Intersection)   |
 * | Declaration Merging      | ✅ Yes (merges duplicate names)   | ❌ No (duplicate name causes error)|
 * | Best for                 | Public APIs, OOP / Classes        | Unions, Complex Types, Functions  |
 */

// ----------------------------------------------------------------------------
// 1. EXTENDING COMPARISON
// ----------------------------------------------------------------------------

// Interface inheritance with `extends`:
interface AnimalInterface {
  name: string;
}
interface DogInterface extends AnimalInterface {
  bark(): void;
}

// Type intersection with `&`:
type AnimalType = {
  name: string;
};
type DogType = AnimalType & {
  bark(): void;
};


// ----------------------------------------------------------------------------
// 2. DECLARATION MERGING (Unique to `interface`)
// ----------------------------------------------------------------------------
// If you declare the same interface twice, TypeScript automatically merges them!

interface Box {
  height: number;
  width: number;
}

interface Box {
  depth: number; // Merged into Box!
}

const myBox: Box = {
  height: 10,
  width: 20,
  depth: 30, // Required because of merging!
};

console.log("👉 Merged Box Dimensions:", myBox);
