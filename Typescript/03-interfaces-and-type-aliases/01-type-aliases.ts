/**
 * ============================================================================
 * LESSON 3.1: TYPE ALIASES (`type`)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * A `type` alias is like a nickname or blueprint for any type in TypeScript.
 * You can create aliases for objects, primitives, unions, and tuples.
 * 
 * Syntax: `type AliasName = ...;`
 */

// ----------------------------------------------------------------------------
// 1. OBJECT TYPE ALIAS
// ----------------------------------------------------------------------------

type User = {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
};

const user1: User = {
  id: 1,
  username: "alex99",
  email: "alex@example.com",
  isActive: true,
};

console.log("👉 User profile:", user1);


// ----------------------------------------------------------------------------
// 2. OPTIONAL AND READONLY PROPERTIES
// ----------------------------------------------------------------------------
// - `readonly`: Cannot be modified once created
// - `?`: Optional property (can be undefined)

type Car = {
  readonly vin: string; // Immutable identifier
  make: string;
  model: string;
  year: number;
  color?: string;       // Optional
};

const myCar: Car = {
  vin: "1HGCR2F83HA000000",
  make: "Honda",
  model: "Accord",
  year: 2022,
};

// myCar.vin = "NEW_VIN"; // ❌ Error: Cannot assign to 'vin' because it is a read-only property

console.log("👉 Car:", myCar.make, myCar.model);


// ----------------------------------------------------------------------------
// 3. PRIMITIVE & UNION ALIASES
// ----------------------------------------------------------------------------
// You can use `type` for non-object types too:

type StatusCode = 200 | 400 | 404 | 500;
type UserId = string | number;

let currentStatus: StatusCode = 200;
console.log("👉 Status Code:", currentStatus);
