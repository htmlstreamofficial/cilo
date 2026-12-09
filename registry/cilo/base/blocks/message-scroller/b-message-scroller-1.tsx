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
    id: "demo-1",
    role: "user",
    text: "Every time the assistant replies, the whole thread jumps around.",
  },
  {
    id: "demo-2",
    role: "assistant",
    text: "Wrap the list in MessageScroller. A new turn settles near the top of the viewport instead of snapping the whole document to the bottom. A small peek of the previous exchange stays visible above it, so the reader keeps the context of what they asked, and the reply grows into the space below without pushing the question out of view.",
  },
  {
    id: "demo-3",
    role: "user",
    text: "And if someone scrolled up to re-read an older answer?",
  },
  {
    id: "demo-4",
    role: "assistant",
    text: "Their place stays put. When there is newer content below, the scroll button appears and one tap brings them back to the end. Nothing moves while they read: new text keeps arriving below their position, and the thread only follows again once they return to the newest message themselves.",
  },
  {
    id: "demo-5",
    role: "user",
    text: "Does this work with assistive tech?",
  },
  {
    id: "demo-6",
    role: "assistant",
    text: 'MessageScrollerContent is a role="log" region, so screen readers announce new messages as they arrive. The scroll button is a real button with a label, and it leaves the tab order while you are already at the end, so keyboard users never land on a control that does nothing.',
  },
];
const INITIAL_COUNT = 2;

export function MessageScrollerDemo() {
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
    }, 40);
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
        <CardTitle>New Chat</CardTitle>
        <CardDescription>How can I help you today?</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset conversation"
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
        <MessageScrollerProvider>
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
            (streaming ? "Replying…" : "No messages queued. Reset the chat.")}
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
