"use client";

import * as React from "react";
import { addDays, format, isAfter, isBefore, isSameDay } from "date-fns";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// The task supplies its clock and the days it has data for.
const TODAY = new Date(2026, 9, 13);
const FIRST = new Date(2026, 9, 1);
const LAST = new Date(2026, 9, 31);

// Previous and Next step one calendar day (addDays, not 24 hours) and stop
// at the days with data, where the stepping button is disabled.
function DateSelector() {
  const [date, setDate] = React.useState(TODAY);
  const [open, setOpen] = React.useState(false);
  const atFirst = !isAfter(date, FIRST);
  const atLast = !isBefore(date, LAST);

  function step(days: number) {
    const next = addDays(date, days);
    if (isBefore(next, FIRST) || isAfter(next, LAST)) return;
    setDate(next);
  }

  return (
    <div className="flex w-72 flex-col gap-2">
      <div className="flex items-center gap-2">
        <ButtonGroup aria-label="Day" className="flex-1">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous day"
            disabled={atFirst}
            onClick={() => step(-1)}
          >
            <IconPlaceholder
              lucide="ChevronLeftIcon"
              hugeicons="ArrowLeft01Icon"
              phosphor="CaretLeftIcon"
              tabler="IconChevronLeft"
              remixicon="RiArrowLeftSLine"
            />
          </Button>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button variant="outline" className="flex-1 font-normal" />
              }
            >
              {format(date, "EEE, MMM d, yyyy")}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="center">
              <Calendar
                mode="single"
                selected={date}
                defaultMonth={date}
                startMonth={FIRST}
                endMonth={LAST}
                disabled={{ before: FIRST, after: LAST }}
                onSelect={(next) => {
                  if (!next) return;
                  setDate(next);
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next day"
            disabled={atLast}
            onClick={() => step(1)}
          >
            <IconPlaceholder
              lucide="ChevronRightIcon"
              hugeicons="ArrowRight01Icon"
              phosphor="CaretRightIcon"
              tabler="IconChevronRight"
              remixicon="RiArrowRightSLine"
            />
          </Button>
        </ButtonGroup>
        <Button
          variant="outline"
          disabled={isSameDay(date, TODAY)}
          onClick={() => setDate(TODAY)}
        >
          Today
        </Button>
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {atFirst
          ? `${format(FIRST, "MMM d")} is the first day with data.`
          : atLast
            ? `${format(LAST, "MMM d")} is the last day with data.`
            : `Showing ${format(date, "EEEE, MMMM d")}`}
      </p>
    </div>
  );
}

export { DateSelector };
