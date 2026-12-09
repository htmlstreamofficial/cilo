import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScopedCommand } from "@/blocks/command/b-command-8";

const meta: Meta<typeof ScopedCommand> = {
  title: "Blocks/Command/ScopedCommand",
  component: ScopedCommand,
};

export default meta;
type Story = StoryObj<typeof ScopedCommand>;

export const Default: Story = {};
