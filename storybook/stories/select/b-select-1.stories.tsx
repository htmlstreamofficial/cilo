import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectDemo } from "@/blocks/select/b-select-1";

const meta: Meta<typeof SelectDemo> = {
  title: "Blocks/Select/SelectDemo",
  component: SelectDemo,
};

export default meta;
type Story = StoryObj<typeof SelectDemo>;

export const Default: Story = {};
