"use client";

import * as React from "react";
import { cva } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Spinner } from "@/components/ui/spinner";

type Phase = "idle" | "refreshing" | "failed";

const status = cva("", {
  variants: {
    failed: { true: "text-destructive", false: "text-muted-foreground" },
  },
});

// Only Refresh is busy while it runs; Details and Export stay usable, and a
// failure keeps the last summary and puts Retry on Refresh alone.
function IndependentPendingButtonGroup() {
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [asOf, setAsOf] = React.useState("09:40");
  const [message, setMessage] = React.useState("");
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  React.useEffect(() => () => clearTimeout(timer.current), []);

  // The demo's first refresh fails, as a busy report server would.
  function refresh() {
    attempts.current += 1;
    const attempt = attempts.current;
    setPhase("refreshing");
    setMessage("");
    timer.current = setTimeout(() => {
      if (attempt === 1) {
        setPhase("failed");
        setMessage("Couldn't refresh; the 09:40 summary is kept.");
        return;
      }

      setPhase("idle");
      setAsOf("09:52");
      setMessage("Summary refreshed.");
    }, 1000);
  }

  return (
    <div className="flex flex-col items-start gap-2 text-sm">
      <p className="text-muted-foreground">Summary from {asOf}</p>
      <ButtonGroup aria-label="Summary actions">
        <Button
          variant="outline"
          disabled={phase === "refreshing"}
          onClick={refresh}
        >
          {phase === "refreshing" && (
            <Spinner data-icon="inline-start" aria-hidden="true" />
          )}
          {phase === "refreshing"
            ? "Refreshing…"
            : phase === "failed"
              ? "Retry refresh"
              : "Refresh summary"}
        </Button>
        <Button variant="outline" onClick={() => setMessage("Details opened.")}>
          Details
        </Button>
        <Button variant="outline" onClick={() => setMessage("Export started.")}>
          Export
        </Button>
      </ButtonGroup>
      <p role="status" className={status({ failed: phase === "failed" })}>
        {message}
      </p>
    </div>
  );
}

export { IndependentPendingButtonGroup };
