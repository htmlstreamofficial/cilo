"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Kbd } from "@/components/ui/kbd";

// An icon-only key carries its spoken name; ← and → are alternatives, so they
// stay separate keys joined by "or", and every key sits beside its command.
function KbdWithIcons() {
  return (
    <div className="flex flex-col items-center gap-4 text-sm text-muted-foreground">
      <p className="flex items-center gap-2">
        <Kbd>
          <IconPlaceholder
            lucide="ArrowLeftIcon"
            hugeicons="ArrowLeft01Icon"
            phosphor="ArrowLeftIcon"
            tabler="IconArrowLeft"
            remixicon="RiArrowLeftLine"
          />
          <span className="sr-only">Left arrow</span>
        </Kbd>
        or
        <Kbd>
          <IconPlaceholder
            lucide="ArrowRightIcon"
            hugeicons="ArrowRight01Icon"
            phosphor="ArrowRightIcon"
            tabler="IconArrowRight"
            remixicon="RiArrowRightLine"
          />
          <span className="sr-only">Right arrow</span>
        </Kbd>
        Previous or next photo
      </p>
      <p className="flex items-center gap-2">
        <Kbd>
          <IconPlaceholder
            lucide="CornerDownLeftIcon"
            hugeicons="ArrowTurnBackwardIcon"
            phosphor="ArrowElbowDownLeftIcon"
            tabler="IconCornerDownLeft"
            remixicon="RiCornerDownLeftLine"
          />
          Enter
        </Kbd>
        Open the photo
      </p>
    </div>
  );
}

export { KbdWithIcons };
