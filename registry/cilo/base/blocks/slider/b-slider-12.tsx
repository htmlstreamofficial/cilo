"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const MIN = 0.5;
const MAX = 2;
const STEP = 0.1;

// A fixed locale, so the server and the browser format the same thumb text.
const LOCALE = "en-US";
const PERCENT = new Intl.NumberFormat(LOCALE, { style: "percent" });

// Rounds to the step, so ten presses of 0.1 land on 1.5, not 1.4999….
function snap(value: number) {
  return Math.min(MAX, Math.max(MIN, Math.round(value * 10) / 10));
}

// − and + move one step without dragging; at a bound the button is disabled,
// and only a button press is announced (the thumb reads its own).
function StepButtonsSlider() {
  const labelId = React.useId();
  const [value, setValue] = React.useState([1.5]);
  const [announced, setAnnounced] = React.useState("");
  const current = value[0] ?? 1;

  const step = (direction: 1 | -1) => {
    const next = snap(current + direction * STEP);
    setValue([next]);
    setAnnounced(PERCENT.format(next));
  };

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>Zoom</Label>
        <span className="text-sm font-medium tabular-nums">
          {PERCENT.format(current)}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Zoom out"
          disabled={current <= MIN}
          onClick={() => step(-1)}
        >
          <IconPlaceholder
            lucide="MinusIcon"
            hugeicons="MinusSignIcon"
            phosphor="MinusIcon"
            tabler="IconMinus"
            remixicon="RiSubtractLine"
          />
        </Button>
        <Slider
          aria-labelledby={labelId}
          value={value}
          onValueChange={(next) => setValue(next as number[])}
          min={MIN}
          max={MAX}
          step={STEP}
          largeStep={0.5}
          format={{ style: "percent" }}
          locale={LOCALE}
        />
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Zoom in"
          disabled={current >= MAX}
          onClick={() => step(1)}
        >
          <IconPlaceholder
            lucide="PlusIcon"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            tabler="IconPlus"
            remixicon="RiAddLine"
          />
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Steps of 10%. Page Up and Page Down jump 50%.
      </p>
      <span aria-live="polite" className="sr-only">
        {announced}
      </span>
    </div>
  );
}

export { StepButtonsSlider };
