import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShortcutCommand } from "@/blocks/command/b-command-10";

const meta: Meta<typeof ShortcutCommand> = {
  title: "Blocks/Command/ShortcutCommand",
  component: ShortcutCommand,
};

export default meta;
type Story = StoryObj<typeof ShortcutCommand>;

export const Default: Story = {};
