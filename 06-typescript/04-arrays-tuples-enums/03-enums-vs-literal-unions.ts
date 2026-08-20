/**
 * ============================================================================
 * LESSON 4.3: ENUMS VS. LITERAL UNIONS (MODERN TYPESCRIPT PERSPECTIVE)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Enums allow you to define a set of named constants.
 * However, modern TypeScript development often prefers **Literal Unions** over `enum`
 * because literal unions produce ZERO JavaScript runtime overhead (pure type-level).
 */

// ----------------------------------------------------------------------------
// 1. TRADITIONAL ENUMS
// ----------------------------------------------------------------------------

// Numeric Enum (Starts at 0: North=0, South=1, East=2, West=3)
enum Direction {
  North,
  South,
  East,
  West,
}

// String Enum (Explicit string values)
enum UserRoleEnum {
  Admin = "ADMIN",
  Editor = "EDITOR",
  Viewer = "VIEWER",
}

console.log("👉 Direction North value:", Direction.North); // 0
console.log("👉 UserRole Admin value:", UserRoleEnum.Admin); // "ADMIN"


// ----------------------------------------------------------------------------
// 2. THE MODERN ALTERNATIVE: LITERAL UNIONS (Recommended!)
// ----------------------------------------------------------------------------
// Literal unions compile to nothing in JavaScript, reducing bundle size!

type UserRole = "admin" | "editor" | "viewer";

function checkAccess(role: UserRole) {
  if (role === "admin") {
    console.log("🔓 Full access granted.");
  } else {
    console.log("🔒 Restricted access.");
  }
}

checkAccess("admin");


// ----------------------------------------------------------------------------
// 3. OBJECT WITH `as const` (Best of both worlds!)
// ----------------------------------------------------------------------------

const ROLES = {
  Admin: "admin",
  Editor: "editor",
  Viewer: "viewer",
} as const;

type RoleFromConst = (typeof ROLES)[keyof typeof ROLES]; // "admin" | "editor" | "viewer"

console.log("👉 ROLES.Admin:", ROLES.Admin);
