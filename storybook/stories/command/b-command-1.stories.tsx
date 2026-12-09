import type { Meta, StoryObj } from "@storybook/react-vite";

import { CommandDemo } from "@/blocks/command/b-command-1";

const meta: Meta<typeof CommandDemo> = {
  title: "Blocks/Command/CommandDemo",
  component: CommandDemo,
};

export default meta;
type Story = StoryObj<typeof CommandDemo>;

export const Default: Story = {};
