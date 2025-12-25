### Before installing packages with pnpm, copy the following files to the root directory of your app

- `.claude/polynous/resources/frontend/pnpm/.npmrc`
- `.claude/polynous/resources/frontend/pnpm/pnpm-workspace.yaml`

### When running create-next-app with pnpm, follow these steps

1. Execute with the `--skip-install` option
2. Copy the `.npmrc` and `pnpm-workspace.yaml` files to your project root
3. Run `pnpm install`

### Notes for using the CLI tool

- Specify all options to suppress any prompts
