import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { InputGroupAddon, InputGroupButton } from "@/components/ui/input-group";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Beam } from "@/components/ui/cilo/beam/beam";
import {
  ChatComposer,
  ChatComposerAddon,
  ChatComposerInput,
  ChatComposerSend,
  ChatComposerTextarea,
} from "@/components/ui/cilo/chat-composer/chat-composer";
import type { ChatComposerVariant } from "@/components/ui/cilo/chat-composer/chat-composer";

type Line = { id: string; role: "user" | "assistant"; text: string };

const THREAD: Line[] = [
  { id: "q1", role: "user", text: "Which tasks are due today?" },
  {
    id: "a1",
    role: "assistant",
    text: "Two: the invoice run and the client call.",
  },
];

function ArrowUp() {
  return (
    <IconPlaceholder
      lucide="ArrowUpIcon"
      tabler="IconArrowUp"
      hugeicons="ArrowUp01Icon"
      phosphor="ArrowUpIcon"
      remixicon="RiArrowUpLine"
    />
  );
}

// A draft that Enter sends (Shift+Enter breaks the line, never while an IME composes).
function useDraft(onSend: (text: string) => void = () => {}) {
  const [draft, setDraft] = React.useState("");

  return {
    draft,
    empty: !draft.trim(),
    change: (
      event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    ) => setDraft(event.target.value),
    submit: (event: React.FormEvent) => {
      event.preventDefault();
      if (!draft.trim()) return;
      onSend(draft.trim());
      setDraft("");
    },
    enter: (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key !== "Enter" || event.shiftKey) return;
      if (event.nativeEvent.isComposing) return;
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    },
  };
}

// A chat composer: a field that grows from one row and a square Send, grey while off.
function Composer({
  variant = "default",
  size,
}: {
  variant?: ChatComposerVariant;
  size?: "default" | "lg" | "auto";
}) {
  const { draft, empty, change, submit, enter } = useDraft();
  const [focused, setFocused] = React.useState(false);

  return (
    <form onSubmit={submit}>
      <ChatComposer
        variant={variant}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setFocused(false);
        }}
      >
        {variant !== "default" && <Beam active={focused} edge="border" />}
        <ChatComposerTextarea
          size={size}
          rows={1}
          aria-label="Message"
          placeholder="Ask anything"
          value={draft}
          onChange={change}
          onKeyDown={enter}
        />
        <InputGroupAddon align="inline-end" className="self-end">
          <ChatComposerSend type="submit" aria-label="Send" disabled={empty}>
            <ArrowUp />
          </ChatComposerSend>
        </InputGroupAddon>
      </ChatComposer>
    </form>
  );
}

// A one-line field for a short reply, Send at its end in the style's icon-sm size with rounded-md corners.
function InputComposer() {
  const { draft, empty, change, submit } = useDraft();

  return (
    <form onSubmit={submit}>
      <ChatComposer className="h-11">
        <ChatComposerInput
          aria-label="Reply"
          placeholder="Reply"
          enterKeyHint="send"
          value={draft}
          onChange={change}
        />
        <InputGroupAddon align="inline-end">
          <ChatComposerSend
            type="submit"
            shape="rounded"
            aria-label="Send"
            disabled={empty}
          >
            <ArrowUp />
          </ChatComposerSend>
        </InputGroupAddon>
      </ChatComposer>
    </form>
  );
}

// Tools in a block-end row under the stock-height field, a round Send pushed to its end, sent by onClick.
function WithAttach() {
  const { draft, empty, change } = useDraft();
  const [sent, setSent] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <ChatComposer>
        <ChatComposerTextarea
          size="auto"
          aria-label="Message"
          placeholder="Describe the task"
          enterKeyHint="send"
          value={draft}
          onChange={change}
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton size="icon-sm" aria-label="Attach a file">
            <IconPlaceholder
              lucide="PaperclipIcon"
              hugeicons="Attachment01Icon"
              phosphor="PaperclipIcon"
              tabler="IconPaperclip"
              remixicon="RiAttachmentLine"
            />
          </InputGroupButton>
          <ChatComposerSend
            shape="circle"
            aria-label="Send"
            disabled={empty}
            onClick={() => setSent(draft.trim())}
            className="ms-auto"
          >
            <IconPlaceholder
              lucide="SendHorizontalIcon"
              tabler="IconSend"
              hugeicons="SentIcon"
              phosphor="PaperPlaneRightIcon"
              remixicon="RiSendPlaneLine"
            />
          </ChatComposerSend>
        </InputGroupAddon>
      </ChatComposer>
      <p role="status" className="text-sm text-muted-foreground">
        {sent ? `Sent: ${sent}` : "Nothing sent yet"}
      </p>
    </div>
  );
}

