"use client";

import * as React from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DESIGN = [
  { label: "Alice", value: "Alice" },
  { label: "Bilal", value: "Bilal" },
];
const ENGINEERING = [
  { label: "Chen", value: "Chen" },
  { label: "Deepa", value: "Deepa" },
  { label: "Elin", value: "Elin" },
];
const TEAMS = [
  { label: "Design", members: DESIGN },
  { label: "Engineering", members: ENGINEERING },
];

// One flat `items` list labels SelectValue across groups; an empty multiple
// array renders nothing, so the placeholder stays on SelectValue.
const ITEMS = [...DESIGN, ...ENGINEERING];

// SelectGroup wraps items the same way single or multiple; the value keeps list
// order across groups, and a long join ends in an ellipsis.
function GroupedMultiSelect() {
  const [value, setValue] = React.useState<string[]>(["Alice", "Chen"]);
  return (
    <Select
      multiple
      items={ITEMS}
      value={value}
      onValueChange={(next) =>
        setValue(
          ITEMS.map((item) => item.value).filter((member) =>
            next.includes(member),
          ),
        )
      }
    >
      <SelectTrigger aria-label="Reviewers" className="w-56">
        <SelectValue placeholder="Assign reviewers…">
          {(selected: string[]) => (
            <span className="truncate">{selected.join(", ")}</span>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {TEAMS.map((team) => (
          <SelectGroup key={team.label}>
            <SelectLabel>{team.label}</SelectLabel>
            {team.members.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

export { GroupedMultiSelect };
