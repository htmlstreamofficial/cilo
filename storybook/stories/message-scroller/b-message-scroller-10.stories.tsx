import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerVisibility } from "@/blocks/message-scroller/b-message-scroller-10";

const meta: Meta<typeof MessageScrollerVisibility> = {
  title: "Blocks/MessageScroller/MessageScrollerVisibility",
  component: MessageScrollerVisibility,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerVisibility>;

export const Default: Story = {};
