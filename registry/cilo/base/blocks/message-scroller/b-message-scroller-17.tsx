"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@/components/ui/message-scroller";

const messages = [
  { id: "find-1", role: "user", text: "When is the refunds file retired?" },
  {
    id: "find-2",
    role: "assistant",
    text: "At the end of the month. Nightly jobs that read the refunds file must switch to the main export before then.",
  },
  {
    id: "find-3",
    role: "user",
    text: "Does a refund show in the main export?",
  },
  {
    id: "find-4",
    role: "assistant",
    text: "Yes, as a negative line on the original invoice, with the same invoice number.",
  },
  { id: "find-5", role: "user", text: "What about partial refunds?" },
  {
    id: "find-6",
    role: "assistant",
    text: "A partial refund is a negative line for the refunded amount only; the rest of the invoice stays as it was.",
  },
  { id: "find-7", role: "user", text: "And tax regions?" },
  {
    id: "find-8",
    role: "assistant",
    text: "Invoices carry the tax region now, so regional totals no longer need a lookup table.",
  },
] satisfies { id: string; role: "user" | "assistant"; text: string }[];

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function statusOf(needle: string, count: number, current: number | null) {
  if (needle.length < 2) return "";
  if (count === 0) return "No matches";
  if (current === null) return `${count} ${count === 1 ? "match" : "matches"}`;

  return `${current + 1} of ${count}`;
}

// Matches are messages containing the query; the current one is brought to the
// middle of the transcript and takes the outline variant, focus staying put.
function Transcript() {
  const { scrollToMessage } = useMessageScroller();
  const [query, setQuery] = React.useState("refund");
  // null until the reader steps to a match.
  const [current, setCurrent] = React.useState<number | null>(null);
  const needle = query.trim().toLowerCase();
  const matches =
    needle.length < 2
      ? []
      : messages.filter((message) =>
          message.text.toLowerCase().includes(needle),
        );
  const active = current === null ? undefined : matches[current];

  function step(by: number) {
    if (matches.length === 0) return;
    const index =
      current === null
        ? by > 0
          ? 0
          : matches.length - 1
        : (current + by + matches.length) % matches.length;
    const reduced = window.matchMedia(REDUCED_MOTION).matches;

    setCurrent(index);
    scrollToMessage(matches[index]!.id, {
      align: "center",
      behavior: reduced ? "auto" : "smooth",
    });
  }

  const status = statusOf(needle, matches.length, current);

  return (
    <CardContent className="min-h-0 flex-1">
      <div className="flex h-full flex-col gap-3">
        <div className="flex items-center gap-2">
          <Input
            type="search"
            aria-label="Find in transcript"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCurrent(null);
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.nativeEvent.isComposing)
                return;
              event.preventDefault();
              step(event.shiftKey ? -1 : 1);
            }}
          />
          <p
            role="status"
            className="shrink-0 text-sm text-muted-foreground tabular-nums"
          >
            {status}
          </p>
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous match"
            disabled={matches.length === 0}
            onClick={() => step(-1)}
          >
            <IconPlaceholder
              lucide="ChevronUpIcon"
              tabler="IconChevronUp"
              hugeicons="ArrowUp01Icon"
              phosphor="CaretUpIcon"
              remixicon="RiArrowUpSLine"
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next match"
            disabled={matches.length === 0}
            onClick={() => step(1)}
          >
            <IconPlaceholder
              lucide="ChevronDownIcon"
              tabler="IconChevronDown"
              hugeicons="ArrowDown01Icon"
              phosphor="CaretDownIcon"
              remixicon="RiArrowDownSLine"
            />
          </Button>
        </div>
        <MessageScroller className="flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {messages.map((message) => (
                <MessageScrollerItem key={message.id} messageId={message.id}>
                  <Message align={message.role === "user" ? "end" : "start"}>
                    <MessageContent>
                      <Bubble
                        variant={
                          message.id === active?.id
                            ? "outline"
                            : message.role === "user"
                              ? "muted"
                              : "ghost"
                        }
                      >
                        <BubbleContent
                          aria-current={message.id === active?.id || undefined}
                        >
                          {message.text}
                        </BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </div>
    </CardContent>
  );
}

function MessageScrollerFind() {
  return (
    <MessageScrollerProvider>
      <Card className="h-140 w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>Find in Transcript</CardTitle>
          <CardDescription>
            Enter steps to the next match, Shift+Enter to the previous.
          </CardDescription>
        </CardHeader>
        <Transcript />
      </Card>
    </MessageScrollerProvider>
  );
}

export { MessageScrollerFind };
