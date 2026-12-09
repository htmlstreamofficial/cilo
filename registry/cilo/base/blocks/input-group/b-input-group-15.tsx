"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

// The icon button itself is the popover trigger, so the addon holds one control
// rather than a button nested in a button-role addon; Tab reaches it after the input.
function InputGroupWithPopover() {
  const id = React.useId();

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor={`${id}-address`}>Address</FieldLabel>
      <InputGroup>
        <InputGroupInput id={`${id}-address`} />
        <Popover>
          <InputGroupAddon>
            <PopoverTrigger
              render={
                <InputGroupButton
                  variant="secondary"
                  size="icon-xs"
                  aria-label="Connection details"
                />
              }
            >
              <IconPlaceholder
                lucide="InfoIcon"
                hugeicons="AlertCircleIcon"
                phosphor="InfoIcon"
                tabler="IconInfoCircle"
                remixicon="RiInformationLine"
              />
            </PopoverTrigger>
          </InputGroupAddon>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>Your connection is not secure.</PopoverTitle>
              <PopoverDescription>
                You should not enter any sensitive information on this site.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
        <InputGroupAddon>https://</InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

export { InputGroupWithPopover };
