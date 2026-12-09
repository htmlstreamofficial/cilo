import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldCheckbox } from "@/blocks/field/b-field-7";

const meta: Meta<typeof FieldCheckbox> = {
  title: "Blocks/Field/FieldCheckbox",
  component: FieldCheckbox,
};

export default meta;
type Story = StoryObj<typeof FieldCheckbox>;

export const Default: Story = {};
