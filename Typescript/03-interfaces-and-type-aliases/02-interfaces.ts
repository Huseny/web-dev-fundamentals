/**
 * ============================================================================
 * LESSON 3.2: INTERFACES (`interface`)
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * An `interface` is a strict contract describing the shape of an object.
 * It is primarily used to define object structures, classes, and APIs.
 * 
 * Syntax: `interface InterfaceName { ... }`
 */

// ----------------------------------------------------------------------------
// 1. BASIC INTERFACE DEFINITION
// ----------------------------------------------------------------------------

interface Product {
  id: string;
  name: string;
  price: number;
  tags?: string[];
  calculateDiscount(percent: number): number;
}

const keyboard: Product = {
  id: "prod_001",
  name: "Mechanical Keyboard",
  price: 120,
  tags: ["gadgets", "hardware"],
  calculateDiscount(percent) {
    return this.price - (this.price * percent) / 100;
  },
};

console.log("👉 Product Name:", keyboard.name);
console.log("👉 Discounted Price (15%):", keyboard.calculateDiscount(15));


// ----------------------------------------------------------------------------
// 2. EXTENDING INTERFACES (Inheritance)
// ----------------------------------------------------------------------------

interface BaseEntity {
  id: string;
  createdAt: Date;
}

interface Customer extends BaseEntity {
  fullName: string;
  email: string;
}

const customer1: Customer = {
  id: "cust_99",
  createdAt: new Date(),
  fullName: "Jane Doe",
  email: "jane@domain.com",
};

console.log("👉 Customer ID:", customer1.id);
console.log("👉 Customer Name:", customer1.fullName);
