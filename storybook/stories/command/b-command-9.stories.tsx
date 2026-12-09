import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckedCommand } from "@/blocks/command/b-command-9";

const meta: Meta<typeof CheckedCommand> = {
  title: "Blocks/Command/CheckedCommand",
  component: CheckedCommand,
};

export default meta;
type Story = StoryObj<typeof CheckedCommand>;

export const Default: Story = {};
