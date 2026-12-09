"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// A centered hint on an edge button would spill past the panel; aligning it to
// that edge keeps it inside while the arrow still points at the button.
function EdgeAlignedTooltips() {
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-2 rounded-lg border p-1.5">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon-sm" />}>
          <IconPlaceholder
            lucide="PanelLeftIcon"
            hugeicons="SidebarLeftIcon"
            phosphor="SidebarIcon"
            tabler="IconLayoutSidebar"
            remixicon="RiSideBarLine"
          />
          <span className="sr-only">Collapse panel</span>
        </TooltipTrigger>
        <TooltipContent align="start">Collapse panel</TooltipContent>
      </Tooltip>
      <h3 className="text-sm font-medium">Activity</h3>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon-sm" />}>
          <IconPlaceholder
            lucide="MoreHorizontalIcon"
            hugeicons="MoreHorizontalCircle01Icon"
            phosphor="DotsThreeOutlineIcon"
            tabler="IconDots"
            remixicon="RiMoreLine"
          />
          <span className="sr-only">More panel actions</span>
        </TooltipTrigger>
        <TooltipContent align="end">More panel actions</TooltipContent>
      </Tooltip>
    </div>
  );
}

export { EdgeAlignedTooltips };
