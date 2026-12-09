"use client";

import * as React from "react";
import { format, isSameMonth } from "date-fns";
import { labelDayButton, type DayButtonProps } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Calendar, CalendarDayButton } from "@/components/ui/calendar";

// A fixed month, so the server and the browser render the same days.
const MONTH = new Date(2026, 9, 1);

const EVENTS = [
  { day: 3, time: "09:30", title: "Supplier call — Northwind Traders" },
  { day: 8, time: "11:00", title: "Carrier review — DHL Freight" },
  { day: 8, time: "15:00", title: "Returns triage" },
  { day: 14, time: "10:00", title: "Q4 inventory count, aisle A–F" },
  { day: 21, time: "09:00", title: "Release 4.2 code freeze" },
  { day: 21, time: "13:00", title: "Pricing sync" },
  { day: 21, time: "16:30", title: "Warehouse walk-through" },
  { day: 27, time: "14:00", title: "Payroll cutoff" },
];

// The events fall on these days of MONTH.
function eventsOn(date: Date) {
  if (!isSameMonth(date, MONTH)) return [];

  return EVENTS.filter((event) => event.day === date.getDate());
}

function hasEvents(date: Date) {
  return eventsOn(date).length > 0;
}

// DayPicker's own day name (locale, today, selected) with the event count after it.
const LABELS = {
  labelDayButton: (...args: Parameters<typeof labelDayButton>) => {
    const name = labelDayButton(...args);
    const count = eventsOn(args[0]).length;

    return count
      ? `${name}, ${count} ${count === 1 ? "event" : "events"}`
      : name;
  },
};

// The dot sits on every day so rows keep one height; only event days show it.
function EventDayButton({ children, modifiers, ...props }: DayButtonProps) {
  return (
    <CalendarDayButton modifiers={modifiers} {...props}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "size-1 rounded-full bg-current",
          !modifiers.hasEvents && "invisible",
        )}
      />
    </CalendarDayButton>
  );
}

// The dot is decorative: the count is in each day's name, and the picked day's
// events are listed under the grid, where focus never has to go.
function CalendarEventDots() {
  const headingId = React.useId();
  const [day, setDay] = React.useState(() => new Date(2026, 9, EVENTS[0]!.day));
  const events = eventsOn(day);
  const heading = format(day, "EEEE, MMMM d");

  return (
    <div className="w-fit rounded-lg border">
      <Calendar
        mode="single"
        required
        selected={day}
        onSelect={setDay}
        defaultMonth={MONTH}
        modifiers={{ hasEvents }}
        labels={LABELS}
        components={{ DayButton: EventDayButton }}
      />
      <section aria-labelledby={headingId} className="border-t p-3">
        <h3 id={headingId} className="text-sm font-medium">
          {heading}
        </h3>
        {events.length ? (
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            {events.map((event) => (
              <li key={event.time} className="flex gap-2">
                <time className="text-muted-foreground tabular-nums">
                  {event.time}
                </time>
                {event.title}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            No events on {heading}.
          </p>
        )}
      </section>
    </div>
  );
}

export { CalendarEventDots };
