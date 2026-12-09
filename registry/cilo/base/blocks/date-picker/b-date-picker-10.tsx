"use client";

import * as React from "react";
import { format, isBefore, isSameDay, isSameYear } from "date-fns";
import type { DateRange } from "react-day-picker";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Kept short enough for the trigger: one day names its date once, one year
// drops the year, so both ends' times stay readable.
function formatRange(range: DateRange | undefined) {
  if (!range?.from) return "Pick a date range";
  if (!range.to) return format(range.from, "PP p");
  if (isSameDay(range.from, range.to))
    return `${format(range.from, "PP p")} – ${format(range.to, "p")}`;
  const pattern = isSameYear(range.from, range.to) ? "MMM d, p" : "PP p";

  return `${format(range.from, pattern)} – ${format(range.to, pattern)}`;
}

function applyTime(date: Date, time: string) {
  // A cleared time input reports "" — keep the date instead of NaN hours.
  if (!time) return date;
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  const next = new Date(date);
  next.setHours(hours, minutes);
  return next;
}

// The calendar hands back days at midnight; a picked day keeps the time set.
function keepTime(day: Date | undefined, timed: Date | undefined) {
  if (!day || !timed) return day;
  const next = new Date(day);
  next.setHours(timed.getHours(), timed.getMinutes());
  return next;
}

// Same pairing idea as b-date-picker-5, applied to both ends of a range —
// one time input for `from`, one for `to`.
function RangeDatePickerWithTime() {
  const id = React.useId();
  const [range, setRange] = React.useState<DateRange | undefined>();
  // Only a one-day range can end before it starts: an earlier end time.
  const endsFirst =
    !!range?.from && !!range.to && isBefore(range.to, range.from);

  function handleSelect(next: DateRange | undefined) {
    if (!next) return setRange(next);
    setRange({
      from: keepTime(next.from, range?.from),
      to: keepTime(next.to, range?.to),
    });
  }

  function handleFromTimeChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (!range?.from) return;
    setRange({ ...range, from: applyTime(range.from, event.target.value) });
  }

  function handleToTimeChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (!range?.to) return;
    setRange({ ...range, to: applyTime(range.to, event.target.value) });
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="w-72 justify-start font-normal"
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
        <div className="flex flex-col gap-2">
          <Calendar
            mode="range"
            selected={range}
            onSelect={handleSelect}
            numberOfMonths={2}
          />
          <div className="flex flex-col gap-2 border-t border-border p-3">
            <FieldGroup className="flex-row gap-2">
              <Field data-disabled={!range?.from || undefined}>
                <FieldLabel htmlFor={`${id}-start-time`}>Start time</FieldLabel>
                <Input
                  type="time"
                  id={`${id}-start-time`}
                  disabled={!range?.from}
                  value={range?.from ? format(range.from, "HH:mm") : ""}
                  onChange={handleFromTimeChange}
                />
              </Field>
              <Field
                data-invalid={endsFirst}
                data-disabled={!range?.to || undefined}
              >
                <FieldLabel htmlFor={`${id}-end-time`}>End time</FieldLabel>
                <Input
                  type="time"
                  id={`${id}-end-time`}
                  aria-invalid={endsFirst}
                  aria-describedby={endsFirst ? `${id}-end-error` : undefined}
                  disabled={!range?.to}
                  value={range?.to ? format(range.to, "HH:mm") : ""}
                  onChange={handleToTimeChange}
                />
              </Field>
            </FieldGroup>
            {endsFirst && (
              <FieldError id={`${id}-end-error`}>
                The end is before the start.
              </FieldError>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { RangeDatePickerWithTime };
