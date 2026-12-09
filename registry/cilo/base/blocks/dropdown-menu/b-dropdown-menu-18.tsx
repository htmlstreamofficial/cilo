"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const OPTIONS = [
  { value: "newest", label: "Newest", note: "Latest order first" },
  { value: "oldest", label: "Oldest", note: "Earliest order first" },
  { value: "total", label: "Highest total", note: "Largest order first" },
];

// The trigger is the control's mark and its current value, no chevron. Its
// name reads "Sort, Newest"; in a narrow header the value hides but stays in the name.
function ValueTriggerMenu() {
  const [sort, setSort] = React.useState("newest");
  const current = OPTIONS.find((o) => o.value === sort)!;

  return (
    <div className="@container flex w-full max-w-md items-center gap-2 rounded-lg border px-4 py-2">
      <h3 className="flex-1 text-sm font-medium">Recent orders</h3>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>
          <IconPlaceholder
            lucide="ArrowDownUpIcon"
            hugeicons="ArrowUpDownIcon"
            phosphor="ArrowsDownUpIcon"
            tabler="IconArrowsSort"
            remixicon="RiArrowUpDownLine"
            data-icon="inline-start"
          />
          <span className="sr-only">Sort,</span>{" "}
          <span className="@max-xs:sr-only">{current.label}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Sort</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              {OPTIONS.map((option) => (
                <DropdownMenuRadioItem
                  key={option.value}
                  value={option.value}
                  label={option.label}
                >
                  <span className="flex flex-col">
                    {option.label}{" "}
                    <span className="text-xs text-muted-foreground">
                      {option.note}
                    </span>
                  </span>
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export { ValueTriggerMenu };
