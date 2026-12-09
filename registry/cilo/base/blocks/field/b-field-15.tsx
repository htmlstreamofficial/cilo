import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// With children the separator is a labeled boundary: the text sits between two
// rule segments, with no background box behind it.
function FieldLabeledSeparator() {
  const id = React.useId();

  return (
    <FieldGroup className="w-full max-w-xs">
      <Field>
        <Button type="button" variant="outline">
          Continue with SSO
        </Button>
      </Field>
      <FieldSeparator>Or continue with</FieldSeparator>
      <Field>
        <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
        <Input id={`${id}-email`} type="email" placeholder="m@example.com" />
      </Field>
    </FieldGroup>
  );
}

export { FieldLabeledSeparator };
