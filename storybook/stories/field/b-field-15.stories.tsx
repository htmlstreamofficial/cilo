import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldLabeledSeparator } from "@/blocks/field/b-field-15";

const meta: Meta<typeof FieldLabeledSeparator> = {
  title: "Blocks/Field/FieldLabeledSeparator",
  component: FieldLabeledSeparator,
};

export default meta;
type Story = StoryObj<typeof FieldLabeledSeparator>;

export const Default: Story = {};
