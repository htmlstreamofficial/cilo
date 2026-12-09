"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

const STATUSES = ["Open", "In review", "Blocked", "Done", "Won't fix"];

// Checks are a draft until Apply: the trigger, named by its label and described
// by the applied set, keeps it; Cancel or Escape drops the draft.
function ApplyCombobox() {
  const [open, setOpen] = React.useState(false);
  const [applied, setApplied] = React.useState(["Open", "Blocked"]);
  const [draft, setDraft] = React.useState(applied);
  const id = React.useId();
  const valueId = React.useId();

  function changeOpen(next: boolean) {
    if (next) setDraft(applied);
    setOpen(next);
  }

  function apply() {
    setApplied(draft);
    setOpen(false);
  }

  return (
    <Field className="w-fit">
      <FieldLabel htmlFor={id}>Status</FieldLabel>
      <Combobox
        multiple
        items={STATUSES}
        value={draft}
        onValueChange={setDraft}
        open={open}
        onOpenChange={changeOpen}
      >
        <ComboboxTrigger
          id={id}
          aria-describedby={valueId}
          render={
            <Button variant="outline" className="justify-between font-normal" />
          }
        >
          <span id={valueId}>
            {applied.length === 0 ? "Any" : applied.join(", ")}
          </span>
        </ComboboxTrigger>
        <ComboboxContent className="w-64">
          <ComboboxInput
            showTrigger={false}
            placeholder="Search statuses"
            aria-label="Search statuses"
          />
          <ComboboxEmpty>No statuses found.</ComboboxEmpty>
          <ComboboxList>
            {(status: string) => (
              <ComboboxItem key={status} value={status}>
                {status}
              </ComboboxItem>
            )}
          </ComboboxList>
          <div className="flex justify-end gap-2 border-t p-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => changeOpen(false)}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={apply}>
              Apply {draft.length}
            </Button>
          </div>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}

export { ApplyCombobox };
