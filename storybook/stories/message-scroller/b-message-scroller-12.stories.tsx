import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageScrollerAgentRun } from "@/blocks/message-scroller/b-message-scroller-12";

const meta: Meta<typeof MessageScrollerAgentRun> = {
  title: "Blocks/MessageScroller/MessageScrollerAgentRun",
  component: MessageScrollerAgentRun,
};

export default meta;
type Story = StoryObj<typeof MessageScrollerAgentRun>;

export const Default: Story = {};
