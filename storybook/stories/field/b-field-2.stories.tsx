import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldInput } from "@/blocks/field/b-field-2";

const meta: Meta<typeof FieldInput> = {
  title: "Blocks/Field/FieldInput",
  component: FieldInput,
};

export default meta;
type Story = StoryObj<typeof FieldInput>;

export const Default: Story = {};
