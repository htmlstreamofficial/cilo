"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

function InputGroupInlineStart() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="inline-start-input">Input</FieldLabel>
      <InputGroup>
        <InputGroupInput id="inline-start-input" placeholder="Search..." />
        <InputGroupAddon align="inline-start">
          <IconPlaceholder
            lucide="SearchIcon"
            hugeicons="SearchIcon"
            phosphor="MagnifyingGlassIcon"
            tabler="IconSearch"
            remixicon="RiSearchLine"
            className="text-muted-foreground"
          />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Icon positioned at the start.</FieldDescription>
    </Field>
  );
}

export { InputGroupInlineStart };
