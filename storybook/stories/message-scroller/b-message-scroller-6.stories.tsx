import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerOpeningPosition } from "@/blocks/message-scroller/b-message-scroller-6";

const meta: Meta<typeof MessageScrollerOpeningPosition> = {
  title: "Blocks/MessageScroller/MessageScrollerOpeningPosition",
  component: MessageScrollerOpeningPosition,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerOpeningPosition>;

export const Default: Story = {};
