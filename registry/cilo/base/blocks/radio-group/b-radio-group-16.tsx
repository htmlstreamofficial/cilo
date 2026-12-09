"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const STATES = [
  { key: "clean", label: "Clean" },
  { key: "cleaning", label: "Cleaning" },
  { key: "dirty", label: "Dirty" },
  { key: "occupied", label: "Occupied" },
] as const;

type State = (typeof STATES)[number]["key"];

// Top floor first, as the building stands; each floor's rooms counted by state, and
// the same counts in words for a screen reader.
const FLOORS: {
  floor: string;
  crew: string;
  rooms: Record<State, number>;
  spoken: string;
}[] = [
  {
    floor: "6",
    crew: "Ana, Joe",
    rooms: { clean: 5, cleaning: 1, dirty: 3, occupied: 5 },
    spoken: "5 clean, 1 cleaning, 3 dirty, 5 occupied",
  },
  {
    floor: "5",
    crew: "Mia",
    rooms: { clean: 2, cleaning: 2, dirty: 4, occupied: 6 },
    spoken: "2 clean, 2 cleaning, 4 dirty, 6 occupied",
  },
  {
    floor: "4",
    crew: "Kofi",
    rooms: { clean: 8, cleaning: 0, dirty: 0, occupied: 6 },
    spoken: "8 clean, 0 cleaning, 0 dirty, 6 occupied",
  },
  {
    floor: "3",
    crew: "Nobody yet",
    rooms: { clean: 0, cleaning: 0, dirty: 6, occupied: 8 },
    spoken: "0 clean, 0 cleaning, 6 dirty, 8 occupied",
  },
];

function doneOf(rooms: Record<State, number>) {
  const cleans = rooms.clean + rooms.cleaning + rooms.dirty;

  return `${rooms.clean} of ${cleans} done`;
}

// Each answer carries its floor's rooms as a split bar; the bar is drawn, so the
// counts are also in the label in words, and the legend names every colour.
function FloorPickerRadioGroup() {
  const id = React.useId();
  const [floor, setFloor] = React.useState("5");

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Floor</FieldLegend>
      <FieldDescription>Rooms by state, top floor first.</FieldDescription>
      <RadioGroup
        value={floor}
        onValueChange={(value) => setFloor(value as string)}
      >
        {FLOORS.map((item) => {
          const total = STATES.reduce((sum, s) => sum + item.rooms[s.key], 0);

          return (
            <FieldLabel key={item.floor} htmlFor={`${id}-${item.floor}`}>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle className="w-full justify-between">
                    Floor {item.floor}
                    <span className="font-normal text-muted-foreground tabular-nums">
                      {doneOf(item.rooms)}
                    </span>
                  </FieldTitle>
                  <span
                    aria-hidden="true"
                    className="flex h-2 gap-0.5 overflow-hidden rounded-full"
                  >
                    {STATES.filter((s) => item.rooms[s.key] > 0).map((s) => (
                      <span
                        key={s.key}
                        style={
                          {
                            "--w": `${(item.rooms[s.key] / total) * 100}%`,
                          } as React.CSSProperties
                        }
                        className={cn(
                          "w-(--w)",
                          s.key === "clean" && "bg-success",
                          s.key === "cleaning" && "bg-warning",
                          s.key === "dirty" && "bg-primary",
                          s.key === "occupied" && "bg-muted-foreground/30",
                        )}
                      />
                    ))}
                  </span>
                  <FieldDescription>
                    {item.crew}
                    <span className="sr-only">
                      {", "}
                      {item.spoken}
                    </span>
                  </FieldDescription>
                </FieldContent>
                <RadioGroupItem value={item.floor} id={`${id}-${item.floor}`} />
              </Field>
            </FieldLabel>
          );
        })}
      </RadioGroup>
      <ul
        aria-hidden="true"
        className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground"
      >
        {STATES.map((s) => (
          <li key={s.key} className="flex items-center gap-1.5">
            <span
              className={cn(
                "size-2 rounded-full",
                s.key === "clean" && "bg-success",
                s.key === "cleaning" && "bg-warning",
                s.key === "dirty" && "bg-primary",
                s.key === "occupied" && "bg-muted-foreground/30",
              )}
            />
            {s.label}
          </li>
        ))}
      </ul>
    </FieldSet>
  );
}

export { FloorPickerRadioGroup };
