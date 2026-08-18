# 🌐 Web Development Fundamentals

A structured, beginner-friendly curriculum and reference repository designed for teaching modern full-stack web development. Each directory is a standalone module with its own runnable code, clear explanations, and hands-on exercises.

---

## 🗺️ Web Development Learning Roadmap

```text
web-development-fundamentals/
│
├── 📂 Typescript/                     # 🚀 Complete TypeScript Masterclass (Basics -> Advanced)
│   ├── 01-primitives-and-inference/   # Variables, Type Inference & Special Types
│   ├── 02-functions/                  # Signatures, Optional/Default params & Callbacks
│   ├── 03-interfaces-and-type-aliases/# Structuring Data, Extending & Immutability
│   ├── 04-arrays-tuples-enums/        # Collections, Tuples & Literal Choices
│   ├── 05-unions-and-narrowing/       # "OR" Types, Type Narrowing & Discriminated Unions
│   ├── 06-intersections-and-composition/ # "AND" Types, Mixins & Architectural Patterns
│   ├── 07-generics-and-constraints/   # Reusable Types, Type Constraints & Keyof
│   ├── 08-utility-types/              # Partial, Required, Pick, Omit, Record, ReturnType
│   └── 09-real-world-capstone/        # Production-Grade E-Commerce State Machine
│
├── 📂 HTML-and-Semantics/             # ⏳ Coming Soon: Semantic HTML5, Accessibility & SEO
├── 📂 Modern-CSS/                     # ⏳ Coming Soon: Flexbox, Grid, Responsive Design & Animations
├── 📂 JavaScript-Core/                # ⏳ Coming Soon: ES6+, DOM Manipulation, Async/Await & Event Loop
├── 📂 React-and-UI/                   # ⏳ Coming Soon: Components, Hooks, State Management & Routing
└── 📂 Backend-and-APIs/               # ⏳ Coming Soon: Node.js, Express, REST APIs & Databases
```

---

## 📘 Available Modules

### [👉 1. TypeScript Masterclass (`./Typescript`)](./Typescript/README.md)
The TypeScript module contains a complete 9-stage progression taking learners from absolute basics to advanced enterprise type patterns:

| Stage | Topic | Focus |
| :--- | :--- | :--- |
| **01** | [**Primitives & Inference**](./Typescript/01-primitives-and-inference/README.md) | `string`, `number`, `boolean`, `any`, `unknown`, `never`, `void` |
| **02** | [**Functions & Callbacks**](./Typescript/02-functions/README.md) | Parameters, return types, optional/default args, callback signatures |
| **03** | [**Interfaces & Type Aliases**](./Typescript/03-interfaces-and-type-aliases/README.md) | Object models, `readonly`, `?`, interface extension, declaration merging |
| **04** | [**Arrays, Tuples & Enums**](./Typescript/04-arrays-tuples-enums/README.md) | `Type[]`, `readonly` arrays, tuples, enums vs literal unions |
| **05** | [**Unions & Narrowing**](./Typescript/05-unions-and-narrowing/README.md) | Union types (`\|`), type narrowing (`typeof`, `in`), discriminated unions |
| **06** | [**Intersections & Composition**](./Typescript/06-intersections-and-composition/README.md) | Intersection types (`&`), entity mixins, `never` collision clarity |
| **07** | [**Generics & Constraints**](./Typescript/07-generics-and-constraints/README.md) | `<T>` type variables, API wrappers, generic constraints (`extends`), `keyof` |
| **08** | [**Utility Types**](./Typescript/08-utility-types/README.md) | `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `ReturnType` |
| **09** | [**Real-World Capstone**](./Typescript/09-real-world-capstone/README.md) | End-to-end checkout state machine & generic database repository |

---

## 💡 Teaching Philosophy

1. **Mental Models First**: Every topic begins with an intuitive real-world analogy (e.g., *Vending Machine Slots* for Unions, *Superhero Badges* for Intersections).
2. **Zero-Setup Runnability**: Every `.ts` file can be executed instantly using `npx -y tsx` without complex build pipelines.
3. **Practice-Driven**: Each topic folder includes an `exercises.ts` file with unit-tested challenges and starter templates.

---

## 🚀 Getting Started

Clone the repository and explore any module:

```bash
# Navigate into the TypeScript curriculum
cd Typescript

# Run any lesson or exercise
npm run 01:primitives
npm run 05:discriminated
npm run 07:generics
npm run 09:capstone
```

---

## 📜 License
MIT — Free to use for workshops, bootcamps, mentoring, and self-study.
