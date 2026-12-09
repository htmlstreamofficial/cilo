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

const MAX = 3;
const ITEMS = [
  { label: "Alice", value: "Alice" },
  { label: "Bilal", value: "Bilal" },
  { label: "Chen", value: "Chen" },
  { label: "Deepa", value: "Deepa" },
  { label: "Elin", value: "Elin" },
];

// At the limit the unchosen rows are disabled, which holds for pointer and
// keyboard alike; chosen rows stay enabled so one can be swapped out.
function LimitedMultiSelect() {
  const id = React.useId();
  const [value, setValue] = React.useState<string[]>(["Alice", "Chen"]);
  const full = value.length >= MAX;

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor={`${id}-reviewers`}>Reviewers</FieldLabel>
      <Select
        multiple
        items={ITEMS}
        value={value}
        onValueChange={(next) =>
          setValue(
            ITEMS.filter((item) => next.includes(item.value)).map(
              (item) => item.value,
            ),
          )
        }
      >
        <SelectTrigger id={`${id}-reviewers`} aria-describedby={`${id}-count`}>
          {/* Base UI calls the render for an empty pick too, so it gives the placeholder's words. */}
          <SelectValue placeholder={`Choose up to ${MAX}…`}>
            {(selected: string[]) => (
              <span className="truncate">
                {selected.length ? selected.join(", ") : `Choose up to ${MAX}…`}
              </span>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {ITEMS.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
                disabled={full && !value.includes(item.value)}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldDescription id={`${id}-count`}>
        {full
          ? `${MAX} of ${MAX} chosen. Uncheck one to pick someone else.`
          : `Choose up to ${MAX}. ${value.length} of ${MAX} chosen.`}
      </FieldDescription>
    </Field>
  );
}

export { LimitedMultiSelect };
