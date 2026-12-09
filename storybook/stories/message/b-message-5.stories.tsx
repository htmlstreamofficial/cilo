import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageActionsDemo } from "@/blocks/message/b-message-5";

const meta: Meta<typeof MessageActionsDemo> = {
  title: "Blocks/Message/MessageActionsDemo",
  component: MessageActionsDemo,
};

export default meta;
type Story = StoryObj<typeof MessageActionsDemo>;

export const Default: Story = {};
