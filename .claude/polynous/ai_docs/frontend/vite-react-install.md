# Vite + React + TypeScript Installation Guide

This guide explains how to scaffold a new Vite project using React and TypeScript template.

## Steps

1. Run the following command to create a new Vite project:

   - **pnpm**:

     ```bash
     pnpm create vite [app-name] --template react-ts
     ```

   - **npm**:

     ```bash
     npm create vite@latest [app-name] -- --template react-ts
     ```

   - **yarn**:

     ```bash
     yarn create vite [app-name] --template react-ts
     ```

   - **bun**:

     ```bash
     bun create vite [app-name] --template react-ts
     ```

2. Navigate into the project directory:

   ```bash
   cd [app-name]
   ```

3. Install project dependencies:

   - **pnpm**:

     ```bash
     # see ai_docs/frontend/pnpm.md
     pnpm install
     ```

   - **npm**:

     ```bash
     npm install
     ```

   - **yarn**:

     ```bash
     yarn
     ```

   - **bun**:

     ```bash
     bun install
     ```

4. Start the development server:

   - **pnpm**:

     ```bash
     pnpm run dev
     ```

   - **npm**:

     ```bash
     npm run dev
     ```

   - **yarn**:

     ```bash
     yarn dev
     ```

   - **bun**:

     ```bash
     bun run dev
     ```

5. Open your browser and go to `http://localhost:5173` to view your new application.

---

You now have a Vite-powered React project with TypeScript support ready for development!
