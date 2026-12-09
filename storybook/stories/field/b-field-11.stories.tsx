import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldGroupDemo } from "@/blocks/field/b-field-11";

const meta: Meta<typeof FieldGroupDemo> = {
  title: "Blocks/Field/FieldGroupDemo",
  component: FieldGroupDemo,
};

export default meta;
type Story = StoryObj<typeof FieldGroupDemo>;

export const Default: Story = {};
