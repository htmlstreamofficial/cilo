"use client";

import * as React from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const GAP = 2;

// A fixed locale, so the server and the browser format the same thumb text.
const LOCALE = "en-US";
const CELSIUS = { style: "unit", unit: "celsius" } as const;
const degrees = new Intl.NumberFormat(LOCALE, CELSIUS);

// Heating and cooling stay GAP degrees apart: a dragged thumb pushes the other,
// and a key press stops GAP short of it, as Base UI does for the keyboard.
function MinimumGapRangeSlider() {
  const labelId = React.useId();
  const helpId = React.useId();
  const [range, setRange] = React.useState([19, 23]);
  const [heat = 0, cool = 0] = range;

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>Comfort range</Label>
        <span className="text-sm font-medium tabular-nums">
          {degrees.format(heat)} – {degrees.format(cool)}
        </span>
      </div>
      <Slider
        aria-labelledby={labelId}
        aria-describedby={helpId}
        value={range}
        onValueChange={(next) => setRange(next as number[])}
        min={10}
        max={30}
        step={1}
        minStepsBetweenValues={GAP}
        thumbCollisionBehavior="push"
        format={CELSIUS}
        locale={LOCALE}
      />
      <div
        aria-hidden="true"
        className="flex justify-between gap-2 text-xs text-muted-foreground tabular-nums"
      >
        <span>Heat to {degrees.format(heat)}</span>
        <span>Cool to {degrees.format(cool)}</span>
      </div>
      <p id={helpId} className="text-sm text-muted-foreground">
        Heating and cooling stay at least {degrees.format(GAP)} apart. Dragging
        one setpoint into the other moves both.
      </p>
    </div>
  );
}

export { MinimumGapRangeSlider };
