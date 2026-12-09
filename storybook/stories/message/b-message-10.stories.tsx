import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageGroupChatSenders } from "@/blocks/message/b-message-10";

const meta: Meta<typeof MessageGroupChatSenders> = {
  title: "Blocks/Message/MessageGroupChatSenders",
  component: MessageGroupChatSenders,
};

export default meta;
type Story = StoryObj<typeof MessageGroupChatSenders>;

export const Default: Story = {};
