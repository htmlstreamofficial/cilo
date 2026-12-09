import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageLongContent } from "@/blocks/message/b-message-14";

const meta: Meta<typeof MessageLongContent> = {
  title: "Blocks/Message/MessageLongContent",
  component: MessageLongContent,
};

export default meta;
type Story = StoryObj<typeof MessageLongContent>;

export const Default: Story = {};
