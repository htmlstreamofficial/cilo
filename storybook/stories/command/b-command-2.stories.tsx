import type { Meta, StoryObj } from "@storybook/react-vite";

import { CommandBasic } from "@/blocks/command/b-command-2";

const meta: Meta<typeof CommandBasic> = {
  title: "Blocks/Command/CommandBasic",
  component: CommandBasic,
};

export default meta;
type Story = StoryObj<typeof CommandBasic>;

export const Default: Story = {};
