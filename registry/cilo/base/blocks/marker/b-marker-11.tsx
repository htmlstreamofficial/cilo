"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

const steps = [
  {
    kind: "search",
    text: "steel erection permit status",
    sources: ["permits.city.example", "buildingcode.example", "news.example"],
    time: "1.2 s",
  },
  {
    kind: "open",
    text: "Permit BLD-2026-04417, structural steel",
    sources: [],
    time: "2.6 s",
  },
  {
    kind: "search",
    text: "mill lead times for W12 beams",
    sources: ["steelmill.example", "supplier.example"],
    time: "300 ms",
  },
] as const;

// A log of the steps an agent already took: each bordered marker is a list
// item, with what it found under the step and the time it took at the end.
function MarkerResearchTrail() {
  return (
    <ol
      aria-label="Research trail"
      className="flex w-full max-w-md flex-col gap-3"
    >
      {steps.map((step) => (
        <Marker key={step.text} variant="border" render={<li />}>
          <MarkerIcon>
            {step.kind === "search" ? (
              <IconPlaceholder
                lucide="SearchIcon"
                tabler="IconSearch"
                hugeicons="Search01Icon"
                phosphor="MagnifyingGlassIcon"
                remixicon="RiSearchLine"
              />
            ) : (
              <IconPlaceholder
                lucide="GlobeIcon"
                tabler="IconWorld"
                hugeicons="Globe02Icon"
                phosphor="GlobeIcon"
                remixicon="RiGlobalLine"
              />
            )}
          </MarkerIcon>
          <MarkerContent className="flex flex-1 flex-col">
            <span>
              <span className="sr-only">
                {step.kind === "search" ? "Searched " : "Opened "}
              </span>
              {step.text}
            </span>
            {step.sources.length > 0 && (
              <span className="text-muted-foreground">
                {step.sources.length} sources: {step.sources.join(", ")}
              </span>
            )}
          </MarkerContent>
          <span className="shrink-0 text-muted-foreground tabular-nums">
            <span className="sr-only">took </span>
            {step.time}
          </span>
        </Marker>
      ))}
    </ol>
  );
}

export { MarkerResearchTrail };
