import type { Meta, StoryObj } from "@storybook/react-vite";

import { CommandWithShortcuts } from "@/blocks/command/b-command-3";

const meta: Meta<typeof CommandWithShortcuts> = {
  title: "Blocks/Command/CommandWithShortcuts",
  component: CommandWithShortcuts,
};

export default meta;
type Story = StoryObj<typeof CommandWithShortcuts>;

export const Default: Story = {};
