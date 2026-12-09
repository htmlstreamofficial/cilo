import type { Meta, StoryObj } from "@storybook/react-vite";

import { CommandWithGroups } from "@/blocks/command/b-command-4";

const meta: Meta<typeof CommandWithGroups> = {
  title: "Blocks/Command/CommandWithGroups",
  component: CommandWithGroups,
};

export default meta;
type Story = StoryObj<typeof CommandWithGroups>;

export const Default: Story = {};
