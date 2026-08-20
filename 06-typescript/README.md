# 📘 TypeScript: From Basics to Advanced Masterclass

A beginner-friendly, example-rich guide designed for mentors teaching live workshops and mentees mastering modern TypeScript.

---

## 🗺️ Curriculum Progression Roadmap

```text
Typescript/
├── 01-primitives-and-inference/      # 🟢 Stage 1: Absolute Basics
│   ├── README.md
│   ├── 01-primitive-types.ts         # string, number, boolean, null, undefined
│   ├── 02-type-inference.ts          # let vs const inference, literal types
│   ├── 03-special-types.ts           # any, unknown, void, never
│   └── exercises.ts                  # Basic type challenges
│
├── 02-functions/                     # 🟢 Stage 2: Functions & Callbacks
│   ├── README.md
│   ├── 01-function-basics.ts         # Param annotations & return types
│   ├── 02-optional-and-default.ts    # Optional (?), default (=), rest (...args)
│   ├── 03-function-types-and-callbacks.ts # Type signatures & higher-order functions
│   └── exercises.ts                  # Calculation & filter challenges
│
├── 03-interfaces-and-type-aliases/   # 🟡 Stage 3: Structuring Objects
│   ├── README.md
│   ├── 01-type-aliases.ts            # Object types, readonly, optional
│   ├── 02-interfaces.ts              # Interface contracts & inheritance (extends)
│   ├── 03-interfaces-vs-types.ts     # Deep dive & declaration merging
│   └── exercises.ts                  # Schema modeling exercises
│
├── 04-arrays-tuples-enums/           # 🟡 Stage 4: Collections & Enums
│   ├── README.md
│   ├── 01-arrays-and-readonly.ts     # Type[], Array<T>, readonly arrays
│   ├── 02-tuples.ts                  # Fixed-length arrays & as const
│   ├── 03-enums-vs-literal-unions.ts # Numeric/String enums vs Literal Unions
│   └── exercises.ts                  # Ledger & RGB converter exercises
│
├── 05-unions-and-narrowing/          # 🟠 Stage 5: Unions & Control Flow
│   ├── README.md
│   ├── 01-basic-unions.ts            # "OR" types & type narrowing (typeof, in)
│   ├── 02-discriminated-unions.ts    # Tagged unions & switch exhaustiveness (never)
│   └── exercises.ts                  # State and shape area challenges
│
├── 06-intersections-and-composition/ # 🟠 Stage 6: Intersections & Mixins
│   ├── README.md
│   ├── 01-basic-intersections.ts     # "AND" composition, DB entities, RBAC
│   ├── 02-unions-vs-intersections.ts # Clarity guide: why string & number is 'never'
│   └── exercises.ts                  # Profile & timestamp mixins
│
├── 07-generics-and-constraints/      # 🔴 Stage 7: Generics (<T>)
│   ├── README.md
│   ├── 01-generic-functions.ts       # Type parameters, ApiResponse<T>
│   ├── 02-generic-constraints.ts     # T extends HasId, keyof lookup
│   └── exercises.ts                  # Generic cache & paginated lists
│
├── 08-utility-types/                 # 🔴 Stage 8: Built-in Utilities
│   ├── README.md
│   ├── 01-transformation-utilities.ts# Partial<T>, Required<T>, Readonly<T>
│   ├── 02-selection-and-records.ts   # Pick<T, K>, Omit<T, K>, Record<K, V>
│   ├── 03-conditional-utilities.ts   # Exclude, Extract, NonNullable, ReturnType
│   └── exercises.ts                  # DTOs & lookup dictionaries
│
└── 09-real-world-capstone/           # 🏆 Stage 9: Full Real-World Capstone
    ├── README.md
    └── ecommerce-pipeline.ts         # Complete E-commerce State Machine
```

---

## ⚡ Quick Start: Running Any Lesson or Exercise

Navigate to the `Typescript` directory:

```bash
cd Typescript

# 1. Primitives & Inference
npm run 01:primitives
npm run 01:inference
npm run 01:special
npm run 01:exercises

# 2. Functions
npm run 02:functions
npm run 02:optional
npm run 02:callbacks
npm run 02:exercises

# 3. Interfaces & Type Aliases
npm run 03:aliases
npm run 03:interfaces
npm run 03:comparison
npm run 03:exercises

# 4. Arrays, Tuples & Enums
npm run 04:arrays
npm run 04:tuples
npm run 04:enums
npm run 04:exercises

# 5. Unions & Narrowing
npm run 05:unions
npm run 05:discriminated
npm run 05:exercises

# 6. Intersections & Composition
npm run 06:intersections
npm run 06:comparison
npm run 06:exercises

# 7. Generics & Constraints
npm run 07:generics
npm run 07:constraints
npm run 07:exercises

# 8. Utility Types
npm run 08:utilities
npm run 08:record-pick
npm run 08:advanced-utils
npm run 08:exercises

# 9. Capstone Project
npm run 09:capstone
```

---

## 🧠 Mental Models Cheatsheet for Teaching

| Topic | Key Mental Model | Code Anchor |
| :--- | :--- | :--- |
| **Primitives & Inference** | *Let TS do the heavy lifting; annotate when ambiguous.* | `let age = 25; const fixed = "admin";` |
| **Functions** | *Strict input-output machine contract.* | `function add(a: number, b: number): number` |
| **Interfaces vs Types** | *Interfaces for OOP/public APIs, Types for Unions & Utilities.* | `interface User extends Base { ... }` |
| **Tuples & Enums** | *Fixed-length ordered arrays & zero-runtime literal choices.* | `type Coords = [lat: number, lng: number];` |
| **Unions (`\|`)** | *Vending machine coin slot (accepts A OR B).* | `type Status = "idle" \| "loading" \| "done";` |
| **Intersections (`&`)** | *Superhero skills (has ability A AND ability B).* | `type Stored = Product & BaseEntity;` |
| **Generics (`<T>`)** | *Variables for Types (type-safe molds).* | `interface ApiResponse<T> { data: T; }` |
| **Utility Types** | *Built-in Type Transformers.* | `type UpdateInput = Partial<User>;` |
