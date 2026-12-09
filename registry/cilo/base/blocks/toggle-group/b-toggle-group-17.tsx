"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const SOURCES = [
  { value: "all", label: "All sources", count: 64 },
  { value: "google", label: "Google", count: 18 },
  { value: "booking", label: "Booking", count: 31 },
  { value: "tripadvisor", label: "Tripadvisor", count: 15 },
  { value: "expedia", label: "Expedia", count: 0 },
];

// The chosen label turns medium inside a cell that already holds its medium width,
// so choosing never nudges a neighbour; one source always stays chosen.
function SegmentedFilterWithCounts() {
  const [source, setSource] = React.useState("google");
  const current = SOURCES.find((s) => s.value === source)!;

  return (
    <div className="flex flex-col gap-3">
      <ToggleGroup
        aria-label="Source"
        value={[source]}
        onValueChange={(value) => {
          if (value[0]) setSource(value[0]);
        }}
        className="flex-wrap"
      >
        {SOURCES.map((s) => (
          <ToggleGroupItem
            key={s.value}
            value={s.value}
            disabled={s.count === 0}
          >
            <span className="grid">
              <span
                className={cn(
                  "col-start-1 row-start-1",
                  s.value === source && "font-medium",
                )}
              >
                {s.label}
              </span>
              <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 font-medium"
              >
                {s.label}
              </span>
            </span>{" "}
            <span className="text-xs text-muted-foreground tabular-nums">
              {s.count}{" "}
              <span className="sr-only">
                {s.count === 1 ? "review" : "reviews"}
              </span>
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        Showing {current.count} {current.count === 1 ? "review" : "reviews"}
        {source === "all" ? "" : ` from ${current.label}`}.
      </p>
    </div>
  );
}

export { SegmentedFilterWithCounts };
