"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CURRENCIES = [
  { value: "usd", label: "USD — US dollar" },
  { value: "eur", label: "EUR — Euro" },
  { value: "gbp", label: "GBP — Pound sterling" },
];

// readOnly locks the value, not the field: it stays focusable and submitted,
// the list can be browsed but not chosen from; disabled would drop it from Tab.
function ReadOnlySelect() {
  const id = React.useId();

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor={`${id}-currency`}>Billing currency</FieldLabel>
      <Select items={CURRENCIES} defaultValue="eur" name="currency" readOnly>
        <SelectTrigger id={`${id}-currency`} aria-describedby={`${id}-why`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {CURRENCIES.map((currency) => (
              <SelectItem key={currency.value} value={currency.value}>
                {currency.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldDescription id={`${id}-why`}>
        Locked after the first invoice. Contact support to change it.
      </FieldDescription>
    </Field>
  );
}

export { ReadOnlySelect };
