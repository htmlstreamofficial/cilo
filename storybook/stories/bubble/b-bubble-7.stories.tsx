import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleCollapsible } from "@/blocks/bubble/b-bubble-7";

const meta: Meta<typeof BubbleCollapsible> = {
  title: "Blocks/Bubble/BubbleCollapsible",
  component: BubbleCollapsible,
};

export default meta;
type Story = StoryObj<typeof BubbleCollapsible>;

export const Default: Story = {};
