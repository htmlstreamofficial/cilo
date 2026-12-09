import type { Meta, StoryObj } from "@storybook/react-vite";

import { CommandPalette } from "@/blocks/command/b-command-6";

const meta: Meta<typeof CommandPalette> = {
  title: "Blocks/Command/CommandPalette",
  component: CommandPalette,
};

export default meta;
type Story = StoryObj<typeof CommandPalette>;

export const Default: Story = {};
