"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

// The first year from Nov 1, 2026: November and December, then January to October 2027.
const MONTHS = [
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
];

function startOf(grace: number) {
  if (grace === MONTHS.length) return "After the first year";

  return `${MONTHS[grace]} 1, ${grace < 2 ? 2026 : 2027}`;
}

function months(count: number) {
  return `${count} ${count === 1 ? "month" : "months"}`;
}

function summaryOf(grace: number) {
  if (grace === 0) return "Every month is billed at the new price.";
  if (grace === MONTHS.length) return "The whole year stays at the old price.";

  return `${months(grace)} at the old price, then ${months(MONTHS.length - grace)} at the new one.`;
}

// The slider's thirteen positions are the edges between months; the strip above
// fills the months billed at the new price and leaves the grace months hollow.
function BillingStartMonthSlider() {
  const labelId = React.useId();
  const startId = React.useId();
  const [grace, setGrace] = React.useState(3);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const [inset, setInset] = React.useState(0);

  // The thumb stays inside the track, so its centres run half a thumb in from
  // each end; the strip takes that inset so each edge meets a thumb position.
  React.useEffect(() => {
    const thumb = sliderRef.current?.querySelector("[data-slot=slider-thumb]");
    if (!thumb || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      setInset(thumb.getBoundingClientRect().width / 2);
    });
    observer.observe(thumb);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>New price billed from</Label>
        <span id={startId} className="text-sm font-medium">
          {startOf(grace)}
        </span>
      </div>
      <div
        ref={sliderRef}
        style={{ "--thumb-inset": `${inset}px` } as React.CSSProperties}
        className="grid gap-2"
      >
        <div
          aria-hidden="true"
          className="grid grid-cols-12 gap-0.5 px-(--thumb-inset)"
        >
          {MONTHS.map((month, index) => (
            <div key={month} className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "h-5 w-full rounded-sm border border-primary",
                  index >= grace ? "bg-primary" : "border-primary/50",
                )}
              />
              <span className="text-xs text-muted-foreground">{month}</span>
            </div>
          ))}
        </div>
        <Slider
          aria-labelledby={`${labelId} ${startId}`}
          value={[grace]}
          onValueChange={(next) => setGrace((next as number[])[0] ?? 0)}
          min={0}
          max={MONTHS.length}
          step={1}
        />
      </div>
      <p className="text-sm text-muted-foreground">{summaryOf(grace)}</p>
      <span aria-live="polite" className="sr-only">
        {startOf(grace)}
      </span>
    </div>
  );
}

export { BillingStartMonthSlider };
