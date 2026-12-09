"use client";

import { Progress } from "@/components/ui/progress";

const STOCK = {
  title: "Stock for 2027",
  product: "Beetle spray",
  made: 3120,
  needed: 6717,
  unit: "jugs",
  note: "41 farms have ordered; 15 more runs of 240 jugs fill it, the big tanks in turn through the winter.",
};

function format(n: number) {
  return n.toLocaleString("en-US");
}

// The figure leads and the bar only confirms it; the note says what closes
// the gap, so the number is never left on its own.
function HeadlineFigureProgress() {
  const made = `${format(STOCK.made)} of ${format(STOCK.needed)} ${STOCK.unit}`;

  return (
    <div className="flex w-full max-w-sm flex-col gap-2.5">
      <div className="flex items-baseline justify-between">
        <h3 className="text-sm font-semibold">{STOCK.title}</h3>
        <span className="text-xs text-muted-foreground">{STOCK.product}</span>
      </div>
      <p className="flex items-baseline gap-1.5">
        <span className="text-3xl font-semibold tracking-tight tabular-nums">
          {format(STOCK.made)}
        </span>
        <span className="text-sm text-muted-foreground">
          of {format(STOCK.needed)} {STOCK.unit}
        </span>
      </p>
      <Progress
        value={STOCK.made}
        max={STOCK.needed}
        aria-label="Jugs made"
        getAriaValueText={() => made}
      />
      <p className="text-sm text-muted-foreground">{STOCK.note}</p>
    </div>
  );
}

export { HeadlineFigureProgress };
