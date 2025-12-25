# Storybook — Minimal Behavior-first Guide for Stories

## Required

- `meta.tags` **must** include `["autodocs"]`.
- Provide **exactly** the stories defined in `Spec/[component-name].md`, and set each story’s `name` to match the spec.
- Use **args/argTypes**; don’t expose `children` control if it adds noise.
- Apply best practices:
  - Follow:
    ```
    .claude/polynous/ai_docs/frontend/storybook/storybook-guide.md
    ```
  - Verify that all checklist items in the referenced documents are satisfied.

## Do / Don’t

- ✅ Scenario-focused states (closed/open, long content, multi-instance)  
  ❌ Rely on CSS classes/theme tokens or internal ID shapes
- ✅ Curated, realistic `children` to reveal a11y & layout interactions  
  ❌ Code assertions, snapshots, or browser-default behaviors in stories
- ✅ Args-driven exploration (Controls/Docs)  
  ❌ Bespoke logic duplicating component behavior
- ✅ **Set each story `name` to the value specified in `Spec/[component-name].md`**  
  ❌ Allow auto-generated names to diverge from the spec

## Review Checklist

- [ ] `tags: ["autodocs"]`
- [ ] **Every story has `name` equal to the spec-defined name from `Spec/[component-name].md`**
- [ ] `Default` collapsed / `DefaultOpen` expanded
- [ ] `LongContent` shows long word + link
- [ ] `MultipleInstances` independent; labels/regions sensible
- [ ] No reliance on internal IDs/CSS classes to understand behavior

## Minimal Template (Next.js + Vite, with spec-aligned names)

```ts
// components/Disclosure.tsx
"use client";
import React, { useId, useState } from "react";

export type DisclosureProps = {
  summary: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  id?: string; // Optional ID prefix when multiple instances exist on the same page
  className?: string;
};

export const Disclosure: React.FC<DisclosureProps> = ({
  summary,
  children,
  defaultOpen = false,
  id,
  className,
}) => {
  const uid: string = useId();
  const baseId: string = id ?? uid;
  const buttonId: string = `${baseId}-button`;
  const panelId: string = `${baseId}-panel`;

  const [open, setOpen] = useState<boolean>(defaultOpen);

  const onToggle = (): void => {
    setOpen((prev: boolean) => !prev);
  };

  return (
    <div className={className}>
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="inline-flex items-center gap-2 rounded-2xl px-3 py-2"
      >
        {summary}
        <span aria-hidden="true">{open ? "▲" : "▼"}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="mt-2"
      >
        {children}
      </div>
    </div>
  );
};

// stories/Disclosure.stories.tsx
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Disclosure } from "@/components/Disclosure";

const meta: Meta<typeof Disclosure> = {
  title: "ui/Disclosure",
  component: Disclosure,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    summary: {
      control: "text",
      description: "The text shown on the toggle button",
    },
    defaultOpen: {
      control: "boolean",
      description: "Whether the disclosure is open by default",
    },
    id: {
      control: "text",
      description: "Optional ID prefix for the disclosure elements",
    },
    className: {
      control: "text",
      description: "Additional CSS classes for the container",
    },
    children: {
      control: "text",
      description: "Content shown when disclosure is expanded",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultClosed: Story = {
  args: {
    summary: "Details",
    defaultOpen: false,
    children: <p>Content</p>,
  },
};

export const DefaultOpen: Story = {
  args: {
    summary: "Details",
    defaultOpen: true,
    children: <p>Content</p>,
  },
};

export const WithLink: Story = {
  args: {
    summary: "Details",
    defaultOpen: true,
    children: (
      <p>
        Find more information at{" "}
        <a href="https://example.com" className="text-blue-600 underline">
          https://example.com
        </a>
      </p>
    ),
  },
};
```
