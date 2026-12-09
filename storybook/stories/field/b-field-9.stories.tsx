import type { Meta, StoryObj } from "@storybook/react-vite";

import { FieldSwitch } from "@/blocks/field/b-field-9";

const meta: Meta<typeof FieldSwitch> = {
  title: "Blocks/Field/FieldSwitch",
  component: FieldSwitch,
};

export default meta;
type Story = StoryObj<typeof FieldSwitch>;

export const Default: Story = {};
