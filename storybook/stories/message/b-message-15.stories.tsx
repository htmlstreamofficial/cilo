import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToolCallWithResult } from "@/blocks/message/b-message-15";

const meta: Meta<typeof ToolCallWithResult> = {
  title: "Blocks/Message/ToolCallWithResult",
  component: ToolCallWithResult,
};

export default meta;
type Story = StoryObj<typeof ToolCallWithResult>;

export const Default: Story = {};
