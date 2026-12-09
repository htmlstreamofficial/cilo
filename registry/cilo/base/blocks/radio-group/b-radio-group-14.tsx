"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const CYCLES = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly, 2 months free" },
];

// Required applies to the answer, not to each option: one message for the group at
// Continue, focus into the group, and the message goes as soon as an answer is picked.
function RequiredOnSubmitRadioGroup() {
  const id = React.useId();
  const groupRef = React.useRef<HTMLDivElement>(null);
  const [cycle, setCycle] = React.useState("");
  const [missing, setMissing] = React.useState(false);
  const [continued, setContinued] = React.useState(false);

  return (
    <form
      noValidate
      className="w-full max-w-xs"
      onSubmit={(event) => {
        event.preventDefault();
        if (cycle) return setContinued(true);
        setMissing(true);
        groupRef.current?.querySelector<HTMLElement>("[role=radio]")?.focus();
      }}
    >
      <FieldSet>
        <FieldLegend variant="label" id={`${id}-legend`}>
          Billing cycle
        </FieldLegend>
        <RadioGroup
          ref={groupRef}
          value={cycle}
          onValueChange={(value) => {
            setCycle(value as string);
            setMissing(false);
            setContinued(false);
          }}
          aria-labelledby={`${id}-legend`}
          aria-required
          aria-invalid={missing || undefined}
          aria-describedby={missing ? `${id}-error` : undefined}
        >
          {CYCLES.map((c) => (
            <Field key={c.value} orientation="horizontal">
              <RadioGroupItem value={c.value} id={`${id}-${c.value}`} />
              <FieldLabel htmlFor={`${id}-${c.value}`} className="font-normal">
                {c.label}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
        {missing && (
          <FieldError id={`${id}-error`}>
            Choose a billing cycle to continue.
          </FieldError>
        )}
        <Field orientation="horizontal" className="justify-between">
          <p role="status" className="text-sm text-muted-foreground">
            {continued
              ? `Continuing with ${CYCLES.find((c) => c.value === cycle)!.label}.`
              : ""}
          </p>
          <Button type="submit">Continue</Button>
        </Field>
      </FieldSet>
    </form>
  );
}

export { RequiredOnSubmitRadioGroup };
