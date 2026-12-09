"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

const SEATS = [
  { value: "window", label: "Window" },
  { value: "aisle", label: "Aisle" },
  { value: "none", label: "No preference" },
];

// The prompt is a disabled option, so it can't be chosen as an answer; No
// preference is a real one. The error waits for Continue and goes on change.
function NativeSelectRequiredAnswer() {
  const id = React.useId();
  const [seat, setSeat] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [saved, setSaved] = React.useState("");
  const selectRef = React.useRef<HTMLSelectElement>(null);
  const invalid = submitted && seat === "";

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (seat === "") {
      selectRef.current?.focus();
      return;
    }

    setSaved(SEATS.find((option) => option.value === seat)?.label ?? "");
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex w-full max-w-xs flex-col gap-4"
    >
      <Field data-invalid={invalid || undefined}>
        <FieldLabel htmlFor={`${id}-seat`}>Seating preference</FieldLabel>
        <NativeSelect
          ref={selectRef}
          id={`${id}-seat`}
          required
          value={seat}
          onChange={(event) => {
            setSeat(event.target.value);
            setSaved("");
          }}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? `${id}-error` : undefined}
        >
          <NativeSelectOption value="" disabled>
            Choose one
          </NativeSelectOption>
          {SEATS.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        {invalid && (
          <FieldError id={`${id}-error`}>
            Choose a seat, or No preference.
          </FieldError>
        )}
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Continue</Button>
        <p role="status" className="text-sm text-muted-foreground">
          {saved && `Saved: ${saved}.`}
        </p>
      </div>
    </form>
  );
}

export { NativeSelectRequiredAnswer };
