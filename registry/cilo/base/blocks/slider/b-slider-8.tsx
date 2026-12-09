"use client";

import * as React from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const PHOTO =
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80";

// A fixed locale, so the server and the browser format the same text.
const LOCALE = "en-US";
const PERCENT = new Intl.NumberFormat(LOCALE, { style: "percent" });

// A 0–1 value with `format`: the thumb announces "60%", not 0.6, and the readout
// uses the same format while the top layer's opacity follows the value.
function SliderOpacity() {
  const labelId = React.useId();
  const [value, setValue] = React.useState([0.6]);

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="relative aspect-video overflow-hidden rounded-lg border">
        <img
          src={PHOTO}
          alt="A valley under low cloud at sunrise"
          className="absolute inset-0 size-full object-cover grayscale"
        />
        <img
          src={PHOTO}
          alt=""
          style={{ "--layer-opacity": value[0] } as React.CSSProperties}
          className="absolute inset-0 size-full object-cover opacity-(--layer-opacity)"
        />
      </div>
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>Top layer opacity</Label>
        <span className="text-sm text-muted-foreground tabular-nums">
          {PERCENT.format(value[0] ?? 0)}
        </span>
      </div>
      <Slider
        aria-labelledby={labelId}
        value={value}
        onValueChange={(next) => setValue(next as number[])}
        min={0}
        max={1}
        step={0.05}
        format={{ style: "percent" }}
        locale={LOCALE}
      />
    </div>
  );
}

export { SliderOpacity };
