/**
 * ============================================================================
 * LESSON 2.1: BASIC INTERSECTIONS ("THE 'AND' OPERATOR FOR TYPES")
 * ============================================================================
 *
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Think of an Intersection (`&`) as combining superpowers or merging badges.
 * If someone is a `Musician` AND a `Coder`, they must have both musical instruments
 * AND a laptop. The resulting type possesses ALL properties from every type combined.
 *
 * Syntax: `TypeA & TypeB`
 */

// ----------------------------------------------------------------------------
// 1. COMBINING SEPARATE OBJECT TYPES (Mixins / Composition)
// ----------------------------------------------------------------------------

type Person = {
  name: string;
  age: number;
};

type Employee = {
  company: string;
  role: string;
  salary: number;
};

// Combining Person and Employee
type StaffMember = Person & Employee;

const staff1: StaffMember = {
  // From Person:
  name: "Sarah Chen",
  age: 28,
  // From Employee:
  company: "Acme Corp",
  role: "Lead TypeScript Architect",
  salary: 120_000,
};

console.log(
  `👉 Staff Member: ${staff1.name} works as ${staff1.role} at ${staff1.company}`,
);

// ----------------------------------------------------------------------------
// 2. REAL WORLD PATTERN: Adding Database Metadata (Timestamps & IDs)
// ----------------------------------------------------------------------------
// In backend & frontend apps, models are often created without an ID,
// and when saved to the database, they gain `id`, `createdAt`, and `updatedAt`.

type BaseEntity = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
};

type ProductInput = {
  title: string;
  price: number;
  category: "electronics" | "clothing" | "books";
};

// The stored product is ProductInput + BaseEntity
type StoredProduct = ProductInput & BaseEntity;

function createProductInDb(input: ProductInput): StoredProduct {
  return {
    ...input,
    id: `prod_${Math.random().toString(36).substring(2, 9)}`,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

const newProduct = createProductInDb({
  title: "Mechanical Keyboard",
  price: 99.99,
  category: "electronics",
});

console.log("👉 Stored Product ID:", newProduct.id);
console.log("👉 Stored Product Title:", newProduct.title);
console.log("👉 Created At:", newProduct.createdAt.toISOString());

// ----------------------------------------------------------------------------
// 3. COMBINING PERMISSIONS / RBAC (Role-Based Access Control)
// ----------------------------------------------------------------------------

type ReadPermission = { canRead: true };
type WritePermission = { canWrite: true };
type DeletePermission = { canDelete: true };

type AdminUser = Person & ReadPermission & WritePermission & DeletePermission;

const admin: AdminUser = {
  name: "Alice",
  age: 34,
  canRead: true,
  canWrite: true,
  canDelete: true,
};

console.log(
  `👉 Admin ${admin.name} permissions: Read=${admin.canRead}, Write=${admin.canWrite}, Delete=${admin.canDelete}`,
);
