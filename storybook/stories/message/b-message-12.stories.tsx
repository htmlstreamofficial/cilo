import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageThreadReplies } from "@/blocks/message/b-message-12";

const meta: Meta<typeof MessageThreadReplies> = {
  title: "Blocks/Message/MessageThreadReplies",
  component: MessageThreadReplies,
};

export default meta;
type Story = StoryObj<typeof MessageThreadReplies>;

export const Default: Story = {};
