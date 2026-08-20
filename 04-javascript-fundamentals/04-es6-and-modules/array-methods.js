/**
 * ============================================================================
 * LESSON 4.4A: ES6+ ESSENTIAL ARRAY METHODS (map, filter, reduce, find)
 * ============================================================================
 * 
 * Run with: `node 04-javascript-fundamentals/04-es6-and-modules/array-methods.js`
 */

const products = [
  { id: 1, name: "Mechanical Keyboard", price: 120, category: "hardware", inStock: true },
  { id: 2, name: "Noise-Cancelling Headphones", price: 250, category: "audio", inStock: true },
  { id: 3, name: "Ergonomic Desk Chair", price: 350, category: "furniture", inStock: false },
  { id: 4, name: "USB-C Hub", price: 45, category: "hardware", inStock: true },
];

// 1. FILTER: Select items matching condition (e.g. only inStock hardware)
const inStockHardware = products.filter(
  (product) => product.inStock && product.category === "hardware"
);
console.log("👉 1. In Stock Hardware:", inStockHardware.map((p) => p.name));

// 2. MAP: Transform each item into a new shape (e.g. formatted label)
const priceTags = products.map((product) => `${product.name} - $${product.price}`);
console.log("👉 2. Price Tags:", priceTags);

// 3. REDUCE: Accumulate items into a single summary value (e.g. total inventory value)
const totalInventoryValue = products
  .filter((p) => p.inStock)
  .reduce((sum, current) => sum + current.price, 0);

console.log("👉 3. Total Value of In-Stock Items: $" + totalInventoryValue);

// 4. FIND: Grab first matching item (or undefined)
const found = products.find((p) => p.id === 2);
console.log("👉 4. Found Product (ID 2):", found?.name);
