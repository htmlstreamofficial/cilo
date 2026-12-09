import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupDemo } from "@/blocks/toggle-group/b-toggle-group-1";

const meta: Meta<typeof ToggleGroupDemo> = {
  title: "Blocks/ToggleGroup/ToggleGroupDemo",
  component: ToggleGroupDemo,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupDemo>;

export const Default: Story = {};
