# 🛠️ 05. Modern Tooling, Package Managers & Git

Professional web development requires more than just writing code; it demands mastering modern development workflows: version control with Git & GitHub, managing dependencies with NPM / PNPM, instant hot-reloading with Vite, and enforcing code quality with ESLint and Prettier.

---

## 🎯 Learning Objectives

By the end of this module, you will be able to:
1. Master **Git & GitHub** workflows (staging, committing, branching, handling merge conflicts, PRs, and `.gitignore`).
2. Understand Node.js Package Managers (**NPM vs. PNPM vs. Yarn**), `package.json`, `package-lock.json` / `pnpm-lock.yaml`, and semantic versioning (`^` vs `~`).
3. Leverage **Vite** as a lightning-fast build tool and development server powered by native ES Modules and esbuild.
4. Configure **ESLint** (static code analysis / linting) and **Prettier** (automated code formatting).
5. Run and customize the included **`starter-vite-project/`** template.

---

## 🧠 Mental Models for Beginners

### 1. Git (The Time Machine & Parallel Universes)
* **Working Directory**: Your current live workbench.
* **Staging Area (`git add`)**: Packing boxes and choosing what goes into the next snapshot.
* **Commit (`git commit`)**: A permanent, immutable checkpoint in history.
* **Branch (`git branch / switch`)**: A parallel universe to experiment without breaking the main production line.

### 2. NPM vs. PNPM (Hard Links vs. Duplication)
* **NPM**: Downloads a separate copy of `node_modules` for every project on your hard drive (can take gigabytes of space).
* **PNPM**: Stores all packages once in a global content-addressable store on your machine and uses hard links to save disk space and install 3x faster!

### 3. Linter (ESLint) vs. Formatter (Prettier)
* **ESLint (The Code Inspector)**: Catches bugs, unused variables, and bad practices (*"Hey, you forgot to handle this promise error"*).
* **Prettier (The Interior Decorator)**: Formats spacing, semicolons, and indentation consistently across your entire team.

---

## 📂 Detailed Guides in this Module

1. **[`01-git-and-github-workflow.md`](./01-git-and-github-workflow.md)**:
   - Git CLI cheatsheet, branching strategy, `.gitignore` rules, and resolving merge conflicts.
2. **[`02-package-managers-npm-pnpm.md`](./02-package-managers-npm-pnpm.md)**:
   - `npm` vs `pnpm` vs `yarn`, anatomy of `package.json`, scripts, `npx`, and semantic versioning.
3. **[`03-vite-modern-bundler.md`](./03-vite-modern-bundler.md)**:
   - Why Vite replaced Webpack, Hot Module Replacement (HMR), and production builds (`vite build`).
4. **[`04-eslint-and-prettier.md`](./04-eslint-and-prettier.md)**:
   - Setting up modern flat ESLint config, `.prettierrc`, and VS Code auto-format on save.
5. **[`starter-vite-project/`](./starter-vite-project/)**:
   - Ready-to-use production boilerplate equipped with Vite + TypeScript + TailwindCSS + ESLint + Prettier.

---

## 🚀 Quick Start: Running the Starter Vite Project

```bash
cd 05-modern-tooling-and-git/starter-vite-project

# Install dependencies (using npm or pnpm)
npm install   # or: pnpm install

# Start local dev server
npm run dev   # or: pnpm dev

# Lint and format
npm run lint
npm run format
```
