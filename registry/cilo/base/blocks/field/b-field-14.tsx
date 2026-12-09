import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// data-disabled dims the label; disabled on the Input itself is still what
// blocks editing and dims the control.
function FieldDisabled() {
  const id = React.useId();

  return (
    <Field data-disabled className="w-full max-w-xs">
      <FieldLabel htmlFor={`${id}-workspace`}>Workspace URL</FieldLabel>
      <Input
        id={`${id}-workspace`}
        defaultValue="acme.example.com"
        disabled
        aria-describedby={`${id}-workspace-reason`}
      />
      <FieldDescription id={`${id}-workspace-reason`}>
        Only workspace owners can change the URL.
      </FieldDescription>
    </Field>
  );
}

export { FieldDisabled };
