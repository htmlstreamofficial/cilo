import type { Meta, StoryObj } from "@storybook/react-vite";

import { RecentCommandsCommand } from "@/blocks/command/b-command-14";

const meta: Meta<typeof RecentCommandsCommand> = {
  title: "Blocks/Command/RecentCommandsCommand",
  component: RecentCommandsCommand,
};

export default meta;
type Story = StoryObj<typeof RecentCommandsCommand>;

export const Default: Story = {};
