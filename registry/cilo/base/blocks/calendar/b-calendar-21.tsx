"use client";

import { format, isSameDay } from "date-fns";
import { labelDayButton, type DayButtonProps } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Calendar, CalendarDayButton } from "@/components/ui/calendar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type EventKind = "due" | "planned" | "proposed" | "noted";

type SeasonEvent = { day: number; kind: EventKind; text: string };

// A fixed month and "today", so the server and the browser render the same days.
const MONTH = new Date(2026, 9, 1);
const LAST_MONTH = new Date(2026, 10, 1);
const TODAY = new Date(2026, 9, 20);

const WINDOW = {
  label: "The moth's window",
  from: new Date(2026, 9, 20),
  to: new Date(2026, 9, 26),
};

const EVENTS: SeasonEvent[] = [
  { day: 2, kind: "noted", text: "The EPA reviewer's call" },
  { day: 17, kind: "noted", text: "The moths peaked in Yuma's traps" },
  { day: 20, kind: "due", text: "Moth spray: your yes by 11 AM" },
  { day: 20, kind: "planned", text: "The van leaves for Yuma at 2 PM" },
  { day: 21, kind: "due", text: "Yuma's spray, booked for 7 AM" },
  { day: 22, kind: "due", text: "Lot release: your yes by noon" },
  { day: 22, kind: "noted", text: "The wasp test on v2 ends at 4 PM" },
  { day: 24, kind: "planned", text: "Spray on the north blocks, 6 AM" },
  { day: 26, kind: "proposed", text: "Second spray, proposed by Scout" },
  { day: 26, kind: "noted", text: "Trap count in Yuma" },
  { day: 28, kind: "proposed", text: "Trial readout, proposed by Scout" },
];

// Each kind's name, in the legend's order.
const KINDS: Record<EventKind, { label: string }> = {
  due: { label: "Due" },
  planned: { label: "Planned" },
  proposed: { label: "Proposed" },
  noted: { label: "Noted" },
};

function eventsOn(date: Date) {
  if (date.getFullYear() !== 2026 || date.getMonth() !== 9) return [];

  return EVENTS.filter((event) => event.day === date.getDate());
}

function inWindow(date: Date) {
  return date >= WINDOW.from && date <= WINDOW.to;
}

// The band breaks at week edges (Monday to Sunday), so each row's piece gets rounded ends.
const MODIFIERS = {
  window: { from: WINDOW.from, to: WINDOW.to },
  windowStart: (date: Date) =>
    inWindow(date) && (isSameDay(date, WINDOW.from) || date.getDay() === 1),
  windowEnd: (date: Date) =>
    inWindow(date) && (isSameDay(date, WINDOW.to) || date.getDay() === 0),
};

// DayPicker's own day name (locale, today) with the window and each event after it.
const LABELS = {
  labelDayButton: (...args: Parameters<typeof labelDayButton>) => {
    const parts = [labelDayButton(...args)];
    if (inWindow(args[0])) parts.push(WINDOW.label);
    for (const event of eventsOn(args[0])) {
      parts.push(`${KINDS[event.kind].label}: ${event.text}`);
    }

    return parts.join(", ");
  },
};

// One wrapper holds the band, the number and up to three dots (the stock button
// dims its direct spans); a marked day also names its events in a tooltip.
function SeasonDayButton({
  children,
  day,
  modifiers,
  ...props
}: DayButtonProps) {
  const events = eventsOn(day.date);
  const content = (
    <time
      dateTime={format(day.date, "yyyy-MM-dd")}
      className="relative flex size-full flex-col items-center justify-center gap-0.5"
    >
      {modifiers.window && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-muted",
            modifiers.windowStart && "rounded-s-(--cell-radius)",
            modifiers.windowEnd && "rounded-e-(--cell-radius)",
          )}
        />
      )}
      <span
        className={cn(
          "relative flex size-6 items-center justify-center rounded-full tabular-nums",
          modifiers.today && "bg-primary font-medium text-primary-foreground",
          !modifiers.today && day.date < TODAY && "text-muted-foreground",
        )}
      >
        {children}
      </span>
      <span aria-hidden="true" className="relative flex h-1 gap-0.5">
        {events.slice(0, 3).map((event) => (
          <span
            key={event.text}
            className={cn(
              "size-1 rounded-full",
              event.kind === "due" && "bg-warning",
              event.kind === "planned" && "bg-primary",
              event.kind === "proposed" && "border border-primary",
              event.kind === "noted" && "bg-muted-foreground",
            )}
          />
        ))}
      </span>
    </time>
  );

  if (!events.length) {
    return (
      <CalendarDayButton day={day} modifiers={modifiers} {...props}>
        {content}
      </CalendarDayButton>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <CalendarDayButton day={day} modifiers={modifiers} {...props} />
        }
      >
        {content}
      </TooltipTrigger>
      <TooltipContent>
        {format(day.date, "EEE MMM d")}:{" "}
        {events.map((event) => event.text).join(" · ")}
      </TooltipContent>
    </Tooltip>
  );
}

// Read-only: onDayClick keeps the days as buttons, so a marked one takes focus
// and shows its tooltip, but nothing is picked.
function SeasonWindowCalendar() {
  return (
    <div className="w-fit rounded-lg border">
      <Calendar
        defaultMonth={MONTH}
        startMonth={MONTH}
        endMonth={LAST_MONTH}
        today={TODAY}
        weekStartsOn={1}
        showOutsideDays={false}
        onDayClick={() => {}}
        modifiers={MODIFIERS}
        labels={LABELS}
        components={{ DayButton: SeasonDayButton }}
      />
      <ul
        aria-label="Legend"
        className="flex flex-wrap gap-x-3.5 gap-y-1 px-3 pb-3 text-xs text-muted-foreground"
      >
        <li className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-1.5 rounded-xs bg-muted"
          />
          {WINDOW.label}
        </li>
        {Object.entries(KINDS).map(([kind, { label }]) => (
          <li key={kind} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                kind === "due" && "bg-warning",
                kind === "planned" && "bg-primary",
                kind === "proposed" && "border border-primary",
                kind === "noted" && "bg-muted-foreground",
              )}
            />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export { SeasonWindowCalendar };
