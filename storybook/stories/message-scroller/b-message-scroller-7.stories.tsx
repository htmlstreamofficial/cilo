import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerLoadHistory } from "@/blocks/message-scroller/b-message-scroller-7";

const meta: Meta<typeof MessageScrollerLoadHistory> = {
  title: "Blocks/MessageScroller/MessageScrollerLoadHistory",
  component: MessageScrollerLoadHistory,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerLoadHistory>;

export const Default: Story = {};
