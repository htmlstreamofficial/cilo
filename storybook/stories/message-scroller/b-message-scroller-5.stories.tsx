import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerStreaming } from "@/blocks/message-scroller/b-message-scroller-5";

const meta: Meta<typeof MessageScrollerStreaming> = {
  title: "Blocks/MessageScroller/MessageScrollerStreaming",
  component: MessageScrollerStreaming,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerStreaming>;

export const Default: Story = {};
