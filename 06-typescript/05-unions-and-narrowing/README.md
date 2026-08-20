# 05. Unions & Type Narrowing

Welcome to Module 5! In this module, you will learn the "OR" relationship for types, how to narrow types safely using `typeof` and `in`, and how to build bulletproof state machines using **Discriminated Unions**.

---

## 🎯 Learning Objectives

1. Understand primitive unions (`string | number`) and literal choices (`"dark" | "light"`).
2. Master **Type Narrowing** using control-flow analysis (`typeof`, `in`, equality).
3. Build **Discriminated (Tagged) Unions** with common tag properties (`status`, `kind`).
4. Implement **Exhaustiveness Checking** using the `never` type in `switch` statements.

---

## 📚 Lessons in this Module

1. **[`01-basic-unions.ts`](./01-basic-unions.ts)**:
   - Primitive unions, literal unions, and narrowing.
2. **[`02-discriminated-unions.ts`](./02-discriminated-unions.ts)**:
   - Discriminated unions for async state machines (Idle, Loading, Success, Error) and exhaustiveness checking.
3. **[`exercises.ts`](./exercises.ts)**:
   - Shape area calculations and HTTP request handlers.

---

## 🚀 How to Run

```bash
# Run basic unions
npx -y tsx 05-unions-and-narrowing/01-basic-unions.ts

# Run discriminated unions
npx -y tsx 05-unions-and-narrowing/02-discriminated-unions.ts

# Run exercises
npx -y tsx 05-unions-and-narrowing/exercises.ts
```
