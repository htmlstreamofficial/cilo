"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const MAX = 10;
const SUGGESTED = 4;

function rooms(count: number) {
  return `${count} ${count === 1 ? "room" : "rooms"}`;
}

// The suggested value is marked under the track and named with its source; Use adopts
// it, then hands focus to the thumb so the new value is read from the control.
function SuggestedValueSlider() {
  const labelId = React.useId();
  const [value, setValue] = React.useState([2]);
  const [adopted, setAdopted] = React.useState(0);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const [inset, setInset] = React.useState(0);
  const current = value[0] ?? 0;

  // The thumb stays inside the track, so its centres run half a thumb in from
  // each end; the tick takes that inset from the thumb the style renders.
  React.useEffect(() => {
    const thumb = sliderRef.current?.querySelector("[data-slot=slider-thumb]");
    if (!thumb || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      setInset(thumb.getBoundingClientRect().width / 2);
    });
    observer.observe(thumb);

    return () => observer.disconnect();
  }, []);

  // Focus moves after the adopted value has rendered, so the thumb reads it.
  React.useEffect(() => {
    if (!adopted) return;
    sliderRef.current
      ?.querySelector<HTMLElement>("[data-slot=slider-thumb] input")
      ?.focus();
  }, [adopted]);

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>Overbooking limit (rooms)</Label>
        <span className="text-sm font-medium tabular-nums">
          {rooms(current)}
        </span>
      </div>
      <div ref={sliderRef} className="grid gap-1">
        <Slider
          aria-labelledby={labelId}
          value={value}
          onValueChange={(next) => setValue(next as number[])}
          min={0}
          max={MAX}
          step={1}
        />
        <div
          aria-hidden="true"
          style={
            {
              "--thumb-inset": `${inset}px`,
              "--tick": `calc(var(--thumb-inset) + (100% - 2 * var(--thumb-inset)) * ${SUGGESTED / MAX})`,
            } as React.CSSProperties
          }
          className="relative h-1.5"
        >
          <span className="absolute start-(--tick) top-0 h-1.5 w-px bg-border" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <p className="text-sm text-muted-foreground">
          Suggested: {rooms(SUGGESTED)}, from no-shows over the last 90 days.
        </p>
        {current !== SUGGESTED && (
          <Button
            variant="link"
            size="sm"
            onClick={() => {
              setValue([SUGGESTED]);
              setAdopted((count) => count + 1);
            }}
          >
            Use {rooms(SUGGESTED)}
          </Button>
        )}
      </div>
    </div>
  );
}

export { SuggestedValueSlider };
