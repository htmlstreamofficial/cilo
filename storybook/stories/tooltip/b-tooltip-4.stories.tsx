import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipDisabled } from "@/blocks/tooltip/b-tooltip-4";

const meta: Meta<typeof TooltipDisabled> = {
  title: "Blocks/Tooltip/TooltipDisabled",
  component: TooltipDisabled,
};

export default meta;
type Story = StoryObj<typeof TooltipDisabled>;

export const Default: Story = {};
