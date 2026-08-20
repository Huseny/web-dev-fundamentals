/**
 * ============================================================================
 * LESSON 2.2: OPTIONAL, DEFAULT, AND REST PARAMETERS
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * In JavaScript, omitting arguments causes them to become `undefined`.
 * In TypeScript:
 * - Optional parameters (`?`) must come AFTER required ones.
 * - Default parameters (`= value`) automatically provide a fallback.
 * - Rest parameters (`...args`) collect variable arguments into a typed array.
 */

// ----------------------------------------------------------------------------
// 1. OPTIONAL PARAMETERS (`param?: Type`)
// ----------------------------------------------------------------------------

function sendEmail(to: string, subject: string, cc?: string): string {
  if (cc) {
    return `Sending email to ${to} (CC: ${cc}) with subject: "${subject}"`;
  }
  return `Sending email to ${to} with subject: "${subject}"`;
}

console.log("👉 Without CC:", sendEmail("user@example.com", "Welcome!"));
console.log("👉 With CC:", sendEmail("user@example.com", "Meeting Notes", "manager@example.com"));


// ----------------------------------------------------------------------------
// 2. DEFAULT PARAMETERS (`param: Type = defaultValue`)
// ----------------------------------------------------------------------------

function calculateDiscount(price: number, discountPercentage: number = 10): number {
  return price - (price * (discountPercentage / 100));
}

console.log("👉 Default discount (10% on $100):", calculateDiscount(100));    // $90
console.log("👉 Custom discount (25% on $100):", calculateDiscount(100, 25)); // $75


// ----------------------------------------------------------------------------
// 3. REST PARAMETERS (`...args: Type[]`)
// ----------------------------------------------------------------------------

function sumAllNumbers(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log("👉 Sum (1, 2, 3, 4, 5):", sumAllNumbers(1, 2, 3, 4, 5));
console.log("👉 Sum (10, 20):", sumAllNumbers(10, 20));
