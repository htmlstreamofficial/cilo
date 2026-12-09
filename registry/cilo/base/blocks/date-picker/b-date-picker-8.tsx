"use client";

import * as React from "react";
import { compareAsc, format } from "date-fns";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// The trigger counts the dates; the line under it names every one, in order.
function listDates(dates: Date[]) {
  return [...dates]
    .sort(compareAsc)
    .map((date) => format(date, "MMM d"))
    .join(", ");
}

// mode="multiple" is a Calendar/react-day-picker prop, not a separate
// component — works like single-select, just with an array.
function MultipleDatePicker() {
  const id = React.useId();
  const [dates, setDates] = React.useState<Date[]>([
    new Date(2026, 9, 6),
    new Date(2026, 9, 13),
    new Date(2026, 9, 20),
  ]);
  const count = dates.length;

  return (
    <Field className="w-64">
      <FieldLabel htmlFor={`${id}-dates`}>Workshop dates</FieldLabel>
      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              id={`${id}-dates`}
              aria-describedby={`${id}-list`}
              className="justify-start font-normal"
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
          {count ? `${count} ${count === 1 ? "date" : "dates"}` : "Pick dates"}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="multiple"
            selected={dates}
            onSelect={(next) => setDates(next ?? [])}
            defaultMonth={dates[0] ?? new Date(2026, 9, 1)}
          />
          <div className="flex items-center justify-between gap-2 border-t border-border p-2">
            <span className="text-sm text-muted-foreground">
              {count} picked
            </span>
            <Button
              variant="ghost"
              size="sm"
              disabled={!count}
              onClick={() => setDates([])}
            >
              Clear all
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <FieldDescription id={`${id}-list`}>
        {count ? listDates(dates) : "No dates picked"}
      </FieldDescription>
    </Field>
  );
}

export { MultipleDatePicker };
