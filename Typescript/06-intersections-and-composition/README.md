# 06. Intersections & Type Composition

Welcome to Module 6! In this module, you will learn the "AND" relationship for types, how to compose object models, mix in database metadata, and clearly understand the critical differences between Unions and Intersections.

---

## 🎯 Learning Objectives

1. Combine separate object types using the intersection operator (`&`).
2. Implement common architectural patterns: Database metadata wrappers (`BaseEntity`), role-based access control (RBAC).
3. Understand why `string & number` evaluates to `never`.
4. Contrast object unions (require at least one shape) vs. object intersections (require all combined shapes).

---

## 📚 Lessons in this Module

1. **[`01-basic-intersections.ts`](./01-basic-intersections.ts)**:
   - Object composition, entity mixins (`id`, `createdAt`), and permission stacking.
2. **[`02-unions-vs-intersections.ts`](./02-unions-vs-intersections.ts)**:
   - The ultimate comparison table, primitive intersections, and property conflict handling.
3. **[`exercises.ts`](./exercises.ts)**:
   - User profile compositions and generic timestamp helpers.

---

## 🚀 How to Run

```bash
# Run basic intersections
npx -y tsx 06-intersections-and-composition/01-basic-intersections.ts

# Run unions vs intersections comparison
npx -y tsx 06-intersections-and-composition/02-unions-vs-intersections.ts

# Run exercises
npx -y tsx 06-intersections-and-composition/exercises.ts
```
