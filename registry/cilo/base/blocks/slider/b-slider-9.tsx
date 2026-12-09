"use client";

import * as React from "react";

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const MIN = 0;
const MAX = 400;

// A fixed locale, so the server and the browser format the same thumb text.
const LOCALE = "en-US";
const USD = {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
} as const;

// The thumbs and the Min / Max inputs share one range. A typed price is applied
// only on blur or Enter, rounded and clamped between its bound and the other end.
function RangeSliderWithInputs() {
  const legendId = React.useId();
  const minId = React.useId();
  const maxId = React.useId();
  const [range, setRange] = React.useState<[number, number]>([40, 220]);
  const [drafts, setDrafts] = React.useState(["40", "220"]);

  const slide = (value: number | readonly number[]) => {
    const [low = MIN, high = MAX] = value as number[];
    setRange([low, high]);
    setDrafts([String(low), String(high)]);
  };

  // Unparseable text falls back to the last price; the normalized value written back
  // shows the clamp. Enter isn't prevented, so a surrounding form still submits.
  const commit = (index: 0 | 1) => {
    const typed = Number(drafts[index]);
    const next: [number, number] = [...range];
    if (drafts[index]!.trim() !== "" && Number.isFinite(typed)) {
      const value = Math.round(typed);
      next[index] =
        index === 0
          ? Math.min(Math.max(value, MIN), range[1])
          : Math.max(Math.min(value, MAX), range[0]);
    }

    setRange(next);
    setDrafts([String(next[0]), String(next[1])]);
  };

  const inputProps = (index: 0 | 1) => ({
    type: "number",
    inputMode: "numeric" as const,
    min: index === 0 ? MIN : range[0],
    max: index === 0 ? range[1] : MAX,
    step: 1,
    value: drafts[index],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
      setDrafts((current) =>
        index === 0
          ? [event.target.value, current[1]!]
          : [current[0]!, event.target.value],
      ),
    onBlur: () => commit(index),
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter") commit(index);
    },
  });

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label" id={legendId}>
        Price (USD)
      </FieldLegend>
      <Slider
        aria-labelledby={legendId}
        value={range}
        onValueChange={slide}
        min={MIN}
        max={MAX}
        step={1}
        thumbCollisionBehavior="none"
        format={USD}
        locale={LOCALE}
      />
      <FieldGroup className="grid grid-cols-2">
        <Field>
          <FieldLabel htmlFor={minId}>Min</FieldLabel>
          <Input id={minId} {...inputProps(0)} />
        </Field>
        <Field>
          <FieldLabel htmlFor={maxId}>Max</FieldLabel>
          <Input id={maxId} {...inputProps(1)} />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

export { RangeSliderWithInputs };
