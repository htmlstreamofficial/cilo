"use client";

import * as React from "react";

import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Message,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@/components/ui/message-scroller";

const currentUser = "Marco Bianchi";

const messages = [
  {
    id: "reply-1",
    sender: "Priya Shah",
    text: "Can we move the Hamburg pallet pickup to Thursday?",
  },
  {
    id: "reply-2",
    sender: "Marco Bianchi",
    text: "Checking with DHL Freight now.",
  },
  {
    id: "reply-3",
    sender: "Lena Vogel",
    text: "The warehouse closes at 16:00 on Thursday, so it has to be a morning slot.",
  },
  {
    id: "reply-4",
    sender: "Priya Shah",
    text: "Also need the CMR copy before noon.",
  },
  {
    id: "reply-5",
    sender: "Marco Bianchi",
    text: "CMR is in the shared folder.",
  },
  {
    id: "reply-6",
    sender: "Lena Vogel",
    text: "Dock 4 is free all morning if that helps the carrier.",
  },
  {
    id: "reply-7",
    sender: "Priya Shah",
    text: "Thanks both. Waiting on the carrier then.",
  },
] satisfies { id: string; sender: string; text: string }[];

const quoted = messages[0]!;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

// The quote scrolls the original into view, moves focus onto it and highlights
// it briefly; scrollToMessage only scrolls, so the focus is set here.
function Transcript({ highlightFor }: { highlightFor: number }) {
  const { scrollToMessage } = useMessageScroller();
  const originalRef = React.useRef<HTMLDivElement>(null);
  // 0 when nothing is highlighted; each jump is a new number, restarting the timer.
  const [jump, setJump] = React.useState(0);

  React.useEffect(() => {
    if (jump === 0) return;
    const timer = setTimeout(() => setJump(0), highlightFor);

    return () => clearTimeout(timer);
  }, [jump, highlightFor]);

  // While highlighted the original takes the outline variant: a border, not
  // only a new fill, marks it.
  function variantOf(id: string, sender: string) {
    if (sender === currentUser) return "muted";
    if (id === quoted.id && jump > 0) return "outline";

    return "tinted";
  }

  function goToOriginal() {
    const reduced = window.matchMedia(REDUCED_MOTION).matches;

    scrollToMessage(quoted.id, {
      align: "center",
      behavior: reduced ? "auto" : "smooth",
    });
    originalRef.current?.focus({ preventScroll: true });
    setJump((count) => count + 1);
  }

  return (
    <MessageScroller>
      <MessageScrollerViewport>
        <MessageScrollerContent>
          {messages.map((message) => (
            <MessageScrollerItem key={message.id} messageId={message.id}>
              <Message align={message.sender === currentUser ? "end" : "start"}>
                <MessageContent>
                  {message.sender !== currentUser && (
                    <MessageHeader>{message.sender}</MessageHeader>
                  )}
                  <Bubble variant={variantOf(message.id, message.sender)}>
                    {message.id === quoted.id ? (
                      <BubbleContent ref={originalRef} tabIndex={-1}>
                        {message.text}
                      </BubbleContent>
                    ) : (
                      <BubbleContent>{message.text}</BubbleContent>
                    )}
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageScrollerItem>
          ))}
          <MessageScrollerItem messageId="reply-8">
            <Message align="end">
              <MessageContent>
                <BubbleGroup>
                  <Bubble variant="outline">
                    <BubbleContent
                      render={<button type="button" onClick={goToOriginal} />}
                    >
                      <span className="sr-only">
                        Go to the quoted message from
                      </span>{" "}
                      <span className="block text-xs font-medium">
                        {quoted.sender}
                      </span>{" "}
                      <span className="line-clamp-1 text-xs text-muted-foreground">
                        {quoted.text}
                      </span>
                    </BubbleContent>
                  </Bubble>
                  <Bubble variant="muted">
                    <BubbleContent>
                      Thursday works — the carrier confirmed 10:00.
                    </BubbleContent>
                  </Bubble>
                </BubbleGroup>
              </MessageContent>
            </Message>
          </MessageScrollerItem>
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
    </MessageScroller>
  );
}

function MessageScrollerReplyQuote({
  highlightFor = 1600,
}: {
  highlightFor?: number;
}) {
  return (
    <MessageScrollerProvider>
      <Card className="h-140 w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>Reply Quote Jump</CardTitle>
          <CardDescription>
            The quote in a reply jumps to the message it answers.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-0 flex-1">
          <Transcript highlightFor={highlightFor} />
        </CardContent>
      </Card>
    </MessageScrollerProvider>
  );
}

export { MessageScrollerReplyQuote };
