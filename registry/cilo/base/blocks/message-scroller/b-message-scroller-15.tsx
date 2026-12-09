"use client";

import * as React from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Card,
  CardContent,
  CardDescription,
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

const currentUser = "Marco Bianchi";

const messages = [
  {
    id: "unread-1",
    sender: "Priya Shah",
    text: "Can we move the Hamburg pallet pickup to Thursday?",
  },
  {
    id: "unread-2",
    sender: "Marco Bianchi",
    text: "Checking with the carrier now.",
  },
  {
    id: "unread-3",
    sender: "Lena Vogel",
    text: "The warehouse closes at 16:00 on Thursday, so it has to be a morning slot.",
  },
  {
    id: "unread-4",
    sender: "Marco Bianchi",
    text: "Noted, I asked for anything before noon.",
  },
  {
    id: "unread-5",
    sender: "Lena Vogel",
    text: "Dock 4 is free all morning if that helps.",
  },
  {
    id: "unread-6",
    sender: "Priya Shah",
    text: "The carrier confirmed 10:00 on Thursday.",
  },
  {
    id: "unread-7",
    sender: "Priya Shah",
    text: "They need the CMR copy before they arrive.",
  },
  {
    id: "unread-8",
    sender: "Lena Vogel",
    text: "I'll tell the warehouse to stage the pallets at dock 4.",
  },
  {
    id: "unread-9",
    sender: "Priya Shah",
    text: "Marco, can you confirm the CMR is in the shared folder?",
  },
] satisfies { id: string; sender: string; text: string }[];

// The first message the reader hasn't seen; everything from it on is unread.
const FIRST_UNREAD = 5;

// The unread separator is the only scrollAnchor, so last-anchor opens the
// thread there, with a peek of the last read message above it.
function MessageScrollerFirstUnread() {
  const unread = messages.length - FIRST_UNREAD;
  const noun = unread === 1 ? "message" : "messages";

  return (
    <Card className="h-140 w-full max-w-sm">
      <CardHeader className="border-b">
        <CardTitle>Hamburg Pickup</CardTitle>
        <CardDescription>
          Opens where you stopped reading, not at the end.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 flex-1">
        <MessageScrollerProvider defaultScrollPosition="last-anchor">
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {messages.map((message, index) => (
                  <React.Fragment key={message.id}>
                    {index === FIRST_UNREAD && (
                      <MessageScrollerItem scrollAnchor>
                        <Marker
                          variant="separator"
                          role="separator"
                          aria-label={`${unread} unread ${noun} below`}
                        >
                          <MarkerContent>
                            {unread} unread {noun}
                          </MarkerContent>
                        </Marker>
                      </MessageScrollerItem>
                    )}
                    <MessageScrollerItem messageId={message.id}>
                      <Message
                        align={message.sender === currentUser ? "end" : "start"}
                      >
                        <MessageContent>
                          {message.sender !== currentUser && (
                            <MessageHeader>{message.sender}</MessageHeader>
                          )}
                          <Bubble
                            variant={
                              message.sender === currentUser
                                ? "muted"
                                : "tinted"
                            }
                          >
                            <BubbleContent>{message.text}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  </React.Fragment>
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

export { MessageScrollerFirstUnread };
