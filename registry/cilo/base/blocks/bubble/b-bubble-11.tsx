"use client";

import * as React from "react";

import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";

const CHOICES = [
  "I forgot my password",
  "I need help with my subscription",
  "Something else, talk to a human",
];

const ANSWERS: Record<string, string> = {
  "I forgot my password":
    "No problem. I sent a reset link to the address on your account.",
  "I need help with my subscription":
    "Sure. Your plan renews on the 3rd; what would you like to change?",
  "Something else, talk to a human":
    "Connecting you with the support team now.",
};

// Quick replies are real buttons; the pick becomes the user's message, focus
// follows it, and the chat log announces the reply that arrives after it.
function QuickReplyBubbles() {
  const [choice, setChoice] = React.useState<string | null>(null);
  const sentRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (choice !== null) sentRef.current?.focus();
  }, [choice]);

  return (
    <div role="log" aria-label="Support chat" className="flex flex-col gap-4">
      <Bubble variant="muted">
        <span className="sr-only">Support:</span>
        <BubbleContent>How can I help you today?</BubbleContent>
      </Bubble>
      {choice === null ? (
        <BubbleGroup role="group" aria-label="Quick replies">
          {CHOICES.map((text) => (
            <Bubble key={text} variant="tinted" align="end">
              <BubbleContent
                render={
                  <button type="button" onClick={() => setChoice(text)} />
                }
              >
                {text}
              </BubbleContent>
            </Bubble>
          ))}
        </BubbleGroup>
      ) : (
        <>
          <Bubble align="end">
            <span className="sr-only">You:</span>
            <BubbleContent ref={sentRef} tabIndex={-1}>
              {choice}
            </BubbleContent>
          </Bubble>
          <Bubble variant="muted">
            <span className="sr-only">Support:</span>
            <BubbleContent>{ANSWERS[choice]}</BubbleContent>
          </Bubble>
        </>
      )}
    </div>
  );
}

export { QuickReplyBubbles };
