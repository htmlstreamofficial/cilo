"use client";

import * as React from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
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
} from "@/components/ui/message-scroller";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Position = "start" | "end" | "last-anchor";

const positions: { value: Position; label: string }[] = [
  { value: "start", label: "Start" },
  { value: "last-anchor", label: "Last Turn" },
  { value: "end", label: "End" },
];

const messages = [
  {
    id: "open-1",
    role: "user",
    text: "Pick up where we left off on the onboarding emails.",
  },
  {
    id: "open-2",
    role: "assistant",
    text: "We had drafted the welcome email and the day-three tips email. The open question was whether the day-seven email should ask for a review or offer a setup call.",
  },
  {
    id: "open-3",
    role: "user",
    text: "Let's offer the setup call. Reviews can wait until day thirty.",
  },
  {
    id: "open-4",
    role: "assistant",
    text: "Agreed. The day-seven email now leads with the setup call, links the calendar, and mentions the three features people most often miss in their first week.",
  },
  {
    id: "open-5",
    role: "user",
    text: "Write the day-thirty review request next.",
  },
  {
    id: "open-6",
    role: "assistant",
    text: "Subject: One month in — how is it going? Thanks for spending your first month with us. If the product has earned it, a short review helps other teams find it. If something is still in your way, reply to this email instead and it reaches the team that builds the feature you are stuck on. Either answer helps us more than silence. We read every reply, and the most common ones shape what we build next. Below the reply link, the email lists the setup call once more for anyone who missed it, and a link to the changelog so people can see what arrived since they signed up. The footer keeps the unsubscribe link and the mailing address, and the plain-text version repeats every link in full. Send time follows the account owner's time zone, on the morning of day thirty, and the email is skipped for anyone who already left a review or booked a call in the past two weeks, so nobody gets asked twice. For the review link itself, the email points to the platform the customer signed up from, falling back to the general review page. Replies go to a shared inbox that support triages daily; anything that reads like a bug report is filed with the product area it mentions. After two weeks, the replies are summarized for the monthly product review, and the three most common blockers get an owner and a date. The email is tested in the four clients most of our customers use, in light and dark mode, and the subject line is A/B tested against a shorter variant for the first two weeks.",
  },
] satisfies { id: string; role: "user" | "assistant"; text: string }[];

export function MessageScrollerOpeningPosition() {
  const [position, setPosition] = React.useState<Position>("last-anchor");

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Opening Position</CardTitle>
        <CardDescription>
          Choose where a saved transcript opens.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 flex-1">
        <MessageScrollerProvider defaultScrollPosition={position}>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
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
      <CardFooter className="border-t">
        <Tabs
          className="w-full"
          value={position}
          onValueChange={(value) => {
            if (
              value === "start" ||
              value === "end" ||
              value === "last-anchor"
            ) {
              setPosition(value);
            }
          }}
        >
          <TabsList className="w-full">
            {positions.map((option) => (
              <TabsTrigger key={option.value} value={option.value}>
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardFooter>
    </Card>
  );
}
