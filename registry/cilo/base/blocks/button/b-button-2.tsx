"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

const SIZES = [
  { label: "Extra Small", size: "xs", icon: "icon-xs" },
  { label: "Small", size: "sm", icon: "icon-sm" },
  { label: "Default", size: "default", icon: "icon" },
  { label: "Large", size: "lg", icon: "icon-lg" },
] as const;

function ButtonSizes() {
  return (
    <div className="flex flex-col items-start gap-8 sm:flex-row">
      {SIZES.map(({ label, size, icon }) => (
        <div key={size} className="flex items-start gap-2">
          <Button size={size} variant="outline">
            {label}
          </Button>
          <Button size={icon} variant="outline" aria-label="Submit">
            <IconPlaceholder
              lucide="ArrowUpRightIcon"
              hugeicons="ArrowUpRight01Icon"
              phosphor="ArrowUpRightIcon"
              tabler="IconArrowUpRight"
              remixicon="RiArrowRightUpLine"
            />
          </Button>
        </div>
      ))}
    </div>
  );
}

export { ButtonSizes };
