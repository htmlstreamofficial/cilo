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

// Staff-side: a public form must not confirm records to guessed numbers.
const ORDERS = new Map<string, { status: string; items: number }>([
  ["1040", { status: "Delivered Sep 25", items: 1 }],
  ["1041", { status: "In transit", items: 2 }],
  ["1042", { status: "Delivered Sep 28", items: 3 }],
  ["1044", { status: "Delivered Sep 30", items: 1 }],
]);

function orderKey(value: string) {
  return value.trim().replace(/^#/, "");
}

// The description reads back the order a typed number names; one that names nothing errs
// on submit, not on blur, where a new error would push the button away mid-click.
function LookupField() {
  const [value, setValue] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const id = React.useId();
  const key = orderKey(value);
  const match = ORDERS.get(key);

  // A real lookup is async and ignores a result for a number no longer typed.
  function check() {
    if (!key) return "Enter an order number.";
    if (!match) return `No order #${key}. Check the packing slip.`;

    return null;
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const problem = check();
    setError(problem);
    if (problem) {
      setStatus("");
      inputRef.current?.focus();
      return;
    }

    setStatus(`Return started for order #${key}`);
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-sm">
      <FieldSet>
        <FieldLegend>Returns desk</FieldLegend>
        <FieldGroup>
          <Field data-invalid={error ? true : undefined}>
            <FieldLabel htmlFor={id}>Order number</FieldLabel>
            <Input
              id={id}
              ref={inputRef}
              inputMode="numeric"
              autoComplete="off"
              required
              value={value}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-desc ${id}-error` : `${id}-desc`}
              onChange={(event) => {
                setValue(event.target.value);
                setError(null);
                setStatus("");
              }}
            />
            <FieldDescription id={`${id}-desc`} aria-live="polite">
              {match
                ? `Order #${key}. ${match.status}. ${match.items} ${match.items === 1 ? "item" : "items"}.`
                : "The number on the packing slip, e.g. 1042"}
            </FieldDescription>
            {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
          </Field>
          <Field orientation="horizontal">
            <Button type="submit">Start return</Button>
            <p role="status" className="text-sm text-muted-foreground">
              {status}
            </p>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}

export { LookupField };
