/**
 * ============================================================================
 * LESSON 4.1: TRANSFORMATION UTILITIES (Partial, Required, Readonly)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * TypeScript Utility Types are built-in "Type Functions".
 * You feed them an existing type, and they output a new, modified type!
 * 
 * Think of them as modifiers:
 * - `Partial<T>`: "Make everything optional (`?`)" (Great for PATCH/Update APIs)
 * - `Required<T>`: "Make everything mandatory" (Great for strict validation)
 * - `Readonly<T>`: "Freeze all properties (no reassigning)" (Great for immutability)
 */

export type User = {
  id: number;
  name: string;
  email: string;
  avatarUrl?: string;
  role: "admin" | "member";
};

// ----------------------------------------------------------------------------
// 1. Partial<T> (Update / PATCH Payloads)
// ----------------------------------------------------------------------------
// When updating a user profile in a database, the user might only change their name,
// or only change their email. We don't want to force them to send every property!

type UserUpdateInput = Partial<User>;
/*
Equivalent to:
{
  id?: number;
  name?: string;
  email?: string;
  avatarUrl?: string;
  role?: "admin" | "member";
}
*/

function updateUser(id: number, fieldsToUpdate: UserUpdateInput) {
  console.log(`Updating user ${id} with:`, fieldsToUpdate);
}

// ✅ Valid: only updating name:
updateUser(1, { name: "Alice Wonderland" });

// ✅ Valid: only updating email and role:
updateUser(2, { email: "newalice@domain.com", role: "admin" });


// ----------------------------------------------------------------------------
// 2. Required<T> (Strict Validation)
// ----------------------------------------------------------------------------
// Converts all optional properties (`?`) into strictly required properties.

type StrictUser = Required<User>;
/*
`avatarUrl` is now strictly required (cannot be omitted or undefined)!
*/

const fullyHydratedUser: StrictUser = {
  id: 10,
  name: "Bob Builder",
  email: "bob@builder.com",
  avatarUrl: "https://images.example.com/bob.png", // Must be present!
  role: "member",
};

console.log("👉 Strict User avatar:", fullyHydratedUser.avatarUrl);


// ----------------------------------------------------------------------------
// 3. Readonly<T> (Immutability / State Protection)
// ----------------------------------------------------------------------------
// Prevents any property from being reassigned after initialization.

type ReadonlyUser = Readonly<User>;

const frozenUser: ReadonlyUser = {
  id: 42,
  name: "Immutable Dave",
  email: "dave@safe.org",
  role: "member",
};

// frozenUser.name = "Hacked Dave";
// ❌ Error: Cannot assign to 'name' because it is a read-only property!

console.log("👉 Readonly User ID:", frozenUser.id);
