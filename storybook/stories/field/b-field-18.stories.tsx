import type { Meta, StoryObj } from "@storybook/react-vite";

import { RepeatableFieldRows } from "@/blocks/field/b-field-18";

const meta: Meta<typeof RepeatableFieldRows> = {
  title: "Blocks/Field/RepeatableFieldRows",
  component: RepeatableFieldRows,
};

export default meta;
type Story = StoryObj<typeof RepeatableFieldRows>;

export const Default: Story = {};
