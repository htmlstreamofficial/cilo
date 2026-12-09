"use client";

import * as React from "react";
import { format, isBefore } from "date-fns";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// The end depends on the start: its calendar opens on the start's month and
// refuses earlier days; a start moved past the end keeps the end and flags it.
function StartEndDatePickers() {
  const id = React.useId();
  const [start, setStart] = React.useState<Date | undefined>();
  const [end, setEnd] = React.useState<Date | undefined>();
  const [open, setOpen] = React.useState<"start" | "end" | null>(null);
  const endsFirst = !!start && !!end && isBefore(end, start);

  function pickStart(next: Date | undefined) {
    setStart(next);
    setOpen(null);
  }

  function pickEnd(next: Date | undefined) {
    setEnd(next);
    setOpen(null);
  }

  return (
    <FieldGroup className="mx-auto w-56">
      <Field>
        <FieldLabel htmlFor={`${id}-start`}>Starts</FieldLabel>
        <Popover
          open={open === "start"}
          onOpenChange={(next) => setOpen(next ? "start" : null)}
        >
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id={`${id}-start`}
                className="justify-start font-normal"
              />
            }
          >
            {start ? format(start, "PPP") : <span>Pick a date</span>}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={start}
              onSelect={pickStart}
              defaultMonth={start}
            />
          </PopoverContent>
        </Popover>
      </Field>
      <Field data-invalid={endsFirst}>
        <FieldLabel htmlFor={`${id}-end`}>Ends</FieldLabel>
        <Popover
          open={open === "end"}
          onOpenChange={(next) => setOpen(next ? "end" : null)}
        >
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id={`${id}-end`}
                aria-invalid={endsFirst}
                aria-describedby={endsFirst ? `${id}-end-error` : undefined}
                className="justify-start font-normal"
              />
            }
          >
            {end ? format(end, "PPP") : <span>Pick a date</span>}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={end}
              onSelect={pickEnd}
              defaultMonth={end ?? start}
              disabled={start ? { before: start } : undefined}
            />
          </PopoverContent>
        </Popover>
        {endsFirst && (
          <FieldError id={`${id}-end-error`}>
            Ends before the start. Pick a later end.
          </FieldError>
        )}
      </Field>
    </FieldGroup>
  );
}

export { StartEndDatePickers };
