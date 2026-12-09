import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageToolCalls } from "@/blocks/message/b-message-9";

const meta: Meta<typeof MessageToolCalls> = {
  title: "Blocks/Message/MessageToolCalls",
  component: MessageToolCalls,
};

export default meta;
type Story = StoryObj<typeof MessageToolCalls>;

export const Default: Story = {};
