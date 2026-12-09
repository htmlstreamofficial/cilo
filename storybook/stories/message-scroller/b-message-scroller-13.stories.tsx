import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerReplyQuote } from "@/blocks/message-scroller/b-message-scroller-13";

const meta: Meta<typeof MessageScrollerReplyQuote> = {
  title: "Blocks/MessageScroller/MessageScrollerReplyQuote",
  component: MessageScrollerReplyQuote,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerReplyQuote>;

export const Default: Story = {};
