/**
 * ============================================================================
 * LESSON 1.2: DISCRIMINATED UNIONS (THE "TAGGED UNION" SUPERPOWER)
 * ============================================================================
 *
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Think of luggage at an airport. Every suitcase looks similar, but each one has
 * a distinct colored luggage tag (`tag: "FRAGILE"`, `tag: "PRIORITY"`, `tag: "STANDARD"`).
 * When you check the tag, you immediately know how to handle the entire bag safely!
 *
 * In TypeScript, a Discriminated Union is a union of object types where EVERY
 * object shares one common literal property (the "discriminant" or "tag").
 */

// ----------------------------------------------------------------------------
// 1. THE PROBLEM: Ambiguous State (Anti-Pattern)
// ----------------------------------------------------------------------------
// ❌ Bad pattern: All optional properties in a single object.
// Questions arise: Can error exist when isLoading is true? What if data is null?
type BadAsyncState = {
  isLoading: boolean;
  data?: { id: number; username: string };
  error?: string;
};

// ----------------------------------------------------------------------------
// 2. THE SOLUTION: Discriminated Union (Clean, Impossible States Impossible)
// ----------------------------------------------------------------------------

type IdleState = {
  status: "idle";
};

type LoadingState = {
  status: "loading";
};

type SuccessState = {
  status: "success";
  data: { id: number; username: string; email: string };
};

type ErrorState = {
  status: "error";
  errorMessage: string;
  errorCode: number;
};

// The Discriminated Union:
type AsyncUserState = IdleState | LoadingState | SuccessState | ErrorState;

// ----------------------------------------------------------------------------
// 3. PATTERN MATCHING WITH SWITCH CASE & EXHAUSTIVENESS CHECKING
// ----------------------------------------------------------------------------

function renderUI(state: AsyncUserState): string {
  switch (state.status) {
    case "idle":
      return "Click the button to load user data.";

    case "loading":
      return "⏳ Loading user profile, please wait...";

    case "success":
      // 🔍 TypeScript automatically knows `state.data` exists here!
      return `👤 Welcome back, ${state.data.username} (${state.data.email})`;

    case "error":
      // 🔍 TypeScript automatically knows `state.errorMessage` exists here!
      return `❌ Failed to load (Error ${state.errorCode}): ${state.errorMessage}`;

    default:
      // 🔥 Pro-Tip: Exhaustiveness Checking using `never`
      // If a new status (e.g. "cancelled") is added to AsyncUserState later,
      // TypeScript will throw a compile error RIGHT HERE until you handle it!
      const _unhandled: never = state;
      return _unhandled;
  }
}

// ----------------------------------------------------------------------------
// 4. RUNNING EXAMPLES
// ----------------------------------------------------------------------------

console.log("👉 1. Idle:", renderUI({ status: "idle" }));
console.log("👉 2. Loading:", renderUI({ status: "loading" }));
console.log(
  "👉 3. Success:",
  renderUI({
    status: "success",
    data: { id: 42, username: "alex_coder", email: "alex@example.com" },
  }),
);
console.log(
  "👉 4. Error:",
  renderUI({
    status: "error",
    errorMessage: "User not found in database",
    errorCode: 404,
  }),
);
