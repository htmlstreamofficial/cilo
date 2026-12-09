"use client";

import * as React from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// A null `items` entry only labels a single null value — an empty multiple
// array renders nothing — so the placeholder stays on SelectValue here.
const ITEMS = [
  { label: "Canada", value: "Canada" },
  { label: "France", value: "France" },
  { label: "Japan", value: "Japan" },
  { label: "Kenya", value: "Kenya" },
  { label: "Norway", value: "Norway" },
];

// Kept in list order, not click order, so the joined labels read like the list;
// the span ends a long join with an ellipsis instead of cutting a letter.
function MultiSelect() {
  const [value, setValue] = React.useState<string[]>(["Canada", "Japan"]);
  return (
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
      <SelectTrigger aria-label="Countries" className="w-64">
        <SelectValue placeholder="Select countries…">
          {(selected: string[]) => (
            <span className="truncate">{selected.join(", ")}</span>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export { MultiSelect };
