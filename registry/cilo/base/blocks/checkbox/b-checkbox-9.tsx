"use client";

import * as React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

const DAYS = [
  { value: "mon", short: "Mon", name: "Monday" },
  { value: "tue", short: "Tue", name: "Tuesday" },
  { value: "wed", short: "Wed", name: "Wednesday" },
  { value: "thu", short: "Thu", name: "Thursday" },
  { value: "fri", short: "Fri", name: "Friday" },
  { value: "sat", short: "Sat", name: "Saturday" },
  { value: "sun", short: "Sun", name: "Sunday" },
];

// The minimum is stated before it is broken; clearing the last day is allowed and
// marks the boxes invalid instead of refusing. Each label shows Mon, reads Monday.
function WeekdayCheckboxGroup() {
  const id = React.useId();
  const [days, setDays] = React.useState(["mon", "thu"]);
  const invalid = days.length === 0;

  function toggle(value: string, checked: boolean) {
    setDays((current) =>
      DAYS.map((d) => d.value).filter((v) =>
        v === value ? checked : current.includes(v),
      ),
    );
  }

  return (
    <FieldSet
      className="w-full max-w-md"
      aria-describedby={invalid ? `${id}-error` : undefined}
    >
      <FieldLegend variant="label">Repeat count on</FieldLegend>
      <FieldDescription>Choose at least one day.</FieldDescription>
      <FieldGroup className="grid grid-cols-4 gap-3 sm:grid-cols-7">
        {DAYS.map((day) => (
          <Field
            key={day.value}
            orientation="horizontal"
            data-invalid={invalid}
          >
            <Checkbox
              id={`${id}-${day.value}`}
              aria-invalid={invalid}
              checked={days.includes(day.value)}
              onCheckedChange={(checked) => toggle(day.value, checked === true)}
            />
            <FieldLabel htmlFor={`${id}-${day.value}`} className="font-normal">
              <span aria-hidden="true">{day.short}</span>
              <span className="sr-only">{day.name}</span>
            </FieldLabel>
          </Field>
        ))}
      </FieldGroup>
      {invalid && (
        <FieldError id={`${id}-error`}>Pick at least one day.</FieldError>
      )}
    </FieldSet>
  );
}

export { WeekdayCheckboxGroup };
