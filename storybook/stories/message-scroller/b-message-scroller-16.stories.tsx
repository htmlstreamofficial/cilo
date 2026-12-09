import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerLoadEarlier } from "@/blocks/message-scroller/b-message-scroller-16";

const meta: Meta<typeof MessageScrollerLoadEarlier> = {
  title: "Blocks/MessageScroller/MessageScrollerLoadEarlier",
  component: MessageScrollerLoadEarlier,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerLoadEarlier>;

export const Default: Story = {};
