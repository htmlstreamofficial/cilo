"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";

type Phase = "running" | "failed" | "done";

const RUN_MS = 1500;

// One marker lives through the run: it keeps its place while the phase
// changes, and the button beside it stays mounted, disabled while it runs.
function MarkerRunStatus() {
  const [attempt, setAttempt] = React.useState(1);
  const [phase, setPhase] = React.useState<Phase>("running");

  React.useEffect(() => {
    if (phase !== "running") return;

    // The demo's first run fails and the next one passes; cleanup drops a
    // stale attempt's result.
    const timer = setTimeout(
      () => setPhase(attempt % 2 === 1 ? "failed" : "done"),
      RUN_MS,
    );
    return () => clearTimeout(timer);
  }, [attempt, phase]);

  function run() {
    setAttempt((current) => current + 1);
    setPhase("running");
  }

  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <Marker role="status" className="flex-1">
        <MarkerIcon>
          {phase === "running" && <Spinner />}
          {phase === "failed" && (
            <IconPlaceholder
              lucide="AlertCircleIcon"
              tabler="IconAlertCircle"
              hugeicons="AlertCircleIcon"
              phosphor="WarningCircleIcon"
              remixicon="RiErrorWarningLine"
            />
          )}
          {phase === "done" && (
            <IconPlaceholder
              lucide="CheckIcon"
              tabler="IconCheck"
              hugeicons="Tick02Icon"
              phosphor="CheckIcon"
              remixicon="RiCheckLine"
            />
          )}
        </MarkerIcon>
        <MarkerContent>
          {phase === "running" && (
            <span className="shimmer motion-reduce:shimmer-none">
              Running tests
            </span>
          )}
          {phase === "failed" && (
            <>
              <span className="text-destructive">Tests failed</span>, 3 failing
            </>
          )}
          {phase === "done" && "Ran tests in 14 s"}
        </MarkerContent>
      </Marker>
      <Button
        variant="outline"
        size="sm"
        disabled={phase === "running"}
        onClick={run}
      >
        {phase === "done" ? "Run again" : "Retry"}
      </Button>
    </div>
  );
}

export { MarkerRunStatus };
