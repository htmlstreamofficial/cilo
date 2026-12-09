"use client";

import * as React from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";

const REPLY = "Yes, approved this morning.";

// Typing is a passing state, not a message: it sits outside the log, expires
// on its own, and only the reply that follows is announced, once.
function TypingIndicatorBubble() {
  const [typing, setTyping] = React.useState(false);
  const [replied, setReplied] = React.useState(false);

  React.useEffect(() => {
    const start = setTimeout(() => setTyping(true), 800);
    const reply = setTimeout(() => {
      setTyping(false);
      setReplied(true);
    }, 3200);

    return () => {
      clearTimeout(start);
      clearTimeout(reply);
    };
  }, []);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2 text-sm">
      <div role="log" aria-label="Conversation" className="flex flex-col gap-2">
        <Bubble align="end">
          <BubbleContent>
            <span className="sr-only">You: </span>Is the permit in?
          </BubbleContent>
        </Bubble>
        {replied && (
          <Bubble variant="muted">
            <BubbleContent>
              <span className="sr-only">Ana: </span>
              {REPLY}
            </BubbleContent>
          </Bubble>
        )}
      </div>
      {typing && (
        <div className="flex flex-col items-start gap-1">
          <Bubble variant="muted" aria-hidden="true">
            <BubbleContent>
              <span className="flex gap-1 py-1">
                <span className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" />
                <span className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" />
                <span className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" />
              </span>
            </BubbleContent>
          </Bubble>
          <span className="text-xs text-muted-foreground">Ana is typing…</span>
        </div>
      )}
    </div>
  );
}

export { TypingIndicatorBubble };
