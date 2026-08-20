# 🌐 Web Development Fundamentals: Zero to Professional

A structured, beginner-friendly curriculum, reference codebase, and workshop guide designed for teaching modern full-stack web development. Every topic is an isolated, self-contained module featuring clear mental models, live code examples, exercises with solutions, and its own dedicated `README.md`.

---

## 🗺️ Complete Curriculum Roadmap

```text
web-development-fundamentals/
│
├── 📂 01-html-fundamentals/           # 📄 Semantic Web, Forms, Accessibility (a11y), SEO
├── 📂 02-css-fundamentals/            # 🎨 Box Model, Flexbox, CSS Grid, Responsive Design
├── 📂 03-tailwindcss/                 # 🌊 Modern Utility-First UI Styling & Component Design
├── 📂 04-javascript-fundamentals/     # ⚡ Core JS, DOM Manipulation, ES6+, Fetch & Async/Await
├── 📂 05-modern-tooling-and-git/      # 🛠️ Git/GitHub, NPM, PNPM, Vite, ESLint, Prettier
└── 📂 06-typescript/                  # 📘 TypeScript Masterclass (Basics -> Generics -> Utilities)
```

---

## 📚 Module Breakdown

### [1. 📄 HTML Fundamentals & Semantic Web (`./01-html-fundamentals`)](./01-html-fundamentals/README.md)
* **Core Concepts**: HTML5 Document Anatomy, Semantic Landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`).
* **Forms & Validation**: Accessible inputs (`text`, `email`, `password`, `date`), `<label for>`, native validation (`required`, `minlength`, `pattern`).
* **Media & Tables**: Responsive `<picture>`, accessible data tables with `scope="col"`.
* **Hands-on Project**: Semantic Developer Profile with accessible contact form.

### [2. 🎨 CSS Fundamentals & Modern Layouts (`./02-css-fundamentals`)](./02-css-fundamentals/README.md)
* **Box Model**: Content, Padding, Border, Margin, and the essential `box-sizing: border-box` reset.
* **1D & 2D Layouts**: Centering & navbars with **Flexbox**, responsive auto-fit card grids with **CSS Grid**.
* **Responsive Design**: Mobile-first media queries (`@media (min-width: 768px)`), fluid typography with `clamp()`.
* **Hands-on Project**: Responsive SaaS 3-tier pricing card grid.

### [3. 🌊 TailwindCSS: Utility-First Styling (`./03-tailwindcss`)](./03-tailwindcss/README.md)
* **Philosophy**: Rapid UI construction without leaving your HTML markup.
* **Design Systems**: Spacing scale, typography scales, color palettes, border radiuses, shadows.
* **States & Responsive**: `hover:`, `focus:`, `group-hover:`, dark mode, responsive prefixes (`sm:`, `md:`, `lg:`).
* **Hands-on Project**: Interactive analytics metric card with status badges.

### [4. ⚡ JavaScript Core Fundamentals (`./04-javascript-fundamentals`)](./04-javascript-fundamentals/README.md)
* **Syntax & Primitives**: `const`/`let`, strict equality (`===`), control flow, functions.
* **DOM & Events**: Query selectors, dynamic element creation, event delegation, `e.preventDefault()`.
* **Modern ES6+**: Destructuring, spread/rest operators, higher-order array methods (`map`, `filter`, `reduce`, `find`).
* **Asynchronous Web**: Promises, `async`/`await`, `fetch()` REST API communication, error handling.
* **Hands-on Project**: Full CRUD Task List with browser LocalStorage persistence.

### [5. 🛠️ Modern Tooling, Package Managers & Git (`./05-modern-tooling-and-git`)](./05-modern-tooling-and-git/README.md)
* **Version Control**: Git workflow, staging, committing, branching, `.gitignore`, resolving merge conflicts.
* **Package Managers**: NPM vs PNPM (hard links vs duplication), `package.json`, semantic versioning (`^` vs `~`).
* **Build Tools**: Vite development server, native ES Modules, Hot Module Replacement (HMR).
* **Code Quality**: ESLint (linting) vs Prettier (formatting automation).
* **Included Boilerplate**: Ready-to-run `starter-vite-project/` template.

### [6. 📘 TypeScript Masterclass (`./06-typescript`)](./06-typescript/README.md)
A 9-stage progression taking students from absolute beginner to enterprise TypeScript patterns:
1. **01. Primitives & Inference**: `string`, `number`, `boolean`, `any` vs `unknown`, `void`, `never`.
2. **02. Functions & Callbacks**: Signatures, optional/default args, rest params, callback typing.
3. **03. Interfaces & Type Aliases**: Structuring objects, `readonly`, `?`, interface extension, declaration merging.
4. **04. Arrays, Tuples & Enums**: `Type[]`, readonly arrays, tuples, enums vs literal choices.
5. **05. Unions & Narrowing**: "OR" types, type narrowing (`typeof`, `in`), discriminated unions.
6. **06. Intersections & Mixins**: "AND" types, database entity composition, `never` collisions.
7. **07. Generics & Constraints**: Variables for types, `ApiResponse<T>`, `<T extends HasId>`, `keyof`.
8. **08. Utility Types**: `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `ReturnType`.
9. **09. Capstone Project**: Production-grade E-Commerce state machine and database repository.

---

## 🎯 Pedagogical Philosophy

1. **Concrete Mental Models**: Every topic opens with an intuitive analogy (e.g. *Vending Machine Slot* for Unions, *Lego Bricks* for Tailwind, *Restaurant Kitchen* for Async/Await).
2. **Zero-Friction Runnability**: Every HTML/CSS/JS file runs directly in the browser, and TypeScript modules execute in one command via `npx -y tsx`.
3. **Active Practice**: Each module includes real-world starter exercise files paired with reference solution implementations.

---

## 🚀 Getting Started

Clone the repository and explore any module:

```bash
# Explore TypeScript workshop
cd 06-typescript
npm run 01:primitives
npm run 05:discriminated
npm run 07:generics
npm run 09:capstone

# Explore Starter Vite + TypeScript + Prettier project
cd ../05-modern-tooling-and-git/starter-vite-project
npm install
npm run dev
```

---

## 📜 License
MIT — Free for mentors, educators, bootcamps, and self-learners.
