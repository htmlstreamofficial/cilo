import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerAnchoring } from "@/blocks/message-scroller/b-message-scroller-2";

const meta: Meta<typeof MessageScrollerAnchoring> = {
  title: "Blocks/MessageScroller/MessageScrollerAnchoring",
  component: MessageScrollerAnchoring,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerAnchoring>;

export const Default: Story = {};
