/**
 * ============================================================================
 * EXERCISES: UTILITY TYPES
 * ============================================================================
 * 
 * Instructions:
 * 1. Solve the type challenges using TypeScript built-in utility types.
 * 2. Run with: `npx tsx 04-utility-types/exercises.ts`
 */

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  inStock: boolean;
  tags: string[];
}

// ============================================================================
// EXERCISE 1: Product Summary Card
// ============================================================================
// Goal: Create a type `ProductCard` that only has `id`, `name`, and `price` from `Product`.
// Use Pick<T, K>.

export type ProductCard = Pick<Product, "id" | "name" | "price">;

export const sampleCard: ProductCard = {
  id: "p-100",
  name: "Wireless Mouse",
  price: 29.99,
};

// ============================================================================
// EXERCISE 2: New Product Creation Payload
// ============================================================================
// Goal: When creating a new product from an admin form, the system generates
// `id` and `inStock` defaults to true.
// Create `CreateProductDTO` which has everything in `Product` EXCEPT `id` and `inStock`.
// Use Omit<T, K>.

export type CreateProductDTO = Omit<Product, "id" | "inStock">;

export const newProductForm: CreateProductDTO = {
  sku: "MOU-991",
  name: "Ergonomic Vertical Mouse",
  description: "Protects your wrist during long coding sessions.",
  price: 49.99,
  tags: ["ergonomics", "hardware"],
};

// ============================================================================
// EXERCISE 3: Product Inventory by Category Dictionary
// ============================================================================
// Goal: Create a dictionary `CategoryStock` using `Record<K, V>`
// where keys are "electronics" | "furniture" | "apparel"
// and values are an array of `ProductCard`.

export type Category = "electronics" | "furniture" | "apparel";
export type CategoryStock = Record<Category, ProductCard[]>;

export const inventory: CategoryStock = {
  electronics: [sampleCard],
  furniture: [],
  apparel: [],
};

// ----------------------------------------------------------------------------
// TEST RUNS
// ----------------------------------------------------------------------------
console.log("--- EXERCISE 1: Product Card ---");
console.log(sampleCard);

console.log("\n--- EXERCISE 2: Create DTO ---");
console.log(newProductForm);

console.log("\n--- EXERCISE 3: Inventory Map ---");
console.log("Electronics in stock:", inventory.electronics.length);
