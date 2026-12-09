"use client";

import * as React from "react";
import { format, isSameMonth } from "date-fns";
import { labelDayButton } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

type Load =
  | { status: "loading"; attempt: number }
  | { status: "failed" }
  | { status: "ready"; unavailable: number[] };

const FIRST = new Date(2026, 9, 1);
function key(month: Date) {
  return format(month, "yyyy-MM");
}

// The demo server: November's first load fails; every fifth day is taken.
function fetchMonth(month: Date, attempt: number) {
  return new Promise<number[]>((resolve, reject) => {
    setTimeout(() => {
      if (key(month) === "2026-11" && attempt === 1) reject(new Error());
      else resolve([5, 10, 15, 20, 25, 30]);
    }, 700);
  });
}

// Each month's availability loads on its own: its days stay unpickable until it
// arrives, a late answer from an older try is dropped, and Retry keeps the pick.
function AsyncAvailabilityCalendar() {
  const [month, setMonth] = React.useState(FIRST);
  const [loads, setLoads] = React.useState<Record<string, Load>>({});
  const [day, setDay] = React.useState<Date | undefined>();
  const tries = React.useRef(new Map<string, number>());
  const current = loads[key(month)];

  const load = React.useCallback((target: Date) => {
    const id = key(target);
    const attempt = (tries.current.get(id) ?? 0) + 1;
    tries.current.set(id, attempt);
    setLoads((all) => ({ ...all, [id]: { status: "loading", attempt } }));
    fetchMonth(target, attempt).then(
      (unavailable) => {
        if (tries.current.get(id) !== attempt) return;
        setLoads((all) => ({ ...all, [id]: { status: "ready", unavailable } }));
      },
      () => {
        if (tries.current.get(id) !== attempt) return;
        setLoads((all) => ({ ...all, [id]: { status: "failed" } }));
      },
    );
  }, []);

  React.useEffect(() => {
    if (!tries.current.has(key(month))) load(month);
  }, [month, load]);

  const stateOf = (date: Date) => loads[key(date)];
  const taken = (date: Date) => {
    const state = stateOf(date);

    return (
      state?.status === "ready" && state.unavailable.includes(date.getDate())
    );
  };
  const unknown = (date: Date) => stateOf(date)?.status !== "ready";

  const labels = {
    labelDayButton: (...args: Parameters<typeof labelDayButton>) => {
      const name = labelDayButton(...args);
      if (taken(args[0])) return `${name}, unavailable`;
      if (unknown(args[0])) return `${name}, availability not loaded`;

      return name;
    },
  };

  const monthName = format(month, "MMMM");

  return (
    <div className="flex w-fit flex-col gap-3 text-sm">
      <Calendar
        mode="single"
        month={month}
        onMonthChange={setMonth}
        startMonth={FIRST}
        selected={day}
        onSelect={setDay}
        disabled={(date) => unknown(date) || taken(date)}
        modifiers={{ taken }}
        modifiersClassNames={{ taken: "[&>button]:line-through" }}
        labels={labels}
        className="rounded-lg border"
      />
      <div className="flex items-center gap-2 text-muted-foreground">
        <p role="status">
          {current?.status === "loading" &&
            `Loading ${monthName} availability…`}
          {current?.status === "failed" &&
            `Couldn't load ${monthName}'s availability.`}
          {current?.status === "ready" &&
            (day && isSameMonth(day, month)
              ? `${format(day, "MMMM d")} picked.`
              : `${monthName} loaded; struck days are taken.`)}
        </p>
        {(current?.status === "failed" ||
          (current?.status === "loading" && current.attempt > 1)) && (
          <Button
            variant="outline"
            size="xs"
            disabled={current.status === "loading"}
            onClick={() => load(month)}
          >
            Retry
          </Button>
        )}
      </div>
    </div>
  );
}

export { AsyncAvailabilityCalendar };
