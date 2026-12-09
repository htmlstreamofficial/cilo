import type { Meta, StoryObj } from "@storybook/react-vite";

import { DraftedReplyBubble } from "@/blocks/bubble/b-bubble-18";

const meta: Meta<typeof DraftedReplyBubble> = {
  title: "Blocks/Bubble/DraftedReplyBubble",
  component: DraftedReplyBubble,
};

export default meta;
type Story = StoryObj<typeof DraftedReplyBubble>;

export const Default: Story = {};
