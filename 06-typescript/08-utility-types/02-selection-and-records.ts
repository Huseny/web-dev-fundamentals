/**
 * ============================================================================
 * LESSON 4.2: SELECTION & MAPPING (Pick, Omit, Record)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * - `Pick<T, Keys>`: Shopping cart! Pick ONLY the specific keys you want.
 * - `Omit<T, Keys>`: Trash bin! Keep everything EXCEPT the keys you threw out.
 * - `Record<Keys, Value>`: A type-safe dictionary / lookup map where all keys
 *   must be of type `Keys` and their values must be of type `Value`.
 */

export type FullUserProfile = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  ssn: string;
  createdAt: Date;
  theme: "light" | "dark";
};

// ----------------------------------------------------------------------------
// 1. Pick<T, Keys> (Subsets for Public Cards or Previews)
// ----------------------------------------------------------------------------
// We only want to show the user's name and email on a public leaderboard or badge.

type PublicBadge = Pick<FullUserProfile, "name" | "email">;

const publicUser: PublicBadge = {
  name: "Emily Watson",
  email: "emily@example.com",
};

console.log("👉 Public User Badge:", publicUser);


// ----------------------------------------------------------------------------
// 2. Omit<T, Keys> (Excluding Sensitive Data or Auto-Generated IDs)
// ----------------------------------------------------------------------------
// When a user signs up on registration form, we DO NOT have `id`, `passwordHash`, or `createdAt` yet.

type UserRegistrationInput = Omit<FullUserProfile, "id" | "passwordHash" | "createdAt">;

const signupData: UserRegistrationInput = {
  name: "Newbie Dev",
  email: "newbie@code.dev",
  ssn: "123-45-6789",
  theme: "dark",
};

console.log("👉 Registration Input:", signupData.email);


// ----------------------------------------------------------------------------
// 3. Record<Keys, Value> (Dictionaries & Mappings)
// ----------------------------------------------------------------------------
// Map user roles to their respective permission strings:

type Role = "admin" | "editor" | "viewer";
type RolePermissions = Record<Role, string[]>;

const roleConfig: RolePermissions = {
  admin: ["create", "read", "update", "delete", "manage_billing"],
  editor: ["create", "read", "update"],
  viewer: ["read"],
  // If you forget "viewer" or add a typo like "moderator", TypeScript warns immediately!
};

// Another handy example: Mapping status codes to color hex values
type Status = "success" | "warning" | "error" | "info";

const statusColorMap: Record<Status, string> = {
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",
};

console.log("👉 Admin Permissions:", roleConfig.admin);
console.log("👉 Success Color:", statusColorMap.success);
