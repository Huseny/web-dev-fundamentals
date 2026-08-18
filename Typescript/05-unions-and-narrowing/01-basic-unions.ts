/**
 * ============================================================================
 * LESSON 1.1: BASIC UNIONS ("THE 'OR' OPERATOR FOR TYPES")
 * ============================================================================
 *
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Think of a Union (`|`) as a vending machine slot that accepts either a
 * Coin OR a Dollar Bill. The slot says: "Give me type A OR type B".
 *
 * Syntax: `TypeA | TypeB | TypeC`
 */

// ----------------------------------------------------------------------------
// 1. PRIMITIVE UNIONS
// ----------------------------------------------------------------------------

// A user ID can be a database integer (123) or a UUID string ("usr_9981")
type ID = string | number;

let userId: ID = 101; // ✅ Valid!
userId = "usr_abc123"; // ✅ Valid!
// userId = true;           // ❌ Error: Type 'boolean' is not assignable to type 'ID'.

console.log("👉 1. Primitive Union Sample ID:", userId);

// ----------------------------------------------------------------------------
// 2. LITERAL UNIONS (Limiting values to a strict set of choices)
// ----------------------------------------------------------------------------
// Instead of allowing any string, limit to only approved choices!

type ThemeMode = "light" | "dark" | "system";
type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

function applyTheme(theme: ThemeMode) {
  console.log(`Applying theme: ${theme}`);
}

applyTheme("dark"); // ✅ Autocomplete will suggest "light" | "dark" | "system"
// applyTheme("blue"); // ❌ Error: Argument of type '"blue"' is not assignable

// ----------------------------------------------------------------------------
// 3. TYPE NARROWING (How to use union variables safely)
// ----------------------------------------------------------------------------
// When TypeScript sees a Union, it only lets you do operations that are SAFE
// for ALL possible types in the union. To do type-specific work, you must "narrow" it.

function formatPadding(padding: string | number): string {
  // At this point, TypeScript treats `padding` as `string | number`.
  // You CANNOT do `padding.toUpperCase()` yet, because numbers don't have toUpperCase!

  if (typeof padding === "number") {
    // 🔍 TypeScript narrows `padding` to `number` inside this block!
    return `${padding}px`;
  }

  // 🔍 TypeScript knows `padding` must be `string` here!
  return padding.trim();
}

console.log("👉 Padding with number:", formatPadding(24)); // "24px"
console.log("👉 Padding with string:", formatPadding(" 1.5rem ")); // "1.5rem"

// ----------------------------------------------------------------------------
// 4. COMMON BEGINNER PITFALL: Property Access on Object Unions
// ----------------------------------------------------------------------------

type Dog = {
  name: string;
  bark: () => void;
};

type Cat = {
  name: string;
  meow: () => void;
};

type Pet = Dog | Cat;

function interactWithPet(pet: Pet) {
  // pet.name is shared by both, so it is allowed:
  console.log(`Hello, ${pet.name}!`);

  // ❌ pet.bark(); // Error: Property 'bark' does not exist on type 'Cat'

  // ✅ Solution: Narrow with the `in` operator:
  if ("bark" in pet) {
    pet.bark(); // TypeScript knows it is a Dog!
  } else {
    pet.meow(); // TypeScript knows it is a Cat!
  }
}

const myDog: Dog = { name: "Buddy", bark: () => console.log("Woof woof! 🐶") };
const myCat: Cat = { name: "Luna", meow: () => console.log("Meow meow! 🐱") };

interactWithPet(myDog);
interactWithPet(myCat);
