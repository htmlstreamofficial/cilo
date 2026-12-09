"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";

const ANSWER =
  "The catalog was stale because the merge took one side of r/ by hand. I rebuilt the static output from the manifests, and the CI diff is clean again.";

const WORDS = ANSWER.split(" ");

// A streaming answer grows in one busy bubble; a hidden status reads it once it
// settles, and a stopped answer is marked Stopped so it never reads as complete.
function StreamingBubble({ interval = 60 }: { interval?: number }) {
  const [shown, setShown] = React.useState(0);
  const [stopped, setStopped] = React.useState(false);
  const streaming = !stopped && shown < WORDS.length;

  React.useEffect(() => {
    if (!streaming) return;
    const timer = setInterval(() => setShown((count) => count + 1), interval);

    return () => clearInterval(timer);
  }, [interval, streaming]);

  function replay() {
    setShown(0);
    setStopped(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <Bubble align="end">
        <span className="sr-only">You:</span>
        <BubbleContent>Why was the catalog stale?</BubbleContent>
      </Bubble>
      <Bubble variant="ghost">
        <span className="sr-only">Assistant:</span>
        <BubbleContent aria-busy={streaming}>
          {shown === 0 ? (
            <span className="shimmer text-muted-foreground">Thinking…</span>
          ) : (
            WORDS.slice(0, shown).join(" ")
          )}
        </BubbleContent>
        {stopped && (
          <span className="text-xs text-muted-foreground">Stopped</span>
        )}
        <p role="status" className="sr-only">
          {streaming
            ? null
            : `${WORDS.slice(0, shown).join(" ")}${stopped ? " (stopped)" : ""}`}
        </p>
        {streaming ? (
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => setStopped(true)}
          >
            <IconPlaceholder
              lucide="SquareIcon"
              hugeicons="StopIcon"
              phosphor="StopIcon"
              tabler="IconPlayerStop"
              remixicon="RiStopLine"
              data-icon="inline-start"
            />
            Stop
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            className="self-start"
            onClick={replay}
          >
            <IconPlaceholder
              lucide="RefreshCwIcon"
              hugeicons="RefreshIcon"
              phosphor="ArrowsClockwiseIcon"
              tabler="IconRefresh"
              remixicon="RiRefreshLine"
              data-icon="inline-start"
            />
            Replay
          </Button>
        )}
      </Bubble>
    </div>
  );
}

export { StreamingBubble };
