import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipKeyboard } from "@/blocks/tooltip/b-tooltip-3";

const meta: Meta<typeof TooltipKeyboard> = {
  title: "Blocks/Tooltip/TooltipKeyboard",
  component: TooltipKeyboard,
};

export default meta;
type Story = StoryObj<typeof TooltipKeyboard>;

export const Default: Story = {};
