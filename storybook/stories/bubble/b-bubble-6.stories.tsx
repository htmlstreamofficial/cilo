import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleReactionsDemo } from "@/blocks/bubble/b-bubble-6";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof BubbleReactionsDemo> = {
  title: "Blocks/Bubble/BubbleReactionsDemo",
  component: BubbleReactionsDemo,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof BubbleReactionsDemo>;

export const Default: Story = {};
