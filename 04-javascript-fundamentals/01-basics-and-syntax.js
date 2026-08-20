/**
 * ============================================================================
 * LESSON 4.1: JAVASCRIPT BASICS, TYPES & CONTROL FLOW
 * ============================================================================
 * 
 * Run directly with Node.js: `node 04-javascript-fundamentals/01-basics-and-syntax.js`
 */

// 1. Variable Declarations: const vs let
const appName = "DevForge Academy"; // Immutable reference
let activeUsersCount = 120;         // Reassignable value
activeUsersCount += 5;

console.log("👉 1. App Info:", { appName, activeUsersCount });

// 2. Strict Equality (===) vs Loose Equality (==)
// ⚠️ ALWAYS use `===` to prevent unexpected type coercion!
console.log("👉 2. Equality check: 5 === '5' ->", 5 === "5"); // false (safe)
console.log("👉 2. Loose check: 5 == '5' ->", 5 == "5");     // true (unsafe coercion)

// 3. Arrays & Objects
const student = {
  id: 101,
  firstName: "Jane",
  lastName: "Doe",
  enrolledCourses: ["HTML", "CSS", "JavaScript"],
  isGraduated: false,
  // Object method
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};

console.log("👉 3. Student Full Name:", student.getFullName());
console.log("👉 3. First Course:", student.enrolledCourses[0]);

// 4. Functions: Declarations vs Arrow Functions
function calculateTax(price, rate = 0.15) {
  return price * rate;
}

const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

const tax = calculateTax(100);
console.log("👉 4. Formatted Tax:", formatCurrency(tax));
