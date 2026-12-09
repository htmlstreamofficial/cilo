import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldDemo } from "@/blocks/field/b-field-1";

const meta: Meta<typeof FieldDemo> = {
  title: "Blocks/Field/FieldDemo",
  component: FieldDemo,
};

export default meta;
type Story = StoryObj<typeof FieldDemo>;

export const Default: Story = {};
