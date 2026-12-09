import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageResponseVersions } from "@/blocks/message/b-message-13";

const meta: Meta<typeof MessageResponseVersions> = {
  title: "Blocks/Message/MessageResponseVersions",
  component: MessageResponseVersions,
};

export default meta;
type Story = StoryObj<typeof MessageResponseVersions>;

export const Default: Story = {};
