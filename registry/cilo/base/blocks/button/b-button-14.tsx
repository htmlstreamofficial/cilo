"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

// The one place an invalid button means something: the trigger of a picker
// whose field failed, described by the field's own error.
function ButtonInvalidStates() {
  const id = React.useId();
  const errorId = React.useId();

  return (
    <Field data-invalid className="w-full max-w-xs">
      <FieldLabel htmlFor={id}>Delivery date</FieldLabel>
      <Button
        id={id}
        variant="outline"
        className="justify-start"
        aria-invalid="true"
        aria-describedby={errorId}
      >
        <IconPlaceholder
          lucide="CalendarIcon"
          tabler="IconCalendar"
          hugeicons="Calendar01Icon"
          phosphor="CalendarIcon"
          remixicon="RiCalendarLine"
          data-icon="inline-start"
        />
        Pick a date
      </Button>
      <FieldError id={errorId}>Pick a delivery date.</FieldError>
    </Field>
  );
}

export { ButtonInvalidStates };
