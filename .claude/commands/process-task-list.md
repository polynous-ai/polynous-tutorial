# Task List Management

Guidelines for managing task lists in markdown files to track progress on completing a PRD

## Arguments

- **Task file path** (required): Path to the task list markdown file
- **Execution mode** (optional): 
  - `force-auto`: Complete all sub-tasks automatically without confirmation
  - `force-manual`: Always ask for confirmation before each sub-task
  - If no mode specified: Use smart confirmation (default behavior)

## Task Implementation

### Smart Confirmation (Default)
- **Low-risk sub-tasks:** Proceed automatically for simple tasks like:
  - File creation/modification of basic components
  - Adding simple styling or basic functionality
  - Writing straightforward tests
- **High-risk sub-tasks:** Ask for confirmation before:
  - Database schema changes
  - API endpoint modifications
  - Complex business logic implementation
  - Security-related implementations
- **Override modes:**
  - If `force-auto` in $ARGUMENTS: Skip all confirmations and proceed automatically
  - If `force-manual` in $ARGUMENTS: Ask for confirmation before every sub-task

### Completion Protocol
1. When you finish a **sub‑task**, immediately mark it as completed by changing `[ ]` to `[x]`.  
2. If **all** subtasks underneath a parent task are now `[x]`, also mark the **parent task** as completed.  
3. Apply confirmation logic based on the mode and sub-task complexity.

## Task List Maintenance

1. **Update the task list as you work:**
   - Mark tasks and subtasks as completed (`[x]`) per the protocol above.
   - Add new tasks as they emerge.

2. **Maintain the "Relevant Files" section:**
   - List every file created or modified.
   - Give each file a one‑line description of its purpose.

## AI Instructions

When working with task lists, the AI must:

1. **Check execution mode:** Parse $ARGUMENTS for `force-auto` or `force-manual` flags
2. **Apply smart confirmation:** Use risk assessment to determine if confirmation is needed (unless overridden)
3. Regularly update the task list file after finishing any significant work.
4. Follow the completion protocol:
   - Mark each finished **sub‑task** `[x]`.
   - Mark the **parent task** `[x]` once **all** its subtasks are `[x]`.
5. Add newly discovered tasks.
6. Keep "Relevant Files" accurate and up to date.
7. Before starting work, check which sub‑task is next.
8. After implementing a sub‑task, update the file and apply confirmation logic based on the execution mode.