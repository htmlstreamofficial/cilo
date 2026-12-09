import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldStepper,
} from "@/components/ui/cilo/number-field/number-field";
import type { NumberFieldLabels } from "@/components/ui/cilo/number-field/number-field";

const QUANTITY_LABELS: Partial<NumberFieldLabels> = {
  increment: "Increase quantity",
  decrement: "Decrease quantity",
};

const SEAT_LABELS: Partial<NumberFieldLabels> = {
  increment: "Add a seat",
  decrement: "Remove a seat",
};

function StackedField({
  orientation,
  start = false,
}: {
  orientation: "vertical" | "horizontal";
  start?: boolean;
}) {
  const id = `quantity-${orientation}${start ? "-start" : ""}`;

  return (
    <Field>
      <FieldLabel htmlFor={id}>Quantity</FieldLabel>
      <NumberField id={id} defaultValue={1} min={0} labels={QUANTITY_LABELS}>
        <NumberFieldGroup>
          <NumberFieldInput />
          <NumberFieldStepper
            orientation={orientation}
            align={start ? "inline-start" : "inline-end"}
          >
            {orientation === "vertical" ? (
              <>
                <NumberFieldIncrement variant="secondary" />
                <NumberFieldDecrement variant="secondary" />
              </>
            ) : (
              <>
                <NumberFieldDecrement />
                <NumberFieldIncrement />
              </>
            )}
          </NumberFieldStepper>
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}

function ButtonGroupField() {
  return (
    <Field>
      <FieldLabel htmlFor="quantity-button-group">Quantity</FieldLabel>
      <NumberField
        id="quantity-button-group"
        defaultValue={1}
        min={0}
        labels={QUANTITY_LABELS}
      >
        <NumberFieldGroup render={<ButtonGroup />}>
          <NumberFieldInput render={<Input />} />
          <NumberFieldDecrement
            render={
              <Button variant="outline" size="icon" focusableWhenDisabled />
            }
          />
          <NumberFieldIncrement
            render={
              <Button variant="outline" size="icon" focusableWhenDisabled />
            }
          />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}

function CompactField() {
  return (
    <Field>
      <FieldLabel htmlFor="quantity-compact">Quantity</FieldLabel>
      <NumberField
        id="quantity-compact"
        defaultValue={1}
        min={0}
        max={99}
        labels={QUANTITY_LABELS}
      >
        <NumberFieldGroup className="w-fit">
          <NumberFieldDecrement />
          <NumberFieldInput className="w-12 text-center" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}

function SeatRow() {
  return (
    <Item variant="outline" size="xs">
      <ItemContent>
        <ItemTitle id="seats-title">Seats</ItemTitle>
        <ItemDescription>$12 per seat a month</ItemDescription>
      </ItemContent>
      <ItemActions>
        <NumberField defaultValue={5} min={1} max={99} labels={SEAT_LABELS}>
          <NumberFieldGroup className="w-fit">
            <NumberFieldDecrement />
            <NumberFieldInput
              aria-labelledby="seats-title"
              className="w-12 text-center"
            />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      </ItemActions>
    </Item>
  );
}

const meta: Meta = {
  title: "Components/Number Field/Layouts",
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

export const StackedVertical: Story = {
  name: "Stacked Vertical",
  render: () => <StackedField orientation="vertical" />,
};

export const StackedHorizontal: Story = {
  name: "Stacked Horizontal",
  render: () => <StackedField orientation="horizontal" />,
};

export const StackedStart: Story = {
  name: "Stacked At Start",
  render: () => <StackedField orientation="vertical" start />,
};

export const ButtonGroupForm: Story = {
  name: "Button Group",
  render: () => <ButtonGroupField />,
};

export const Compact: Story = { render: () => <CompactField /> };

export const SeatRowItem: Story = {
  name: "Seat Row",
  render: () => <SeatRow />,
};
