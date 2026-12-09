"use client";

import * as React from "react";

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

// Typed number, not the literal 400, so its plural check still compiles.
const FIRST_TOTAL: number = 400;
const FOUND = 120;
const FOUND_AT = 6;
const STEP = 40;

// A simulated sync that finds an archive partway through: the total grows,
// so the fill moves back and a line explains the new scope.
function RevisedTotalProgress() {
  const [tick, setTick] = React.useState(0);
  const revised = tick >= FOUND_AT;
  const total = revised ? FIRST_TOTAL + FOUND : FIRST_TOTAL;
  const synced = Math.min(tick * STEP, total);
  const done = synced === total;

  React.useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setTick((t) => t + 1), 500);
    return () => clearTimeout(timer);
  }, [tick, done]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Progress
        value={synced}
        max={total}
        getAriaValueText={(_, value) =>
          `${value} of ${total} ${total === 1 ? "contact" : "contacts"}`
        }
      >
        <ProgressLabel>Syncing contacts</ProgressLabel>
        <ProgressValue>{(_, value) => `${value} of ${total}`}</ProgressValue>
      </Progress>
      <p role="status" className="text-xs text-muted-foreground">
        {done
          ? `All ${total} ${total === 1 ? "contact" : "contacts"} synced`
          : revised
            ? `Total revised from ${FIRST_TOTAL} to ${total}: found ${FOUND} more in Archive`
            : `Syncing ${FIRST_TOTAL} ${FIRST_TOTAL === 1 ? "contact" : "contacts"}`}
      </p>
    </div>
  );
}

export { RevisedTotalProgress };
