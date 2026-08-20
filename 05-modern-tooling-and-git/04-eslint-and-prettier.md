# 🧹 ESLint & Prettier: Code Quality & Formatting Automation

---

## 1. The Division of Labor

```text
┌────────────────────────────────────────────────────────┐
│                   Code Quality Tooling                 │
├───────────────────────────┬────────────────────────────┤
│     ESLint (Linter)       │    Prettier (Formatter)    │
│  "Code Correctness"       │   "Visual Aesthetics"      │
├───────────────────────────┼────────────────────────────┤
│ • Unused variables        │ • Line width & wrapping    │
│ • Undefined references    │ • Semicolons & quotes      │
│ • Unhandled Promises      │ • Trailing commas          │
│ • Security vulnerabilities│ • Tab & indent spacing     │
└───────────────────────────┴────────────────────────────┘
```

---

## 2. Setting Up Prettier (`.prettierrc`)

```json
{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 80
}
```

---

## 3. Modern ESLint Configuration (`eslint.config.js`)

```javascript
import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

export default [
  js.configs.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tsParser,
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
];
```

---

## 4. Automatic Formatting in VS Code (`.vscode/settings.json`)

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```
