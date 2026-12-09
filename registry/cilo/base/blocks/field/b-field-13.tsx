import * as React from "react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const ERRORS = [
  { message: "Enter a valid email address." },
  { message: "Use your work domain." },
  { message: "Enter a valid email address." },
];

// data-invalid tints the field, aria-invalid the control; FieldError takes a
// validator's errors, drops the repeated message and lists the rest.
function FieldValidation() {
  const id = React.useId();

  return (
    <Field data-invalid className="w-full max-w-xs">
      <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
      <Input
        id={`${id}-email`}
        type="email"
        defaultValue="rabbit@"
        aria-invalid
        aria-describedby={`${id}-email-error`}
      />
      <FieldError id={`${id}-email-error`} errors={ERRORS} />
    </Field>
  );
}

export { FieldValidation };
