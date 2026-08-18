/**
 * ============================================================================
 * LESSON 4.3: CONDITIONAL & INFERENCE UTILITIES
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * - `Exclude<Union, WhatToRemove>`: Sieve / Strainer for Unions. Removes items from a Union.
 * - `Extract<Union, WhatToKeep>`: Magnet. Pulls out only matching items from a Union.
 * - `NonNullable<T>`: Strips `null` and `undefined` from any type.
 * - `ReturnType<typeof fn>`: "What does this function return? Give me that type without me writing it twice!"
 * - `Parameters<typeof fn>`: "What arguments does this function take?"
 */

// ----------------------------------------------------------------------------
// 1. Exclude<Union, MembersToRemove>
// ----------------------------------------------------------------------------
type NotificationChannel = "email" | "sms" | "push" | "postal_mail";

// Postal mail is deprecated; we only want digital channels:
type DigitalChannel = Exclude<NotificationChannel, "postal_mail">;
// Equivalent to: "email" | "sms" | "push"

function sendDigitalNotification(channel: DigitalChannel, message: string) {
  console.log(`Sending "${message}" via ${channel}`);
}

sendDigitalNotification("email", "Your receipt is ready");
// sendDigitalNotification("postal_mail", "Paper letter"); // ❌ Error!


// ----------------------------------------------------------------------------
// 2. Extract<Union, MembersToKeep>
// ----------------------------------------------------------------------------
type EventType = "click" | "scroll" | "hover" | "submit" | "focus";
type MouseEvents = Extract<EventType, "click" | "hover">;
// Equivalent to: "click" | "hover"

const myEvent: MouseEvents = "click"; // ✅ Valid!


// ----------------------------------------------------------------------------
// 3. NonNullable<T>
// ----------------------------------------------------------------------------
type MaybeString = string | null | undefined;
type DefiniteString = NonNullable<MaybeString>; // Type is strictly `string`

const safeText: DefiniteString = "Hello!";
// const badText: DefiniteString = null; // ❌ Error!


// ----------------------------------------------------------------------------
// 4. ReturnType<typeof function> & Parameters<typeof function>
// ----------------------------------------------------------------------------
// Say you have a complex function from an external library or backend helper:

function createOrder(orderId: number, customerName: string, items: string[]) {
  return {
    orderId,
    customerName,
    items,
    itemCount: items.length,
    timestamp: new Date().toISOString(),
    status: "confirmed" as const,
  };
}

// Automatically extract the return type without creating a manual interface:
type OrderResult = ReturnType<typeof createOrder>;

// Automatically extract parameter tuple:
type OrderArgs = Parameters<typeof createOrder>; // [number, string, string[]]

const receipt: OrderResult = {
  orderId: 991,
  customerName: "John Smith",
  items: ["Laptop Stand", "USB-C Cable"],
  itemCount: 2,
  timestamp: new Date().toISOString(),
  status: "confirmed",
};

console.log("👉 Order Receipt ID:", receipt.orderId);
console.log("👉 Customer:", receipt.customerName);
console.log("👉 Total items:", receipt.itemCount);
