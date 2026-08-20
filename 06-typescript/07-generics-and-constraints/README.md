# 07. Generics & Type Constraints

Welcome to Module 7! In this module, you will master one of TypeScript's most powerful features: Generics (`<T>`). You will learn how to write reusable, type-safe functions, generic interfaces, and constrain type parameters using `extends` and `keyof`.

---

## 🎯 Learning Objectives

1. Understand the mental model of Generics as "Variables for Types".
2. Avoid `any` while keeping functions flexible and preserving exact input types.
3. Design reusable envelope interfaces like `ApiResponse<T>` and `PaginatedResult<T>`.
4. Apply boundaries to type parameters using constraints (`<T extends HasId>`) and lookup keys with `keyof`.

---

## 📚 Lessons in this Module

1. **[`01-generic-functions.ts`](./01-generic-functions.ts)**:
   - The problem with `any`, generic type parameters `<T>`, multiple type parameters `<T, U>`, and generic `ApiResponse<TData>`.
2. **[`02-generic-constraints.ts`](./02-generic-constraints.ts)**:
   - `T extends HasLength`, generic ID finders, and type-safe `getProperty<T, K extends keyof T>`.
3. **[`exercises.ts`](./exercises.ts)**:
   - Generic paginated list, generic in-memory cache class `SimpleCache<K, V>`, and item pickers.

---

## 🚀 How to Run

```bash
# Run generic functions
npx -y tsx 07-generics-and-constraints/01-generic-functions.ts

# Run generic constraints
npx -y tsx 07-generics-and-constraints/02-generic-constraints.ts

# Run exercises
npx -y tsx 07-generics-and-constraints/exercises.ts
```
