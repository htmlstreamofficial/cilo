"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <IconPlaceholder
          lucide="ArrowUpIcon"
          hugeicons="ArrowUp01Icon"
          phosphor="ArrowUpIcon"
          tabler="IconArrowUp"
          remixicon="RiArrowUpLine"
        />
      </Button>
    </div>
  );
}

export { ButtonDemo };
