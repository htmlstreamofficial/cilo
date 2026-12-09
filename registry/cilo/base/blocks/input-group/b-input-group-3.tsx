"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

function InputGroupInlineEnd() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="inline-end-input">Input</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="inline-end-input"
          type="password"
          placeholder="Enter password"
        />
        <InputGroupAddon align="inline-end">
          <IconPlaceholder
            lucide="EyeOffIcon"
            hugeicons="ViewOffIcon"
            phosphor="EyeSlashIcon"
            tabler="IconEyeOff"
            remixicon="RiEyeOffLine"
          />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Icon positioned at the end.</FieldDescription>
    </Field>
  );
}

export { InputGroupInlineEnd };
