/**
 * ============================================================================
 * LESSON 4.1: JAVASCRIPT BASICS, VARIABLES, TYPES & CONTROL FLOW
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR ABSOLUTE BEGINNERS:
 * - JavaScript executes your code sequentially, LINE BY LINE, from top to bottom.
 * - `console.log(...)` is like a print statement that outputs values to the terminal.
 * - Run this file anytime with: `node 04-javascript-fundamentals/01-basics-and-syntax.js`
 */

// ----------------------------------------------------------------------------
// 1. VARIABLES: const VS let
// ----------------------------------------------------------------------------
// `const`: Block-scoped constant. The identifier cannot be reassigned.
// Rule of Thumb: Default to `const` for EVERYTHING unless you know it will change!
const academyName = "DevForge Academy";

// `let`: Block-scoped reassignable variable.
let enrolledStudentsCount = 120;
enrolledStudentsCount = enrolledStudentsCount + 5; // Reassigning value (now 125)

console.log("👉 1. Academy Info:", { academyName, enrolledStudentsCount });


// ----------------------------------------------------------------------------
// 2. THE EQUALITY TRAP: STRICT (===) VS LOOSE (==)
// ----------------------------------------------------------------------------
// ⚠️ NEVER use loose equality `==`! Loose equality tries to convert types silently:
// "5" == 5 evaluates to true because JavaScript converts string "5" to number 5.
// Strict equality `===` checks BOTH the Value AND the Data Type without coercion!

console.log("👉 2. Strict Check (5 === '5'):", 5 === "5"); // false (Safe & Correct)
console.log("👉 2. Loose Check (5 == '5'):", 5 == "5");   // true (Dangerous Coercion)


// ----------------------------------------------------------------------------
// 3. OBJECTS & ARRAYS (COMPLEX DATA STRUCTURES)
// ----------------------------------------------------------------------------
// Objects group related data as Key-Value pairs inside curly braces `{}`:
const mentor = {
  id: 101,
  firstName: "Jane",
  lastName: "Doe",
  skills: ["HTML5", "CSS3", "JavaScript", "TypeScript"], // Array of strings
  isAvailableForOfficeHours: true,
  
  // A function stored inside an object is called a "Method":
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};

console.log("👉 3. Mentor Full Name:", mentor.getFullName());
console.log("👉 3. First Skill:", mentor.skills[0]); // Zero-indexed (0 is first item)


// ----------------------------------------------------------------------------
// 4. FUNCTIONS: DECLARATIONS VS MODERN ARROW FUNCTIONS
// ----------------------------------------------------------------------------

// A) Traditional Function Declaration:
function calculateTotalPrice(subtotal, taxRate = 0.08) {
  // `taxRate = 0.08` provides a default argument if caller forgets to pass taxRate
  const taxAmount = subtotal * taxRate;
  return subtotal + taxAmount;
}

// B) Modern ES6 Arrow Function (Concise, clean syntax):
const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

const totalCartCost = calculateTotalPrice(100);
console.log("👉 4. Formatted Total Cart Cost:", formatCurrency(totalCartCost));
