import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerFind } from "@/blocks/message-scroller/b-message-scroller-17";

const meta: Meta<typeof MessageScrollerFind> = {
  title: "Blocks/MessageScroller/MessageScrollerFind",
  component: MessageScrollerFind,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerFind>;

export const Default: Story = {};
