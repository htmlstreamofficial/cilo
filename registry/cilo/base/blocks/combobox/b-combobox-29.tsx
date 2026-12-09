"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { InputGroupAddon } from "@/components/ui/input-group";

type Dot = "primary" | "warning" | "chart-2" | "success" | "destructive";
type Option = { value: string; label: string; count: number; dot?: Dot };

const STATUSES: Option[] = [
  { value: "running", label: "In progress", count: 14, dot: "primary" },
  { value: "blocked", label: "Waiting on us", count: 6, dot: "warning" },
  { value: "idle", label: "Not started", count: 9, dot: "chart-2" },
  { value: "done", label: "Done", count: 31, dot: "success" },
  { value: "failed", label: "Stopped", count: 2, dot: "destructive" },
];

const TEAMS: Option[] = [
  { value: "design", label: "Design", count: 9 },
  { value: "research", label: "Research", count: 4 },
  { value: "engineering", label: "Engineering", count: 7 },
  { value: "brand", label: "Brand", count: 4 },
  { value: "studio", label: "Studio", count: 8 },
];

// The trigger is the question in muted ink until something is chosen, then
// it says the answer: one value by name, more as a count.
function FacetFilter({
  label,
  facet,
  icon,
  options,
  value,
  onValueChange,
}: {
  label: string;
  // The facet as the search and the clear button name it.
  facet: string;
  icon: React.ReactNode;
  options: Option[];
  value: Option[];
  onValueChange: (value: Option[]) => void;
}) {
  const searchRef = React.useRef<HTMLInputElement>(null);
  const chosen = options.filter((option) => value.includes(option));
  const answer = chosen.map((option) => option.label).join(", ");

  // The foot leaves with the value, so focus goes back to the search row.
  function clear() {
    onValueChange([]);
    searchRef.current?.focus();
  }

  return (
    <Combobox
      multiple
      items={options}
      value={value}
      onValueChange={onValueChange}
    >
      <ComboboxTrigger
        aria-label={answer ? `${label}, ${answer}` : label}
        render={
          <Button
            variant={value.length > 0 ? "secondary" : "ghost"}
            size="sm"
            className={cn(
              value.length === 0 && "font-normal text-muted-foreground",
            )}
          />
        }
      >
        {icon}
        <span
          className={cn(
            value.length > 0 && "font-normal text-muted-foreground",
          )}
        >
          {label}
        </span>
        {value.length === 1 && (
          <span className="max-w-32 truncate">{chosen[0]!.label}</span>
        )}
        {value.length > 1 && (
          <span className="tabular-nums">{value.length}</span>
        )}
      </ComboboxTrigger>
      <ComboboxContent className="w-64">
        <ComboboxInput
          ref={searchRef}
          showTrigger={false}
          placeholder={`Search ${facet}`}
          aria-label={`Search ${facet}`}
        >
          <InputGroupAddon>
            <IconPlaceholder
              lucide="SearchIcon"
              tabler="IconSearch"
              hugeicons="Search01Icon"
              phosphor="MagnifyingGlassIcon"
              remixicon="RiSearchLine"
            />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxEmpty>Nothing matches</ComboboxEmpty>
        <ComboboxList>
          {(option: Option) => (
            <ComboboxItem key={option.value} value={option}>
              {option.dot && (
                <span
                  aria-hidden="true"
                  className="flex size-4 items-center justify-center"
                >
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      option.dot === "primary" && "bg-primary",
                      option.dot === "warning" && "bg-warning",
                      option.dot === "chart-2" && "bg-chart-2",
                      option.dot === "success" && "bg-success",
                      option.dot === "destructive" && "bg-destructive",
                    )}
                  />
                </span>
              )}
              <span className="flex-1 truncate">{option.label}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {option.count}
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
        {value.length > 0 && (
          <div className="border-t p-1.5">
            <Button
              variant="ghost"
              className="w-full justify-start font-normal text-muted-foreground"
              onClick={clear}
            >
              Clear {facet}
            </Button>
          </div>
        )}
      </ComboboxContent>
    </Combobox>
  );
}

function FacetFilterCombobox() {
  const [status, setStatus] = React.useState([STATUSES[1]!]);
  const [teams, setTeams] = React.useState<Option[]>([]);

  return (
    <div className="flex flex-wrap items-start gap-2">
      <FacetFilter
        label="Status"
        facet="status"
        icon={
          <IconPlaceholder
            lucide="CircleDashedIcon"
            tabler="IconCircleDashed"
            hugeicons="DashedLineCircleIcon"
            phosphor="CircleDashedIcon"
            remixicon="RiLoaderLine"
            className="text-muted-foreground"
          />
        }
        options={STATUSES}
        value={status}
        onValueChange={setStatus}
      />
      <FacetFilter
        label="Team"
        facet="team"
        icon={
          <IconPlaceholder
            lucide="UsersIcon"
            tabler="IconUsers"
            hugeicons="UserMultipleIcon"
            phosphor="UsersIcon"
            remixicon="RiGroupLine"
            className="text-muted-foreground"
          />
        }
        options={TEAMS}
        value={teams}
        onValueChange={setTeams}
      />
    </div>
  );
}

export { FacetFilterCombobox };
