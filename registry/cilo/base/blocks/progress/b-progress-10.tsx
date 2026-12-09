"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

type State = "stopped" | "running" | "done";

const TOTAL = 100;
const KEPT = 62;
const STEP = 4;

function statusOf(state: State, from: number) {
  if (state === "stopped") {
    return `${KEPT} imported · row ${KEPT + 1} failed: the supplier feed timed out`;
  }
  if (state === "done") return `All ${TOTAL} products imported`;

  return from === 0
    ? "Started over from 0"
    : `Retrying from row ${from + 1}; ${from} kept`;
}

// The batch stopped on one bad row. Retry goes on from the kept rows; Start
// over says first that the bar goes back to 0.
function RetryKeptProgress() {
  const [state, setState] = React.useState<State>("stopped");
  const [imported, setImported] = React.useState(KEPT);
  const [from, setFrom] = React.useState(KEPT);
  const status = React.useRef<HTMLParagraphElement>(null);

  // The step that fills the bar finishes the import in the same update.
  React.useEffect(() => {
    if (state !== "running") return;
    const timer = setTimeout(() => {
      const next = Math.min(imported + STEP, TOTAL);
      setImported(next);
      if (next === TOTAL) setState("done");
    }, 200);
    return () => clearTimeout(timer);
  }, [state, imported]);

  // Both buttons leave once the run starts, so focus moves to the status line.
  const run = (start: number) => {
    setFrom(start);
    setImported(start);
    setState("running");
    requestAnimationFrame(() => status.current?.focus());
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Progress
        value={imported}
        max={TOTAL}
        getAriaValueText={(_, value) =>
          `${state === "stopped" ? "Stopped at " : ""}${value} of ${TOTAL} products`
        }
      >
        <ProgressLabel>Importing products</ProgressLabel>
        <ProgressValue>
          {(_, value) =>
            `${state === "stopped" ? "Stopped · " : ""}${value} of ${TOTAL}`
          }
        </ProgressValue>
      </Progress>
      <p
        ref={status}
        tabIndex={-1}
        role="status"
        className="text-xs text-muted-foreground outline-none"
      >
        {statusOf(state, from)}
      </p>
      {state === "stopped" && (
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => run(KEPT)}>
            Retry from row {KEPT + 1}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => run(0)}>
            Start over from 0
          </Button>
        </div>
      )}
    </div>
  );
}

export { RetryKeptProgress };
