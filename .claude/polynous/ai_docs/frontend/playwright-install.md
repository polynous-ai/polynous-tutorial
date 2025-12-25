# Playwright Setup Guide for Next.js / Vite+React Projects

## Note

- Installing browser binaries can take several minutes(typically 2–5 minutes, depending on your network)
- Ensure you set a sufficient timeout(ex. 300s) for the “Install Browser Binaries” step.

## 1. npm

1. **Install Playwright Test Runner**

   ```bash
   npm install --save-dev @playwright/test
   ```

2. **Install Browser Binaries**

   ```bash
   npx playwright install
   sudo npx playwright install-deps
   ```

---

## 2. pnpm

1. **Install Playwright Test Runner**

   ```bash
   pnpm add --save-dev @playwright/test
   ```

2. **Install Browser Binaries**

   ```bash
   pnpm exec playwright install
   sudo npx playwright install-deps
   ```

---

## 3. yarn

1. **Install Playwright Test Runner**

   ```bash
   yarn add --dev @playwright/test
   ```

2. **Install Browser Binaries**

   ```bash
   yarn playwright install
   sudo npx playwright install-deps
   ```

---

## 4. bun

1. **Install Playwright Test Runner**

   ```bash
   bun add --dev @playwright/test
   ```

2. **Install Browser Binaries**

   ```bash
   bun x playwright install
   sudo npx playwright install-deps
   ```
