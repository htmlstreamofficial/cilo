import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageAvatarDemo } from "@/blocks/message/b-message-2";

const meta: Meta<typeof MessageAvatarDemo> = {
  title: "Blocks/Message/MessageAvatarDemo",
  component: MessageAvatarDemo,
};

export default meta;
type Story = StoryObj<typeof MessageAvatarDemo>;

export const Default: Story = {};
