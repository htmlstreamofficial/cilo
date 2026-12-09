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
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// The addon's icon button is a tooltip trigger with its own name.
function InputGroupWithTooltip() {
  const id = React.useId();

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor={`${id}-api-key`}>API key</FieldLabel>
      <InputGroup>
        <InputGroupInput id={`${id}-api-key`} placeholder="Paste your key" />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger
              render={
                <InputGroupButton size="icon-xs" aria-label="About API keys" />
              }
            >
              <IconPlaceholder
                lucide="InfoIcon"
                hugeicons="AlertCircleIcon"
                phosphor="InfoIcon"
                tabler="IconInfoCircle"
                remixicon="RiInformationLine"
              />
            </TooltipTrigger>
            <TooltipContent>Find your key under Settings, API.</TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

export { InputGroupWithTooltip };
