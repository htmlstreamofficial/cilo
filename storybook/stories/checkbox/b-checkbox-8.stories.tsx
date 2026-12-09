import type { Meta, StoryObj } from "@storybook/react-vite";

import { ParentCheckbox } from "@/blocks/checkbox/b-checkbox-8";

const meta: Meta<typeof ParentCheckbox> = {
  title: "Blocks/Checkbox/ParentCheckbox",
  component: ParentCheckbox,
};

export default meta;
type Story = StoryObj<typeof ParentCheckbox>;

export const Default: Story = {};
