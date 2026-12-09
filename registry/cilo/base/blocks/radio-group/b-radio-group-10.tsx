"use client";

import * as React from "react";

import {
  Field,
  FieldContent,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Product colors are catalogue data, not theme tokens: each reaches its swatch as
// --swatch, the way shadcn's chart tooltip colors its indicator from chartConfig.
const COLORS = [
  { value: "sand", name: "Sand", color: "#d6c4a8" },
  { value: "sage", name: "Sage", color: "#9caf88" },
  { value: "terracotta", name: "Terracotta", color: "#c2603f" },
  { value: "charcoal", name: "Charcoal", color: "#3a3a3a" },
  { value: "chalk", name: "Chalk", color: "#f3f0e8" },
];

function ColorSwatchRadioGroup() {
  const id = React.useId();
  const [color, setColor] = React.useState("sand");

  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend variant="label" id={`${id}-legend`}>
        Color
      </FieldLegend>
      <RadioGroup
        value={color}
        onValueChange={(value) => setColor(value as string)}
        aria-labelledby={`${id}-legend`}
        className="flex flex-wrap gap-2"
      >
        {COLORS.map((c) => (
          <FieldLabel key={c.value} htmlFor={`${id}-${c.value}`}>
            <Field orientation="horizontal">
              <RadioGroupItem value={c.value} id={`${id}-${c.value}`} />
              <span
                aria-hidden="true"
                className="size-5 shrink-0 rounded-full border bg-(--swatch) forced-color-adjust-none"
                style={{ "--swatch": c.color } as React.CSSProperties}
              />
              <FieldContent>
                <FieldTitle>{c.name}</FieldTitle>
              </FieldContent>
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}

export { ColorSwatchRadioGroup };
