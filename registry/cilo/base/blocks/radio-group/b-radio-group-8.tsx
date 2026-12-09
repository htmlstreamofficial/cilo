"use client";

import * as React from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const GRADES = [
  {
    value: "resell",
    label: "Resell",
    consequence: "Back on the shelf at $44.00; stock goes from 12 to 13.",
  },
  {
    value: "seconds",
    label: "Seconds",
    consequence:
      "Listed in Seconds at $30.80, 30% off; full-price stock stays 12.",
  },
  {
    value: "write-off",
    label: "Write off",
    consequence: "Booked as a $14.00 loss at cost; nothing goes back on sale.",
  },
];

// A grade is chosen for what it does: the line under the options says that in figures,
// read with each newly focused answer as its description, so it needs no live region.
function GradeConsequenceRadioGroup() {
  const id = React.useId();
  const [grade, setGrade] = React.useState("resell");
  const picked = GRADES.find((g) => g.value === grade)!;

  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend variant="label" id={`${id}-legend`}>
        Grade the returned ramen bowl
      </FieldLegend>
      <RadioGroup
        value={grade}
        onValueChange={(value) => setGrade(value as string)}
        aria-labelledby={`${id}-legend`}
        aria-describedby={`${id}-consequence`}
        className="grid grid-cols-1 sm:grid-cols-3"
      >
        {GRADES.map((g) => (
          <FieldLabel key={g.value} htmlFor={`${id}-${g.value}`}>
            <Field orientation="horizontal">
              <RadioGroupItem value={g.value} id={`${id}-${g.value}`} />
              {g.label}
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
      <FieldDescription id={`${id}-consequence`}>
        {picked.consequence}
      </FieldDescription>
    </FieldSet>
  );
}

export { GradeConsequenceRadioGroup };
