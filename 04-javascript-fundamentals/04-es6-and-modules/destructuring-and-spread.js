/**
 * ============================================================================
 * LESSON 4.4B: DESTRUCTURING & SPREAD/REST OPERATOR
 * ============================================================================
 * 
 * Run with: `node 04-javascript-fundamentals/04-es6-and-modules/destructuring-and-spread.js`
 */

// 1. OBJECT DESTRUCTURING
const userProfile = {
  id: 42,
  username: "jdoe_coder",
  email: "jdoe@example.com",
  role: "admin",
  location: {
    city: "San Francisco",
    country: "USA",
  },
};

// Extract specific properties with optional renaming & default values
const { username, email, role: userRole, location: { city } } = userProfile;

console.log("👉 1. Extracted values:", { username, email, userRole, city });

// 2. ARRAY DESTRUCTURING
const rgb = [255, 128, 0];
const [red, green, blue] = rgb;
console.log("👉 2. RGB values:", { red, green, blue });

// 3. SPREAD OPERATOR (Non-mutating cloning & merging)
const baseConfig = { host: "localhost", port: 3000, secure: false };
const productionConfig = {
  ...baseConfig,
  host: "api.production.com", // Overwrite host
  secure: true,               // Overwrite secure
  apiKey: "secret_live_key_999",
};

console.log("👉 3. Merged Production Config:", productionConfig);

// 4. REST PARAMETERS
function summarizeOrder(customerName, ...items) {
  return `${customerName} ordered ${items.length} items: ${items.join(", ")}`;
}

console.log("👉 4. Order Summary:", summarizeOrder("Alex", "Laptop", "Mouse", "Keyboard"));
