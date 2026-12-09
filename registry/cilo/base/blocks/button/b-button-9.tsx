"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

function ButtonIcon() {
  return (
    <Button variant="outline" size="icon" aria-label="Upgrade">
      <IconPlaceholder
        lucide="CircleFadingArrowUpIcon"
        hugeicons="CircleArrowUp01Icon"
        phosphor="ArrowCircleUpIcon"
        tabler="IconCircleArrowUp"
        remixicon="RiArrowUpCircleLine"
      />
    </Button>
  );
}

export { ButtonIcon };
