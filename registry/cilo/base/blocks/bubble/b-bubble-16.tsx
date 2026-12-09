"use client";

import * as React from "react";

import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";

type Decision = "pending" | "approved" | "declined";

// A question keeps its actions in the reactions slot of the bubble that asked;
// once decided they go, the outcome is a new message and focus moves onto it.
function ConfirmationBubble() {
  const [decision, setDecision] = React.useState<Decision>("pending");
  const outcomeRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (decision !== "pending") outcomeRef.current?.focus();
  }, [decision]);

  return (
    <div className="flex flex-col gap-8">
      <Bubble variant="outline">
        <span className="sr-only">Assistant:</span>
        <BubbleContent>
          The lockfile changed. Run{" "}
          <code className="font-mono text-xs">pnpm install</code> before the
          build?
        </BubbleContent>
        {decision === "pending" ? (
          <BubbleReactions role="group" aria-label="Confirm the install">
            <Button size="sm" onClick={() => setDecision("approved")}>
              Run it
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDecision("declined")}
            >
              Not now
            </Button>
          </BubbleReactions>
        ) : null}
      </Bubble>
      {decision !== "pending" ? (
        <Bubble variant="muted">
          <span className="sr-only">Assistant:</span>
          <BubbleContent ref={outcomeRef} tabIndex={-1}>
            {decision === "approved"
              ? "Installing dependencies, then starting the build."
              : "Skipping the install. The build will use the current node_modules."}
          </BubbleContent>
        </Bubble>
      ) : null}
    </div>
  );
}

export { ConfirmationBubble };
