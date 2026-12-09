"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function TooltipKeyboard() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon-sm" />}>
        <IconPlaceholder
          lucide="SaveIcon"
          hugeicons="FloppyDiskIcon"
          phosphor="FloppyDiskIcon"
          tabler="IconDeviceFloppy"
          remixicon="RiSaveLine"
        />
        <span className="sr-only">Save changes</span>
      </TooltipTrigger>
      <TooltipContent>
        Save Changes <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}

export { TooltipKeyboard };
