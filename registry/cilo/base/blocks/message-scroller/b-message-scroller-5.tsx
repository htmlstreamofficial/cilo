"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

const script: ChatMessage[] = [
  {
    id: "stream-1",
    role: "user",
    text: "Write the launch summary for the release notes.",
  },
  {
    id: "stream-2",
    role: "assistant",
    text: "This release moves exports to an hourly schedule, so reports refresh within the hour instead of the next morning. Refunds now arrive as negative lines in the main export, which removes the separate refunds file and the join every report needed to combine them. Invoices carry the tax region, so regional totals no longer need a lookup table. Workspaces on the legacy schedule keep nightly exports until they opt in from the billing settings, and nothing changes for them until then.",
  },
  {
    id: "stream-3",
    role: "user",
    text: "Now a short version for the changelog.",
  },
  {
    id: "stream-4",
    role: "assistant",
    text: "Hourly billing exports. Refunds are negative lines in the main export; the refunds file is retired. Invoices include the tax region. Legacy workspaces stay nightly until they opt in. Migration notes: nightly jobs that read the refunds file must switch to the main export before the file is retired at the end of the month. Regional dashboards can drop their lookup table once invoices carry the tax region. Workspaces that opt in early get hourly exports from the next full hour; there is no backfill of earlier days, so compare totals from the day after the switch. Support has a macro for each of these questions, and the changelog links the full migration guide with examples for the three most common report tools.",
  },
];
const INITIAL_COUNT = 2;

export function MessageScrollerStreaming() {
  const [messages, setMessages] = React.useState(
    script.slice(0, INITIAL_COUNT),
  );
  const [streaming, setStreaming] = React.useState(false);
  // A reset remounts the scroller by key, which clears its anchor spacing.
  const [session, setSession] = React.useState(0);
  const timer = React.useRef<ReturnType<typeof setInterval>>(undefined);
  const nextMessage = streaming ? undefined : script[messages.length];

  React.useEffect(() => () => clearInterval(timer.current), []);

  // The reply arrives word by word, as a model's stream would.
  function send() {
    const reply = script[messages.length + 1];
    if (!nextMessage || !reply) return;
    const words = reply.text.split(" ");
    let shown = 1;
    setMessages((current) => [
      ...current,
      nextMessage,
      { ...reply, text: words[0] ?? "" },
    ]);
    setStreaming(true);
    timer.current = setInterval(() => {
      shown += 1;
      const text = words.slice(0, shown).join(" ");
      setMessages((current) =>
        current.map((message) =>
          message.id === reply.id ? { ...message, text } : message,
        ),
      );
      if (shown < words.length) return;
      clearInterval(timer.current);
      setStreaming(false);
    }, 60);
  }

  function reset() {
    clearInterval(timer.current);
    setStreaming(false);
    setMessages(script.slice(0, INITIAL_COUNT));
    setSession((value) => value + 1);
  }

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Streaming Messages</CardTitle>
        <CardDescription>
          Auto-scroll follows the live edge of the conversation.
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset stream"
            disabled={messages.length === INITIAL_COUNT || streaming}
            onClick={reset}
          >
            <IconPlaceholder
              lucide="RotateCwIcon"
              hugeicons="Rotate01Icon"
              phosphor="ArrowClockwiseIcon"
              tabler="IconRotateClockwise2"
              remixicon="RiRefreshLine"
            />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="min-h-0 flex-1">
        <MessageScrollerProvider autoScroll>
          <MessageScroller key={session}>
            <MessageScrollerViewport>
              <MessageScrollerContent aria-busy={streaming}>
                {messages.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
                  >
                    <Message align={message.role === "user" ? "end" : "start"}>
                      <MessageContent>
                        <Bubble
                          variant={message.role === "user" ? "muted" : "ghost"}
                        >
                          <BubbleContent>{message.text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
      <CardFooter className="gap-2">
        <p className="line-clamp-2 flex-1 text-muted-foreground">
          {nextMessage?.text ??
            (streaming ? "Replying…" : "No messages queued. Reset the stream.")}
        </p>
        <Button
          size="icon"
          aria-label="Send message"
          disabled={!nextMessage}
          onClick={send}
        >
          <IconPlaceholder
            lucide="ArrowUpIcon"
            hugeicons="ArrowUp01Icon"
            phosphor="ArrowUpIcon"
            tabler="IconArrowUp"
            remixicon="RiArrowUpLine"
          />
        </Button>
      </CardFooter>
    </Card>
  );
}
