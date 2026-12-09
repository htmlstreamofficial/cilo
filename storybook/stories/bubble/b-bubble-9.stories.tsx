import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubblePopoverDemo } from "@/blocks/bubble/b-bubble-9";

const meta: Meta<typeof BubblePopoverDemo> = {
  title: "Blocks/Bubble/BubblePopoverDemo",
  component: BubblePopoverDemo,
};

export default meta;
type Story = StoryObj<typeof BubblePopoverDemo>;

export const Default: Story = {};
