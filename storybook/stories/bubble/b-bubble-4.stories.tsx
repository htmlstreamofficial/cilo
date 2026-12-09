import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleGroupDemo } from "@/blocks/bubble/b-bubble-4";

const meta: Meta<typeof BubbleGroupDemo> = {
  title: "Blocks/Bubble/BubbleGroupDemo",
  component: BubbleGroupDemo,
};

export default meta;
type Story = StoryObj<typeof BubbleGroupDemo>;

export const Default: Story = {};
