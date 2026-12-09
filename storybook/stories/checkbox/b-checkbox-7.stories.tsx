import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxInTable } from "@/blocks/checkbox/b-checkbox-7";

const meta: Meta<typeof CheckboxInTable> = {
  title: "Blocks/Checkbox/CheckboxInTable",
  component: CheckboxInTable,
};

export default meta;
type Story = StoryObj<typeof CheckboxInTable>;

export const Default: Story = {};
