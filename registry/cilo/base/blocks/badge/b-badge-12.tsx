"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Status = "onTrack" | "atRisk" | "offTrack";

const STATUSES: Record<Status, { label: string; definition: string }> = {
  onTrack: {
    label: "On track",
    definition: "Milestones are on schedule; nothing needs a decision.",
  },
  atRisk: {
    label: "At risk",
    definition: "A milestone may slip; the owner has a recovery plan.",
  },
  offTrack: {
    label: "Off track",
    definition:
      "A milestone has slipped; it needs a decision on scope or date.",
  },
};

const PROJECTS: { name: string; status: Status }[] = [
  { name: "Checkout redesign", status: "onTrack" },
  { name: "Warehouse scanner app", status: "atRisk" },
  { name: "Supplier portal", status: "offTrack" },
];

const KEYS = Object.keys(STATUSES) as Status[];

// A status word means the same in every row, so its definition is written once,
// in a legend touch can read; hover or focus on a badge shows it there too.
function StatusDefinitionTooltip() {
  const id = React.useId();

  return (
    <div className="w-full max-w-sm text-sm">
      <ul className="flex flex-col divide-y">
        {PROJECTS.map((project) => {
          const status = STATUSES[project.status];
          return (
            <li key={project.name} className="flex items-center gap-3 py-2.5">
              <span className="flex-1 font-medium">{project.name}</span>
              <Tooltip>
                <TooltipTrigger
                  aria-describedby={`${id}-${project.status}`}
                  render={
                    <Badge
                      variant="outline"
                      render={<button type="button" />}
                    />
                  }
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full",
                      project.status === "onTrack" && "bg-success",
                      project.status === "atRisk" && "bg-warning",
                      project.status === "offTrack" && "bg-destructive",
                    )}
                  />
                  {status.label}
                </TooltipTrigger>
                <TooltipContent>{status.definition}</TooltipContent>
              </Tooltip>
            </li>
          );
        })}
      </ul>
      <dl className="mt-3 flex flex-col gap-1.5 border-t pt-3 text-xs">
        {KEYS.map((key) => (
          <div key={key} className="flex gap-2">
            <dt className="flex shrink-0 items-center gap-1.5 font-medium">
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 rounded-full",
                  key === "onTrack" && "bg-success",
                  key === "atRisk" && "bg-warning",
                  key === "offTrack" && "bg-destructive",
                )}
              />
              {STATUSES[key].label}
            </dt>
            <dd id={`${id}-${key}`} className="text-muted-foreground">
              {STATUSES[key].definition}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export { StatusDefinitionTooltip };
