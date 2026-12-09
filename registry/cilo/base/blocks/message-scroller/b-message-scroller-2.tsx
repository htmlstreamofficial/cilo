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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Role = "user" | "assistant";
type ChatMessage = { id: string; role: Role; text: string };

const script: ChatMessage[] = [
  {
    id: "anchor-1",
    role: "user",
    text: "Where should a new turn settle when it arrives?",
  },
  {
    id: "anchor-2",
    role: "assistant",
    text: "Wherever the anchored role puts it. An anchored message scrolls near the top of the viewport, and everything after it flows in below.",
  },
  {
    id: "anchor-3",
    role: "user",
    text: "So anchoring my messages keeps each question in view while the reply grows.",
  },
  {
    id: "anchor-4",
    role: "assistant",
    text: "Exactly. Anchor replies instead and each answer starts at the top, which suits long answers that people read from the beginning.",
  },
  {
    id: "anchor-5",
    role: "user",
    text: "Switch the role and send again to compare.",
  },
  {
    id: "anchor-6",
    role: "assistant",
    text: "Each switch clears the thread, so every message you send lands under the rule you picked.",
  },
];

export function MessageScrollerAnchoring() {
  const [anchorRole, setAnchorRole] = React.useState<Role>("user");
  const [count, setCount] = React.useState(0);
  // A reset remounts the scroller by key, which clears its anchor spacing.
  const [session, setSession] = React.useState(0);
  const nextMessage = script[count];

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Anchoring Turns</CardTitle>
        <CardDescription>
          Choose which role settles near the top edge.
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset anchored turns"
            disabled={count === 0}
            onClick={() => {
              setCount(0);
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
        <MessageScrollerProvider>
          <MessageScroller key={session}>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {script.slice(0, count).map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === anchorRole}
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
      <CardFooter className="justify-between">
        <ToggleGroup
          aria-label="Anchored role"
          value={[anchorRole]}
          onValueChange={(value) => {
            const role = value[0];
            if (role !== "user" && role !== "assistant") return;
            setAnchorRole(role);
            setCount(0);
            setSession((value) => value + 1);
          }}
        >
          <ToggleGroupItem value="user">User</ToggleGroupItem>
          <ToggleGroupItem value="assistant">Assistant</ToggleGroupItem>
        </ToggleGroup>
        <Button
          size="icon"
          aria-label="Send message"
          disabled={!nextMessage}
          onClick={() => setCount((value) => value + 1)}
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
