import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerCommands } from "@/blocks/message-scroller/b-message-scroller-9";

const meta: Meta<typeof MessageScrollerCommands> = {
  title: "Blocks/MessageScroller/MessageScrollerCommands",
  component: MessageScrollerCommands,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerCommands>;

export const Default: Story = {};
