import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageSeenBy } from "@/blocks/message/b-message-11";

const meta: Meta<typeof MessageSeenBy> = {
  title: "Blocks/Message/MessageSeenBy",
  component: MessageSeenBy,
};

export default meta;
type Story = StoryObj<typeof MessageSeenBy>;

export const Default: Story = {};
