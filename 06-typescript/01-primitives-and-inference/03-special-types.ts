/**
 * ============================================================================
 * LESSON 1.3: SPECIAL TYPES (any, unknown, void, never)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * - `any`: "Turn off the type-checker." ❌ Dangerous! Disables safety completely.
 * - `unknown`: "I don't know what this is yet, so I MUST verify it with `typeof` before using." 🛡️ Safe!
 * - `void`: "This function finishes normally, but does not return any value."
 * - `never`: "This function will NEVER finish normally (throws error or infinite loop)."
 */

// ----------------------------------------------------------------------------
// 1. `any` (The Escape Hatch - Avoid when possible!)
// ----------------------------------------------------------------------------
// When you use `any`, you are telling TypeScript: "Trust me, ignore type checking."
let wildUntypedData: any = "Hello";
wildUntypedData = 42;
wildUntypedData = { secretProperty: true };

// ⚠️ DANGER: TypeScript will let you call non-existent methods without warning!
// wildUntypedData.explodeNow(); // Compiles fine, but CRASHES at runtime in production!


// ----------------------------------------------------------------------------
// 2. `unknown` (The Type-Safe Alternative to `any`)
// ----------------------------------------------------------------------------
// Use `unknown` for data coming from external sources (API responses, JSON parsing).
let incomingRawApiResponse: unknown = "  {\"username\": \"john_coder\"}  ";

// ❌ TypeScript FORBIDS calling methods directly on `unknown`:
// incomingRawApiResponse.trim(); // Error: 'incomingRawApiResponse' is of type 'unknown'.

// ✅ You MUST narrow the type using a runtime check (`typeof`) first:
if (typeof incomingRawApiResponse === "string") {
  console.log("👉 Trimmed unknown payload:", incomingRawApiResponse.trim());
}


// ----------------------------------------------------------------------------
// 3. `void` (Functions with No Return Value)
// ----------------------------------------------------------------------------
// When a function runs some logic (like logging or updating a database) without
// returning a value, its return type is `void`:
function logSystemEvent(eventName: string): void {
  console.log(`[SYSTEM LOG - ${new Date().toISOString()}]: ${eventName}`);
  // Implicitly returns `undefined`
}

logSystemEvent("Application initialized.");


// ----------------------------------------------------------------------------
// 4. `never` (Values that NEVER Occur)
// ----------------------------------------------------------------------------
// A function that throws an exception NEVER finishes its execution:
function crashApplication(criticalError: string): never {
  throw new Error(`Critical Crash: ${criticalError}`);
}

// A function with an infinite loop also returns `never`:
function runPerpetualWorker(): never {
  while (true) {
    // runs forever
  }
}
