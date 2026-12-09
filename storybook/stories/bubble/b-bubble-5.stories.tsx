import type { Meta, StoryObj } from "@storybook/react-vite";

import { BubbleLinkButtonDemo } from "@/blocks/bubble/b-bubble-5";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof BubbleLinkButtonDemo> = {
  title: "Blocks/Bubble/BubbleLinkButtonDemo",
  component: BubbleLinkButtonDemo,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof BubbleLinkButtonDemo>;

export const Default: Story = {};
