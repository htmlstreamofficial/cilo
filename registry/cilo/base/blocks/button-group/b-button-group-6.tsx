"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";

function ButtonGroupSplit() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Button</Button>
      <ButtonGroupSeparator />
      <Button size="icon" variant="secondary">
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

export { ButtonGroupSplit };
