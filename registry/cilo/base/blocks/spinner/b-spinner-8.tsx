"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type Phase = "running" | "stopping" | "stopped";

const ACTIVITY = "Reading the delivery notes";

// Stand-in for the run's own stop request, which its owner acknowledges later.
function requestStop() {
  return new Promise<void>((resolve) => setTimeout(resolve, 800));
}

function spokenOf(phase: Phase, failed: boolean) {
  if (phase === "stopping") return "Stopping";
  if (phase === "stopped") return "";

  return failed ? `Couldn't stop. ${ACTIVITY}` : ACTIVITY;
}

// The live region holds the activity's words; the ticking seconds sit outside it,
// so they are never read out. Stopped is shown only once onStop has settled.
function RunStatusLine({
  onStop = requestStop,
}: {
  onStop?: () => Promise<void> | void;
}) {
  const [phase, setPhase] = React.useState<Phase>("running");
  const [failed, setFailed] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(0);
  const startedRef = React.useRef(0);
  const mountedRef = React.useRef(true);
  const stoppedRef = React.useRef<HTMLParagraphElement>(null);

  React.useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  React.useEffect(() => {
    if (phase === "stopped") {
      return;
    }
    if (!startedRef.current) {
      startedRef.current = Date.now();
    }
    const id = setInterval(
      () => setElapsed(Date.now() - startedRef.current),
      100,
    );

    return () => clearInterval(id);
  }, [phase]);

  async function stop() {
    if (phase !== "running") {
      return;
    }
    setPhase("stopping");
    setFailed(false);
    try {
      await onStop();
    } catch {
      // The run goes on: the row keeps its Stop button, enabled again.
      if (mountedRef.current) {
        setPhase("running");
        setFailed(true);
      }

      return;
    }
    if (!mountedRef.current) {
      return;
    }
    setElapsed(Date.now() - startedRef.current);
    setPhase("stopped");
    // Stop leaves with its row; the stopped line takes focus and is read once.
    requestAnimationFrame(() => stoppedRef.current?.focus());
  }

  const seconds = `${(elapsed / 1000).toFixed(1)} s`;
  const spoken = spokenOf(phase, failed);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <span role="status" className="sr-only">
        {spoken}
      </span>
      {phase === "stopped" ? (
        <p
          ref={stoppedRef}
          tabIndex={-1}
          className="text-sm text-muted-foreground tabular-nums"
        >
          Stopped after {seconds}
        </p>
      ) : (
        <>
          <div className="flex items-center gap-2 text-sm">
            <Spinner aria-hidden />
            <span className="min-w-0 flex-1">{ACTIVITY}</span>
            <span className="text-muted-foreground tabular-nums">
              {seconds}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={stop}
              disabled={phase === "stopping"}
            >
              {phase === "stopping" ? "Stopping…" : "Stop"}
            </Button>
          </div>
          {failed ? (
            <p className="text-sm text-destructive">
              Couldn&apos;t stop. The run is still going.
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}

export { RunStatusLine };
