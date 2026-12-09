"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

function ButtonGroupOrientation() {
  return (
    <ButtonGroup
      orientation="vertical"
      aria-label="Media controls"
      className="h-fit"
    >
      <Button variant="outline" size="icon">
        <IconPlaceholder
          lucide="PlusIcon"
          hugeicons="PlusSignIcon"
          phosphor="PlusIcon"
          tabler="IconPlus"
          remixicon="RiAddLine"
        />
      </Button>
      <Button variant="outline" size="icon">
        <IconPlaceholder
          lucide="MinusIcon"
          hugeicons="MinusSignIcon"
          phosphor="MinusIcon"
          tabler="IconMinus"
          remixicon="RiSubtractLine"
        />
      </Button>
    </ButtonGroup>
  );
}

export { ButtonGroupOrientation };
