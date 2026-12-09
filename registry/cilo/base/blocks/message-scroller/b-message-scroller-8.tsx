"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const animations = [
  { value: "fade", label: "Fade" },
  { value: "slide-up", label: "Slide Up" },
  { value: "zoom", label: "Zoom" },
];

const script = [
  { id: "animate-1", role: "user", text: "How do new messages enter?" },
  {
    id: "animate-2",
    role: "assistant",
    text: "Your messages play the selected animation as they are added. Replies appear in place.",
  },
  { id: "animate-3", role: "user", text: "Try a different one." },
  {
    id: "animate-4",
    role: "assistant",
    text: "Each message keeps the animation it was sent with, so switching presets only affects what comes next.",
  },
  { id: "animate-5", role: "user", text: "And with reduced motion?" },
  {
    id: "animate-6",
    role: "assistant",
    text: "With reduced motion on, messages appear without animating.",
  },
] satisfies { id: string; role: "user" | "assistant"; text: string }[];

type SentMessage = (typeof script)[number] & { animation?: string };

export function MessageScrollerAnimation() {
  const [animation, setAnimation] = React.useState("fade");
  const [messages, setMessages] = React.useState<SentMessage[]>([]);
  // A reset remounts the scroller by key, which clears its anchor spacing.
  const [session, setSession] = React.useState(0);
  const nextMessage = script[messages.length];
  const reply = script[messages.length + 1];

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Animation</CardTitle>
        <CardDescription>
          Choose how your messages enter the conversation.
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset animated messages"
            disabled={messages.length === 0}
            onClick={() => {
              setMessages([]);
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
                {messages.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
                  >
                    <div
                      className={cn(
                        message.animation === "fade" &&
                          "animate-in fade-in duration-200",
                        message.animation === "slide-up" &&
                          "animate-in fade-in slide-in-from-bottom-2 duration-300",
                        message.animation === "zoom" &&
                          "animate-in fade-in zoom-in-95 duration-200",
                        "motion-reduce:animate-none",
                      )}
                    >
                      <Message
                        align={message.role === "user" ? "end" : "start"}
                      >
                        <MessageContent>
                          <Bubble
                            variant={
                              message.role === "user" ? "muted" : "ghost"
                            }
                          >
                            <BubbleContent>{message.text}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </div>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
      <CardFooter className="justify-between border-t">
        <Select
          items={animations}
          value={animation}
          onValueChange={(value) => value && setAnimation(value)}
        >
          <SelectTrigger aria-label="Animation preset">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {animations.map((preset) => (
                <SelectItem key={preset.value} value={preset.value}>
                  {preset.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button
          size="icon"
          aria-label="Send message"
          disabled={!nextMessage || !reply}
          onClick={() => {
            if (!nextMessage || !reply) return;
            setMessages((current) => [
              ...current,
              { ...nextMessage, animation },
              reply,
            ]);
          }}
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
