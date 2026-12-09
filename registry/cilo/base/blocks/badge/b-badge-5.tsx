"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";

function BadgeAsLink() {
  return (
    <Badge render={<a href="#link" />}>
      Open Link{" "}
      <IconPlaceholder
        lucide="ArrowUpRightIcon"
        hugeicons="ArrowUpRight01Icon"
        phosphor="ArrowUpRightIcon"
        tabler="IconArrowUpRight"
        remixicon="RiArrowRightUpLine"
        data-icon="inline-end"
      />
    </Badge>
  );
}

export { BadgeAsLink };
