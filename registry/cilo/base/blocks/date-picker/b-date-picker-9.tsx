"use client";

import * as React from "react";
import {
  addDays,
  format,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from "date-fns";
import type { DateRange } from "react-day-picker";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function formatRange(range: DateRange | undefined) {
  if (!range?.from) return "Pick a date range";
  if (!range.to) return format(range.from, "PP");
  return `${format(range.from, "PP")} – ${format(range.to, "PP")}`;
}

// Preset ranges are just buttons calling the same onSelect the calendar
// itself uses — no separate "presets" API on Calendar/Popover.
const PRESETS: { label: string; range: () => DateRange }[] = [
  { label: "Today", range: () => ({ from: new Date(), to: new Date() }) },
  {
    label: "Last 7 days",
    range: () => ({ from: addDays(new Date(), -6), to: new Date() }),
  },
  {
    label: "This week",
    range: () => ({ from: startOfWeek(new Date()), to: new Date() }),
  },
  {
    label: "This month",
    range: () => ({ from: startOfMonth(new Date()), to: new Date() }),
  },
  {
    label: "This year",
    range: () => ({ from: startOfYear(new Date()), to: new Date() }),
  },
];

// Narrow screens put the presets in a row above the calendar; `w-0 min-w-full`
// lets that row wrap to the calendar's width instead of widening the popup.
function RangeDatePickerWithPresets() {
  const [range, setRange] = React.useState<DateRange | undefined>();
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="w-64 justify-start font-normal"
          />
        }
      >
        <IconPlaceholder
          data-icon="inline-start"
          lucide="CalendarIcon"
          hugeicons="Calendar01Icon"
          phosphor="CalendarIcon"
          tabler="IconCalendar"
          remixicon="RiCalendarLine"
          className="text-muted-foreground"
        />
        {formatRange(range)}
      </PopoverTrigger>
      <PopoverContent className="max-h-(--available-height) w-auto overflow-y-auto p-0">
        <div className="flex flex-col sm:flex-row sm:gap-2">
          <div
            role="group"
            aria-label="Quick ranges"
            className="flex w-0 min-w-full flex-wrap gap-1 border-b border-border p-2 sm:w-auto sm:min-w-0 sm:flex-col sm:flex-nowrap sm:border-r sm:border-b-0"
          >
            {PRESETS.map((preset) => (
              <Button
                key={preset.label}
                variant="ghost"
                size="sm"
                className="justify-start"
                onClick={() => setRange(preset.range())}
              >
                {preset.label}
              </Button>
            ))}
          </div>
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            numberOfMonths={2}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { RangeDatePickerWithPresets };
