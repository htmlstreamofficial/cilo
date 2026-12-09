"use client";

import * as React from "react";
import { differenceInCalendarDays, format } from "date-fns";

import { Calendar } from "@/components/ui/calendar";

const STARTS = new Date(2026, 9, 5);

// An offer must end somewhere: required keeps a click on the chosen day from
// clearing it; no day before the start can be picked, nor its month paged to.
function OfferEndDate() {
  const [ends, setEnds] = React.useState(new Date(2026, 9, 18));
  const days = differenceInCalendarDays(ends, STARTS) + 1;

  return (
    <div className="flex flex-col gap-3">
      <Calendar
        mode="single"
        required
        weekStartsOn={1}
        defaultMonth={STARTS}
        startMonth={STARTS}
        disabled={{ before: STARTS }}
        selected={ends}
        onSelect={setEnds}
        className="rounded-lg border"
      />
      <p aria-live="polite" className="text-sm text-muted-foreground">
        Runs {format(STARTS, "MMM d")} – {format(ends, "MMM d")}, {days}{" "}
        {days === 1 ? "day" : "days"}
      </p>
    </div>
  );
}

export { OfferEndDate };
