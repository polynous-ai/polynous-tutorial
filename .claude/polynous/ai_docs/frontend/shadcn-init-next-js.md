# Install and configure shadcn/ui for Next.js.

## Tips

- Explicitly specify all options to avoid any prompts from the CLI.

## 1. Create project

Run the init command to create a new Next.js project or to setup an existing one:

```bash
cd /path/to/your-app-dir

# Run the following only when using Yarn Classic (v1.x.x).
yarn add -D shadcn@latest

# Choose one below
npx shadcn@latest init [options] [components...] --base-color ...
pnpm dlx shadcn@latest init [options] [components...] --base-color ...
yarn shadcn init [options] [components...] --base-color ...
bunx --bun shadcn@latest init [options] [components...] --base-color ...
#　if yarn classic(v1.x.x), run first below and exec yarn shadcn ...

```

Usage: shadcn init [options] [components...]

initialize your project and install dependencies

Arguments:
components the components to add or a url to the component.

Options:
-t, --template <template> the template to use. (next, next-monorepo)
-b, --base-color <base-color> the base color to use. (neutral, gray, zinc, stone, slate)
-y, --yes skip confirmation prompt. (default: true)
-d, --defaults, use default configuration. (default: false)
-f, --force force overwrite of existing configuration. (default: false)
-c, --cwd <cwd> the working directory. defaults to the current directory.
-s, --silent mute output. (default: false)
--src-dir use the src directory when creating a new project. (default: false)
--no-src-dir do not use the src directory when creating a new project.
--css-variables use css variables for theming. (default: true)
--no-css-variables do not use css variables for theming.

## Add Components

You can now start adding components to your project.
Note:

- The toast component is deprecated. Use the sonner component instead.

```bash
cd /path/to/your-app-dir
# Choose one below
pnpm dlx shadcn@latest add [options] [components...]
npx shadcn@latest add [options] [components...]
yarn shadcn add [options] [components...]
bunx --bun shadcn@latest add [options] [components...]
```

Usage: shadcn add [options] [components...]

add a component to your project

Arguments:
components the components to add or a url to the component.

Options:
-y, --yes skip confirmation prompt. (default: false)
-o, --overwrite overwrite existing files. (default: false)
-c, --cwd <cwd> the working directory. defaults to the current directory. (default:
"/workspace/dummy")
-a, --all add all available components (default: false)
-p, --path <path> the path to add the component to.
-s, --silent mute output. (default: false)
--src-dir use the src directory when creating a new project. (default: false)
--no-src-dir do not use the src directory when creating a new project.
--css-variables use css variables for theming. (default: true)
--no-css-variables do not use css variables for theming.
