"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// The locked button is disabled, its tooltip on a span as in shadcn's TooltipDisabled,
// and the reason shows under it as its description, so touch gets it too.
function LockedReasonTooltip() {
  const [picked, setPicked] = React.useState(0);
  const [status, setStatus] = React.useState("");
  const reasonId = React.useId();
  const locked = picked === 0;

  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-sm text-muted-foreground">
        {picked} of 4 products picked{" "}
        <Button variant="link" className="p-0" onClick={() => setPicked(2)}>
          Pick two
        </Button>
      </p>
      <Tooltip>
        <TooltipTrigger render={<span className="inline-block w-fit" />}>
          <Button
            disabled={locked}
            aria-describedby={locked ? reasonId : undefined}
            onClick={() =>
              setStatus(`Changing the price of ${picked} products`)
            }
          >
            Change price
          </Button>
        </TooltipTrigger>
        {locked && (
          <TooltipContent>
            Pick at least one product to change its price
          </TooltipContent>
        )}
      </Tooltip>
      {locked && (
        <p id={reasonId} className="text-sm text-muted-foreground">
          Pick at least one product to change its price.
        </p>
      )}
      <p role="status" className="text-sm">
        {status}
      </p>
    </div>
  );
}

export { LockedReasonTooltip };
