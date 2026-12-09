"use client";

import * as React from "react";
import { format, isValid, parse } from "date-fns";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const PATTERN = "MM/dd/yyyy";

// Strict: the text must round-trip through the one format, so 04/31/2026
// is refused instead of rolling over to May 1.
function parseStrict(text: string) {
  const date = parse(text, PATTERN, new Date(2026, 0, 1));

  return isValid(date) && format(date, PATTERN) === text ? date : undefined;
}

function problemWith(text: string) {
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) return `${text} isn't a real date.`;

  return "Use MM/DD/YYYY, for example 06/14/2026.";
}

// Typing only edits the text; Enter or leaving the field commits a valid date
// or keeps the text with an error, and the last valid date stays saved.
function StrictTypedDatePicker() {
  const id = React.useId();
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 5, 14),
  );
  const [text, setText] = React.useState(date ? format(date, PATTERN) : "");
  const [error, setError] = React.useState<string>();
  const [month, setMonth] = React.useState(date);
  const [open, setOpen] = React.useState(false);

  function commit() {
    const trimmed = text.trim();
    if (!trimmed) {
      setDate(undefined);
      setError(undefined);
      return;
    }
    const parsed = parseStrict(trimmed);
    if (!parsed) return setError(problemWith(trimmed));
    setDate(parsed);
    setMonth(parsed);
    setText(trimmed);
    setError(undefined);
  }

  return (
    <Field data-invalid={!!error} className="w-64">
      <FieldLabel htmlFor={`${id}-input`}>Start date</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id={`${id}-input`}
          value={text}
          placeholder="MM/DD/YYYY"
          inputMode="numeric"
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={`${id}-help`}
          onChange={(event) => setText(event.target.value)}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing)
              commit();
          }}
        />
        <InputGroupAddon align="inline-end">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <InputGroupButton
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Choose start date"
                />
              }
            >
              <IconPlaceholder
                lucide="CalendarIcon"
                hugeicons="Calendar01Icon"
                phosphor="CalendarIcon"
                tabler="IconCalendar"
                remixicon="RiCalendarLine"
              />
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={date}
                month={month}
                onMonthChange={setMonth}
                onSelect={(next) => {
                  if (!next) return;
                  setDate(next);
                  setText(format(next, PATTERN));
                  setError(undefined);
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
      {error ? (
        <FieldError id={`${id}-help`}>
          {error}{" "}
          {date ? `Still saved: ${format(date, "PP")}.` : "No date saved."}
        </FieldError>
      ) : (
        <FieldDescription id={`${id}-help`}>MM/DD/YYYY</FieldDescription>
      )}
    </Field>
  );
}

export { StrictTypedDatePicker };
