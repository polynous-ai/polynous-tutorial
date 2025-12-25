# ESLint Installation Guide

## ⚠️ Important: Don't Forget @eslint/js

When installing ESLint, **always remember to install `@eslint/js`** alongside it. This is a common oversight that leads to configuration errors.

### Why @eslint/js is Required

The `@eslint/js` package provides:

- Essential ESLint configuration presets
- Recommended rule configurations
- Base configurations for modern JavaScript

## Configuration Example

- For vite + react project,
  see .claude/polynous/resources/frontend/eslint.config.vite-react.js

- For next.js project,
  see /path/to/your-app-dir/eslint.config.mjs

## Checklist for ESLint Installation

- [ ] Install `eslint` package
- [ ] Install `@eslint/js` package (Don't forget this!)
- [ ] Add `"type": "module"` to package.json (for ES modules)
- [ ] Create or update `eslint.config.js`
- [ ] Test configuration with your package manager's ESLint command

## Additional Packages for Common Setups

### React Projects

- `eslint-plugin-react`
- `eslint-plugin-react-hooks`

### TypeScript Projects

- `@typescript-eslint/eslint-plugin`
- `@typescript-eslint/parser`

### Prettier Integration

- `eslint-config-prettier`

### Vue.js Projects

- `eslint-plugin-vue`

### Node.js Projects

- `eslint-plugin-node`

### Import/Export Linting

- `eslint-plugin-import`

## Installation Commands

### npm

```bash
npm install --save-dev eslint @eslint/js ...
npx eslint --version
```

### pnpm

```bash
pnpm add -D eslint @eslint/js ...
pnpm exec eslint --version
```

### yarn

```bash
yarn add -D eslint @eslint/js ...
yarn eslint --version
```

### bun

```bash
bun add -D eslint @eslint/js ...
bun run eslint --version
```

## Troubleshooting

### Module Type Warning

If you see a warning about module type, add this to your `package.json`:

```json
{
  "type": "module"
}
```

### Import Errors

Make sure you're using the correct import syntax in your config:

```javascript
import js from "@eslint/js"; // ✅ Correct
import "@eslint/js"; // ❌ Incorrect
```

### Running ESLint

Test your installation with any of these commands:

```bash
npx eslint --version
pnpm exec eslint --version
yarn eslint --version
bun run eslint --version
```

## Remember: The Golden Rule

**Always install `@eslint/js` when installing ESLint!**

This simple rule will save you from common configuration headaches and ensure your ESLint setup works correctly from the start.
