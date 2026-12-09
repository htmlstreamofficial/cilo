import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerGroupChat } from "@/blocks/message-scroller/b-message-scroller-3";

const meta: Meta<typeof MessageScrollerGroupChat> = {
  title: "Blocks/MessageScroller/MessageScrollerGroupChat",
  component: MessageScrollerGroupChat,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerGroupChat>;

export const Default: Story = {};
