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

const ITEMS = [
  { label: "React", value: "React" },
  { label: "TypeScript", value: "TypeScript" },
  { label: "CSS", value: "CSS" },
  { label: "Node.js", value: "Node.js" },
  { label: "GraphQL", value: "GraphQL" },
  { label: "Docker", value: "Docker" },
];

// The "N selected" summary past a threshold is a conditional in SelectValue's
// render function; an empty set falls back to the placeholder, styled as one.
function CounterSelect() {
  const [value, setValue] = React.useState<string[]>(["React", "TypeScript"]);
  return (
    <Select multiple items={ITEMS} value={value} onValueChange={setValue}>
      <SelectTrigger aria-label="Skills" className="w-64">
        <SelectValue placeholder="Select skills…">
          {(selected: string[]) =>
            selected.length > 2
              ? `${selected.length} skills selected`
              : selected.join(", ")
          }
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

export { CounterSelect };
