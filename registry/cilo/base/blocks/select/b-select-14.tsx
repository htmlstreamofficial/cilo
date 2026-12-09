"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

// Clear is its own button beside the trigger, never a row in the list; it
// unmounts once the answer is gone, so focus moves on to the trigger.
function ClearableSelect() {
  const id = React.useId();
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const [value, setValue] = React.useState<string | null>("high");

  function clear() {
    setValue(null);
    triggerRef.current?.focus();
  }

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor={`${id}-priority`}>Priority</FieldLabel>
      <div className="flex gap-2">
        <Select items={PRIORITIES} value={value} onValueChange={setValue}>
          <SelectTrigger
            id={`${id}-priority`}
            ref={triggerRef}
            aria-describedby={`${id}-help`}
            className="flex-1"
          >
            <SelectValue placeholder="No priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {PRIORITIES.map((priority) => (
                <SelectItem key={priority.value} value={priority.value}>
                  {priority.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {value !== null && (
          <Button
            variant="outline"
            size="icon"
            aria-label="Clear priority"
            onClick={clear}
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
      </div>
      <FieldDescription id={`${id}-help`}>
        Optional. Leave empty to use the project default.
      </FieldDescription>
    </Field>
  );
}

export { ClearableSelect };
