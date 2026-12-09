import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerNewMessages } from "@/blocks/message-scroller/b-message-scroller-14";

const meta: Meta<typeof MessageScrollerNewMessages> = {
  title: "Blocks/MessageScroller/MessageScrollerNewMessages",
  component: MessageScrollerNewMessages,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerNewMessages>;

export const Default: Story = {};
