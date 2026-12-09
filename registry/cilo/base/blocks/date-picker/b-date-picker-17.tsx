"use client";

import * as React from "react";
import { differenceInCalendarDays, format } from "date-fns";
import type { DateRange } from "react-day-picker";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function formatRange(range: DateRange) {
  if (!range.from) return "Pick a start";
  if (!range.to) return `${format(range.from, "MMM d")} – pick an end`;
  const days = differenceInCalendarDays(range.to, range.from) + 1;

  return `${format(range.from, "MMM d")} – ${format(range.to, "MMM d")} · ${days} ${days === 1 ? "day" : "days"}`;
}

// Clicks edit a draft; only Apply, enabled once the draft has both ends, replaces
// the applied range. Cancel, Escape and an outside click drop the draft.
function RangeWithApplyDatePicker() {
  const id = React.useId();
  const [applied, setApplied] = React.useState<DateRange>({
    from: new Date(2026, 9, 1),
    to: new Date(2026, 9, 7),
  });
  const [draft, setDraft] = React.useState<DateRange>(applied);
  const [open, setOpen] = React.useState(false);
  const complete = !!draft.from && !!draft.to;

  return (
    <div className="flex flex-col gap-2">
      <span id={`${id}-label`} className="text-sm font-medium">
        Report period
      </span>
      <Popover
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(applied);
          setOpen(next);
        }}
      >
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              aria-labelledby={`${id}-label ${id}-value`}
              className="w-64 justify-start font-normal"
            />
          }
        >
          <IconPlaceholder
            data-icon="inline-start"
            lucide="CalendarIcon"
            hugeicons="Calendar01Icon"
            phosphor="CalendarIcon"
            tabler="IconCalendar"
            remixicon="RiCalendarLine"
            className="text-muted-foreground"
          />
          <span id={`${id}-value`}>
            {applied.from && applied.to
              ? `${format(applied.from, "MMM d")} – ${format(applied.to, "PP")}`
              : "Pick a period"}
          </span>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={draft}
            defaultMonth={applied.from}
            onSelect={(next) => setDraft(next ?? { from: undefined })}
          />
          <div className="flex items-center justify-between gap-2 border-t border-border p-2">
            <span aria-live="polite" className="text-sm text-muted-foreground">
              {formatRange(draft)}
            </span>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                disabled={!complete}
                onClick={() => {
                  setApplied(draft);
                  setOpen(false);
                }}
              >
                Apply
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export { RangeWithApplyDatePicker };
