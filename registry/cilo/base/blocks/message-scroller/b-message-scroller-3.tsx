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
import { Marker, MarkerContent } from "@/components/ui/marker";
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
} from "@/components/ui/message-scroller";

type ChatItem =
  | { id: string; type: "event"; text: string; scrollAnchor?: boolean }
  | {
      id: string;
      type: "message";
      sender: string;
      role: "assistant" | "participant";
      text: string;
      scrollAnchor?: boolean;
    };

const currentUser = "Nora";

const initialItems: ChatItem[] = [
  {
    id: "group-1",
    type: "message",
    sender: "Nora",
    role: "participant",
    text: "The launch checklist still shows two open items. Can someone confirm the rollout window?",
  },
  {
    id: "group-2",
    type: "message",
    sender: "Assistant",
    role: "assistant",
    text: "The window is Thursday 09:00–11:00 UTC. The open items are the status page copy and the on-call handoff; Theo owns both.",
  },
  {
    id: "group-3",
    type: "message",
    sender: "Nora",
    role: "participant",
    text: "Adding Theo to the chat.",
    scrollAnchor: true,
  },
];
const joinMarker: ChatItem = {
  id: "group-4",
  type: "event",
  text: "Theo joined the chat",
  scrollAnchor: true,
};
const joinMessage: ChatItem = {
  id: "group-5",
  type: "message",
  sender: "Theo",
  role: "participant",
  text: "Here. Status page copy is merged, handoff doc goes out tonight.",
};

export function MessageScrollerGroupChat() {
  const [step, setStep] = React.useState<"idle" | "joined" | "replied">("idle");
  // A reset remounts the scroller by key, which clears its anchor spacing.
  const [session, setSession] = React.useState(0);
  const items =
    step === "idle"
      ? initialItems
      : step === "joined"
        ? [...initialItems, joinMarker]
        : [...initialItems, joinMarker, joinMessage];

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Group Chat</CardTitle>
        <CardDescription>
          A join marker is a turn: it anchors like a message.
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset conversation"
            disabled={step === "idle"}
            onClick={() => {
              setStep("idle");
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
                {items.map((item) =>
                  item.type === "event" ? (
                    <MessageScrollerItem
                      key={item.id}
                      scrollAnchor={item.scrollAnchor}
                    >
                      <Marker variant="separator">
                        <MarkerContent>{item.text}</MarkerContent>
                      </Marker>
                    </MessageScrollerItem>
                  ) : (
                    <MessageScrollerItem
                      key={item.id}
                      messageId={item.id}
                      scrollAnchor={item.scrollAnchor}
                    >
                      <Message
                        align={item.sender === currentUser ? "end" : "start"}
                      >
                        <MessageContent>
                          {item.sender !== currentUser && (
                            <MessageHeader>{item.sender}</MessageHeader>
                          )}
                          <Bubble
                            variant={
                              item.sender === currentUser
                                ? "muted"
                                : item.role === "assistant"
                                  ? "ghost"
                                  : "tinted"
                            }
                          >
                            <BubbleContent>{item.text}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ),
                )}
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
          disabled={step === "replied"}
          onClick={() => setStep(step === "idle" ? "joined" : "replied")}
        >
          {step === "idle" ? "Add Theo" : "Send Message as Theo"}
        </Button>
      </CardFooter>
    </Card>
  );
}
