# Unit Test — Behavior-first Guide (Runner-agnostic, Role-first with a narrow exception)

**Goal**: Validate component behavior through roles and DOM presence. Focus on interaction and state transitions, not a11y internals or styling.

---

## Principles

- **Role-first selection**: Prefer `getByRole(...)` / `queryByRole(...)` for discovery.
  - Use the `name` option **only** for fixed UI copy that is specified in the component contract (e.g., a labeled button).
- **Narrow exception for variable text**: For **user-generated / variable content visibility only**, you MAY use text queries.
  - Scope first by role, then query text inside that scope: `within(containerByRole).getByText(...)`.
  - `screen.getByText(...)` is **disallowed** (prevents global, brittle matches).
- **Interaction-driven testing**: Use `await user.click(...)`, `await user.keyboard(...)`; avoid `fireEvent` unless no user-level API exists.
- **Minimal contracts**: Assert DOM presence/absence and documented public attributes only. Do not rely on ARIA attributes or dynamic IDs.
- **Spec over implementation**: Only assert `data-*` or public attributes explicitly defined by the component API.
- **JSDOM-aware**: Do not assert computed styles or layout. Visuals/responsiveness belong in E2E.

---

## Test Design (AAA)

- **Arrange**: Render with explicit initial state/props.
- **Act**: Drive interactions with `userEvent` (click/keyboard).
- **Assert**: Presence/absence via role queries; optional public attributes; public callbacks invoked.

---

## Representative Scenarios (what to assert)

1. **Discoverability** — target elements are uniquely retrievable via `getByRole`.
2. **Initial state** — collapsed/hidden regions are not in the DOM (or carry `hidden` if part of the spec).
3. **Click interaction** — toggles DOM presence and updates documented state attributes (e.g., `data-state="open|closed"`).
4. **Keyboard interaction** — only keys explicitly supported by the component are tested.
5. **Visibility** — elements appear/disappear per contract; do not assert classes or computed styles.
6. **Error/Status controls** — when defined, controls appear and callbacks are invoked; do not assert `role="alert"`/`aria-live`.
7. **Links** — assert `href` only; do not require accessible names for unit tests.
8. **Contract attributes (optional)** — assert only if documented as public.

---

## Out of Scope for Unit Tests (NEVER include)

- ARIA attributes, accessible names/description, or live-region semantics.
- Layout/overflow/wrapping/responsiveness; any computed styles.
- Theme/styling assertions (classes, paddings, shadows).
- Browser defaults (focus order, native toggles) unless overridden by the component.
- Exact text for **non-contract** copy (status/loading messages).
- DOM snapshots or dynamic-ID checks.

---

## Do / Don’t

- ✅ `getByRole("button")` (add `{ name }` for fixed labels)  
  ❌ `getByTestId`, raw `querySelector`

- ✅ `await user.click` / `await user.keyboard`  
  ❌ `fireEvent` + timers for user flows

- ✅ Assert presence/absence via role  
  ❌ Assert `aria-*` or accessible names

- ✅ Assert documented `data-*` attributes  
  ❌ Assert implementation-only/undocumented attributes

- ✅ For links, assert `href`  
  ❌ Assert accessible name equals URL

- ✅ **Exception**: `within(containerByRole).getByText(variableText)` for user-generated content visibility  
  ❌ `screen.getByText(...)` (disallowed)

---

## Checklist

- [ ] Elements are discoverable via role (fixed labels use `{ name }`).
- [ ] Correct initial visibility (collapsed regions absent or `hidden` as specified).
- [ ] Click interactions toggle DOM presence and public state attributes.
- [ ] Keyboard interactions cover only documented keys.
- [ ] Error/retry controls render and invoke callbacks when applicable.
- [ ] Links expose correct `href`.
- [ ] Optional callbacks are safe to omit (no crashes).
- [ ] **No** ARIA/accessible-name assertions.
- [ ] **No** CSS/class/computed-style assertions.
- [ ] **No** DOM snapshots or dynamic-ID assertions.
- [ ] **No** `getByTestId` / raw selectors.
- [ ] **No** global `screen.getByText(...)`; any text queries are scoped via `within(roleContainer)` and apply **only** to variable content.

---

