"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

// The terms link sits outside the label, so reading them never ticks the box;
// Continue on an unticked box shows the box's own error and focuses it.
function AgreementCheckbox({ onContinue }: { onContinue?: () => void }) {
  const id = React.useId();
  const boxRef = React.useRef<HTMLElement>(null);
  const [agreed, setAgreed] = React.useState(false);
  const [error, setError] = React.useState(false);
  const [done, setDone] = React.useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!agreed) {
      setError(true);
      boxRef.current?.focus();
      return;
    }
    setDone(true);
    onContinue?.();
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex w-full max-w-sm flex-col gap-4"
    >
      <Field orientation="horizontal" data-invalid={error}>
        <Checkbox
          ref={boxRef}
          id={`${id}-agree`}
          checked={agreed}
          aria-invalid={error}
          aria-describedby={error ? `${id}-error` : `${id}-terms`}
          onCheckedChange={(checked) => {
            setAgreed(checked === true);
            if (checked) setError(false);
          }}
        />
        <FieldContent>
          <FieldLabel htmlFor={`${id}-agree`}>I agree to the terms</FieldLabel>
          <FieldDescription id={`${id}-terms`}>
            <a href="#terms">Read the Terms of Service</a>
          </FieldDescription>
          {error && (
            <FieldError id={`${id}-error`}>
              Agree to the terms to continue.
            </FieldError>
          )}
        </FieldContent>
      </Field>
      <Button type="submit" className="self-start">
        Continue
      </Button>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {done && "Terms accepted."}
      </p>
    </form>
  );
}

export { AgreementCheckbox };
