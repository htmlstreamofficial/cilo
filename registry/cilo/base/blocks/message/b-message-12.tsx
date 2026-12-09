"use client";

import * as React from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";

const replies = [
  {
    id: "r1",
    initials: "BO",
    sender: "Ben Okafor",
    text: "The site engineer, after the cover check.",
  },
  { id: "r2", initials: "KL", sender: "Kai Lund", text: "I'm on site at 10." },
  { id: "r3", initials: "AR", sender: "Ana Ruiz", text: "Great, thanks." },
];

// The footer button shows the thread's replies right under the message and
// keeps focus; the replies stay in the DOM, hidden, so the button controls them.
function MessageThreadReplies() {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Message>
        <MessageAvatar>
          <Avatar aria-hidden>
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>
            <span className="flex items-center gap-1">
              <bdi className="text-foreground">Ana Ruiz</bdi>
              <span aria-hidden>·</span>
              <time dateTime="2026-10-12T09:58">09:58</time>
            </span>
          </MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>Who signs off the rebar inspection?</BubbleContent>
          </Bubble>
          <MessageFooter>
            <Button
              variant="ghost"
              size="xs"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Hide replies" : "3 replies · last 10:12"}
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
      <div
        id={id}
        role="group"
        aria-label="Replies to Ana Ruiz"
        hidden={!open}
        className="ms-10 border-s ps-3"
      >
        <MessageGroup>
          {replies.map((reply) => (
            <Message key={reply.id}>
              <MessageAvatar>
                <Avatar aria-hidden size="sm">
                  <AvatarFallback>{reply.initials}</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <span className="sr-only">
                  <bdi>{reply.sender}</bdi>:
                </span>
                <Bubble variant="muted">
                  <BubbleContent>{reply.text}</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          ))}
        </MessageGroup>
      </div>
    </div>
  );
}

export { MessageThreadReplies };
