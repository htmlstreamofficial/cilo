import type { Meta, StoryObj } from "@storybook/react-vite";

import { CommandManyItems } from "@/blocks/command/b-command-5";

const meta: Meta<typeof CommandManyItems> = {
  title: "Blocks/Command/CommandManyItems",
  component: CommandManyItems,
};

export default meta;
type Story = StoryObj<typeof CommandManyItems>;

export const Default: Story = {};
