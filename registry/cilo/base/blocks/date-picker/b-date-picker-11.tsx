"use client";

import * as React from "react";
import { format } from "date-fns";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// No special wiring needed — Base UI's Positioner already tracks the
// trigger through scroll and flips side/align to stay in the viewport.
function ScrollableContainerDatePicker() {
  const [date, setDate] = React.useState<Date>();
  return (
    <div className="h-64 w-72 overflow-y-auto rounded-lg border border-border p-4">
      <div className="mb-48 text-sm text-muted-foreground">
        Scroll down to reveal the trigger.
      </div>
      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="w-56 justify-start font-normal"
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
          {date ? format(date, "PPP") : "Pick a date"}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar mode="single" selected={date} onSelect={setDate} />
        </PopoverContent>
      </Popover>
      <div className="mt-48 text-sm text-muted-foreground">
        End of scroll area.
      </div>
    </div>
  );
}

export { ScrollableContainerDatePicker };
