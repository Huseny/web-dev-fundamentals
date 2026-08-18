/**
 * ============================================================================
 * LESSON 2.2: UNIONS VS. INTERSECTIONS (THE ULTIMATE CLARITY GUIDE)
 * ============================================================================
 * 
 * 💡 THE COMMON CONFUSION:
 * Beginners often ask:
 * - "Why does UNION (`|`) sound like 'combining', but allows OR?"
 * - "Why does INTERSECTION (`&`) require ALL properties?"
 * 
 * Think of it in terms of REQUIREMENTS:
 * 
 * | Concept          | Symbol | English Meaning | Requirement on Object Shape |
 * |------------------|--------|-----------------|-----------------------------|
 * | Union            | `|`    | "OR"            | Must satisfy at least ONE   |
 * | Intersection     | `&`    | "AND"           | Must satisfy EVERY type     |
 */

// ----------------------------------------------------------------------------
// 1. PRIMITIVE INTERSECTIONS = `never`
// ----------------------------------------------------------------------------

// A value CANNOT be both a string and a number simultaneously in JavaScript:
type Impossible = string & number; // Evaluates to: `never`

// let badVal: Impossible = "hello"; // ❌ Error: Type 'string' is not assignable to type 'never'


// ----------------------------------------------------------------------------
// 2. OBJECT UNIONS VS. OBJECT INTERSECTIONS
// ----------------------------------------------------------------------------

type HasEmail = {
  email: string;
};

type HasPhone = {
  phoneNumber: string;
};

// UNION: Contact by email OR phone (or both)
type ContactOption = HasEmail | HasPhone;

const contact1: ContactOption = { email: "user@test.com" };             // ✅ Valid!
const contact2: ContactOption = { phoneNumber: "+1-555-0199" };         // ✅ Valid!
const contact3: ContactOption = { email: "a@b.com", phoneNumber: "123" }; // ✅ Valid!

// INTERSECTION: Contact MUST have BOTH email AND phone
type CompleteContact = HasEmail & HasPhone;

const complete1: CompleteContact = {
  email: "sarah@test.com",
  phoneNumber: "+1-555-4321",
}; // ✅ Valid!

// const complete2: CompleteContact = { email: "sarah@test.com" };
// ❌ Error: Property 'phoneNumber' is missing in type '{ email: string; }'


// ----------------------------------------------------------------------------
// 3. PROPERTY CONFLICTS IN INTERSECTIONS
// ----------------------------------------------------------------------------

type ConfigA = {
  port: number;
  host: string;
};

type ConfigB = {
  port: string; // ⚠️ Warning: Conflicting type for `port`!
  timeout: number;
};

// What happens here?
// `port` becomes `number & string` -> which is `never`!
// So you cannot assign any object to CombinedConfig!
type CombinedConfig = ConfigA & ConfigB;

/*
const badConfig: CombinedConfig = {
  port: 8080, // ❌ Error: Type 'number' is not assignable to type 'never'
  host: "localhost",
  timeout: 5000,
};
*/

console.log("👉 Summary: Unions allow choice; Intersections enforce aggregation!");
