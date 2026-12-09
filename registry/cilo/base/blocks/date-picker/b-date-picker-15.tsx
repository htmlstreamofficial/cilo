"use client";

import * as React from "react";
import { format } from "date-fns";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Clear is its own button beside the trigger, never inside it; clearing hands
// focus back to the trigger, which then reads "No due date".
function ClearableDatePicker() {
  const id = React.useId();
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 9, 23),
  );
  const [open, setOpen] = React.useState(false);
  const [cleared, setCleared] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  return (
    <div className="flex w-64 flex-col gap-2">
      <span id={`${id}-label`} className="text-sm font-medium">
        Due date
      </span>
      <ButtonGroup className="w-full">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            ref={triggerRef}
            render={
              <Button
                variant="outline"
                aria-labelledby={`${id}-label ${id}-value`}
                className="flex-1 justify-start font-normal"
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
            <span
              id={`${id}-value`}
              className={cn(!date && "text-muted-foreground")}
            >
              {date ? format(date, "EEE, MMM d, yyyy") : "No due date"}
            </span>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              defaultMonth={date ?? new Date(2026, 9, 1)}
              onSelect={(next) => {
                if (!next) return;
                setDate(next);
                setCleared(false);
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
        {date && (
          <Button
            variant="outline"
            size="icon"
            aria-label="Clear due date"
            onClick={() => {
              setDate(undefined);
              setCleared(true);
              triggerRef.current?.focus();
            }}
          >
            <IconPlaceholder
              lucide="XIcon"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              tabler="IconX"
              remixicon="RiCloseLine"
            />
          </Button>
        )}
      </ButtonGroup>
      <p role="status" className="text-sm text-muted-foreground">
        {cleared ? "Due date cleared" : "Optional"}
      </p>
    </div>
  );
}

export { ClearableDatePicker };
