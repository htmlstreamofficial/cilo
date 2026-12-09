"use client";

import * as React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

const TASKS = [
  { id: "samples", label: "Samples out to the three shops" },
  { id: "dividers", label: "Dividers in two-mug boxes" },
  { id: "photography", label: "Photography for the autumn range" },
];

// The rows share one frame with dividers; each label fills the rest of its row,
// so the whole row toggles without the box growing.
function CheckboxRowsInFrame() {
  const id = React.useId();
  const [done, setDone] = React.useState<string[]>(["samples"]);

  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend variant="label">Before the autumn range ships</FieldLegend>
      <div className="divide-y rounded-lg border">
        {TASKS.map((task) => (
          <div key={task.id} className="px-4 py-2.5 hover:bg-muted/50">
            <Field orientation="horizontal">
              <Checkbox
                id={`${id}-${task.id}`}
                checked={done.includes(task.id)}
                onCheckedChange={(checked) =>
                  setDone((was) =>
                    checked
                      ? [...was, task.id]
                      : was.filter((item) => item !== task.id),
                  )
                }
              />
              <FieldLabel
                htmlFor={`${id}-${task.id}`}
                className="flex-1 font-normal"
              >
                {task.label}
              </FieldLabel>
            </Field>
          </div>
        ))}
      </div>
      <FieldDescription aria-live="polite">
        {done.length} of {TASKS.length} done
      </FieldDescription>
    </FieldSet>
  );
}

export { CheckboxRowsInFrame };
