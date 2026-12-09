"use client";

import * as React from "react";
import type { DateRange } from "react-day-picker";
import { es } from "react-day-picker/locale";

import { Calendar } from "@/components/ui/calendar";

// Three months of a range in Spanish: the locale names months and weekdays
// and sets the first day of the week; fixedWeeks keeps every month six rows.
function RangeMultipleMonthsCalendar() {
  const [range, setRange] = React.useState<DateRange | undefined>();
  return (
    <Calendar
      mode="range"
      numberOfMonths={3}
      locale={es}
      fixedWeeks
      selected={range}
      onSelect={setRange}
    />
  );
}

export { RangeMultipleMonthsCalendar };
