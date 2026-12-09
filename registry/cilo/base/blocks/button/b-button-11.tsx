"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

// An oversized --radius on the wrapper, the idiom shadcn uses for pill groups,
// turns every button inside into a pill, or a circle at icon sizes.
function RoundedButtons() {
  return (
    <div className="flex gap-2 [--radius:9999rem]">
      <Button>Get Started</Button>
      <Button variant="outline" size="icon" aria-label="Scroll to top">
        <IconPlaceholder
          lucide="ArrowUpIcon"
          tabler="IconArrowUp"
          hugeicons="ArrowUp01Icon"
          phosphor="ArrowUpIcon"
          remixicon="RiArrowUpLine"
        />
      </Button>
    </div>
  );
}

export { RoundedButtons };
