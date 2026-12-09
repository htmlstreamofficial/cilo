import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldSelect } from "@/blocks/field/b-field-4";

const meta: Meta<typeof FieldSelect> = {
  title: "Blocks/Field/FieldSelect",
  component: FieldSelect,
};

export default meta;
type Story = StoryObj<typeof FieldSelect>;

export const Default: Story = {};
