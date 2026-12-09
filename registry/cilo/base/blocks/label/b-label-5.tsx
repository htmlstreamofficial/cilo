import * as React from "react";

import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// The asterisk is only a visual cue: `required` tells assistive tech, and the
// key above says what the mark means. The one optional field says so in words.
function LabelRequiredOptional() {
  const id = React.useId();

  return (
    <FieldGroup className="max-w-xs">
      <p className="text-sm text-muted-foreground">
        <span aria-hidden="true">* </span>Required fields are marked with an
        asterisk.
      </p>
      <Field>
        <Label htmlFor={`${id}-name`}>
          Full name
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        </Label>
        <Input id={`${id}-name`} autoComplete="name" required />
      </Field>
      <Field>
        <Label htmlFor={`${id}-email`}>
          Email
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        </Label>
        <Input id={`${id}-email`} type="email" autoComplete="email" required />
      </Field>
      <Field>
        <Label htmlFor={`${id}-company`}>
          Company{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input id={`${id}-company`} autoComplete="organization" />
      </Field>
    </FieldGroup>
  );
}

export { LabelRequiredOptional };
