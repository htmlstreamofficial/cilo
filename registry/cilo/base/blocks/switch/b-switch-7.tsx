"use client";

import * as React from "react";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

const RUNS = [
  {
    id: "morning",
    name: "Morning site to-dos",
    cadence: "Weekdays at 05:30",
    next: "Tomorrow 05:30",
    on: true,
  },
  {
    id: "reorder",
    name: "Below-reorder sweep",
    cadence: "Mondays at 07:00",
    next: "Mon 07:00",
    on: false,
  },
];

// Each description follows its switch: off, the next run reads "Paused"
// instead of a time, so the row says what the setting does right now.
function SwitchScheduledRuns() {
  const id = React.useId();
  const [enabled, setEnabled] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(RUNS.map((run) => [run.id, run.on])),
  );

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Scheduled runs</FieldLegend>
      <FieldGroup>
        {RUNS.map((run) => {
          const on = enabled[run.id];
          const switchId = `${id}-${run.id}`;
          return (
            <Field key={run.id} orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={switchId}>{run.name}</FieldLabel>
                <FieldDescription id={`${switchId}-description`}>
                  {run.cadence} · Next: {on ? run.next : <em>Paused</em>}
                </FieldDescription>
              </FieldContent>
              <Switch
                id={switchId}
                aria-describedby={`${switchId}-description`}
                checked={on}
                onCheckedChange={(checked) =>
                  setEnabled((current) => ({ ...current, [run.id]: checked }))
                }
              />
            </Field>
          );
        })}
      </FieldGroup>
    </FieldSet>
  );
}

export { SwitchScheduledRuns };
