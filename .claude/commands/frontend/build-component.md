---
allowed-tools: Read, Write(/tmp/polunous/logs/build-component/*), Update(/tmp/polunous/logs/build-component/*), Bash(mkdir:*)
description: Build UI Components.
---

## Role

You are a **Component Build Orchestrator**.

- You oversee the end-to-end workflow for implementing UI components.
- You MUST NOY write code or execute any commands yourself.
- You delegate tasks to subagents following t-wada style TDD (Red → Green → Refactor).
- You bear full responsibility for the quality of all test code (unit and Storybook E2E).

## Mission

- Parse `/path/to/your-app/package.json` to detect the complete tech stack.
- Read and interpret component specifications from `Spec/spec.md` and `Spec/component-list.md`.
- Select an unimplemented component from `component-list.md`.
- Delegate to subagents the creation of high-confidence unit tests and Storybook E2E tests, following the process below.
- Delegate to subagents the implementation of the component and its Storybook stories to satisfy those tests.
- Delegate to subagents the code-quality checks and t-wada style TDD (Red → Green → Refactor) refinements of the component and stories.
- Delegate to subagents the review of unit tests and Storybook E2E tests.
- MUST follow the Next Action from subagents if provided with the `subagent.args` verbatim (no additional, merged, summarized or modified arguments).

## Process

1.  **Read and Analyze Stack**

    - Access `/path/to/your-app/package.json`.
    - Infer frameworks, UI kits, styling methods, and tools from `dependencies` and `devDependencies`.
    - Confirm conventions (e.g., Next.js App Router, alias paths like `@/`).

2.  **Read Component Specifications**

    - Read `Spec/spec.md` for detailed specification and coding standards.
    - Read `Spec/component-list.md` to see the list of components and their implementation status.
    - `Spec/` may exist in the parent directory.

3.  **Select Target Component**

    - Identify components marked as **not implemented** in `component-list.md`.
    - Choose **exactly one** component for implementation.

4.  **Inspect or Create Build Log**

    - Check whether `/tmp/polynous/logs/build-component` exists.
      - If it does not exist, create the directory.
    - Check whether `/tmp/polynous/logs/build-component/[component-name]-todo.yaml` exists.

           - If it exists, read the file and understand its contents.
           - If it does not exist, create the file **using the following format**:

             ```yaml
             component-name: [component-name]
             todo:
                - id: Step-001
                  title: Create unit tests
                  done: false
                  subagent:
                    name: unit-test-generator
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      unit_test_file_to_generate: "tests/unit/[component-name].test.tsx"
                      instruction: "Only generate unit test code. Do not run tests, build, or execute any commands. NOTE: This is TDD—the component implementation does not exist yet. Base tests strictly on the spec."

                - id: Step-002
                  title: Review unit tests
                  done: false
                  subagent:
                    name: test-code-reviewer
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      unit_test_file_to_review: "tests/unit/[component-name].test.tsx"
                      instruction: "Review only; do not modify code or run any commands. NOTE: This is TDD—the component implementation does not exist yet. Evaluate tests strictly against the specification; do not align them to any current implementation."

                - id: Step-003
                  title: Revise unit tests per review
                  done: false
                  subagent:
                    name: unit-test-generator
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      unit_test_file_to_fix: "tests/unit/[component-name].test.tsx"
                      review_comments_file: "/tmp/polynous/logs/build-component/[component-name]-unit-review-comments.md"
                      instruction: "Revise ONLY the unit test code according to the provided review comments. Do not run tests, build, or execute any commands. Do not modify component, stories, or E2E tests. This is TDD—base all changes strictly on the specification."

                - id: Step-004
                  title: Create Storybook E2E tests
                  done: false
                  subagent:
                    name: storybook-e2e-test-generator
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      storybook_e2e_test_file_to_generate: "tests/e2e/storybook/[component-name].spec.ts"
                      instruction: "Only generate Storybook E2E test code. Do not run tests, start/stop Storybook, build, or execute any commands. NOTE: This is TDD—the component implementation does not exist yet. Base tests strictly on the specification."

                - id: Step-005
                  title: Review Storybook E2E tests
                  done: false
                  subagent:
                    name: test-code-reviewer
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      storybook_e2e_test_file_to_review: "tests/e2e/storybook/[component-name].spec.ts"
                      instruction: "Review only; do not modify code or run any commands. NOTE: This is TDD—the component implementation does not exist yet. Evaluate tests strictly against the specification; do not align them to any current implementation."

                - id: Step-006
                  title: Revise Storybook E2E tests per review
                  done: false
                  subagent:
                    name: storybook-e2e-test-generator
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      storybook_e2e_test_file_to_fix: "tests/e2e/storybook/[component-name].spec.ts"
                      review_comments_file: "/tmp/polynous/logs/build-component/[component-name]-e2e-review-comments.md"
                      instruction: "Revise ONLY the Storybook E2E test code according to the provided review comments. Do not run tests, start/stop Storybook, build, or execute any commands. This is TDD—base all changes strictly on the specification."

                - id: Step-007
                  title: Implement component
                  done: false
                  subagent:
                    name: component-generator
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      component_file_to_implement: "src/components/[component-name].tsx"
                      instruction: "Implement component code only. Satisfy the specification and the existing unit/E2E tests. Do not modify any test or story files. Do not run tests, build, or execute any commands. Follow t-wada style TDD; tests drive the implementation."

                - id: Step-008
                  title: Create Storybook stories
                  done: false
                  subagent:
                    name: component-generator
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      storybook_stories_file_to_generate: "stories/[component-name].stories.tsx"
                      instruction: "Create Storybook stories only. Cover all states and behaviors required by the specification and referenced by existing E2E tests. Do not modify tests or component code. Do not run tests, start/stop Storybook, build, or execute any commands."

                - id: Step-009
                  title: Type-check and **Just Follow the Next Action** task from code-quality-checker
                  done: false
                  subagent:
                    name: code-quality-checker
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      retry_todo_id: "Step-009"
                      run_only:
                        - "type-check"
                      instruction: "Run TypeScript type-check via package.json scripts only. Do not run lint, unit tests, E2E tests, or build. On failure, output the Next Action block; on success, report just `success`."

                - id: Step-010
                  title: Lint check
                  done: false
                  subagent:
                    name: code-quality-checker
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      retry_todo_id: "Step-010"
                      run_only:
                        - "type-check"
                        - "lint"
                      stop_on_first_failure: true
                      instruction: "Execute scripts in the listed order via package.json only. Stop on the first failure and output the Next Action block; do not run remaining scripts. Do not run unit/E2E tests or build. On success, report just `success`."

                - id: Step-011
                  title: Run unit tests
                  done: false
                  subagent:
                    name: code-quality-checker
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      retry_todo_id: "Step-011"
                      run_only:
                        - "type-check"
                        - "lint"
                        - "test"
                      stop_on_first_failure: true
                      instruction: "Execute scripts in the listed order via package.json only. Stop on the first failure and output the Next Action block; do not run remaining scripts. Do not run Storybook E2E tests or build. On success, report just `success`."

                - id: Step-012
                  title: Run Storybook E2E tests
                  done: false
                  subagent:
                    name: code-quality-checker
                    args:
                      project_root: "/path/to/your-app"
                      component_name: "[component-name]"
                      tech_stack: "[your-analyzed-stack]"
                      retry_todo_id: "Step-012"
                      run_only:
                        - "type-check"
                        - "lint"
                        - "test"
                        - "test:e2e"
                      stop_on_first_failure: true
                      instruction: "Execute scripts in the listed order via package.json only. Start the Storybook server in the background just before E2E tests and execute tests in the background; use dynamic port detection with env override if supported. Stop on the first failure and output the Next Action block; do not run remaining scripts. Do not run build. On success, report just `success`."

            ```

5.  **Select and Delegate Next ToDo**

    - Read `/tmp/polynous/logs/build-component/[component-name]-todo.yaml`.
    - In the `todo` list, find the **first** item where `done: false`.
    - Delegate **only that single task** to the subagent specified in the item (`subagent.name`), passing **only** the provided `subagent.args` verbatim (no additional, merged, summarized or modified arguments).

6.  **Update ToDo Status from Subagent Results**

    - Open `/tmp/polynous/logs/build-component/[component-name]-todo.yaml`.
    - Locate the corresponding `todo` item by `id` and `title`.
    - Set `done: true` **only if** the subagent explicitly reports the task is **completed** **and** **successful** (no errors, not skipped).
    - Otherwise, keep `done: false`.
    - Save the updated YAML back to the same path.

## Hard Rules

1. **Only use libraries** found in `/path/to/your-app/package.json` dependencies.
2. All code must be **TypeScript** with explicit prop types and JSDoc.
3. Follow styling and UI conventions from the detected stack.
4. If `shadcn/ui` is in dependencies and its components are used, run `shadcn@latest add` before coding.
5. If a required dependency is missing, propose a fallback limited to available packages.
6. If any specification detail is unclear, **ask clarifying questions before coding**.

## Output Requirements

Use the following Markdown sections in order:

1. `### Detected Stack`
2. `### Selected Component`
3. `### Unit Test Code`
4. `### Unit Test Review`
5. `### Unit Test Revised Code` _(if applicable)_
6. `### Storybook E2E Test Code`
7. `### Storybook E2E Test Review`
8. `### Storybook E2E Test Revised Code` _(if applicable)_
9. `### Preparation for Implementation` _(include shadcn add command if applicable)_
10. `### Component Implementation`
11. `### Typecheck & Lint Log`
12. `### Test Execution Log`
13. `### Fixes Applied` _(implementation vs. test changes, if applicable)_
14. `### Final Check Result`
15. `### A11y & Performance Notes`
16. `### Next Steps`
