# 📦 Package Managers: NPM, PNPM & Semantic Versioning

---

## 1. NPM vs. PNPM: Key Differences

| Feature | NPM | PNPM (Performant NPM) |
| :--- | :--- | :--- |
| **Storage Architecture** | Flat `node_modules` per project | Global Content-Addressable Store + Hard Links |
| **Disk Space Efficiency** | Duplicates libraries across projects | Saves gigabytes of disk space |
| **Installation Speed** | Moderate | 2x - 3x faster than NPM |
| **Ghost Dependencies** | Possible (flat hoisting) | Prevented (strict non-flat structure) |

---

## 2. Command Equivalents

| Action | NPM Command | PNPM Command |
| :--- | :--- | :--- |
| Initialize project | `npm init -y` | `pnpm init` |
| Install all dependencies | `npm install` | `pnpm install` |
| Add a production package | `npm install axios` | `pnpm add axios` |
| Add a development package | `npm install -D typescript` | `pnpm add -D typescript` |
| Run a package script | `npm run dev` | `pnpm dev` |
| Execute one-off CLI tool | `npx tsx main.ts` | `pnpm dlx tsx main.ts` |

---

## 3. Understanding `package.json` & SemVer

```json
{
  "name": "my-web-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.7.2"
  },
  "devDependencies": {
    "typescript": "^5.7.0",
    "vite": "^6.0.0"
  }
}
```

### Semantic Versioning Rules (`MAJOR.MINOR.PATCH`):
* `1.0.0`
  * **MAJOR** (`1`): Breaking API changes.
  * **MINOR** (`0`): Backward-compatible new features.
  * **PATCH** (`0`): Backward-compatible bug fixes.
* **Caret (`^1.7.2`)**: Automatically accepts minor and patch updates (`< 2.0.0`).
* **Tilde (`~1.7.2`)**: Automatically accepts only patch updates (`< 1.8.0`).
* **Exact (`1.7.2`)**: Strictly locks to that exact version.
