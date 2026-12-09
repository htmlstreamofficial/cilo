"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Card,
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
  useMessageScrollerScrollable,
} from "@/components/ui/message-scroller";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

const opening: ChatMessage[] = [
  { id: "new-1", role: "user", text: "Did the export run overnight?" },
  {
    id: "new-2",
    role: "assistant",
    text: "It ran at 02:00 and finished in four minutes. All 312 invoices are in the file, and the totals match yesterday's ledger close.",
  },
  { id: "new-3", role: "user", text: "And the refunds?" },
  {
    id: "new-4",
    role: "assistant",
    text: "Refunds are negative lines in the same file now, so the separate refunds export is no longer written. Eleven refunds went out yesterday, the largest for $240.",
  },
  { id: "new-5", role: "user", text: "Can you flag anything unusual?" },
  {
    id: "new-6",
    role: "assistant",
    text: "Two invoices were reissued after a tax region change. Both carry the new region and a note pointing at the original invoice number.",
  },
];

const incoming: ChatMessage[] = [
  {
    id: "new-7",
    role: "assistant",
    text: "One more: a duplicate payment on invoice 2291 was refunded automatically.",
  },
  {
    id: "new-8",
    role: "assistant",
    text: "The nightly reconciliation finished with no open differences.",
  },
  {
    id: "new-9",
    role: "assistant",
    text: "Tomorrow's export is scheduled for 02:00 as usual.",
  },
  {
    id: "new-10",
    role: "assistant",
    text: "I'll post here if the run takes longer than ten minutes.",
  },
];

// Messages that arrive while the reader is away from the end are counted on the
// jump button; reaching the end, by any route, clears the count.
function Transcript() {
  const { end } = useMessageScrollerScrollable();
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const [messages, setMessages] = React.useState(opening);
  const [unread, setUnread] = React.useState(0);
  const received = React.useRef(false);
  const next = incoming[messages.length - opening.length];

  if (!end && unread > 0) setUnread(0);

  // The last message turns the button off, so the focus it dropped goes on to the transcript the
  // message landed in; focus held elsewhere stays.
  React.useLayoutEffect(() => {
    if (!received.current) return;
    received.current = false;
    const active = document.activeElement;
    if (!active || active === document.body || active.matches(":disabled"))
      viewportRef.current?.focus({ preventScroll: true });
  }, [messages.length]);

  function receive() {
    if (!next) return;
    received.current = true;
    // At the end, autoScroll follows the new message, so nothing is unread.
    if (end) setUnread((count) => count + 1);
    setMessages((current) => [...current, next]);
  }

  const noun = unread === 1 ? "message" : "messages";

  return (
    <>
      <CardContent className="min-h-0 flex-1">
        <MessageScroller>
          <MessageScrollerViewport ref={viewportRef}>
            <MessageScrollerContent>
              {messages.map((message) => (
                <MessageScrollerItem key={message.id} messageId={message.id}>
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
          <MessageScrollerButton
            size={unread > 0 ? "sm" : "icon-sm"}
            onClick={() => viewportRef.current?.focus({ preventScroll: true })}
          >
            <IconPlaceholder
              lucide="ArrowDownIcon"
              tabler="IconArrowDown"
              hugeicons="ArrowDown02Icon"
              phosphor="ArrowDownIcon"
              remixicon="RiArrowDownLine"
            />
            {unread > 0 ? (
              `${unread} new ${noun}`
            ) : (
              <span className="sr-only">Scroll to end</span>
            )}
          </MessageScrollerButton>
        </MessageScroller>
      </CardContent>
      <CardFooter className="border-t">
        <Button
          variant="secondary"
          className="w-full"
          disabled={!next}
          onClick={receive}
        >
          {next ? "Receive a Message" : "No More Messages"}
        </Button>
      </CardFooter>
    </>
  );
}

function MessageScrollerNewMessages() {
  return (
    <MessageScrollerProvider autoScroll>
      <Card className="h-140 w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>Billing Assistant</CardTitle>
          <CardDescription>
            Scroll up, then receive a message: your place stays put.
          </CardDescription>
        </CardHeader>
        <Transcript />
      </Card>
    </MessageScrollerProvider>
  );
}

export { MessageScrollerNewMessages };
