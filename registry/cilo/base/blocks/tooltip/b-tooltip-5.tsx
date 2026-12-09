"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// The button carries its own name; the hint adds to it and is never the only label.
function TooltipWithIcon() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
        <IconPlaceholder
          lucide="InfoIcon"
          hugeicons="AlertCircleIcon"
          phosphor="InfoIcon"
          tabler="IconInfoCircle"
          remixicon="RiInformationLine"
        />
        <span className="sr-only">Info</span>
      </TooltipTrigger>
      <TooltipContent>
        <p>Additional information</p>
      </TooltipContent>
    </Tooltip>
  );
}

export { TooltipWithIcon };
