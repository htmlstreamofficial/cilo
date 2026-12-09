"use client";

import * as React from "react";

import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";

type Reaction = {
  emoji: string;
  name: string;
  count: number;
  mine: boolean;
};

const INITIAL: Reaction[] = [
  { emoji: "👍", name: "thumbs up", count: 3, mine: false },
  { emoji: "🔥", name: "fire", count: 1, mine: true },
];

// Interactive reactions are toggle buttons: aria-pressed and the primary
// variant (the one that reads on a muted pill) say a reaction is yours.
function ToggleReactions() {
  const [reactions, setReactions] = React.useState(INITIAL);

  function toggle(name: string) {
    setReactions((current) =>
      current.map((reaction) =>
        reaction.name === name
          ? {
              ...reaction,
              mine: !reaction.mine,
              count: reaction.count + (reaction.mine ? -1 : 1),
            }
          : reaction,
      ),
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <Bubble variant="muted">
        <span className="sr-only">Jordan:</span>
        <BubbleContent>
          Shipped the new onboarding flow. Reactions welcome.
        </BubbleContent>
        <BubbleReactions role="group" aria-label="Reactions">
          {reactions.map((reaction) => (
            <Button
              key={reaction.name}
              variant={reaction.mine ? "default" : "ghost"}
              size="sm"
              aria-pressed={reaction.mine}
              aria-label={`${reaction.name}, ${reaction.count}`}
              onClick={() => toggle(reaction.name)}
            >
              <span aria-hidden="true">{reaction.emoji}</span>
              <span className="tabular-nums">{reaction.count}</span>
            </Button>
          ))}
        </BubbleReactions>
      </Bubble>
    </div>
  );
}

export { ToggleReactions };
