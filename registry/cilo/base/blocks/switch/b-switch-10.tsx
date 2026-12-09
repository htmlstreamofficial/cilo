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

// Locked and on is not the same as off: the reason is plain text beside the
// switch, readable without focusing a control that cannot take focus.
function LockedSettingReason() {
  const id = React.useId();

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Security</FieldLegend>
      <FieldGroup>
        <Field orientation="horizontal" data-disabled>
          <FieldContent>
            <FieldLabel htmlFor={`${id}-two-factor`}>
              Two-factor sign-in
            </FieldLabel>
            <FieldDescription id={`${id}-two-factor-reason`}>
              Required by Northwind&apos;s security policy. Ask an admin to
              change it.
            </FieldDescription>
          </FieldContent>
          <Switch
            id={`${id}-two-factor`}
            aria-describedby={`${id}-two-factor-reason`}
            defaultChecked
            disabled
          />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor={`${id}-alerts`}>Sign-in alerts</FieldLabel>
            <FieldDescription id={`${id}-alerts-description`}>
              Email me when a new device signs in.
            </FieldDescription>
          </FieldContent>
          <Switch
            id={`${id}-alerts`}
            aria-describedby={`${id}-alerts-description`}
          />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

export { LockedSettingReason };
