import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerDemo } from "@/blocks/message-scroller/b-message-scroller-1";

const meta: Meta<typeof MessageScrollerDemo> = {
  title: "Blocks/MessageScroller/MessageScrollerDemo",
  component: MessageScrollerDemo,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerDemo>;

export const Default: Story = {};
