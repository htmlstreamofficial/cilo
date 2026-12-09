"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function ToggleGroupSort() {
  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      defaultValue={["newest"]}
      aria-label="Sort by"
    >
      <ToggleGroupItem value="newest">
        <IconPlaceholder
          data-icon="inline-start"
          lucide="ArrowDownIcon"
          hugeicons="ArrowDownIcon"
          phosphor="ArrowDownIcon"
          tabler="IconArrowDown"
          remixicon="RiArrowDownLine"
        />
        Newest
      </ToggleGroupItem>
      <ToggleGroupItem value="oldest">
        <IconPlaceholder
          data-icon="inline-start"
          lucide="ArrowUpIcon"
          hugeicons="ArrowUpIcon"
          phosphor="ArrowUpIcon"
          tabler="IconArrowUp"
          remixicon="RiArrowUpLine"
        />
        Oldest
      </ToggleGroupItem>
      <ToggleGroupItem value="popular">
        <IconPlaceholder
          data-icon="inline-start"
          lucide="TrendingUpIcon"
          hugeicons="TradeUpIcon"
          phosphor="TrendUpIcon"
          tabler="IconTrendingUp"
          remixicon="RiLineChartLine"
        />
        Popular
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export { ToggleGroupSort };
