# MessageBubble (Pilot)

## 1. API (Props / Events)

```ts
export type MessageStatus = "sending" | "sent" | "failed";

export type Message = {
  id: string;
  content: string; // plain text only
};

export type Props = {
  message: Message;
  variant: "user" | "ai";
  status: MessageStatus;
  onRetry?: () => void; // shown only when status==="failed"
  className?: string;
};
```

## 2. Variants / States

- **Variants**:

  - `user`: right-aligned, user avatar
  - `ai`: left-aligned, AI avatar

- **States**:
  - `sending`: shows three-dot indicator
  - `sent`: shows plain text content
  - `failed`: shows error style + retry button (if `onRetry` provided)

## 3. Acceptance Criteria

```yaml
- story-id: chat-messagebubble--user-message-sent
  title: "User message sent"
  args:
    message: { id: "u1", content: "Hello" }
    variant: "user"
    status: "sent"
  acceptance-criteria:
    - "Text 'Hello' is visible."
    - "Bubble is right-aligned with user avatar."

- story-id: chat-messagebubble--ai-message-sending
  title: "AI message streaming"
  args:
    message: { id: "a1", content: "Thinking..." }
    variant: "ai"
    status: "sending"
  acceptance-criteria:
    - "Bubble is left-aligned with AI avatar."
    - "Three-dot streaming indicator is visible."

- story-id: chat-messagebubble--ai-message-sent
  title: "AI message complete"
  args:
    message: { id: "a2", content: "Here is the answer." }
    variant: "ai"
    status: "sent"
  acceptance-criteria:
    - "Text is visible."
    - "Bubble is left-aligned with AI avatar."

- story-id: chat-messagebubble--ai-message-failed-retry
  title: "AI message failed with retry"
  args:
    message: { id: "a3", content: "An error occurred." }
    variant: "ai"
    status: "failed"
  acceptance-criteria:
    - "Error style is applied."
    - "Retry button labeled 'Resend message' is shown if onRetry is provided."

- story-id: chat-messagebubble--user-message-long
  title: "Long user message wraps"
  args:
    message:
      id: "u-long"
      content: "ThisIsAnExtremelyLongUnbrokenWordThatShouldWrapWithoutOverflow ..."
    variant: "user"
    status: "sent"
  acceptance-criteria:
    - "Text wraps properly without horizontal scrollbars."
    - "Bubble is right-aligned with user avatar."

- story-id: chat-messagebubble--ai-message-long
  title: "Long AI message wraps"
  args:
    message:
      id: "a-long"
      content: "Long AI response ... https://example.com/docs/deep/path ..."
    variant: "ai"
    status: "sent"
  acceptance-criteria:
    - "Text wraps properly without horizontal scrollbars."
    - "Bubble is left-aligned with AI avatar."
```
