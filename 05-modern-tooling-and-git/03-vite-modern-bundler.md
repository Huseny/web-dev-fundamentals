# ⚡ Vite: The Next Generation Frontend Tooling

---

## 1. Why Vite Replaced Older Bundlers (Webpack, Create-React-App)

* **Instant Server Start**: In development, Vite doesn't bundle your whole application before starting. It serves your source code over native **browser ES Modules (ESM)** on-demand.
* **Lightning-Fast HMR (Hot Module Replacement)**: When you edit a file, only that exact module is swapped instantly in milliseconds without reloading the full page state.
* **Optimized Production Builds**: Uses Rollup under the hood with automatic code-splitting, tree-shaking, and CSS minification.

---

## 2. Vite Project File Structure

```text
my-vite-app/
├── index.html          # Entry point (Vite treats index.html as source code!)
├── package.json
├── tsconfig.json
├── vite.config.ts      # Vite configuration file
└── src/
    ├── main.ts         # Application TypeScript entry script
    └── style.css
```

---

## 3. Minimal `vite.config.ts`

```typescript
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 3000,
    open: true, // Automatically open browser on start
  },
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
```
