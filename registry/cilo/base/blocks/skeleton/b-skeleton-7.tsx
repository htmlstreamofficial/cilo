"use client";

import * as React from "react";

import { Skeleton } from "@/components/ui/skeleton";

const SLOTS = [
  { id: "spend", label: "Spend", value: "$48,210", delay: 600 },
  { id: "orders", label: "Orders", value: "1,617", delay: 1200 },
  { id: "returns", label: "Returns", value: "2.4%", delay: 1800 },
];

// The report is laid out before its data: each slot keeps its final shape as a
// placeholder and fills in on its own, so nothing moves when a value lands.
function SkeletonSlots() {
  const [ready, setReady] = React.useState<string[]>([]);

  React.useEffect(() => {
    const timers = SLOTS.map((slot) =>
      setTimeout(() => setReady((ids) => [...ids, slot.id]), slot.delay),
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  const loading = ready.length < SLOTS.length;

  return (
    <div className="grid w-full max-w-md grid-cols-1 gap-4 sm:grid-cols-3">
      <span role="status" className="sr-only">
        {loading ? "Loading report" : "Report loaded"}
      </span>
      {SLOTS.map((slot) => {
        const isReady = ready.includes(slot.id);

        return (
          <div
            key={slot.id}
            aria-busy={!isReady}
            className="flex flex-col gap-2 rounded-lg border p-4"
          >
            <span className="text-sm text-muted-foreground">{slot.label}</span>
            {isReady ? (
              <span className="h-7 text-xl font-semibold tabular-nums">
                {slot.value}
              </span>
            ) : (
              <Skeleton className="h-7 w-20" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export { SkeletonSlots };
