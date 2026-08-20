# 🌿 Git & GitHub: Version Control Cheatsheet & Workflow

---

## 1. Essential Daily Commands

```bash
# Initialize a new Git repository
git init

# Check the current status of changed, staged, and untracked files
git status

# Stage specific files (or all files)
git add index.html
git add .

# Create a permanent commit with a descriptive message (Conventional Commits)
git commit -m "feat: implement responsive pricing table"

# View commit history
git log --oneline --graph --decorate
```

---

## 2. Branching & Team Collaboration

```bash
# Create and switch to a new feature branch
git switch -c feat/user-authentication
# (Old syntax: git checkout -b feat/user-authentication)

# Switch back to main branch
git switch main

# Pull latest changes from remote GitHub repository
git pull origin main

# Push your feature branch to GitHub
git push -u origin feat/user-authentication
```

---

## 3. Resolving Merge Conflicts

When two branches modify the same lines of code, Git pauses and marks the conflict:

```text
<<<<<<< HEAD (Your current branch)
const API_URL = "https://api.staging.dev";
=======
const API_URL = "https://api.production.com";
>>>>>>> feat/api-update (Incoming branch)
```

**Resolution Steps:**
1. Open the file in your editor (VS Code highlights choices: *Accept Current*, *Accept Incoming*, or *Accept Both*).
2. Edit the code to the intended merged state and delete the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
3. Stage and commit:
   ```bash
   git add .
   git commit -m "fix: resolve API_URL merge conflict"
   ```

---

## 4. What Belongs in `.gitignore`?

Never commit secrets, dependencies, or build artifacts:
```gitignore
# Dependencies
node_modules/
.pnp
.pnp.js

# Production build output
dist/
build/

# Environment variables & secrets
.env
.env.local
.env.production

# OS generated files
.DS_Store
Thumbs.db
```
