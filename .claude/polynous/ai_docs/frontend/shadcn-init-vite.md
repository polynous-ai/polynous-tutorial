# Install and configure shadcn/ui for Vite.

## Move to your app-dir

```bash
cd /path/to/your-app-dir
```

## Add Tailwind CSS

```bash
pnpm add tailwindcss @tailwindcss/vite
npm install tailwindcss @tailwindcss/vite
yarn add tailwindcss @tailwindcss/vite
bun add tailwindcss @tailwindcss/vite
```

## Replace everything in src/index.css with the following:

```css
@import "tailwindcss";
```

## Edit tsconfig.json file

The current version of Vite splits TypeScript configuration into three files, two of which need to be edited. Add the baseUrl and paths properties to the compilerOptions section of the tsconfig.json and tsconfig.app.json files:

```json
{
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.node.json"
    }
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## Edit tsconfig.app.json file

Add the following code to the tsconfig.app.json file to resolve paths, for your IDE:

```json
{
  "compilerOptions": {
    // ...
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
    // ...
  }
}
```

## Update vite.config.ts

Add the following code to the vite.config.ts so your app can resolve paths without error:

```bash
pnpm add -D @types/node
npm install -D @types/node
yarn add -D @types/node
bun add -D @types/node
```

```ts
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

## Run the CLI

Run the shadcn init command to setup your project:

```bash
pnpm dlx shadcn@latest init [options] --base-color ...
npx shadcn@latest init [options] --base-color ...
yarn shadcn@latest init [options] --base-color ...
bunx --bun shadcn@latest init [options] --base-color ...
```

Usage: shadcn init [options] [components...]

initialize your project and install dependencies

Arguments:
components the components to add or a url to the component.

Options:
-t, --template `<template>` the template to use. (next, next-monorepo)
-b, --base-color `<base-color>` the base color to use. (neutral, gray, zinc, stone, slate)
-y, --yes skip confirmation prompt. (default: true)
-d, --defaults, use default configuration. (default: false)
-f, --force force overwrite of existing configuration. (default: false)
-c, --cwd `<cwd>` the working directory. defaults to the current directory.
-s, --silent mute output. (default: false)
--src-dir use the src directory when creating a new project. (default: false)
--no-src-dir do not use the src directory when creating a new project.
--css-variables use css variables for theming. (default: true)
--no-css-variables do not use css variables for theming.

## Add Components

You can now start adding components to your project.

```bash
pnpm dlx shadcn@latest add [options] [components...]
npx shadcn@latest add [options] [components...]
yarn shadcn@latest add [options] [components...]
bunx --bun shadcn@latest add [options] [components...]
```

Usage: shadcn add [options] [components...]

add a component to your project

Arguments:
components the components to add or a url to the component.

Options:
-y, --yes skip confirmation prompt. (default: false)
-o, --overwrite overwrite existing files. (default: false)
-c, --cwd `<cwd>` the working directory. defaults to the current directory. (default:
"/workspace/dummy")
-a, --all add all available components (default: false)
-p, --path `<path>` the path to add the component to.
-s, --silent mute output. (default: false)
--src-dir use the src directory when creating a new project. (default: false)
--no-src-dir do not use the src directory when creating a new project.
--css-variables use css variables for theming. (default: true)
--no-css-variables do not use css variables for theming.

**_Note_**:

- The toast component is deprecated. Use the sonner component instead.
- Shadcn/ui will set up tailwind css.
