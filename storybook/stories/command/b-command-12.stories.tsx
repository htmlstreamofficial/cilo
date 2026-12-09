import type { Meta, StoryObj } from "@storybook/react-vite";

import { AskFallbackCommand } from "@/blocks/command/b-command-12";

const meta: Meta<typeof AskFallbackCommand> = {
  title: "Blocks/Command/AskFallbackCommand",
  component: AskFallbackCommand,
};

export default meta;
type Story = StoryObj<typeof AskFallbackCommand>;

export const Default: Story = {};
