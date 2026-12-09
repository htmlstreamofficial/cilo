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
import { Slider } from "@/components/ui/slider";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

const script: ChatMessage[] = [
  {
    id: "context-1",
    role: "user",
    text: "Summarize what changed in the billing export this week.",
  },
  {
    id: "context-2",
    role: "assistant",
    text: "Three things changed. Invoices now carry the tax region, refunds appear as negative lines instead of a separate file, and the export runs hourly rather than nightly. Downstream reports that sum refunds separately need one filter change.",
  },
  {
    id: "context-3",
    role: "user",
    text: "Which reports sum refunds separately?",
  },
  {
    id: "context-4",
    role: "assistant",
    text: "The monthly revenue report and the finance reconciliation sheet. Both read the old refunds file, so they will show zero refunds until they filter negative lines from the main export instead.",
  },
  {
    id: "context-5",
    role: "user",
    text: "Draft the note to finance about it.",
  },
  {
    id: "context-6",
    role: "assistant",
    text: "Starting Monday, refunds are negative lines in the main billing export. The reconciliation sheet should filter amount < 0 in place of reading the refunds file, which stops updating on Friday.",
  },
];
const INITIAL_COUNT = 2;
const DEFAULT_PEEK = 96;

export function MessageScrollerPreviousContext() {
  const [count, setCount] = React.useState(INITIAL_COUNT);
  const [peek, setPeek] = React.useState(DEFAULT_PEEK);
  const labelId = React.useId();
  // A reset remounts the scroller by key, which clears its anchor spacing.
  const [session, setSession] = React.useState(0);
  const nextMessage = script[count];

  return (
    <MessageScrollerProvider
      key={session}
      scrollMargin={24}
      scrollPreviousItemPeek={peek}
    >
      <Card className="h-140 w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>Keeping Context Visible</CardTitle>
          <CardDescription>
            New turns keep part of the previous reply in view.
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="icon"
              aria-label="Reset context example"
              disabled={count === INITIAL_COUNT && peek === DEFAULT_PEEK}
              onClick={() => {
                setCount(INITIAL_COUNT);
                setPeek(DEFAULT_PEEK);
                setSession((value) => value + 1);
              }}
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
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {script.slice(0, count).map((message) => (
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
        </CardContent>
        <CardFooter className="gap-2">
          <span className="w-10 text-xs text-muted-foreground tabular-nums">
            {peek}px
          </span>
          <span id={labelId} className="sr-only">
            Previous context peek
          </span>
          <Slider
            aria-labelledby={labelId}
            className="flex-1"
            value={[peek]}
            min={64}
            max={128}
            step={1}
            onValueChange={(value) =>
              setPeek(Array.isArray(value) ? value[0] : value)
            }
          />
          <Button
            size="icon"
            aria-label="Send message"
            disabled={!nextMessage}
            onClick={() => setCount((value) => value + 2)}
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
    </MessageScrollerProvider>
  );
}
