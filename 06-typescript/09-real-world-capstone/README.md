# 09. Real-World Capstone Project: E-Commerce State Pipeline

Welcome to Module 9! This capstone project integrates all concepts covered throughout the course into a production-grade e-commerce checkout state machine and generic repository.

---

## 🎯 Concepts Combined in this Capstone

1. **Unions & Discriminated Unions**:
   - `PaymentMethod` literal union.
   - `CheckoutState` discriminated union with state tags (`idle_cart`, `processing`, `order_confirmed`, `order_failed`).
2. **Intersections**:
   - Merging domain models (`Product`) with database metadata (`BaseEntity`) to form `StoredProduct`.
3. **Generics & Constraints**:
   - Reusable `DatabaseRepository<T extends BaseEntity>` for in-memory CRUD operations.
4. **Utility Types**:
   - `Omit` for generating insert DTOs without ID/timestamps.
   - `Pick` for lightweight product summary cards.
5. **Type Narrowing & Exhaustiveness**:
   - `handleCheckoutStatus` switch statement with compile-time `never` exhaustiveness checking.

---

## 📚 Code Walkthrough

* **[`ecommerce-pipeline.ts`](./ecommerce-pipeline.ts)**:
  - Complete, runnable single-file architecture demonstrating full end-to-end type safety.

---

## 🚀 How to Run

```bash
npx -y tsx 09-real-world-capstone/ecommerce-pipeline.ts
```
