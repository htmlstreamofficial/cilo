import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { InputGroupAddon } from "@/components/ui/input-group";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/cilo/number-field/number-field";
import type { NumberFieldLabels } from "@/components/ui/cilo/number-field/number-field";

interface BoundsArgs {
  min: number;
  max: number;
  step: number;
}

interface Format {
  id: string;
  label: string;
  subject: string;
  defaultValue: number;
  step?: number;
  format: Intl.NumberFormatOptions;
}

const GUEST_LABELS: Partial<NumberFieldLabels> = {
  increment: "Increase guests",
  decrement: "Decrease guests",
};

const GERMAN_LABELS: Partial<NumberFieldLabels> = {
  increment: "Gäste erhöhen",
  decrement: "Gäste verringern",
  roleDescription: "Zahlenfeld",
};

const FORMATS: Format[] = [
  {
    id: "format-price",
    label: "Price",
    subject: "price",
    defaultValue: 24.5,
    step: 0.5,
    format: { style: "currency", currency: "USD" },
  },
  {
    id: "format-discount",
    label: "Discount",
    subject: "discount",
    defaultValue: 15,
    format: { style: "unit", unit: "percent" },
  },
  {
    id: "format-temperature",
    label: "Temperature",
    subject: "temperature",
    defaultValue: 21,
    format: { style: "unit", unit: "celsius" },
  },
  {
    id: "format-quantity",
    label: "Quantity",
    subject: "quantity",
    defaultValue: 3,
    format: { maximumFractionDigits: 0 },
  },
];

function GuestsField({ variant }: { variant?: "ghost" | "outline" }) {
  return (
    <Field>
      <FieldLabel htmlFor="guests">Guests</FieldLabel>
      <NumberField id="guests" defaultValue={2} min={1} labels={GUEST_LABELS}>
        <NumberFieldGroup>
          <NumberFieldInput />
          <InputGroupAddon align="inline-end">
            <NumberFieldDecrement variant={variant} />
            <NumberFieldIncrement variant={variant} />
          </InputGroupAddon>
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}

function StartAndEndField() {
  return (
    <Field>
      <FieldLabel htmlFor="tickets">Tickets</FieldLabel>
      <NumberField
        id="tickets"
        defaultValue={1}
        min={0}
        labels={{ increment: "Add a ticket", decrement: "Remove a ticket" }}
      >
        <NumberFieldGroup>
          <InputGroupAddon align="inline-start">
            <NumberFieldDecrement />
          </InputGroupAddon>
          <NumberFieldInput />
          <InputGroupAddon align="inline-end">
            <NumberFieldIncrement />
          </InputGroupAddon>
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}

function BoundsField({ min, max, step }: BoundsArgs) {
  return (
    <Field>
      <FieldLabel htmlFor="offset">Offset</FieldLabel>
      <NumberField
        id="offset"
        defaultValue={0}
        min={min}
        max={max}
        step={step}
        labels={{ increment: "Increase offset", decrement: "Decrease offset" }}
      >
        <NumberFieldGroup>
          <NumberFieldInput aria-describedby="offset-range" />
          <InputGroupAddon align="inline-end">
            <NumberFieldDecrement />
            <NumberFieldIncrement />
          </InputGroupAddon>
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription id="offset-range">
        From {min} to {max}, in steps of {step}.
      </FieldDescription>
    </Field>
  );
}

function DisabledFields() {
  return (
    <div className="flex flex-col gap-6">
      <Field data-disabled>
        <FieldLabel htmlFor="rooms">Rooms</FieldLabel>
        <NumberField
          id="rooms"
          defaultValue={2}
          disabled
          labels={{ increment: "Increase rooms", decrement: "Decrease rooms" }}
        >
          <NumberFieldGroup>
            <NumberFieldInput />
            <InputGroupAddon align="inline-end">
              <NumberFieldDecrement />
              <NumberFieldIncrement />
            </InputGroupAddon>
          </NumberFieldGroup>
        </NumberField>
      </Field>
      <Field>
        <FieldLabel htmlFor="nights">Nights</FieldLabel>
        <NumberField
          id="nights"
          defaultValue={3}
          labels={{
            increment: "Increase nights",
            decrement: "Decrease nights",
          }}
        >
          <NumberFieldGroup>
            <NumberFieldInput />
            <InputGroupAddon align="inline-end">
              <NumberFieldDecrement disabled />
              <NumberFieldIncrement />
            </InputGroupAddon>
          </NumberFieldGroup>
        </NumberField>
      </Field>
    </div>
  );
}

function ReadOnlyField() {
  return (
    <Field>
      <FieldLabel htmlFor="seats-left">Seats left</FieldLabel>
      <NumberField
        id="seats-left"
        defaultValue={12}
        readOnly
        labels={{
          increment: "Increase seats left",
          decrement: "Decrease seats left",
        }}
      >
        <NumberFieldGroup>
          <NumberFieldInput />
          <InputGroupAddon align="inline-end">
            <NumberFieldDecrement />
            <NumberFieldIncrement />
          </InputGroupAddon>
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}

function FormatFields() {
  return (
    <div className="flex flex-col gap-6">
      {FORMATS.map((item) => (
        <Field key={item.id}>
          <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
          <NumberField
            id={item.id}
            defaultValue={item.defaultValue}
            step={item.step}
            format={item.format}
            labels={{
              increment: `Increase ${item.subject}`,
              decrement: `Decrease ${item.subject}`,
            }}
          >
            <NumberFieldGroup>
              <NumberFieldInput />
              <InputGroupAddon align="inline-end">
                <NumberFieldDecrement />
                <NumberFieldIncrement />
              </InputGroupAddon>
            </NumberFieldGroup>
          </NumberField>
        </Field>
      ))}
    </div>
  );
}

function LabelFields() {
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel htmlFor="gaeste">Gäste</FieldLabel>
        <NumberField
          id="gaeste"
          defaultValue={2}
          min={1}
          locale="de-DE"
          labels={GERMAN_LABELS}
        >
          <NumberFieldGroup>
            <NumberFieldInput />
            <InputGroupAddon align="inline-end">
              <NumberFieldDecrement />
              <NumberFieldIncrement />
            </InputGroupAddon>
          </NumberFieldGroup>
        </NumberField>
      </Field>
      <Field>
        <FieldLabel htmlFor="children">Children</FieldLabel>
        <NumberField id="children" defaultValue={0} min={0}>
          <NumberFieldGroup>
            <NumberFieldInput />
            <InputGroupAddon align="inline-end">
              <NumberFieldDecrement aria-label="One child fewer" />
              <NumberFieldIncrement aria-label="One more child" />
            </InputGroupAddon>
          </NumberFieldGroup>
        </NumberField>
      </Field>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Number Field/Core",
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

export const Default: Story = { render: () => <GuestsField /> };

export const OutlineSteppers: Story = {
  name: "Outline Steppers",
  render: () => <GuestsField variant="outline" />,
};

export const StartAndEnd: Story = {
  name: "Start and End",
  render: () => <StartAndEndField />,
};

export const Bounds: StoryObj<BoundsArgs> = {
  args: { min: -10, max: 10, step: 2 },
  render: (args) => <BoundsField {...args} />,
};

export const Disabled: Story = { render: () => <DisabledFields /> };

export const ReadOnly: Story = {
  name: "Read Only",
  render: () => <ReadOnlyField />,
};

export const Formats: Story = { render: () => <FormatFields /> };

export const Labels: Story = { render: () => <LabelFields /> };
