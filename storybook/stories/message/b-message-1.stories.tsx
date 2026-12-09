import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageDemo } from "@/blocks/message/b-message-1";

const meta: Meta<typeof MessageDemo> = {
  title: "Blocks/Message/MessageDemo",
  component: MessageDemo,
};

export default meta;
type Story = StoryObj<typeof MessageDemo>;

export const Default: Story = {};
