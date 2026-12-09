"use client";

import * as React from "react";
import { differenceInCalendarDays, format } from "date-fns";
import { labelDayButton, type DateRange } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";

const MONTH = new Date(2026, 9, 1);
const BOOKED = [new Date(2026, 9, 15), new Date(2026, 9, 24)];
const MIN_NIGHTS = 2;
const MAX_NIGHTS = 7;

const LABELS = {
  labelDayButton: (...args: Parameters<typeof labelDayButton>) => {
    const name = labelDayButton(...args);

    return args[1].booked ? `${name}, booked` : name;
  },
};

function describe(range: DateRange | undefined) {
  if (!range?.from) return "Pick a check-in date.";
  if (!range.to) {
    return `Pick a check-out date, ${MIN_NIGHTS} to ${MAX_NIGHTS} nights.`;
  }
  const nights = differenceInCalendarDays(range.to, range.from);

  return `${nights} ${nights === 1 ? "night" : "nights"} · ${format(range.from, "MMM d")} → ${format(range.to, "MMM d")}`;
}

// A stay of 2 to 7 nights that can't cross a booked night: a range that would
// take one in starts over at the clicked day, and the line says what's missing.
function ConstrainedStayCalendar() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 9, 10),
    to: new Date(2026, 9, 14),
  });

  return (
    <div className="flex w-fit flex-col gap-3">
      <Calendar
        mode="range"
        min={MIN_NIGHTS}
        max={MAX_NIGHTS}
        excludeDisabled
        defaultMonth={MONTH}
        startMonth={MONTH}
        disabled={BOOKED}
        modifiers={{ booked: BOOKED }}
        modifiersClassNames={{ booked: "[&>button]:line-through" }}
        labels={LABELS}
        selected={range}
        onSelect={setRange}
        className="rounded-lg border"
      />
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {describe(range)}
      </p>
    </div>
  );
}

export { ConstrainedStayCalendar };
