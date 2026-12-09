"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type Tone = "accent" | "good" | "bad";

const STANDOUTS: {
  icon: "tag" | "crown" | "down";
  text: string;
  tone: Tone;
}[] = [
  { icon: "tag", text: "Discount day", tone: "accent" },
  { icon: "crown", text: "Best of 30 days", tone: "good" },
  { icon: "down", text: "Lowest basket of 30 days", tone: "bad" },
];

const ICONS = {
  tag: (
    <IconPlaceholder
      lucide="TagIcon"
      hugeicons="DiscountTag01Icon"
      phosphor="TagIcon"
      tabler="IconTag"
      remixicon="RiPriceTag3Line"
      data-icon="inline-start"
    />
  ),
  crown: (
    <IconPlaceholder
      lucide="CrownIcon"
      hugeicons="CrownIcon"
      phosphor="CrownIcon"
      tabler="IconCrown"
      remixicon="RiVipCrownLine"
      data-icon="inline-start"
    />
  ),
  down: (
    <IconPlaceholder
      lucide="TrendingDownIcon"
      hugeicons="ChartDownIcon"
      phosphor="TrendDownIcon"
      tabler="IconTrendingDown"
      remixicon="RiArrowRightDownLine"
      data-icon="inline-start"
    />
  ),
};

// What stands out about a day comes first, one badge per fact; the color
// says what it means (the discount, better, worse) and the words say the rest.
function StandoutBadges() {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <p className="font-medium">Tue, Aug 26</p>
      <ul aria-label="What stands out" className="flex flex-wrap gap-1.5">
        {STANDOUTS.map((s) => (
          <li key={s.text}>
            <Badge
              variant={s.tone === "bad" ? "destructive" : "secondary"}
              className={cn(s.tone === "good" && "bg-success/10 text-success")}
            >
              {ICONS[s.icon]}
              {s.text}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { StandoutBadges };
