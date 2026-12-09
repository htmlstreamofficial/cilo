"use client";

import * as React from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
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

const history: ChatMessage[] = [
  { id: "page-a", role: "user", text: "Which branch is the release cut from?" },
  {
    id: "page-b",
    role: "assistant",
    text: "Main, as of this morning's merge of the export changes.",
  },
  { id: "page-c", role: "user", text: "Did the export tests pass?" },
  {
    id: "page-d",
    role: "assistant",
    text: "All 48 passed, including the new refunds-as-negative-lines cases.",
  },
  { id: "page-e", role: "user", text: "Start the build then." },
  {
    id: "page-f",
    role: "assistant",
    text: "Build 412 started; it usually takes about twelve minutes.",
  },
  { id: "page-1", role: "user", text: "Is build 412 ready for staging?" },
  {
    id: "page-2",
    role: "assistant",
    text: "It passed every check on main and is queued for staging.",
  },
  { id: "page-3", role: "user", text: "What does it include?" },
  {
    id: "page-4",
    role: "assistant",
    text: "The search timeout fix and the new billing export.",
  },
  { id: "page-5", role: "user", text: "Ping me when it lands." },
  {
    id: "page-6",
    role: "assistant",
    text: "Staging finished deploying build 412; smoke tests are running.",
  },
  { id: "page-7", role: "user", text: "Can you check the staging deploy?" },
  {
    id: "page-8",
    role: "assistant",
    text: "Staging is on build 412. Health checks pass, the migration ran in forty seconds, and the search index finished rebuilding a minute later.",
  },
  { id: "page-9", role: "user", text: "Any errors in the last hour?" },
  {
    id: "page-10",
    role: "assistant",
    text: "Two timeouts from the search service, both retried and succeeded. Nothing reached users, and the error rate is back to its usual level.",
  },
  { id: "page-11", role: "user", text: "Good. Promote it to production." },
  {
    id: "page-12",
    role: "assistant",
    text: "Production is rolling out build 412 to ten percent of traffic first. The full rollout follows in twenty minutes if error rates hold.",
  },
];
const PAGE_SIZE = 6;

type Status = "idle" | "loading" | "failed" | "loaded";

const LABEL: Record<Status, string> = {
  idle: "Load Earlier",
  loading: "Loading…",
  failed: "Retry",
  loaded: "Load Earlier",
};

// Stands in for a history endpoint: the page before `before` messages, after a
// delay; the second page fails on its first try so Retry has something to do.
function fetchPage(before: number, attempt: number) {
  return new Promise<ChatMessage[]>((resolve, reject) => {
    setTimeout(() => {
      if (before === history.length - 2 * PAGE_SIZE && attempt === 0) {
        reject(new Error("timeout"));
        return;
      }
      resolve(history.slice(Math.max(0, before - PAGE_SIZE), before));
    }, 700);
  });
}

function noticeOf(status: Status, added: number) {
  if (status === "loading") return "Loading earlier messages…";
  if (status === "failed") return "Couldn't load earlier messages.";
  if (status === "loaded") return `Loaded ${added} earlier messages.`;

  return "";
}

function MessageScrollerLoadEarlier() {
  const [messages, setMessages] = React.useState(() =>
    history.slice(-PAGE_SIZE),
  );
  const [status, setStatus] = React.useState<Status>("idle");
  const [added, setAdded] = React.useState(0);
  // Each request gets a number; an answer for an older one is dropped.
  const request = React.useRef(0);
  const attempts = React.useRef(0);
  const viewport = React.useRef<HTMLDivElement>(null);
  const loading = React.useRef(false);
  const before = history.length - messages.length;
  const atStart = before === 0;

  // The first page turns the button off for good, so the focus it dropped goes on to the thread
  // the page landed in; focus held elsewhere stays.
  React.useLayoutEffect(() => {
    if (!atStart || !loading.current) return;
    loading.current = false;
    const active = document.activeElement;
    if (!active || active === document.body || active.matches(":disabled"))
      viewport.current?.focus({ preventScroll: true });
  }, [atStart]);

  async function loadEarlier() {
    if (status === "loading" || atStart) return;
    loading.current = true;
    const id = ++request.current;
    setStatus("loading");
    try {
      const page = await fetchPage(before, attempts.current);
      if (id !== request.current) return;
      attempts.current = 0;
      setMessages((current) => [...page, ...current]);
      setAdded(page.length);
      setStatus("loaded");
    } catch {
      if (id !== request.current) return;
      attempts.current += 1;
      setStatus("failed");
    }
  }

  const label = atStart ? "Start of Conversation" : LABEL[status];
  const message = atStart
    ? "This is the start of the conversation."
    : noticeOf(status, added);

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Deploy Thread</CardTitle>
        <CardDescription role="status">
          {message || "Earlier messages load a page at a time."}
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            disabled={status === "loading" || atStart}
            onClick={loadEarlier}
          >
            {label}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="min-h-0 flex-1">
        <MessageScrollerProvider>
          <MessageScroller>
            <MessageScrollerViewport ref={viewport}>
              <MessageScrollerContent aria-busy={status === "loading"}>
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
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
    </Card>
  );
}

export { MessageScrollerLoadEarlier };
