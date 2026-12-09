"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function amountError(text: string) {
  if (!text.trim()) return "Enter an amount.";
  if (!/^\d+$/.test(text.trim())) return "Enter whole dollars, e.g. 150.";

  return null;
}

function rangeError(min: string, max: string) {
  if (amountError(min) || amountError(max)) return null;
  if (Number(min) > Number(max)) {
    return "Min must be at most Max. Lower Min or raise Max.";
  }

  return null;
}

// "Min above Max" is the pair's error, so it sits on the fieldset and no input is marked
// invalid for it; each input keeps its own errors. Checks start at the first submit.
function GroupRangeError() {
  const id = React.useId();
  const [min, setMin] = React.useState("400");
  const [max, setMax] = React.useState("150");
  const [tried, setTried] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const minRef = React.useRef<HTMLInputElement>(null);
  const maxRef = React.useRef<HTMLInputElement>(null);
  const minError = tried ? amountError(min) : null;
  const maxError = tried ? amountError(max) : null;
  const pairError = tried ? rangeError(min, max) : null;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (amountError(min) || amountError(max) || rangeError(min, max)) {
      setTried(true);
      setStatus("");
      const target = amountError(min) || !amountError(max) ? minRef : maxRef;
      target.current?.focus();
      return;
    }

    setTried(false);
    setStatus(`Showing items from $${Number(min)} to $${Number(max)}.`);
  }

  const amount = (
    key: "min" | "max",
    label: string,
    value: string,
    error: string | null,
    set: (value: string) => void,
    ref: React.RefObject<HTMLInputElement | null>,
  ) => (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={`${id}-${key}`}>{label}</FieldLabel>
      <Input
        id={`${id}-${key}`}
        ref={ref}
        inputMode="numeric"
        autoComplete="off"
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-${key}-error` : undefined}
        onChange={(event) => {
          set(event.target.value);
          setStatus("");
        }}
      />
      {error && <FieldError id={`${id}-${key}-error`}>{error}</FieldError>}
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-sm">
      <FieldGroup>
        <FieldSet
          aria-describedby={
            pairError ? `${id}-desc ${id}-pair-error` : `${id}-desc`
          }
        >
          <FieldLegend variant="label">Price range</FieldLegend>
          <FieldDescription id={`${id}-desc`}>
            Whole dollars, Min no higher than Max.
          </FieldDescription>
          {pairError && (
            <FieldError id={`${id}-pair-error`}>{pairError}</FieldError>
          )}
          <div className="grid grid-cols-2 gap-4">
            {amount("min", "Min ($)", min, minError, setMin, minRef)}
            {amount("max", "Max ($)", max, maxError, setMax, maxRef)}
          </div>
        </FieldSet>
        <Field orientation="horizontal">
          <Button type="submit">Apply</Button>
          <p role="status" className="text-sm text-muted-foreground">
            {status}
          </p>
        </Field>
      </FieldGroup>
    </form>
  );
}

export { GroupRangeError };
