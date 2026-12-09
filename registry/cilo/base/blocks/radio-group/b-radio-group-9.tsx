"use client";

import * as React from "react";

import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type Ends = "never" | "on" | "after";

// The field beside an answer finishes its sentence on screen; the hidden rest keeps
// each radio's name the whole answer, still starting with the word shown.
const ENDS: { value: Ends; label: string; rest?: string }[] = [
  { value: "never", label: "Never" },
  { value: "on", label: "On", rest: "a date" },
  { value: "after", label: "After", rest: "a number of occurrences" },
];

const SERIES_START = "2026-10-05";

const DATE = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

// A whole count of 1 or more, or null while the typed text is not one.
function occurrencesOf(count: string) {
  const value = Number(count);
  if (count === "" || !Number.isInteger(value) || value < 1) return null;

  return value;
}

function summaryOf(ends: Ends, date: string, occurrences: number | null) {
  if (ends === "never") return "Never ends.";
  if (ends === "on") {
    if (!date) return "Enter an end date.";

    return `Ends on ${DATE.format(new Date(date))}.`;
  }
  if (occurrences === null) return "Enter 1 or more occurrences.";

  return `Ends after ${occurrences} ${occurrences === 1 ? "occurrence" : "occurrences"}.`;
}

// The fields sit outside the RadioGroup, whose arrow keys would otherwise steal
// the date and count steppers; each keeps its draft while its answer is not chosen.
function RecurrenceEndRadioGroup() {
  const id = React.useId();
  const [ends, setEnds] = React.useState<Ends>("never");
  const [date, setDate] = React.useState("2026-12-28");
  const [count, setCount] = React.useState("10");
  const occurrences = occurrencesOf(count);
  const summary = summaryOf(ends, date, occurrences);

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label" id={`${id}-legend`}>
        Ends
      </FieldLegend>
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
        <RadioGroup
          value={ends}
          onValueChange={(value) => setEnds(value as Ends)}
          aria-labelledby={`${id}-legend`}
          aria-describedby={`${id}-summary`}
          className="row-span-3 grid grid-rows-subgrid gap-2"
        >
          {ENDS.map((e) => (
            <Field
              key={e.value}
              orientation="horizontal"
              className="self-center"
            >
              <RadioGroupItem value={e.value} id={`${id}-${e.value}`} />
              <FieldLabel htmlFor={`${id}-${e.value}`} className="font-normal">
                {e.label}
                {e.rest && (
                  <>
                    {" "}
                    <span className="sr-only">{e.rest}</span>
                  </>
                )}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
        <Field
          data-invalid={(ends === "on" && !date) || undefined}
          data-disabled={ends !== "on" || undefined}
          className="col-start-2 row-start-2 w-40"
        >
          <FieldLabel htmlFor={`${id}-date`} className="sr-only">
            End date
          </FieldLabel>
          <Input
            id={`${id}-date`}
            type="date"
            min={SERIES_START}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            disabled={ends !== "on"}
            aria-invalid={ends === "on" && !date}
          />
        </Field>
        <Field
          orientation="horizontal"
          data-invalid={(ends === "after" && occurrences === null) || undefined}
          data-disabled={ends !== "after" || undefined}
          className="col-start-2 row-start-3"
        >
          <FieldLabel htmlFor={`${id}-count`} className="sr-only">
            Number of occurrences
          </FieldLabel>
          <Input
            id={`${id}-count`}
            type="number"
            min={1}
            step={1}
            inputMode="numeric"
            value={count}
            onChange={(event) => setCount(event.target.value)}
            disabled={ends !== "after"}
            aria-invalid={ends === "after" && occurrences === null}
            className="w-20"
          />
          <span className="text-sm">occurrences</span>
        </Field>
      </div>
      <FieldDescription id={`${id}-summary`}>{summary}</FieldDescription>
    </FieldSet>
  );
}

export { RecurrenceEndRadioGroup };
