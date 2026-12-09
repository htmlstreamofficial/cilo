import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageAttachmentDemo } from "@/blocks/message/b-message-6";

const meta: Meta<typeof MessageAttachmentDemo> = {
  title: "Blocks/Message/MessageAttachmentDemo",
  component: MessageAttachmentDemo,
};

export default meta;
type Story = StoryObj<typeof MessageAttachmentDemo>;

export const Default: Story = {};
