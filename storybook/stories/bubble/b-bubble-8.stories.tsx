import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleTooltipDemo } from "@/blocks/bubble/b-bubble-8";

const meta: Meta<typeof BubbleTooltipDemo> = {
  title: "Blocks/Bubble/BubbleTooltipDemo",
  component: BubbleTooltipDemo,
};

export default meta;
type Story = StoryObj<typeof BubbleTooltipDemo>;

export const Default: Story = {};
