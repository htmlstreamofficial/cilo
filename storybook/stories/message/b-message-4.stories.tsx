import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageHeaderFooter } from "@/blocks/message/b-message-4";

const meta: Meta<typeof MessageHeaderFooter> = {
  title: "Blocks/Message/MessageHeaderFooter",
  component: MessageHeaderFooter,
};

export default meta;
type Story = StoryObj<typeof MessageHeaderFooter>;

export const Default: Story = {};
