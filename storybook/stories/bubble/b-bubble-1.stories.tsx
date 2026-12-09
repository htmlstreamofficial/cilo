import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleDemo } from "@/blocks/bubble/b-bubble-1";

const meta: Meta<typeof BubbleDemo> = {
  title: "Blocks/Bubble/BubbleDemo",
  component: BubbleDemo,
};

export default meta;
type Story = StoryObj<typeof BubbleDemo>;

export const Default: Story = {};
