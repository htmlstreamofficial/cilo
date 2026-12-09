import * as React from "react";

import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";

// An input group joined with text members into one ButtonGroup shape.
function InputGroupButtonGroup() {
  const id = React.useId();

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor={`${id}-domain`}>Domain</FieldLabel>
      <ButtonGroup>
        <ButtonGroupText>https://</ButtonGroupText>
        <InputGroup>
          <InputGroupInput id={`${id}-domain`} />
        </InputGroup>
        <ButtonGroupText>.com</ButtonGroupText>
      </ButtonGroup>
    </Field>
  );
}

export { InputGroupButtonGroup };
