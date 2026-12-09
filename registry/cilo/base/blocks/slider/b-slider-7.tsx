"use client";

import * as React from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const STOPS = [
  { name: "Fastest", hint: "Answers right away from what it already knows." },
  { name: "Fast", hint: "A quick look at the sources before answering." },
  { name: "Balanced", hint: "Good for most questions." },
  { name: "Smartest", hint: "Reads everything first; takes the longest." },
];

// The stock Slider has no thumb valuetext, so the stop name joins the label in
// aria-labelledby (read on focus) and a live region announces it as it changes.
function SliderNamedStops() {
  const labelId = React.useId();
  const stopId = React.useId();
  const [value, setValue] = React.useState([2]);
  const stop = STOPS[value[0] ?? 0]!;
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const [inset, setInset] = React.useState(0);

  // The thumb stays inside the track, so its centres run half a thumb in from
  // each end; the ticks take that inset from the thumb the style renders.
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
    <div className="grid w-full max-w-xs gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>Effort</Label>
        <span id={stopId} className="text-sm font-medium">
          {stop.name}
        </span>
      </div>
      <div ref={sliderRef} className="grid gap-1">
        <Slider
          aria-labelledby={`${labelId} ${stopId}`}
          value={value}
          onValueChange={(next) => setValue(next as number[])}
          min={0}
          max={STOPS.length - 1}
          step={1}
        />
        <div
          aria-hidden="true"
          style={{ "--thumb-inset": `${inset}px` } as React.CSSProperties}
          className="flex justify-between px-(--thumb-inset)"
        >
          {STOPS.map((item) => (
            <span key={item.name} className="h-1.5 w-px bg-border" />
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="flex justify-between text-xs text-muted-foreground"
      >
        <span>Faster</span>
        <span>Smarter</span>
      </div>
      <p className="text-sm text-muted-foreground">{stop.hint}</p>
      <span aria-live="polite" className="sr-only">
        {stop.name}
      </span>
    </div>
  );
}

export { SliderNamedStops };
