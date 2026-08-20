/**
 * ============================================================================
 * LESSON 4.4A: ES6+ HIGHER-ORDER ARRAY METHODS (filter, map, reduce, find)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * In modern JavaScript, we avoid old `for (let i = 0; i < arr.length; i++)` loops.
 * Instead, we use declarative array methods that DO NOT MUTATE (change) the original array!
 * 
 * Run with: `node 04-javascript-fundamentals/04-es6-and-modules/array-methods.js`
 */

// Sample list of e-commerce products:
const products = [
  { id: 1, name: "Mechanical Keyboard", price: 120, category: "hardware", inStock: true },
  { id: 2, name: "Noise-Cancelling Headphones", price: 250, category: "audio", inStock: true },
  { id: 3, name: "Ergonomic Desk Chair", price: 350, category: "furniture", inStock: false },
  { id: 4, name: "USB-C Fast Hub", price: 45, category: "hardware", inStock: true },
];

// ----------------------------------------------------------------------------
// 1. FILTER(): Creates a NEW array containing only items where callback returns TRUE
// ----------------------------------------------------------------------------
// Think of filter() like a security guard checking tickets at the door.
const inStockHardware = products.filter((product) => {
  return product.inStock === true && product.category === "hardware";
});

console.log("👉 1. In-Stock Hardware Items:", inStockHardware.map((p) => p.name));


// ----------------------------------------------------------------------------
// 2. MAP(): Transforms EVERY item in the array into a new shape
// ----------------------------------------------------------------------------
// Think of map() like a factory conveyor belt transforming raw materials into finished boxes.
const priceLabels = products.map((product) => {
  return `${product.name} (${product.category.toUpperCase()}) - $${product.price}`;
});

console.log("👉 2. Formatted Price Labels:", priceLabels);


// ----------------------------------------------------------------------------
// 3. REDUCE(): Collapses the entire array down to a SINGLE summary value
// ----------------------------------------------------------------------------
// Think of reduce() like a cash register adding up the prices of items in a shopping cart.
// Syntax: `array.reduce((accumulator, currentItem) => ..., initialStartingValue)`
const totalInStockValue = products
  .filter((product) => product.inStock) // Only calculate available items
  .reduce((runningTotal, currentProduct) => {
    return runningTotal + currentProduct.price;
  }, 0); // Starting total is $0

console.log(`👉 3. Total Value of In-Stock Inventory: $${totalInStockValue}`);


// ----------------------------------------------------------------------------
// 4. FIND(): Returns the FIRST matching item (or undefined if not found)
// ----------------------------------------------------------------------------
const productWithId2 = products.find((product) => product.id === 2);
console.log("👉 4. Found Product (ID 2):", productWithId2?.name);