// The border box, 12px in, a tall field: a send runs for a moment, Send its Stop until it ends. Send turns
// off when the run ends, so focus it held goes back to the field.
function Roomy() {
  const [busy, setBusy] = React.useState(false);
  const [log, setLog] = React.useState("Nothing sent yet");
  const run = React.useRef<number | undefined>(undefined);
  const field = React.useRef<HTMLTextAreaElement>(null);
  const send = React.useRef<HTMLButtonElement>(null);
  const { draft, empty, change, submit, enter } = useDraft((text) => {
    setLog(`Sent: ${text}`);
    setBusy(true);
    run.current = window.setTimeout(() => end("Answered"), 2600);
  });

  React.useEffect(() => () => window.clearTimeout(run.current), []);

  function end(outcome: string) {
    window.clearTimeout(run.current);
    if (document.activeElement === send.current) field.current?.focus();
    setBusy(false);
    setLog(outcome);
  }

  return (
    <div className="flex flex-col gap-2">
      <form onSubmit={submit}>
        <ChatComposer variant="border" inset="lg" busy={busy}>
          <ChatComposerTextarea
            ref={field}
            size="tall"
            rows={2}
            aria-label="Message"
            placeholder="Ask about the takeoff"
            value={draft}
            onChange={change}
            onKeyDown={enter}
          />
          <ChatComposerAddon align="block-end">
            <InputGroupButton size="icon-sm" aria-label="Attach a file">
              <IconPlaceholder
                lucide="PaperclipIcon"
                hugeicons="Attachment01Icon"
                phosphor="PaperclipIcon"
                tabler="IconPaperclip"
                remixicon="RiAttachmentLine"
              />
            </InputGroupButton>
            <ChatComposerSend
              ref={send}
              shape="circle"
              type={busy ? "button" : "submit"}
              aria-label={busy ? "Stop" : "Send"}
              disabled={!busy && empty}
              onClick={busy ? () => end("Stopped") : undefined}
              className="ms-auto"
            >
              {busy ? (
                <IconPlaceholder
                  lucide="SquareIcon"
                  tabler="IconSquare"
                  hugeicons="SquareIcon"
                  phosphor="SquareIcon"
                  remixicon="RiStopLine"
                />
              ) : (
                <ArrowUp />
              )}
            </ChatComposerSend>
          </ChatComposerAddon>
        </ChatComposer>
      </form>
      <p role="status" className="text-sm text-muted-foreground">
        {log}
      </p>
    </div>
  );
}

// A short thread above the composer: what is sent lands at the thread's end.
function InAThread() {
  const [lines, setLines] = React.useState<Line[]>(THREAD);
  const { draft, empty, change, submit, enter } = useDraft((text) =>
    setLines((all) => [...all, { id: `q${all.length}`, role: "user", text }]),
  );

  return (
    <div className="flex h-96 w-full flex-col rounded-xl border">
      <MessageScrollerProvider>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {lines.map((line) => (
                <MessageScrollerItem
                  key={line.id}
                  messageId={line.id}
                  className="mx-4 mt-4"
                >
                  <Message align={line.role === "user" ? "end" : "start"}>
                    <MessageContent>
                      <Bubble
                        variant={line.role === "user" ? "muted" : "ghost"}
                      >
                        <BubbleContent>{line.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>
      <form onSubmit={submit} className="p-3">
        <ChatComposer variant="beam">
          <ChatComposerTextarea
            rows={1}
            aria-label="Message"
            placeholder="Ask about the rota"
            value={draft}
            onChange={change}
            onKeyDown={enter}
          />
          <InputGroupAddon align="inline-end" className="self-end">
            <ChatComposerSend type="submit" aria-label="Send" disabled={empty}>
              <ArrowUp />
            </ChatComposerSend>
          </InputGroupAddon>
        </ChatComposer>
      </form>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Chat Composer/Core",
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Composer /> };

export const BeamStory: Story = {
  name: "Beam",
  render: () => <Composer variant="beam" />,
};

export const CardStory: Story = {
  name: "Card",
  render: () => <Composer variant="card" />,
};

export const LargeStory: Story = {
  name: "Large field",
  render: () => <Composer variant="beam" size="lg" />,
};

export const RoomyStory: Story = {
  name: "Border, inset and busy",
  render: () => <Roomy />,
};

export const InputStory: Story = {
  name: "One-line field",
  render: () => <InputComposer />,
};

export const AttachStory: Story = {
  name: "With attach",
  render: () => <WithAttach />,
};

export const ThreadStory: Story = {
  name: "In a thread",
  render: () => <InAThread />,
};
