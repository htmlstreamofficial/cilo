"use client";

import * as React from "react";
import { format, isSameDay } from "date-fns";
import { labelDayButton } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";

const ZONE = "Europe/Berlin";
const MONTH = new Date(2026, 9, 1);
const CLOCKS_BACK = new Date(2026, 9, 25);

const LABELS = {
  labelDayButton: (...args: Parameters<typeof labelDayButton>) => {
    const name = labelDayButton(...args);

    return isSameDay(args[0], CLOCKS_BACK) ? `${name}, clocks go back` : name;
  },
};

// Days are counted in the venue's zone whatever the viewer's clock says, and the
// answer is a plain date, so no viewer's offset can move it a day.
function TimeZoneCalendar() {
  const [day, setDay] = React.useState<Date | undefined>();

  return (
    <div className="flex w-fit flex-col gap-3 text-sm">
      <Calendar
        mode="single"
        timeZone={ZONE}
        defaultMonth={MONTH}
        selected={day}
        onSelect={setDay}
        labels={LABELS}
        className="rounded-lg border"
      />
      <p className="text-muted-foreground">
        Dates in {ZONE} · Oct 25: clocks go back
      </p>
      <p aria-live="polite">
        {day ? `Event date: ${format(day, "yyyy-MM-dd")}` : "No date picked."}
      </p>
    </div>
  );
}

export { TimeZoneCalendar };
