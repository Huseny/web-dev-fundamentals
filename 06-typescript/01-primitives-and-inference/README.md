# 01. Primitives, Type Annotations & Inference

Welcome to Module 1! In this module, you will learn the absolute foundation of TypeScript: basic primitive types, how TypeScript infers types automatically, and the difference between special types (`any`, `unknown`, `void`, `never`).

---

## 🎯 Learning Objectives

1. Understand the core TypeScript primitive types: `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`.
2. Master **Type Inference** (when TypeScript can guess your type) vs **Type Annotations** (when you should write it explicitly).
3. Understand why `any` is dangerous and why `unknown` is the safer alternative.
4. Distinguish between `void` (no return) and `never` (impossible / error exit).

---

## 📚 Lessons in this Module

1. **[`01-primitive-types.ts`](./01-primitive-types.ts)**:
   - Defining primitive variables.
   - The difference between lowercase `string` and uppercase `String`.
2. **[`02-type-inference.ts`](./02-type-inference.ts)**:
   - How `let` infers broad types and `const` infers strict literal types.
   - When to annotate types explicitly.
3. **[`03-special-types.ts`](./03-special-types.ts)**:
   - `any` vs `unknown`
   - `void` vs `never`
4. **[`exercises.ts`](./exercises.ts)**:
   - Hands-on practice challenges with sample outputs.

---

## 🚀 How to Run

```bash
# Run basic primitives
npx -y tsx 01-primitives-and-inference/01-primitive-types.ts

# Run type inference
npx -y tsx 01-primitives-and-inference/02-type-inference.ts

# Run special types
npx -y tsx 01-primitives-and-inference/03-special-types.ts

# Run exercises
npx -y tsx 01-primitives-and-inference/exercises.ts
```
