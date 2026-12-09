import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldFieldset } from "@/blocks/field/b-field-6";

const meta: Meta<typeof FieldFieldset> = {
  title: "Blocks/Field/FieldFieldset",
  component: FieldFieldset,
};

export default meta;
type Story = StoryObj<typeof FieldFieldset>;

export const Default: Story = {};
