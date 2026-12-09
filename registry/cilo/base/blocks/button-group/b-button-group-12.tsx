"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

// Icon-only members: each is a full-size target with a spoken name, and the
// joined silhouette keeps the three zoom actions read as one control set.
function IconButtonGroup() {
  return (
    <ButtonGroup aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <IconPlaceholder
          lucide="MinusIcon"
          hugeicons="MinusSignIcon"
          phosphor="MinusIcon"
          tabler="IconMinus"
          remixicon="RiSubtractLine"
        />
      </Button>
      <Button variant="outline" size="icon" aria-label="Reset zoom">
        <IconPlaceholder
          lucide="RefreshCwIcon"
          hugeicons="RefreshIcon"
          phosphor="ArrowsClockwiseIcon"
          tabler="IconRefresh"
          remixicon="RiRefreshLine"
        />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <IconPlaceholder
          lucide="PlusIcon"
          hugeicons="PlusSignIcon"
          phosphor="PlusIcon"
          tabler="IconPlus"
          remixicon="RiAddLine"
        />
      </Button>
    </ButtonGroup>
  );
}

export { IconButtonGroup };
