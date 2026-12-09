import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupDisabled } from "@/blocks/toggle-group/b-toggle-group-6";

const meta: Meta<typeof ToggleGroupDisabled> = {
  title: "Blocks/ToggleGroup/ToggleGroupDisabled",
  component: ToggleGroupDisabled,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupDisabled>;

export const Default: Story = {};
