"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

const PLANS = [
  { value: "starter", label: "Starter" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise (contact sales)", disabled: true },
];

// The saved plan is retired: it stays selected as a disabled option rather
// than being swapped for another, and once left it can't be chosen again.
function NativeSelectRetiredAnswer() {
  const id = React.useId();
  const [plan, setPlan] = React.useState("team");
  const retired = plan === "team";

  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor={`${id}-plan`}>Plan</FieldLabel>
      <NativeSelect
        id={`${id}-plan`}
        value={plan}
        onChange={(event) => setPlan(event.target.value)}
        aria-describedby={`${id}-note`}
      >
        {PLANS.map((option) => (
          <NativeSelectOption
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </NativeSelectOption>
        ))}
        <NativeSelectOption value="team" disabled>
          Team (retired)
        </NativeSelectOption>
      </NativeSelect>
      <FieldDescription id={`${id}-note`}>
        {retired
          ? "Team is no longer offered. Your workspace stays on it until you choose another plan."
          : "Team is retired, so it can't be chosen again after you switch."}
      </FieldDescription>
    </Field>
  );
}

export { NativeSelectRetiredAnswer };
