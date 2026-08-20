# 04. Arrays, Tuples & Enums

Welcome to Module 4! In this module, you will learn how to type arrays, protect arrays from accidental mutations with `readonly`, work with fixed-length Tuples, and evaluate Enums vs Literal Unions.

---

## 🎯 Learning Objectives

1. Type lists and collections using `Type[]` and `Array<Type>`.
2. Safeguard data using `readonly Type[]` and `ReadonlyArray<Type>`.
3. Create fixed-length, ordered tuples (e.g. coordinates, key-value pairs).
4. Understand numeric and string `enum` structures and why modern TypeScript often prefers **Literal Unions** and `as const`.

---

## 📚 Lessons in this Module

1. **[`01-arrays-and-readonly.ts`](./01-arrays-and-readonly.ts)**:
   - Array typing, arrays of objects, and immutable `readonly` arrays.
2. **[`02-tuples.ts`](./02-tuples.ts)**:
   - Defining tuples, named tuple elements, and `as const` assertions.
3. **[`03-enums-vs-literal-unions.ts`](./03-enums-vs-literal-unions.ts)**:
   - Traditional enums vs modern literal unions and zero-runtime overhead.
4. **[`exercises.ts`](./exercises.ts)**:
   - Practice challenges building financial ledgers and color converters.

---

## 🚀 How to Run

```bash
# Run arrays
npx -y tsx 04-arrays-tuples-enums/01-arrays-and-readonly.ts

# Run tuples
npx -y tsx 04-arrays-tuples-enums/02-tuples.ts

# Run enums vs unions
npx -y tsx 04-arrays-tuples-enums/03-enums-vs-literal-unions.ts

# Run exercises
npx -y tsx 04-arrays-tuples-enums/exercises.ts
```
