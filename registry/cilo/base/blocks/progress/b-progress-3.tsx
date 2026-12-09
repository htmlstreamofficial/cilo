"use client";

import * as React from "react";

import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";

// The stock Slider reads a bare number as [min, max] and draws two thumbs, so
// shadcn's `value={value}` is passed as an array here.
function ProgressControlled() {
  const [value, setValue] = React.useState(50);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={value} className="w-full" />
      <Slider
        value={[value]}
        onValueChange={(next) => setValue(Array.isArray(next) ? next[0] : next)}
        min={0}
        max={100}
        step={1}
      />
    </div>
  );
}

export { ProgressControlled };
