/**
 * ============================================================================
 * LESSON 3.2: GENERIC CONSTRAINTS ("PUTTING BOUNDARIES ON <T>")
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Sometimes `<T>` is TOO open. If `T` could be literally anything (a boolean, a number, null),
 * you cannot safely access properties like `.length` or `.id`.
 * 
 * Think of `extends` in Generics as a "REQUIREMENT CHECKLIST":
 * `<T extends HasLength>` means: "T can be any type you want, AS LONG AS it has a .length property!"
 */

// ----------------------------------------------------------------------------
// 1. PROPERTY CONSTRAINTS USING `extends`
// ----------------------------------------------------------------------------

interface HasLength {
  length: number;
}

function logAndReturnLength<T extends HasLength>(item: T): T {
  console.log(`Length is: ${item.length}`);
  return item;
}

// ✅ Strings have .length:
logAndReturnLength("Hello World");

// ✅ Arrays have .length:
logAndReturnLength([1, 2, 3, 4, 5]);

// ✅ Custom objects with length:
logAndReturnLength({ length: 42, label: "Custom Ruler" });

// ❌ Numbers do not have .length:
// logAndReturnLength(12345); // Error: Type 'number' has no length property


// ----------------------------------------------------------------------------
// 2. CONSTRAINING OBJECT IDENTIFIERS (<T extends { id: string | number }>)
// ----------------------------------------------------------------------------

interface Identifiable {
  id: string | number;
}

function findById<T extends Identifiable>(items: T[], targetId: string | number): T | undefined {
  return items.find((item) => item.id === targetId);
}

const users = [
  { id: 1, name: "Alice", email: "alice@acme.com" },
  { id: 2, name: "Bob", email: "bob@acme.com" },
];

const foundUser = findById(users, 2);
console.log("👉 Found User:", foundUser?.name);


// ----------------------------------------------------------------------------
// 3. KEYOF CONSTRAINTS (Type-Safe Object Property Getters)
// ----------------------------------------------------------------------------
// How to safely read a property from ANY object without typo bugs!

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const laptop = {
  brand: "Apple",
  model: "MacBook Pro M3",
  ramInGb: 32,
  isRetina: true,
};

// Autocomplete and type inference in action:
const brand = getProperty(laptop, "brand");     // Type is string
const ram = getProperty(laptop, "ramInGb");     // Type is number

console.log(`👉 Laptop: ${brand} with ${ram}GB RAM`);

// ❌ Typo caught at compile time!
// getProperty(laptop, "graphicCard"); // Error: Argument of type '"graphicCard"' is not assignable to keyof laptop
