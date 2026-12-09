"use client";

import * as React from "react";
import { enUS, getDateLib } from "@daypicker/persian";

import { Calendar } from "@/components/ui/calendar";

// dateLib swaps the calendar system to the Persian (Jalali) one; the library
// and the grid share the locale and the Saturday week start, or rows go short.
const persian = getDateLib({ locale: enUS, weekStartsOn: 6 });

function PersianCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2025, 5, 12),
  );
  return (
    <Calendar
      mode="single"
      dateLib={persian}
      locale={enUS}
      weekStartsOn={6}
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
    />
  );
}

export { PersianCalendar };
