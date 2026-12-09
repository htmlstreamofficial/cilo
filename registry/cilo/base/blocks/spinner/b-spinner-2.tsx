"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";

// Only className passes through: svg props don't fit every icon library's component.
function Spinner({ className }: { className?: string }) {
  return (
    <IconPlaceholder
      lucide="LoaderIcon"
      hugeicons="Loading01Icon"
      phosphor="CircleNotchIcon"
      tabler="IconLoader"
      remixicon="RiLoader2Line"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
    />
  );
}

function SpinnerCustom() {
  return (
    <div className="flex items-center gap-4">
      <Spinner />
    </div>
  );
}

export { SpinnerCustom };
