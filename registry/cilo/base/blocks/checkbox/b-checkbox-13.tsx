"use client";

import * as React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

const EDITABLE = [
  { value: "edit", label: "Edit projects" },
  { value: "delete", label: "Delete projects" },
];

// The parent is named for what it can change: it selects or clears the editable
// permissions and never the locked one, whose reason is always shown.
function LockedMemberParentCheckbox({
  onValueChange,
}: {
  onValueChange?: (value: string[]) => void;
}) {
  const id = React.useId();
  const [value, setValue] = React.useState(["edit"]);
  const all = value.length === EDITABLE.length;
  const some = value.length > 0 && !all;

  function update(next: string[]) {
    setValue(next);
    onValueChange?.(next);
  }

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">Editor role</FieldLegend>
      <Field orientation="horizontal">
        <Checkbox
          id={`${id}-parent`}
          checked={all}
          indeterminate={some}
          aria-describedby={`${id}-count`}
          onCheckedChange={() =>
            update(all ? [] : EDITABLE.map((p) => p.value))
          }
        />
        <FieldLabel htmlFor={`${id}-parent`}>
          All editable permissions
        </FieldLabel>
        <span
          id={`${id}-count`}
          className="ms-auto text-sm text-muted-foreground tabular-nums"
        >
          {value.length} of {EDITABLE.length}
        </span>
      </Field>
      <div className="ps-6">
        <FieldGroup className="gap-3">
          <Field orientation="horizontal" data-disabled>
            <Checkbox
              id={`${id}-view`}
              checked
              disabled
              aria-describedby={`${id}-view-reason`}
            />
            <FieldContent>
              <FieldLabel htmlFor={`${id}-view`} className="font-normal">
                View projects
              </FieldLabel>
              <FieldDescription id={`${id}-view-reason`}>
                Required for every role.
              </FieldDescription>
            </FieldContent>
          </Field>
          {EDITABLE.map((permission) => (
            <Field key={permission.value} orientation="horizontal">
              <Checkbox
                id={`${id}-${permission.value}`}
                checked={value.includes(permission.value)}
                onCheckedChange={(checked) =>
                  update(
                    EDITABLE.map((p) => p.value).filter((v) =>
                      v === permission.value ? checked : value.includes(v),
                    ),
                  )
                }
              />
              <FieldLabel
                htmlFor={`${id}-${permission.value}`}
                className="font-normal"
              >
                {permission.label}
              </FieldLabel>
            </Field>
          ))}
        </FieldGroup>
      </div>
    </FieldSet>
  );
}

export { LockedMemberParentCheckbox };
