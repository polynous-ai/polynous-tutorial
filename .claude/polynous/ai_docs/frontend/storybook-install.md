We recommend `create-storybook` for new projects. The init command will remain available for backwards compatibility. Use the Storybook CLI to install it in a single command—run this inside your project’s root directory **with `nohup`**:

1. **Start Storybook installation in the background**

   ```bash
   npm create storybook@latest &
   yarn create storybook &
   pnpm create storybook@latest &
   bun create storybook@latest &
   ```

2. **Wait for the installer to finish**

   ```bash
   sleep 30
   ```

3. **Verify successful installation**

   Find a message in the log file like: "Storybook was successfully installed!"

4. **Stop the running Storybook process**

   Find a message in the log file like: "Running Storybook"
   to check that Storybook has started
