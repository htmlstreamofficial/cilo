import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { InputGroupAddon } from "@/components/ui/input-group";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/cilo/number-field/number-field";

const MIN_GUESTS = 1;
const MAX_GUESTS = 8;

function OutOfRangeField() {
  const [value, setValue] = React.useState<number | null>(12);
  const invalid = value === null || value < MIN_GUESTS || value > MAX_GUESTS;

  return (
    <Field data-invalid={invalid || undefined}>
      <FieldLabel htmlFor="party-size">Party size</FieldLabel>
      <NumberField
        id="party-size"
        value={value}
        onValueChange={setValue}
        min={MIN_GUESTS}
        max={MAX_GUESTS}
        allowOutOfRange
        labels={{
          increment: "Increase party size",
          decrement: "Decrease party size",
        }}
      >
        <NumberFieldGroup>
          <NumberFieldInput
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "party-size-error" : "party-size-range"}
          />
          <InputGroupAddon align="inline-end">
            {invalid ? (
              <IconPlaceholder
                lucide="CircleAlertIcon"
                hugeicons="AlertCircleIcon"
                phosphor="WarningCircleIcon"
                tabler="IconAlertCircle"
                remixicon="RiErrorWarningLine"
                className="text-destructive"
              />
            ) : null}
            <NumberFieldDecrement />
            <NumberFieldIncrement />
          </InputGroupAddon>
        </NumberFieldGroup>
      </NumberField>
      {invalid ? (
        <FieldError id="party-size-error">
          Choose from {MIN_GUESTS} to {MAX_GUESTS} guests.
        </FieldError>
      ) : (
        <FieldDescription id="party-size-range">
          From {MIN_GUESTS} to {MAX_GUESTS} guests.
        </FieldDescription>
      )}
    </Field>
  );
}

const meta: Meta = {
  title: "Components/Number Field/Validation",
  decorators: [
    (Story) => (
      <div className="w-full max-w-xs">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const OutOfRange: Story = {
  name: "Out of Range",
  render: () => <OutOfRangeField />,
};
