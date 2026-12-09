import type { Meta, StoryObj } from "@storybook/react-vite";

import { RemoteSearchCommand } from "@/blocks/command/b-command-11";

const meta: Meta<typeof RemoteSearchCommand> = {
  title: "Blocks/Command/RemoteSearchCommand",
  component: RemoteSearchCommand,
};

export default meta;
type Story = StoryObj<typeof RemoteSearchCommand>;

export const Default: Story = {};

// Every request fails, to show the Try again row.
export const Unreachable: Story = {
  args: { search: () => Promise.reject(new Error("offline")) },
};