## Example

```typescript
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

// tests/unit/components/Disclosure.test.tsx
// Behavior-first (runner-agnostic) exemplar for the Guide:
// - DO: query by role, drive interactions with userEvent, assert DOM presence/absence & public callbacks
// - DO: for variable (user-generated) text, scope by role then use within(...).getByText (narrow exception)
// - DON'T: assert ARIA attributes/names, styles/computed layout, dynamic IDs, or browser defaults

import * as React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent, { UserEvent } from "@testing-library/user-event";
import { Disclosure } from "@/components/Disclosure";

describe("Disclosure (behavior-first, role-first)", () => {
  test("1) Retrieval: discover the toggle via role (fixed label uses {name})", () => {
    render(
      <Disclosure summary="Details">
        <p>Content</p>
      </Disclosure>
    );

    const btn: HTMLButtonElement = screen.getByRole("button", {
      name: /details/i,
    });
    expect(btn).toBeInTheDocument();
  });

  test("2) Initial state: closed => region not present via role", () => {
    render(
      <Disclosure summary="Details">
        <p>Content</p>
      </Disclosure>
    );

    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  test("3) Click toggles: presence/absence by role (no ARIA assertions)", async () => {
    const user: UserEvent = userEvent.setup();
    render(
      <Disclosure summary="Details">
        <p>Content</p>
      </Disclosure>
    );

    const btn: HTMLButtonElement = screen.getByRole("button", {
      name: /details/i,
    });

    // before: region absent
    expect(screen.queryByRole("region")).not.toBeInTheDocument();

    // open
    await user.click(btn);
    expect(screen.getByRole("region")).toBeInTheDocument();

    // close
    await user.click(btn);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  test("4) Interaction API: use userEvent (no fireEvent/timeouts)", async () => {
    const user: UserEvent = userEvent.setup();
    render(
      <Disclosure summary="Details">
        <p>Content</p>
      </Disclosure>
    );

    await user.click(screen.getByRole("button", { name: /details/i }));
    expect(screen.getByRole("region")).toBeInTheDocument();
  });

  test("5) Variable text visibility (exception): scope by role, then within(...).getByText", async () => {
    const user: UserEvent = userEvent.setup();
    const variable: string = "User content: hello 🌟";

    render(
      <Disclosure summary="Details">
        <p>{variable}</p>
      </Disclosure>
    );

    expect(screen.queryByRole("region")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /details/i }));

    // Narrow exception: variable user content → scope by role, then within(...).getByText
    const region: HTMLElement = screen.getByRole("region");
    expect(within(region).getByText(variable)).toBeInTheDocument();
  });

  test("6) Default open: region present; no DOM snapshots/ARIA checks", () => {
    render(
      <Disclosure summary="Details" defaultOpen>
        <p>Content</p>
      </Disclosure>
    );

    expect(
      screen.getByRole("button", { name: /details/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("region")).toBeInTheDocument();
  });

  test("7) Content robustness: link exposes correct href (role-only)", () => {
    render(
      <Disclosure summary="Details" defaultOpen>
        <p>
          Visit{" "}
          <a href="https://example.com/docs/deep/path">
            https://example.com/docs/deep/path
          </a>
        </p>
      </Disclosure>
    );

    const region = screen.getByRole("region");
    const link: HTMLAnchorElement = within(region).getByRole("link");

    expect(link).toHaveAttribute("href", "https://example.com/docs/deep/path");
  });

  test("8) Hidden handling: link absent when closed, present when opened", async () => {
    const user: UserEvent = userEvent.setup();
    render(
      <Disclosure summary="Details">
        <p>
          <a href="https://example.com">https://example.com</a>
        </p>
      </Disclosure>
    );

    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /details/i }));
    const link: HTMLAnchorElement = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://example.com");
  });

  test("9) Custom id: behavior only — region appears after click (no ID/ARIA integrity checks)", async () => {
    const user: UserEvent = userEvent.setup();
    render(
      <Disclosure id="profile" summary="Account">
        <p>Settings</p>
      </Disclosure>
    );

    await user.click(screen.getByRole("button", { name: /account/i }));

    expect(screen.getByRole("region")).toBeInTheDocument();
  });
});
```
