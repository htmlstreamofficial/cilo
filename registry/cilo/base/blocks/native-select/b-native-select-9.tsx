"use client";

import * as React from "react";

import {
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Every half hour of the day, "00:00" to "23:30"; on phones the long list
// opens the platform's own picker.
const TIMES = [
  "00:00",
  "00:30",
  "01:00",
  "01:30",
  "02:00",
  "02:30",
  "03:00",
  "03:30",
  "04:00",
  "04:30",
  "05:00",
  "05:30",
  "06:00",
  "06:30",
  "07:00",
  "07:30",
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
  "23:30",
];

function spoken(time: string) {
  const [hours, minutes] = time.split(":");
  return `${Number(hours)}:${minutes}`;
}

function NativeSelectSchedule() {
  const id = React.useId();
  const [day, setDay] = React.useState("Monday");
  const [time, setTime] = React.useState("09:30");

  return (
    <FieldSet className="max-w-sm">
      <FieldLegend variant="label">Weekly report</FieldLegend>
      <div className="flex flex-wrap items-center gap-2">
        <FieldLabel htmlFor={`${id}-day`}>Every</FieldLabel>
        <NativeSelect
          id={`${id}-day`}
          value={day}
          onChange={(event) => setDay(event.target.value)}
        >
          {DAYS.map((name) => (
            <NativeSelectOption key={name} value={name}>
              {name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <FieldLabel htmlFor={`${id}-time`}>at</FieldLabel>
        <NativeSelect
          id={`${id}-time`}
          value={time}
          onChange={(event) => setTime(event.target.value)}
        >
          {TIMES.map((value) => (
            <NativeSelectOption key={value} value={value}>
              {value}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <FieldDescription aria-live="polite">
        {`Runs every ${day} at ${spoken(time)}.`}
      </FieldDescription>
    </FieldSet>
  );
}

export { NativeSelectSchedule };
