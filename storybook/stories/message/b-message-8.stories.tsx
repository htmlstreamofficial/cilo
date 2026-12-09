import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageCitations } from "@/blocks/message/b-message-8";

const meta: Meta<typeof MessageCitations> = {
  title: "Blocks/Message/MessageCitations",
  component: MessageCitations,
};

export default meta;
type Story = StoryObj<typeof MessageCitations>;

export const Default: Story = {};
