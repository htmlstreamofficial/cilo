"use client";

import * as React from "react";

import { Calendar } from "@/components/ui/calendar";

const PERIOD = { from: new Date(2026, 9, 5), to: new Date(2026, 9, 18) };

// Read-only, not disabled: months and focus still move, but the handler drops
// every pick (without one the grid would treat selected as a starting value).
function ReadOnlyCalendar() {
  const noteId = React.useId();

  return (
    <div
      role="group"
      aria-label="Billing period"
      aria-describedby={noteId}
      className="flex w-fit flex-col gap-3 text-sm"
    >
      <Calendar
        mode="range"
        defaultMonth={PERIOD.from}
        selected={PERIOD}
        onSelect={() => {}}
        className="rounded-lg border"
      />
      <p id={noteId} className="text-muted-foreground">
        Billing period Oct 5–18 · locked by Finance on Oct 2
      </p>
    </div>
  );
}

export { ReadOnlyCalendar };
