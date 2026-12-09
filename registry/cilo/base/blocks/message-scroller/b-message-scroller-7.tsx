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

const history = [
  {
    id: "history-a",
    role: "user",
    text: "Is the new build ready for staging?",
  },
  {
    id: "history-b",
    role: "assistant",
    text: "Build 412 passed every check on the main branch. It includes the search timeout fix and the new billing export, and it is queued for staging now.",
  },
  { id: "history-c", role: "user", text: "Ping me when it lands." },
  {
    id: "history-d",
    role: "assistant",
    text: "Staging finished deploying build 412 a minute ago; the smoke tests are running and should report back within five minutes.",
  },
  { id: "history-1", role: "user", text: "Can you check the staging deploy?" },
  {
    id: "history-2",
    role: "assistant",
    text: "Staging is on build 412. The health checks pass and the migration ran in forty seconds.",
  },
  { id: "history-3", role: "user", text: "Any errors in the last hour?" },
  {
    id: "history-4",
    role: "assistant",
    text: "Two timeouts from the search service, both retried and succeeded. Nothing user-facing.",
  },
  { id: "history-5", role: "user", text: "Good. Promote it to production." },
  {
    id: "history-6",
    role: "assistant",
    text: "Production is rolling out build 412 to ten percent of traffic first. Full rollout follows in twenty minutes if error rates hold.",
  },
  { id: "history-7", role: "user", text: "How is the rollout looking?" },
  {
    id: "history-8",
    role: "assistant",
    text: "Error rates are flat and latency dropped by eight percent. Build 412 now serves all traffic.",
  },
] satisfies { id: string; role: "user" | "assistant"; text: string }[];
const INITIAL_VISIBLE_COUNT = 5;

export function MessageScrollerLoadHistory() {
  const [visibleCount, setVisibleCount] = React.useState(INITIAL_VISIBLE_COUNT);
  const [scrollerKey, setScrollerKey] = React.useState(0);
  const canLoadHistory = visibleCount < history.length;

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Load History</CardTitle>
        <CardDescription>Prepended messages keep your place.</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset loaded messages"
            disabled={canLoadHistory}
            onClick={() => {
              setVisibleCount(INITIAL_VISIBLE_COUNT);
              setScrollerKey((key) => key + 1);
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
        <MessageScrollerProvider>
          <MessageScroller key={scrollerKey}>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {history.slice(-visibleCount).map((message) => (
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
      <CardFooter className="border-t">
        <Button
          variant="secondary"
          className="w-full"
          disabled={!canLoadHistory}
          onClick={() => setVisibleCount(history.length)}
        >
          {canLoadHistory ? "Load History" : "History Loaded"}
        </Button>
      </CardFooter>
    </Card>
  );
}
