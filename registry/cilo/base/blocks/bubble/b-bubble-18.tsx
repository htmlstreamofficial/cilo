"use client";

import * as React from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const DRAFT =
  "Hi Maya, your order left the warehouse this morning and should arrive on Thursday.";

// Edit is a toggle that keeps its name: pressed, it swaps the bubble for a
// textarea with the same text; released, the edited text returns to the bubble.
function DraftedReplyBubble() {
  const [text, setText] = React.useState(DRAFT);
  const [editing, setEditing] = React.useState(false);
  const field = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    const node = field.current;

    if (editing && node) {
      node.focus();
      node.setSelectionRange(node.value.length, node.value.length);
    }
  }, [editing]);

  return (
    <div className="flex w-full max-w-sm flex-col items-end gap-2">
      {editing ? (
        <Textarea
          ref={field}
          aria-label="Reply to Maya"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      ) : (
        <Bubble align="end" variant="outline">
          <span className="sr-only">Your draft:</span>
          <BubbleContent>{text}</BubbleContent>
        </Bubble>
      )}
      <Button
        variant="outline"
        size="sm"
        aria-pressed={editing}
        onClick={() => setEditing(!editing)}
      >
        Edit
      </Button>
    </div>
  );
}

export { DraftedReplyBubble };
