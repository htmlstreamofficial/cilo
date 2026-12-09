"use client";

import * as React from "react";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";

import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

const APPLES = [
  { value: "fuji", label: "Fuji" },
  { value: "gala", label: "Gala" },
  { value: "granny-smith", label: "Granny Smith" },
];

// Base UI's parent box derives checked, mixed or unchecked from the group's value;
// the count says "partial" in text, since the stock box draws a check for mixed.
function ParentCheckbox({
  defaultValue = ["fuji"],
  onValueChange,
}: {
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}) {
  const id = React.useId();
  const [value, setValue] = React.useState(defaultValue);

  return (
    <CheckboxGroup
      aria-labelledby={`${id}-parent-label`}
      allValues={APPLES.map((apple) => apple.value)}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange?.(next);
      }}
      className="flex max-w-sm flex-col gap-3"
    >
      <Field orientation="horizontal">
        <Checkbox
          id={`${id}-parent`}
          parent
          aria-describedby={`${id}-parent-count`}
        />
        <FieldLabel id={`${id}-parent-label`} htmlFor={`${id}-parent`}>
          Apples
        </FieldLabel>
        <span
          id={`${id}-parent-count`}
          className="ms-auto text-sm text-muted-foreground tabular-nums"
        >
          {value.length} of {APPLES.length}
        </span>
      </Field>
      <div className="ps-6">
        <FieldGroup className="gap-3">
          {APPLES.map((apple) => (
            <Field key={apple.value} orientation="horizontal">
              <Checkbox id={`${id}-${apple.value}`} value={apple.value} />
              <FieldLabel htmlFor={`${id}-${apple.value}`}>
                {apple.label}
              </FieldLabel>
            </Field>
          ))}
        </FieldGroup>
      </div>
    </CheckboxGroup>
  );
}

export { ParentCheckbox };
