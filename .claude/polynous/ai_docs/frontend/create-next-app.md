Don't miss the tips in the last section.

# create-next-app

The create-next-app CLI allows you to create a new Next.js application using the default template or an example from a public GitHub repository. It is the easiest way to get started with Next.js.
It may take 5 minutes or more.

## Basic usage:

```bash
# Always use npx, and specify the package manager via an option.
npx create-next-app@[version] [project-name] [options] --skip-install
cd /path/to/your-app-dir
# Install dependencies
npm install
pnpm install
yarn install
bun install
```

## Reference

The following options are available:

Options Description
-h or --help Show all available options
-v or --version Output the version number
--no-_ Negate default options. E.g. --no-eslint
--ts or --typescript Initialize as a TypeScript project (default)
--js or --javascript Initialize as a JavaScript project
--tailwind Initialize with Tailwind CSS config (default)
--eslint Initialize with ESLint config
--app Initialize as an App Router project
--api Initialize a project with only route handlers
--src-dir Initialize inside a src/ directory
--turbopack Enable Turbopack by default for development
--import-alias <alias-to-configure> Specify import alias to use (default "@/_")
--empty Initialize an empty project
--use-npm Explicitly tell the CLI to bootstrap the application using npm
--use-pnpm Explicitly tell the CLI to bootstrap the application using pnpm
--use-yarn Explicitly tell the CLI to bootstrap the application using Yarn
--use-bun Explicitly tell the CLI to bootstrap the application using Bun
-e or --example [name] [github-url] An example to bootstrap the app with
--example-path <path-to-example> Specify the path to the example separately
--reset-preferences Explicitly tell the CLI to reset any stored preferences
--skip-install Explicitly tell the CLI to skip installing packages
--yes Use previous preferences or defaults for all options

## Tips:

- Explicitly specify all options to avoid any prompts from the CLI.
- Check the manual of your package manager before executing the command if exists.
- Use --turbopack or --no-turbopack
- Use --yes to choose defaults
- use the --import-alias option explicitly, even if you choose the default.
- include the --skip-install option for stability, and install the packages once it completes.
