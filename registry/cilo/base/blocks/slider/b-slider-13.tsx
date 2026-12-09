"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const START = 30;

// A fixed locale, so the server and the browser format the same thumb text.
const LOCALE = "en-US";
const MINUTES = {
  style: "unit",
  unit: "minute",
  unitDisplay: "short",
} as const;
const minutes = new Intl.NumberFormat(LOCALE, MINUTES);

// The pressed button left with its view, so its focus fell to the page; focus held elsewhere stays.
function focusDropped() {
  const active = document.activeElement;

  return !active || active === document.body;
}

// "No limit" is an answer of its own (null), not a hidden thumb position;
// setting or removing it moves focus to the control that takes over.
function OptionalLimitSlider() {
  const labelId = React.useId();
  const [limit, setLimit] = React.useState<number | null>(null);
  const focusNext = React.useRef<"thumb" | "set" | null>(null);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const setRef = React.useRef<HTMLButtonElement>(null);
  const unset = limit === null;

  // Focus moves after the swap has rendered, so the new control exists; the thumb
  // stays hidden until Base UI has measured it, so it takes focus a frame later.
  React.useEffect(() => {
    const next = focusNext.current;
    focusNext.current = null;
    if (next === "set") {
      if (focusDropped()) setRef.current?.focus();
      return;
    }
    if (next !== "thumb") return;
    const frame = requestAnimationFrame(() => {
      if (!focusDropped()) return;
      sliderRef.current
        ?.querySelector<HTMLElement>("[data-slot=slider-thumb] input")
        ?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, [unset]);

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>Maximum commute</Label>
        <span className="text-sm font-medium tabular-nums">
          {limit === null ? "No limit" : minutes.format(limit)}
        </span>
      </div>
      {limit === null ? (
        <div>
          <Button
            ref={setRef}
            variant="outline"
            size="sm"
            onClick={() => {
              focusNext.current = "thumb";
              setLimit(START);
            }}
          >
            Set a limit
          </Button>
        </div>
      ) : (
        <>
          <div ref={sliderRef}>
            <Slider
              aria-labelledby={labelId}
              value={[limit]}
              onValueChange={(next) => setLimit((next as number[])[0] ?? START)}
              min={10}
              max={120}
              step={5}
              format={MINUTES}
              locale={LOCALE}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">Up to 2 hours</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                focusNext.current = "set";
                setLimit(null);
              }}
            >
              Remove limit
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export { OptionalLimitSlider };
