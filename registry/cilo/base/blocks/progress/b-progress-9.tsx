"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

type State = "running" | "paused" | "cancelling" | "cancelled" | "done";

const TOTAL = 100;
const STEP = 5;

const READOUT: Record<State, string> = {
  running: "",
  paused: "Paused · ",
  cancelling: "Cancelling · ",
  cancelled: "Cancelled · ",
  done: "",
};

function statusOf(state: State, exported: number) {
  if (state === "cancelled") {
    return `${exported} records kept in Drafts · the rest weren't exported`;
  }
  if (state === "done") return `All ${TOTAL} records exported`;

  return state === "cancelling" ? "Stopping the export…" : null;
}

// Pause keeps the place and Resume goes on from it; Cancel waits for the job
// to confirm, then says what happened to the records already exported.
function PauseCancelProgress() {
  const [state, setState] = React.useState<State>("running");
  const [exported, setExported] = React.useState(0);
  const restart = React.useRef<HTMLButtonElement>(null);
  const pause = React.useRef<HTMLButtonElement>(null);
  const focusNext = React.useRef(false);

  // The step that fills the bar finishes the export in the same update.
  React.useEffect(() => {
    if (state === "running") {
      const timer = setTimeout(() => {
        const next = exported + STEP;
        setExported(next);
        if (next === TOTAL) setState("done");
      }, 300);
      return () => clearTimeout(timer);
    }
    if (state === "cancelling") {
      const timer = setTimeout(() => setState("cancelled"), 1200);
      return () => clearTimeout(timer);
    }
  }, [state, exported]);

  // The pressed button can leave with its state; focus follows its stand-in.
  React.useEffect(() => {
    if (!focusNext.current) return;
    if (state === "cancelled") restart.current?.focus();
    if (state === "running") pause.current?.focus();
    if (state === "cancelled" || state === "running") focusNext.current = false;
  }, [state]);

  const startOver = () => {
    focusNext.current = true;
    setExported(0);
    setState("running");
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Progress
        value={exported}
        max={TOTAL}
        getAriaValueText={(_, value) =>
          `${READOUT[state]}${value} of ${TOTAL} records`
        }
      >
        <ProgressLabel>Exporting records</ProgressLabel>
        <ProgressValue>
          {(_, value) => `${READOUT[state]}${value} of ${TOTAL}`}
        </ProgressValue>
      </Progress>
      <p role="status" className="text-xs text-muted-foreground">
        {statusOf(state, exported)}
      </p>
      <div className="flex gap-2">
        {state === "cancelled" || state === "done" ? (
          <Button ref={restart} variant="outline" size="sm" onClick={startOver}>
            Start new export
          </Button>
        ) : (
          <>
            <Button
              ref={pause}
              variant="outline"
              size="sm"
              disabled={state === "cancelling"}
              onClick={() =>
                setState(state === "paused" ? "running" : "paused")
              }
            >
              {state === "paused" ? "Resume" : "Pause"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={state === "cancelling"}
              onClick={() => {
                focusNext.current = true;
                setState("cancelling");
              }}
            >
              {state === "cancelling" ? "Cancelling…" : "Cancel"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export { PauseCancelProgress };
