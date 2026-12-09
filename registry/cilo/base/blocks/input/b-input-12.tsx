"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

function InputInputGroup() {
  return (
    <Field>
      <FieldLabel htmlFor="input-group-url">Website URL</FieldLabel>
      <InputGroup>
        <InputGroupInput id="input-group-url" placeholder="example.com" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <IconPlaceholder
            lucide="InfoIcon"
            hugeicons="InformationCircleIcon"
            phosphor="InfoIcon"
            tabler="IconInfoCircle"
            remixicon="RiInformationLine"
          />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

export { InputInputGroup };
