import type { Meta, StoryObj } from "@storybook/react-vite";

import { PendingRunCommand } from "@/blocks/command/b-command-18";

const meta: Meta<typeof PendingRunCommand> = {
  title: "Blocks/Command/PendingRunCommand",
  component: PendingRunCommand,
};

export default meta;
type Story = StoryObj<typeof PendingRunCommand>;

export const Default: Story = {};
