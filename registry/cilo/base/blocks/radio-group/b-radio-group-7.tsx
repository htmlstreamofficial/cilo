"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const RECOMMENDED = "staged";

const OPTIONS = [
  {
    value: RECOMMENDED,
    label: "Roll out to 10% first",
    description: "Watch error rates for a day, then release to everyone.",
  },
  {
    value: "everyone",
    label: "Release to everyone now",
    description: "Fastest, but a regression reaches every user at once.",
  },
  {
    value: "wait",
    label: "Wait until Monday",
    description: "Ships with the next scheduled release, 4 days later.",
  },
];

// The recommendation is a choice already made: its answer starts selected, the
// alternatives stay one click away, and the one action names what it accepts.
function RadioGroupRecommendation() {
  const [choice, setChoice] = React.useState(RECOMMENDED);
  const id = React.useId();

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend id={`${id}-legend`} variant="label">
        Release plan for v2.4
      </FieldLegend>
      <FieldDescription>
        Recommended from last month&apos;s incident rate.
      </FieldDescription>
      <RadioGroup
        value={choice}
        aria-labelledby={`${id}-legend`}
        onValueChange={(value) => {
          if (typeof value === "string") setChoice(value);
        }}
      >
        {OPTIONS.map((option) => (
          <Field key={option.value} orientation="horizontal">
            <RadioGroupItem value={option.value} id={`${id}-${option.value}`} />
            <FieldContent>
              <FieldLabel htmlFor={`${id}-${option.value}`}>
                {option.label}{" "}
                {option.value === RECOMMENDED && (
                  <span className="font-normal text-muted-foreground">
                    Recommended
                  </span>
                )}
              </FieldLabel>
              <FieldDescription>{option.description}</FieldDescription>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
      <Field orientation="horizontal">
        {/* What accepting does is the product's; the label is the example. */}
        <Button type="button">
          {choice === RECOMMENDED ? "Accept" : "Accept alternative"}
        </Button>
      </Field>
    </FieldSet>
  );
}

export { RadioGroupRecommendation };
