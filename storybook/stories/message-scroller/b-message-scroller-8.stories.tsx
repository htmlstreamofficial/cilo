import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerAnimation } from "@/blocks/message-scroller/b-message-scroller-8";

const meta: Meta<typeof MessageScrollerAnimation> = {
  title: "Blocks/MessageScroller/MessageScrollerAnimation",
  component: MessageScrollerAnimation,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerAnimation>;

export const Default: Story = {};
