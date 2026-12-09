import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageGroupDemo } from "@/blocks/message/b-message-3";

const meta: Meta<typeof MessageGroupDemo> = {
  title: "Blocks/Message/MessageGroupDemo",
  component: MessageGroupDemo,
};

export default meta;
type Story = StoryObj<typeof MessageGroupDemo>;

export const Default: Story = {};
