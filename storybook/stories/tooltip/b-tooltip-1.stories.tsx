import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipDemo } from "@/blocks/tooltip/b-tooltip-1";

const meta: Meta<typeof TooltipDemo> = {
  title: "Blocks/Tooltip/TooltipDemo",
  component: TooltipDemo,
};

export default meta;
type Story = StoryObj<typeof TooltipDemo>;

export const Default: Story = {};
