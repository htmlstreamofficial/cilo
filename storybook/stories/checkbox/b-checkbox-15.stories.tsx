import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxRowsInFrame } from "@/blocks/checkbox/b-checkbox-15";

const meta: Meta<typeof CheckboxRowsInFrame> = {
  title: "Blocks/Checkbox/CheckboxRowsInFrame",
  component: CheckboxRowsInFrame,
};

export default meta;
type Story = StoryObj<typeof CheckboxRowsInFrame>;

export const Default: Story = {};
