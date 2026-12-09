"use client";

import * as React from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

// The car's charge now, its range when full, and the lowest limit it takes.
const CHARGE = 41;
const FULL_RANGE = 341;
const FLOOR = 50;
// A fixed locale, so the server and the browser format the same thumb text.
const LOCALE = "en-US";

// A point on the track, measured between the thumb's first and last centre.
function at(percent: number) {
  return `calc(var(--thumb-inset) + (100% - 2 * var(--thumb-inset)) * ${percent / 100})`;
}

// The track's own range is the charge at the limit; a paler run laid over it from the
// charge now to the thumb's edge is what tonight adds. The limit stays between 50 and 100.
function ChargeLimitSlider() {
  const labelId = React.useId();
  const milesId = React.useId();
  const [limit, setLimit] = React.useState(80);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const [inset, setInset] = React.useState(0);
  const adds = Math.max(0, limit - CHARGE);

  // The thumb stays inside the track, so its centres run half a thumb in from
  // each end; the paler run takes that inset from the thumb the style renders.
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
    <div className="grid w-full max-w-md gap-2">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <div className="flex items-baseline gap-1.5">
          <Label id={labelId}>Charge to</Label>
          <span className="font-medium tabular-nums">{limit}%</span>
          <span aria-hidden="true" className="text-muted-foreground">
            ·
          </span>
          <span id={milesId} className="text-muted-foreground tabular-nums">
            {Math.round((limit / 100) * FULL_RANGE)} mi
          </span>
        </div>
        <span className="text-muted-foreground tabular-nums">
          {adds > 0 ? `+${adds}% tonight` : "Nothing to add"}
        </span>
      </div>
      <div
        ref={sliderRef}
        style={
          {
            "--thumb-inset": `${inset}px`,
            "--from": at(CHARGE),
            "--adds": `max(0px, (100% - 2 * var(--thumb-inset)) * ${adds / 100} - var(--thumb-inset))`,
          } as React.CSSProperties
        }
        className="relative"
      >
        <Slider
          aria-labelledby={`${labelId} ${milesId}`}
          value={[limit]}
          onValueChange={(next) =>
            setLimit(Math.max(FLOOR, (next as number[])[0] ?? FLOOR))
          }
          min={0}
          max={100}
          step={5}
          format={{ style: "unit", unit: "percent" }}
          locale={LOCALE}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-(--from) w-(--adds) bg-background/50"
        />
      </div>
      <div
        aria-hidden="true"
        className="flex justify-between text-xs text-muted-foreground tabular-nums"
      >
        <span>0</span>
        <span>50</span>
        <span>100%</span>
      </div>
    </div>
  );
}

export { ChargeLimitSlider };
