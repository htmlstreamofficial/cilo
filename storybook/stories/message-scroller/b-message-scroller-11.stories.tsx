import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerScrollable } from "@/blocks/message-scroller/b-message-scroller-11";

const meta: Meta<typeof MessageScrollerScrollable> = {
  title: "Blocks/MessageScroller/MessageScrollerScrollable",
  component: MessageScrollerScrollable,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerScrollable>;

export const Default: Story = {};
