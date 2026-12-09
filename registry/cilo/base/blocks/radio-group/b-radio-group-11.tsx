"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const POINTS = [
  { value: "too-tight", label: "Too tight", anchor: true },
  { value: "a-little-tight", label: "A little tight", anchor: false },
  { value: "perfect", label: "Perfect", anchor: true },
  { value: "a-little-loose", label: "A little loose", anchor: false },
  { value: "too-loose", label: "Too loose", anchor: true },
];

// Only the two ends and the middle show their label; the points between keep a
// visually hidden one, so every radio is named in full. No answer until one is picked.
function LabelledScaleRadioGroup() {
  const id = React.useId();
  const [fit, setFit] = React.useState("");

  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend variant="label" id={`${id}-legend`}>
        Fit
      </FieldLegend>
      <FieldDescription id={`${id}-description`}>
        Compared with your usual size.
      </FieldDescription>
      <RadioGroup
        value={fit}
        onValueChange={(value) => setFit(value as string)}
        aria-labelledby={`${id}-legend`}
        aria-describedby={`${id}-description`}
        className="grid grid-cols-5"
      >
        {POINTS.map((point) => (
          <div key={point.value} className="flex flex-col items-center gap-2">
            <RadioGroupItem value={point.value} id={`${id}-${point.value}`} />
            <FieldLabel
              htmlFor={`${id}-${point.value}`}
              className={cn(
                "text-center font-normal",
                !point.anchor && "sr-only",
              )}
            >
              {point.label}
            </FieldLabel>
          </div>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}

export { LabelledScaleRadioGroup };
