"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

// An InputGroup with its addons joins the stepper buttons as one member.
function ButtonGroupWithFields() {
  const id = React.useId();

  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor={id}>Width</FieldLabel>
      <ButtonGroup>
        <InputGroup>
          <InputGroupInput id={id} />
          <InputGroupAddon>W</InputGroupAddon>
          <InputGroupAddon align="inline-end">px</InputGroupAddon>
        </InputGroup>
        <Button variant="outline" size="icon" aria-label="Decrease width">
          <IconPlaceholder
            lucide="MinusIcon"
            hugeicons="MinusSignIcon"
            phosphor="MinusIcon"
            tabler="IconMinus"
            remixicon="RiSubtractLine"
          />
        </Button>
        <Button variant="outline" size="icon" aria-label="Increase width">
          <IconPlaceholder
            lucide="PlusIcon"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            tabler="IconPlus"
            remixicon="RiAddLine"
          />
        </Button>
      </ButtonGroup>
    </Field>
  );
}

export { ButtonGroupWithFields };
