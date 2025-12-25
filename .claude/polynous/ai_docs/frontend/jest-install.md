# Jest Installation and Configuration

## Overview

Jest setup for React projects (Next.js and Vite) with TypeScript, React Testing Library, and proper configuration.

## Key Dependencies

- **jest**: Main testing framework
- **@testing-library/react**: React component testing utilities
- **@testing-library/jest-dom**: Custom Jest matchers for DOM testing
- **@types/jest**: TypeScript definitions for Jest
- **jest-environment-jsdom**: DOM environment for Jest (required for React testing)
- **ts-jest**: TypeScript preprocessor for Jest (required for all TS projects)

## Installation

```bash
# Install Jest and related testing dependencies
npm install --save-dev jest ...
yarn add --dev jest ...
pnpm add --save-dev jest ...
bun add --dev jest ...
```

## Configuration Files

Below are the configuration and setup files for each project type:

### For Next.js projects

- .claude/polynous/resources/jest/next/jest.config.js
- .claude/polynous/resources/jest/next/jest.setup.js

### For Vite + React projects

- .claude/polynous/resources/jest/vite/jest.config.js
- .claude/polynous/resources/jest/vite/jest.setup.js

## Package.json Scripts

```json
{
  "scripts": {
    "test": "jest"
  }
}
```

## Important Notes

1. **jest-environment-jsdom** is required separately since Jest 28+
2. Use Next.js Jest configuration helper for proper setup
3. Setup file imports jest-dom matchers for enhanced assertions
4. Test files should be placed in `tests/` directory or use `__tests__` folders
5. Supports both `.test.` and `.spec.` file naming conventions

## Directory Structure

```
project/
├── tests/
│   └── unit/
│       ├── component.test.tsx
│       └── utils.test.ts
├── jest.config.js
├── jest.setup.js
└── package.json
```

## Troubleshooting

- If "jest-environment-jsdom cannot be found" error occurs, ensure `jest-environment-jsdom` is installed
- For TypeScript projects, ensure `@types/jest` is installed
