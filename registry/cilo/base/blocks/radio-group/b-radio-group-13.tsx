"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const SOURCES = [
  { value: "referral", label: "A friend or colleague" },
  { value: "search", label: "Search engine" },
  { value: "social", label: "Social media" },
  { value: "undisclosed", label: "Prefer not to say" },
];

// "Prefer not to say" is an answer; no answer is the empty value. Clear is the one
// way back to it, so clicking the selected radio keeps it selected as usual.
function ClearableOptionalRadioGroup() {
  const id = React.useId();
  const groupRef = React.useRef<HTMLDivElement>(null);
  const [source, setSource] = React.useState("");
  const answer = SOURCES.find((s) => s.value === source);

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label" id={`${id}-legend`}>
        How did you hear about us?
      </FieldLegend>
      <FieldDescription id={`${id}-optional`}>Optional.</FieldDescription>
      <RadioGroup
        ref={groupRef}
        value={source}
        onValueChange={(value) => setSource(value as string)}
        aria-labelledby={`${id}-legend`}
        aria-describedby={`${id}-optional ${id}-answer`}
      >
        {SOURCES.map((s) => (
          <Field key={s.value} orientation="horizontal">
            <RadioGroupItem value={s.value} id={`${id}-${s.value}`} />
            <FieldLabel htmlFor={`${id}-${s.value}`} className="font-normal">
              {s.label}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      <Field orientation="horizontal" className="justify-between">
        <FieldDescription id={`${id}-answer`}>
          {answer ? `Answer: ${answer.label}` : "No answer"}
        </FieldDescription>
        {answer && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSource("");
              // The button goes with the answer; focus continues on the question.
              groupRef.current
                ?.querySelector<HTMLElement>("[role=radio]")
                ?.focus();
            }}
          >
            Clear answer
          </Button>
        )}
      </Field>
    </FieldSet>
  );
}

export { ClearableOptionalRadioGroup };
