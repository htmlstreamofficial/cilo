import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnavailableReasonsCommand } from "@/blocks/command/b-command-15";

const meta: Meta<typeof UnavailableReasonsCommand> = {
  title: "Blocks/Command/UnavailableReasonsCommand",
  component: UnavailableReasonsCommand,
};

export default meta;
type Story = StoryObj<typeof UnavailableReasonsCommand>;

export const Default: Story = {};
