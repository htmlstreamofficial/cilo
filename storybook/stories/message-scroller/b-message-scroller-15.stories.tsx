import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerFirstUnread } from "@/blocks/message-scroller/b-message-scroller-15";

const meta: Meta<typeof MessageScrollerFirstUnread> = {
  title: "Blocks/MessageScroller/MessageScrollerFirstUnread",
  component: MessageScrollerFirstUnread,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerFirstUnread>;

export const Default: Story = {};
