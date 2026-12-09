import type { Meta, StoryObj } from "@storybook/react-vite";

import { DestinationsActionsCommand } from "@/blocks/command/b-command-16";

const meta: Meta<typeof DestinationsActionsCommand> = {
  title: "Blocks/Command/DestinationsActionsCommand",
  component: DestinationsActionsCommand,
};

export default meta;
type Story = StoryObj<typeof DestinationsActionsCommand>;

export const Default: Story = {};
