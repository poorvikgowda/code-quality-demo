# Code Quality Demo 🛠️
> DevOps mini project: ESLint + Prettier + Husky working together

## What this project does
Every time you run `git commit`, Husky automatically:
1. Runs **Prettier** → auto-formats your staged files
2. Runs **ESLint** → catches bugs and enforces code style
3. Validates your **commit message** (Conventional Commits format)

If any check fails → commit is blocked until you fix it.

---

## Setup (fresh clone)

```bash
npm install       # installs all tools + sets up Husky automatically
git init          # if not already a git repo
```

---

## Commands

| Command | What it does |
|---|---|
| `npm run lint` | Check all files with ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run format` | Format all files with Prettier |
| `npm run format:check` | Check formatting without changing files |
| `npm run check` | Run lint + format:check together |
| `npm start` | Run src/index.js |

---

## Commit message format (enforced by Husky)

```
type(scope): description
```

```bash
✅  feat: add email validator
✅  fix(math): correct subtract logic
✅  chore: update prettier config
❌  "fixed stuff"        ← blocked
❌  "WIP update"         ← blocked
```

**Valid types:** `feat` `fix` `docs` `style` `refactor` `test` `chore` `ci` `perf` `build` `revert`

---

## How the 3 tools divide work

| Tool | Job | When |
|---|---|---|
| **ESLint** | Catches bugs + bad patterns | On every commit (pre-commit hook) |
| **Prettier** | Fixes formatting | On every commit (pre-commit hook) |
| **Husky** | Runs the hooks on git events | Intercepts `git commit` |

---

## Project structure

```
code-quality-demo/
├── src/
│   ├── index.js       ← entry point
│   ├── greet.js       ← greeting functions
│   ├── math.js        ← math utilities
│   └── validator.js   ← input validation
├── .husky/
│   ├── pre-commit     ← runs lint-staged on commit
│   └── commit-msg     ← validates commit message format
├── .github/
│   └── workflows/
│       └── code-quality.yml  ← GitHub Actions CI
├── eslint.config.js   ← ESLint rules
├── .prettierrc        ← Prettier formatting rules
└── package.json       ← scripts + lint-staged config
```
