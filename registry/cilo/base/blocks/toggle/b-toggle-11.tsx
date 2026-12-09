"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Toggle } from "@/components/ui/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const CELLS = Array.from({ length: 32 }, (_, index) => index);

// An icon-only tool: aria-label names it, the Tooltip shows that name on hover
// and focus, and the filled icon marks it pressed apart from the icon itself.
function ToggleIconTooltip() {
  const [showGrid, setShowGrid] = React.useState(true);
  const canvasId = React.useId();

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Tooltip>
        <TooltipTrigger
          render={
            <Toggle
              variant="outline"
              size="sm"
              aria-label="Show grid"
              aria-controls={canvasId}
              pressed={showGrid}
              onPressedChange={setShowGrid}
              className="self-start"
            />
          }
        >
          <IconPlaceholder
            lucide="LayoutGridIcon"
            hugeicons="GridViewIcon"
            phosphor="SquaresFourIcon"
            tabler="IconLayoutGrid"
            remixicon="RiLayoutGridLine"
            className="group-aria-pressed/toggle:fill-foreground"
          />
        </TooltipTrigger>
        <TooltipContent side="bottom">Show grid</TooltipContent>
      </Tooltip>
      <div
        id={canvasId}
        role="img"
        aria-label={showGrid ? "Canvas with grid lines" : "Canvas"}
        className="relative h-32 overflow-hidden rounded-lg border"
      >
        {showGrid && (
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-4">
            {CELLS.map((cell) => (
              <div key={cell} className="border-e border-b border-dashed" />
            ))}
          </div>
        )}
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-4">
          <div className="bg-primary col-span-3 col-start-2 row-span-2 row-start-2 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export { ToggleIconTooltip };
