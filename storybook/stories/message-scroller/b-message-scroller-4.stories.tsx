import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerPreviousContext } from "@/blocks/message-scroller/b-message-scroller-4";

const meta: Meta<typeof MessageScrollerPreviousContext> = {
  title: "Blocks/MessageScroller/MessageScrollerPreviousContext",
  component: MessageScrollerPreviousContext,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerPreviousContext>;

export const Default: Story = {};
