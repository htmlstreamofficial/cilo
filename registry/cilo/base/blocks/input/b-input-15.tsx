import * as React from "react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CURRENCIES = [
  { value: "usd", label: "USD" },
  { value: "eur", label: "EUR" },
  { value: "gbp", label: "GBP" },
];

// An Input and a Select share height, border and radius, so they sit on one line
// under the amount's label; the currency is named on its own.
function InputWithSelect() {
  const id = React.useId();

  return (
    <Field>
      <FieldLabel htmlFor={`${id}-amount`}>Amount</FieldLabel>
      <div className="flex w-full gap-2">
        <Input
          id={`${id}-amount`}
          type="text"
          inputMode="decimal"
          placeholder="0.00"
          className="flex-1"
        />
        <Select items={CURRENCIES} defaultValue="usd">
          <SelectTrigger className="w-32" aria-label="Currency">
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
      </div>
    </Field>
  );
}

export { InputWithSelect };
