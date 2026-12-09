"use client";

import * as React from "react";

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

const TOTAL = 512;
const STEP = 40;
const COUNTED_AT = 4;

// One tick of a simulated import: photos keep arriving while the folder is
// still being counted, and the total is known from tick COUNTED_AT on.
function UnknownThenMeasuredProgress() {
  const [tick, setTick] = React.useState(0);
  const imported = Math.min(tick * STEP, TOTAL);
  const known = tick >= COUNTED_AT;
  const done = imported === TOTAL;

  React.useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setTick((t) => t + 1), 400);
    return () => clearTimeout(timer);
  }, [tick, done]);

  // The status line changes once per phase, so ticks are never announced.
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Progress
        value={known ? imported : null}
        max={TOTAL}
        getAriaValueText={() =>
          known
            ? `${imported} of ${TOTAL} photos`
            : `${imported} imported, total not known yet`
        }
      >
        <ProgressLabel>Importing photos</ProgressLabel>
        <ProgressValue>
          {() => (known ? `${imported} of ${TOTAL}` : `${imported} so far`)}
        </ProgressValue>
      </Progress>
      <p role="status" className="text-xs text-muted-foreground">
        {done
          ? `All ${TOTAL} photos imported`
          : known
            ? `Found ${TOTAL} photos in the folder`
            : "Counting files · no percent until the total is known"}
      </p>
    </div>
  );
}

export { UnknownThenMeasuredProgress };
