import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// Read-only, not disabled: the ID can still be focused, selected and copied, and
// the description says why it can't be changed here.
function InputReadOnly() {
  const id = React.useId();

  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor={`${id}-workspace`}>Workspace ID</FieldLabel>
      <Input
        id={`${id}-workspace`}
        readOnly
        defaultValue="ws_7f3a91c2e4"
        aria-describedby={`${id}-reason`}
        spellCheck={false}
      />
      <FieldDescription id={`${id}-reason`}>
        Set when the workspace was created. Only an owner can change it, in
        Settings.
      </FieldDescription>
    </Field>
  );
}

export { InputReadOnly };
