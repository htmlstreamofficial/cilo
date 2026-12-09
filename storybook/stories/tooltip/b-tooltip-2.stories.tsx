import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipSides } from "@/blocks/tooltip/b-tooltip-2";

const meta: Meta<typeof TooltipSides> = {
  title: "Blocks/Tooltip/TooltipSides",
  component: TooltipSides,
};

export default meta;
type Story = StoryObj<typeof TooltipSides>;

export const Default: Story = {};
