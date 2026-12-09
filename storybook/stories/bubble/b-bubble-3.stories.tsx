import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleAlignmentDemo } from "@/blocks/bubble/b-bubble-3";

const meta: Meta<typeof BubbleAlignmentDemo> = {
  title: "Blocks/Bubble/BubbleAlignmentDemo",
  component: BubbleAlignmentDemo,
};

export default meta;
type Story = StoryObj<typeof BubbleAlignmentDemo>;

export const Default: Story = {};
