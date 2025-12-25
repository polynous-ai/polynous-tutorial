# E2E — Behavior-first Guide (Role-only, Storybook + Playwright)

**Goal**  
Validate each Storybook story by **observable behavior via roles and DOM presence**. Do not assert accessibility internals (accessible names/descriptions, ARIA values, live regions). Keep visual requirements (overflow/responsive/alignment) in the E2E layer without relying on CSS classes.

---

## Principles

- **Query by Role (inside the iframe)**  
  Use `page.frameLocator('iframe').getByRole(role)` as the primary selector.

  - Use `{ name }` **only** when the text is an explicit, fixed contract in the spec.
  - Do **not** depend on classes, test IDs, or arbitrary selectors for primary assertions.

- **Behavior over a11y internals**  
  Assert DOM presence/absence and documented public attributes only (e.g., `data-state`, `data-variant` if explicitly public).  
  Do **not** assert `aria-*`, accessible name/description, or referential integrity like `aria-controls`↔`aria-labelledby`.

- **Story loading**  
  Wait for `domcontentloaded` and for the **target element to be visible** inside the story iframe. Avoid `waitUntil: 'load'` and arbitrary timeouts.

- **Interactions**  
  Use real interactions (`locator.click()`, `keyboard.press()`), limited to keys **explicitly supported** by the component spec.  
  Don’t assume browser-default key behavior or focus persistence.

- **JSDOM/Visual awareness in E2E**  
  Visual checks belong here, but avoid class names. Prefer semantic hooks (nearest flex parent) or geometry with a small epsilon (ε) when strictly necessary.

- **Operational discipline**

  - One Storybook health check in `beforeAll`; reuse context.
  - Fix CI test profile: viewport, font fallback, and `prefers-reduced-motion`.

- **A11y tooling**  
  No axe runs or a11y assertions in this policy. (Can be reintroduced in a future “a11y-on” mode.)

---

## Test Design (AAA)

- **Arrange**  
  Navigate to the story by fixed `id`. Use `frameLocator` to scope to the story iframe. Wait until the main target element is visible.

- **Act**  
  Perform real clicks/typing/keyboard input. If keyboard is part of the spec, focus the intended element first, then press the documented keys.

- **Assert**  
  Check **presence/absence via role queries**, public contract attributes (if any), emitted callbacks/signals, and story-level visual expectations that don’t rely on classes (geometry with ε if required).

---

## Representative Scenarios (what to assert)

1. **Discoverability**  
   The primary control is uniquely retrievable by `getByRole`.

2. **Initial State**  
   If collapsed/hidden by default, the controlled region is **absent** (or `hidden`, per the component spec).

3. **Click Interaction**  
   Clicking the control **toggles** the region’s presence/absence and updates any **public** attributes (e.g., `data-state="open|closed"`).

4. **Keyboard Interaction (when specified)**  
   Only the keys defined in the spec are tested. Assert the resulting DOM change (e.g., region appears). Do not assert focus persistence or default key behavior.

5. **Error/Retry**  
   When an error is simulated, a **retry control** (role=button or link) appears; clicking it triggers the expected handler/effect.

6. **Content Robustness**  
   Links have correct `href`. Don’t assert accessible names or focusability.

7. **Visual (kept in E2E, but class-agnostic)**

   - Alignment/positioning: prefer semantic container cues (e.g., nearest flex parent).
   - If geometry is necessary, allow **ε tolerance** (e.g., 4px).
   - Avoid asserting color/theme classes.

8. **Resilience**  
   Under slow conditions, interactions still produce expected **signals/dom changes**. Avoid hard timing thresholds.

---

## Do / Don’t

- ✅ `frameLocator('iframe').getByRole('button')`  
  ❌ Primary reliance on `getByTestId`, class names, or `querySelector` strings

- ✅ `await locator.click()` / `await page.keyboard.press('Enter')` (only if spec’d)  
  ❌ `fireEvent`-style utilities or arbitrary `setTimeout`

