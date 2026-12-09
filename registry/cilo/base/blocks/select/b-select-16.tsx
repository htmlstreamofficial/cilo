"use client";

import * as React from "react";

import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const VISIBILITIES = [
  {
    value: "private",
    label: "Private",
    description: "Only you and people you invite",
  },
  { value: "team", label: "Team", description: "Everyone in your workspace" },
  {
    value: "public",
    label: "Public",
    description: "Anyone with the link, no sign-in",
  },
];

// The trigger reads only the name from `items`; each row's `label` keeps
// typeahead on the name, so the description never matches a keystroke.
function SelectWithDescriptions() {
  const id = React.useId();

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor={`${id}-visibility`}>Visibility</FieldLabel>
      <Select items={VISIBILITIES} defaultValue="team">
        <SelectTrigger id={`${id}-visibility`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {VISIBILITIES.map((visibility) => (
              <SelectItem
                key={visibility.value}
                value={visibility.value}
                label={visibility.label}
              >
                <span className="flex flex-col">
                  {visibility.label}
                  <span className="text-xs text-muted-foreground">
                    {visibility.description}
                  </span>
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}

export { SelectWithDescriptions };
