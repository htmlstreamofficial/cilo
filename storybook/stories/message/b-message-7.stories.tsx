import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageAttachmentGroup } from "@/blocks/message/b-message-7";

const meta: Meta<typeof MessageAttachmentGroup> = {
  title: "Blocks/Message/MessageAttachmentGroup",
  component: MessageAttachmentGroup,
};

export default meta;
type Story = StoryObj<typeof MessageAttachmentGroup>;

export const Default: Story = {};
