"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

type Range = [number, number];

// The monthly rent of every home listed, the values the range filters.
const RENTS = [
  1275, 1700, 980, 1190, 1565, 2000, 770, 2115, 2775, 1120, 1595, 905, 1215,
  1535, 1915, 680, 1920, 1295, 1665, 975, 1180, 1585, 2205, 725, 2065, 2815,
  1280, 1125, 1470, 895, 1080, 1450, 1820, 995, 1295, 785, 990, 1235, 1660, 585,
  1740, 2155, 1010, 1025, 1375, 870, 1005, 1460, 1820, 650, 1120, 1490, 940,
  1105, 1380, 1825, 655, 880, 1190, 760, 920, 1135, 1620, 570, 1520, 2075, 845,
];
const MIN = 500;
const MAX = 3000;
const STEP = 25;
const BINS = 24;

// A fixed locale, so the server and the browser format the same figures.
const LOCALE = "en-GB";
const GBP = {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
} as const;
const money = new Intl.NumberFormat(LOCALE, GBP);

// Each bin counts the rents that fall in its slice of the track, from zero.
const COUNTS = RENTS.reduce(
  (counts, rent) => {
    const bin = Math.floor(((rent - MIN) / (MAX - MIN)) * BINS);
    counts[Math.min(BINS - 1, Math.max(0, bin))]! += 1;

    return counts;
  },
  Array.from<number>({ length: BINS }).fill(0),
);
const TOP = Math.max(...COUNTS, 1);

// One end, typed: the formatted figure until focused, then the bare number,
// selected so typing replaces it; a typed one commits on Enter or on leaving.
function Bound({
  label,
  value,
  onCommit,
}: {
  label: string;
  value: number;
  onCommit: (value: number) => void;
}) {
  const [focused, setFocused] = React.useState(false);
  const [draft, setDraft] = React.useState<string | null>(null);
  const ref = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (focused) ref.current?.select();
  }, [focused]);

  const commit = () => {
    if (draft === null) return;
    const digits = draft.replace(/[^0-9.-]/g, "");
    const typed = Number(digits);
    setDraft(null);
    if (digits !== "" && Number.isFinite(typed)) {
      onCommit(Math.round(typed));
    }
  };

  return (
    <Input
      ref={ref}
      aria-label={label}
      inputMode="numeric"
      value={draft ?? (focused ? String(value) : money.format(value))}
      onFocus={() => setFocused(true)}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => {
        setFocused(false);
        commit();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          commit();
        }
      }}
      className="min-w-0 flex-1"
    />
  );
}

// The thumbs and the typed ends share one range over a histogram of the rents;
// a bin whose middle the range holds is drawn in a paler primary, the rest muted.
function HistogramRangeSlider() {
  const labelId = React.useId();
  const [range, setRange] = React.useState<Range>([900, 1600]);
  const kept = RENTS.filter((rent) => rent >= range[0] && rent <= range[1]);

  // A figure past the other end swaps the two rather than being refused.
  const set = (low: number, high: number) =>
    setRange([
      Math.max(MIN, Math.min(low, high)),
      Math.min(MAX, Math.max(low, high)),
    ]);

  // The thumbs stop half a thumb in from each end, so the bars are inset too.
  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex w-full max-w-xs flex-col gap-3"
    >
      <div className="flex items-baseline justify-between gap-4">
        <Label id={labelId}>Rent a month</Label>
        <span className="text-sm text-muted-foreground tabular-nums">
          {kept.length} {kept.length === 1 ? "home" : "homes"}
        </span>
      </div>
      <div className="flex flex-col gap-0.5">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${BINS} 100`}
          preserveAspectRatio="none"
          className="h-12 w-full px-1.5"
        >
          {COUNTS.map((count, index) => {
            const middle = MIN + ((index + 0.5) / BINS) * (MAX - MIN);
            const height = count ? Math.max(6, (count / TOP) * 100) : 0;

            return (
              <rect
                key={index}
                x={index + 0.06}
                y={100 - height}
                width={0.88}
                height={height}
                className={cn(
                  "transition-colors",
                  middle >= range[0] && middle <= range[1]
                    ? "fill-primary/60"
                    : "fill-muted-foreground/30",
                )}
              />
            );
          })}
        </svg>
        <Slider
          aria-labelledby={labelId}
          value={range}
          onValueChange={(value) => {
            const [low = MIN, high = MAX] = value as number[];
            set(low, high);
          }}
          min={MIN}
          max={MAX}
          step={STEP}
          format={GBP}
          locale={LOCALE}
        />
      </div>
      <div className="flex items-center gap-2">
        <Bound
          label="Rent from"
          value={range[0]}
          onCommit={(low) => set(low, range[1])}
        />
        <span className="text-sm text-muted-foreground">to</span>
        <Bound
          label="Rent to"
          value={range[1]}
          onCommit={(high) => set(range[0], high)}
        />
      </div>
    </div>
  );
}

export { HistogramRangeSlider };
