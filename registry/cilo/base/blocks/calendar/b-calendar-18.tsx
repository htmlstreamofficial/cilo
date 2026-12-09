"use client";

import * as React from "react";
import { isSameDay } from "date-fns";
import { labelDayButton } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";

const MONTH = new Date(2026, 9, 1);
const HOLIDAY = new Date(2026, 9, 12);
const FULL = [new Date(2026, 9, 20), new Date(2026, 9, 21)];

function reasonFor(date: Date) {
  if (date.getDay() === 0) return "closed on Sundays";
  if (isSameDay(date, HOLIDAY)) return "holiday";
  if (FULL.some((day) => isSameDay(day, date))) return "fully booked";

  return null;
}

const LABELS = {
  labelDayButton: (...args: Parameters<typeof labelDayButton>) => {
    const name = labelDayButton(...args);
    const reason = reasonFor(args[0]);

    return reason ? `${name}, ${reason}` : name;
  },
};

// An unavailable day says why in its own name, not only by looking dim, and the
// legend under the grid says the same for anyone scanning it.
function UnavailableReasonsCalendar() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 9, 14));

  return (
    <div className="flex w-fit flex-col gap-3 text-sm">
      <Calendar
        mode="single"
        defaultMonth={MONTH}
        selected={day}
        onSelect={setDay}
        disabled={(date) => reasonFor(date) !== null}
        modifiers={{ full: FULL }}
        modifiersClassNames={{ full: "[&>button]:line-through" }}
        labels={LABELS}
        className="rounded-lg border"
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <dt className="font-medium text-foreground">Sundays</dt>
        <dd>Closed</dd>
        <dt className="font-medium text-foreground">Oct 12</dt>
        <dd>Holiday</dd>
        <dt className="font-medium text-foreground line-through">Oct 20–21</dt>
        <dd>Fully booked</dd>
      </dl>
    </div>
  );
}

export { UnavailableReasonsCalendar };
