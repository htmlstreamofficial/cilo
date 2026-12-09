import type { Meta, StoryObj } from "@storybook/react-vite";

import { SynonymCommand } from "@/blocks/command/b-command-7";

const meta: Meta<typeof SynonymCommand> = {
  title: "Blocks/Command/SynonymCommand",
  component: SynonymCommand,
};

export default meta;
type Story = StoryObj<typeof SynonymCommand>;

export const Default: Story = {};