- ✅ Assert DOM presence/absence of regions via role queries  
  ❌ Assert `aria-expanded`, accessible names/descriptions, or live-region presence

- ✅ Check public `data-*` attributes **only if** listed in the spec  
  ❌ Probe internal/non-public attributes or dynamic IDs

- ✅ For links, assert `href` correctness  
  ❌ Require accessible name to include domain/path

- ✅ Visual checks via semantic/geometry with ε  
  ❌ Assert theme classes, Tailwind utilities, or computed styles directly

- ✅ One health check in `beforeAll`; fixed CI profile  
  ❌ Repeated health checks per test; environment drift

---

## Checklist

- [ ] Elements are retrievable by role (name only if text is a fixed contract)
- [ ] Initial state matches spec (region absent or `hidden`)
- [ ] Click toggles DOM presence and updates any public state attributes
- [ ] Documented keyboard interactions work (others are out of scope)
- [ ] Error/retry controls appear and invoke expected behavior
- [ ] Links expose correct `href`
- [ ] Visual expectations (alignment/position) verified without class names; geometry uses ε when needed
- [ ] No assertions on ARIA, accessible names/descriptions, or referential integrity
- [ ] No assertions on CSS classes or computed styles
- [ ] No DOM snapshots or dynamic-ID assertions
- [ ] Single Storybook health check; fixed CI profile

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

// tests/e2e/Disclosure.spec.ts
// E2E — Behavior-first (Storybook + Playwright) sample for Disclosure
//
// This suite follows the Role-only E2E guide:
// - DO test via Role queries, real user interactions, DOM presence/absence, and public signals
// - DON'T assert a11y internals (accessible names/descriptions, aria-* values, referential integrity)
// - DON'T rely on classes/test IDs or dynamic IDs
// - Visual checks stay class-agnostic; geometry only with small epsilon if unavoidable
//
// Assumptions:
// - Storybook runs at http://localhost:6006
// - Stories:
//    - ui-disclosure--default-closed   (summary="Details", defaultOpen=false, children=<p>Content</p>)
//    - ui-disclosure--default-open     (summary="Details", defaultOpen=true,  children=<p>Content</p>)
//    - ui-disclosure--with-link        (summary="Details", defaultOpen=true,  children includes <a href="https://example.com">https://example.com</a>)
//
// If your story IDs differ, adjust STORY constants accordingly.

import { test, expect, Page, Locator } from "@playwright/test";

// ---------- Constants / Helpers (typed) ----------

const STORYBOOK_PORT: number = Number(process.env.STORYBOOK_PORT ?? 6006);
const ROOT: string = "#storybook-root";
const STORY = {
  CLOSED: "ui-disclosure--default-closed",
  OPEN: "ui-disclosure--default-open",
  WITH_LINK: "ui-disclosure--with-link",
} as const;

type NavigateOptions = { timeoutMs?: number };

async function navigateToStory(
  page: Page,
  storyId: string,
  opts: NavigateOptions = {}
): Promise<void> {
  const url: string = `http://localhost:${STORYBOOK_PORT}/iframe.html?id=${storyId}`;
  // Role-only policy: wait for DOMContentLoaded + target element visibility (no arbitrary timeouts / waitUntil:'load')
  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: opts.timeoutMs ?? 30_000,
  });
  // Use role-only discovery; avoid name unless text is an explicit fixed contract
  const btn: Locator = page.locator(ROOT).getByRole("button");
  await btn
    .first()
    .waitFor({ state: "visible", timeout: opts.timeoutMs ?? 30_000 });
}

// NOTE (Policy): keep this utility if you want *nightly* timing metrics; do not fail CI on tight thresholds.
async function measureHandlerLatency(
  page: Page,
  trigger: () => Promise<void>,
  signal: Locator,
  budgetMs: number = 1000 // generous default; failure means the signal never appeared, not that it was "slow"
): Promise<number> {
  const t0: number = await page.evaluate(() => performance.now());
  await trigger();
  await signal.waitFor({ state: "visible", timeout: budgetMs });
  const t1: number = await page.evaluate(() => performance.now());
  return t1 - t0;
}

