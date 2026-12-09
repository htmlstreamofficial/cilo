"use client";

import * as React from "react";
import type { DateRange } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";

// The days a report has figures for; the last one stands in for today.
const FIRST = new Date(2026, 7, 10);
const LAST = new Date(2026, 8, 8);

// Only days with data can be picked: navigation stops at the window's months
// and every day outside it is disabled.
function DataWindowRangeCalendar() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: FIRST,
    to: LAST,
  });
  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      defaultMonth={FIRST}
      startMonth={FIRST}
      endMonth={LAST}
      today={LAST}
      disabled={[{ before: FIRST }, { after: LAST }]}
      selected={range}
      onSelect={setRange}
    />
  );
}

export { DataWindowRangeCalendar };
