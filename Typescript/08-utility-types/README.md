# 08. Built-in Utility Types

Welcome to Module 8! In this module, you will learn how to transform and manipulate existing types using TypeScript's rich library of built-in Utility Types.

---

## 🎯 Learning Objectives

1. Transform object properties with `Partial<T>`, `Required<T>`, and `Readonly<T>`.
2. Select and omit object properties with `Pick<T, Keys>` and `Omit<T, Keys>`.
3. Construct type-safe dictionary maps with `Record<Keys, Values>`.
4. Filter union types and infer function signatures using `Exclude`, `Extract`, `NonNullable`, and `ReturnType<typeof fn>`.

---

## 📚 Lessons in this Module

1. **[`01-transformation-utilities.ts`](./01-transformation-utilities.ts)**:
   - `Partial` for PATCH updates, `Required` for strict validation, and `Readonly` for immutability.
2. **[`02-selection-and-records.ts`](./02-selection-and-records.ts)**:
   - `Pick` for public badges/cards, `Omit` for creation DTOs, and `Record` for permission & status dictionaries.
3. **[`03-conditional-utilities.ts`](./03-conditional-utilities.ts)**:
   - `Exclude`, `Extract`, `NonNullable`, and `ReturnType<typeof fn>`.
4. **[`exercises.ts`](./exercises.ts)**:
   - Real-world DTOs, product summary cards, and category inventory mappings.

---

## 🚀 How to Run

```bash
# Run transformation utilities (Partial, Required, Readonly)
npx -y tsx 08-utility-types/01-transformation-utilities.ts

# Run selection & records (Pick, Omit, Record)
npx -y tsx 08-utility-types/02-selection-and-records.ts

# Run conditional & inference utilities (Exclude, ReturnType)
npx -y tsx 08-utility-types/03-conditional-utilities.ts

# Run exercises
npx -y tsx 08-utility-types/exercises.ts
```
