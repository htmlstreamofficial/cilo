"use client";

import * as React from "react";
import { addDays, format, startOfToday } from "date-fns";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const PRESETS = [
  { label: "Never", days: null },
  { label: "In 7 days", days: 7 },
  { label: "In 30 days", days: 30 },
];

type Ends = { kind: "preset"; label: string } | { kind: "date"; date: Date };

// Most codes end never or after a round span, so those are one click; a
// particular day is the last option, and choosing it turns the list into a calendar.
function EndsOnDatePicker() {
  const id = React.useId();
  const [ends, setEnds] = React.useState<Ends>({
    kind: "preset",
    label: "Never",
  });
  const [open, setOpen] = React.useState(false);
  const [picking, setPicking] = React.useState(false);
  // Back from the calendar puts focus on the option that opened it.
  const [cameBack, setCameBack] = React.useState(false);
  // The real day, so "today onwards" and the calendar's today mark agree.
  const today = startOfToday();

  const preset = PRESETS.find(
    (p) => ends.kind === "preset" && p.label === ends.label,
  );
  // A relative span also names the day it lands on.
  const label =
    ends.kind === "date"
      ? `On ${format(ends.date, "MMM d, yyyy")}`
      : preset?.days
        ? `${ends.label} · ${format(addDays(today, preset.days), "MMM d")}`
        : ends.label;

  return (
    <div className="flex flex-col gap-2">
      <span id={`${id}-label`} className="text-sm font-medium">
        Code ends
      </span>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setPicking(false);
          setCameBack(false);
        }}
      >
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              aria-labelledby={`${id}-label ${id}-value`}
              className="w-56 justify-between font-normal"
            />
          }
        >
          <span id={`${id}-value`}>{label}</span>
          <IconPlaceholder
            lucide="ChevronDownIcon"
            hugeicons="ArrowDown01Icon"
            phosphor="CaretDownIcon"
            tabler="IconChevronDown"
            remixicon="RiArrowDownSLine"
            data-icon="inline-end"
          />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          {picking ? (
            <div className="flex flex-col">
              <Button
                variant="ghost"
                size="sm"
                className="m-1 self-start"
                onClick={() => {
                  setPicking(false);
                  setCameBack(true);
                }}
              >
                <IconPlaceholder
                  lucide="ChevronLeftIcon"
                  hugeicons="ArrowLeft01Icon"
                  phosphor="CaretLeftIcon"
                  tabler="IconChevronLeft"
                  remixicon="RiArrowLeftSLine"
                  data-icon="inline-start"
                />
                Back to options
              </Button>
              <Calendar
                mode="single"
                autoFocus
                selected={ends.kind === "date" ? ends.date : undefined}
                defaultMonth={ends.kind === "date" ? ends.date : today}
                disabled={{ before: today }}
                onSelect={(date) => {
                  if (!date) return;
                  setEnds({ kind: "date", date });
                  setOpen(false);
                  setPicking(false);
                }}
              />
            </div>
          ) : (
            <div
              role="group"
              aria-label="Code ends"
              className="flex w-52 flex-col p-1"
            >
              {PRESETS.map((preset) => (
                <Button
                  key={preset.label}
                  variant="ghost"
                  className="justify-between font-normal"
                  aria-pressed={
                    ends.kind === "preset" && ends.label === preset.label
                  }
                  onClick={() => {
                    setEnds({ kind: "preset", label: preset.label });
                    setOpen(false);
                  }}
                >
                  {preset.label}
                  {ends.kind === "preset" && ends.label === preset.label ? (
                    <IconPlaceholder
                      lucide="CheckIcon"
                      hugeicons="Tick02Icon"
                      phosphor="CheckIcon"
                      tabler="IconCheck"
                      remixicon="RiCheckLine"
                    />
                  ) : (
                    preset.days && (
                      <span className="text-muted-foreground">
                        {format(addDays(today, preset.days), "MMM d")}
                      </span>
                    )
                  )}
                </Button>
              ))}
              <Button
                variant="ghost"
                className="justify-start font-normal"
                aria-pressed={ends.kind === "date"}
                autoFocus={cameBack}
                onClick={() => setPicking(true)}
              >
                On a date…
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}

export { EndsOnDatePicker };
