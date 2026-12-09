"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DENSITIES = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "spacious", label: "Spacious" },
];

// Preselecting and setting a value programmatically are the same
// controlled pattern — `defaultValue`, or calling the state setter directly.
function ControlledSelect() {
  const [value, setValue] = React.useState<string | null>("comfortable");
  return (
    <div className="flex items-center gap-2">
      <Select items={DENSITIES} value={value} onValueChange={setValue}>
        <SelectTrigger aria-label="Density" className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {DENSITIES.map((density) => (
              <SelectItem key={density.value} value={density.value}>
                {density.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button variant="link" size="sm" onClick={() => setValue("spacious")}>
        Set to spacious
      </Button>
    </div>
  );
}

export { ControlledSelect };
