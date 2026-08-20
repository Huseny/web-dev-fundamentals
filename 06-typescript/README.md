# 📘 06. TypeScript: From Basics to Advanced Masterclass

> **💡 What is TypeScript?**
> TypeScript is JavaScript with **Type Safety Superpowers**. Developed by Microsoft, TypeScript lets you specify exactly what kind of data each variable, function argument, and API response should contain.
> 
> **Crucial Concept for Beginners**: Browsers do NOT run TypeScript directly! The TypeScript compiler (`tsc`) checks your code for errors, removes all type annotations, and produces clean, standard JavaScript that runs anywhere.

---

## 🛡️ 1. Why Did Developers Create TypeScript?

In pure JavaScript, spelling mistakes and unexpected `null` or `undefined` values only crash **at runtime when real users are using your app**:

```javascript
// ❌ Pure JavaScript: No error shown in editor!
const user = { name: "Alice", email: "alice@example.com" };
console.log(user.eamil.toUpperCase()); // 💣 CRASH at runtime: Cannot read properties of undefined
```

```typescript
// ✅ TypeScript: Catches the typo instantly with red squiggly line!
type User = { name: string; email: string };
const user: User = { name: "Alice", email: "alice@example.com" };
console.log(user.eamil); // 🔴 Compile Error: Property 'eamil' does not exist on type 'User'. Did you mean 'email'?
```

---

## 🗺️ 2. The 9-Stage Learning Path

Follow the numbered folders in sequence:

```text
06-typescript/
├── 01-primitives-and-inference/      # 🟢 Stage 1: Variables, string/number/boolean, any vs unknown
├── 02-functions/                     # 🟢 Stage 2: Parameters, return types, optional/default args
├── 03-interfaces-and-type-aliases/   # 🟡 Stage 3: Object blueprints, readonly, extends
├── 04-arrays-tuples-enums/           # 🟡 Stage 4: Typed lists, fixed tuples, literal choices
├── 05-unions-and-narrowing/          # 🟠 Stage 5: "OR" types, discriminated state machines
├── 06-intersections-and-composition/ # 🟠 Stage 6: "AND" types, database entity mixins
├── 07-generics-and-constraints/      # 🔴 Stage 7: Type parameters (<T>), ApiResponse<T>, keyof
├── 08-utility-types/                 # 🔴 Stage 8: Partial, Required, Pick, Omit, Record, ReturnType
└── 09-real-world-capstone/           # 🏆 Stage 9: Full E-Commerce checkout state machine
```

---

## 🧠 3. Quick Mental Models Cheatsheet

| Concept | Syntax | Beginner Mental Model |
| :--- | :--- | :--- |
| **Type Annotation** | `let age: number = 25;` | Putting a label on the container. |
| **Type Inference** | `let name = "Alex";` | TypeScript deduces the type automatically from the assigned value. |
| **Interface** | `interface User { id: string; }` | An enforceable structural contract for an object. |
| **Union (`\|`)** | `string \| number` | **"OR"**: Accepts either a string OR a number (like a coin/bill slot). |
| **Intersection (`&`)** | `Person & Employee` | **"AND"**: Combines all properties from both types. |
| **Generics (`<T>`)** | `function wrap<T>(val: T)` | **Variables for Types**: Keeps functions reusable while preserving exact types. |
| **Utility Types** | `Partial<User>`, `Pick<User, 'id'>` | **Built-in Type Functions**: Input an existing type, output a modified type. |

---

## 🚀 How to Run Lessons & Exercises

Inside the `06-typescript` directory:

```bash
# 1. Primitives
npm run 01:primitives
npm run 01:exercises

# 2. Functions
npm run 02:functions
npm run 02:exercises

# 3. Interfaces
npm run 03:interfaces
npm run 03:exercises

# 4. Arrays & Tuples
npm run 04:arrays
npm run 04:exercises

# 5. Unions
npm run 05:unions
npm run 05:discriminated

# 6. Intersections
npm run 06:intersections

# 7. Generics
npm run 07:generics
npm run 07:constraints

# 8. Utilities
npm run 08:utilities

# 9. Capstone Project
npm run 09:capstone
```
