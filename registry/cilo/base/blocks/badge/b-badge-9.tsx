"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const AGAINST = "Aug 24";

const FIGURES = [
  { label: "Revenue", shown: "$12,480", value: 12_480, before: 7_675 },
  { label: "Orders", shown: "214", value: 214, before: 151 },
  { label: "Average basket", shown: "$58.30", value: 58.3, before: 63.6 },
  { label: "Refunds", shown: "3", value: 3, before: 3 },
];

// A change always names the day it is measured against, so "+62.6%" can't be
// read as that day's own change; arrow and color come from the sign, none for zero.
function ChangeBadge() {
  return (
    <dl className="grid w-full max-w-sm gap-3 text-sm">
      {FIGURES.map((f) => {
        const change = ((f.value - f.before) / f.before) * 100;
        const flat = Math.abs(change) < 0.05;
        const up = change > 0;
        const text = flat
          ? "No change"
          : `${up ? "+" : "−"}${Math.abs(change).toFixed(1)}%`;

        return (
          <div
            key={f.label}
            className="flex items-center justify-between gap-4"
          >
            <dt className="text-muted-foreground">{f.label}</dt>
            <dd className="flex items-center gap-2">
              <span className="font-medium tabular-nums">{f.shown}</span>
              <Badge
                variant={up || flat ? "secondary" : "destructive"}
                className={cn(up && "bg-success/10 text-success")}
              >
                {flat ? null : up ? (
                  <IconPlaceholder
                    lucide="TrendingUpIcon"
                    hugeicons="ChartUpIcon"
                    phosphor="TrendUpIcon"
                    tabler="IconTrendingUp"
                    remixicon="RiArrowRightUpLine"
                    data-icon="inline-start"
                  />
                ) : (
                  <IconPlaceholder
                    lucide="TrendingDownIcon"
                    hugeicons="ChartDownIcon"
                    phosphor="TrendDownIcon"
                    tabler="IconTrendingDown"
                    remixicon="RiArrowRightDownLine"
                    data-icon="inline-start"
                  />
                )}
                <span className="tabular-nums">{text}</span> vs {AGAINST}
              </Badge>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export { ChangeBadge };
