/**
 * ============================================================================
 * LESSON 1.3: SPECIAL TYPES (any, unknown, void, never)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * - `any`: "Turn off the type-checker." ❌ Dangerous! Disables safety completely.
 * - `unknown`: "I don't know what this is yet, so I MUST verify it before using." 🛡️ Safe!
 * - `void`: "This function finishes normally, but does not return any value."
 * - `never`: "This function will NEVER finish normally (throws error or infinite loop)."
 */

// ----------------------------------------------------------------------------
// 1. `any` (The Escape Hatch - Avoid when possible!)
// ----------------------------------------------------------------------------

let wildData: any = "Hello";
wildData = 42;
wildData = { tricky: true };

// TypeScript lets you call non-existent methods without warning:
// wildData.doesNotExist(); // Compiles fine, but CRASHES at runtime!


// ----------------------------------------------------------------------------
// 2. `unknown` (The Type-Safe Alternative to `any`)
// ----------------------------------------------------------------------------

let incomingApiPayload: unknown = "  {\"username\": \"john\"}  ";

// ❌ Cannot call string methods directly on `unknown`:
// incomingApiPayload.trim(); // Error: 'incomingApiPayload' is of type 'unknown'.

// ✅ You must perform type checking (narrowing) first:
if (typeof incomingApiPayload === "string") {
  console.log("👉 Trimmed unknown payload:", incomingApiPayload.trim());
}


// ----------------------------------------------------------------------------
// 3. `void` (Functions with No Return Value)
// ----------------------------------------------------------------------------

function logMessage(msg: string): void {
  console.log(`[LOG]: ${msg}`);
  // Implicitly returns undefined
}

logMessage("System initialized.");


// ----------------------------------------------------------------------------
// 4. `never` (Values that Never Occur)
// ----------------------------------------------------------------------------

// A function that throws an exception never returns a value:
function throwFatalError(message: string): never {
  throw new Error(`Fatal Crash: ${message}`);
}

// A function with an infinite loop also returns `never`:
function runInfiniteLoop(): never {
  while (true) {
    // runs forever
  }
}