async function noHorizontalOverflow(
  page: Page,
  slackPx: number = 50
): Promise<boolean> {
  const [scrollWidth, clientWidth] = await Promise.all([
    page.evaluate(
      () => document.scrollingElement?.scrollWidth ?? document.body.scrollWidth
    ),
    page.evaluate(
      () => document.scrollingElement?.clientWidth ?? document.body.clientWidth
    ),
  ]);
  return scrollWidth <= clientWidth + slackPx;
}

// ---------- Suite ----------

test.describe("Disclosure (Storybook E2E)", () => {
  test.beforeAll(async ({ browser }) => {
    // One-time Storybook health check (do not ping per test)
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    try {
      await page.goto(`http://localhost:${STORYBOOK_PORT}/`, {
        waitUntil: "domcontentloaded",
      });
      await expect(page).toHaveURL(new RegExp(String(STORYBOOK_PORT)));
    } finally {
      await page.close();
      await ctx.close();
    }
  });

  test("1) Discoverability: get by Role only", async ({ page }) => {
    await navigateToStory(page, STORY.CLOSED);
    const root: Locator = page.locator(ROOT);

    // Anti-pattern: query by test id / classes / raw selectors
    // const btn = root.locator('[data-testid="disclosure-button"]');

    // Fix: role-only query
    const btn: Locator = root.getByRole("button");
    await expect(btn).toBeVisible();
  });

  test("2) Initial State: closed → region absent (role query)", async ({
    page,
  }) => {
    await navigateToStory(page, STORY.CLOSED);
    const root: Locator = page.locator(ROOT);

    // Role-only absence check (no a11y-tree/ARIA assertions)
    await expect(root.getByRole("region")).toHaveCount(0);
  });

  test("3) Click Interaction: toggles region presence (no ARIA checks)", async ({
    page,
  }) => {
    await navigateToStory(page, STORY.CLOSED);
    const root: Locator = page.locator(ROOT);
    const btn: Locator = root.getByRole("button");

    // before: region absent
    await expect(root.getByRole("region")).toHaveCount(0);

    // open
    await btn.click();
    await expect(root.getByRole("region")).toHaveCount(1);

    // close
    await btn.click();
    await expect(root.getByRole("region")).toHaveCount(0);
  });

  test("4) Default-open: region present on load (no DOM snapshots)", async ({
    page,
  }) => {
    await navigateToStory(page, STORY.OPEN);
    const root: Locator = page.locator(ROOT);

    const btn: Locator = root.getByRole("button");
    const region: Locator = root.getByRole("region");

    await expect(btn).toBeVisible();
    await expect(region).toBeVisible();
  });

  test("5) Content robustness: link has correct href (no a11y name checks)", async ({
    page,
  }) => {
    await navigateToStory(page, STORY.WITH_LINK);
    const root: Locator = page.locator(ROOT);

    const region: Locator = root.getByRole("region");
    await expect(region).toBeVisible();

    const link: Locator = region.getByRole("link");
    await expect(link).toHaveAttribute("href", "https://example.com");
  });

  test("6) Visual (class-agnostic): no horizontal overflow with slack", async ({
    page,
  }) => {
    await navigateToStory(page, STORY.WITH_LINK);
    expect(await noHorizontalOverflow(page, 50)).toBe(true);
  });

  test("7) Resilience metric (nightly candidate): confirm signal without timing thresholds", async ({
    page,
  }) => {
    await navigateToStory(page, STORY.CLOSED);
    const root: Locator = page.locator(ROOT);
    const btn: Locator = root.getByRole("button");

    const latencyMs: number = await measureHandlerLatency(
      page,
      async () => {
        await btn.click();
      },
      root.getByRole("region"),
      1000
    );
    // Informational metric only; do not assert hard thresholds in CI
    console.info("[Disclosure] click→region visible latency(ms):", latencyMs);
  });
});
```
