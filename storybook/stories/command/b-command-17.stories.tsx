import type { Meta, StoryObj } from "@storybook/react-vite";

import { ConfirmHandoffPalette } from "@/blocks/command/b-command-17";

const meta: Meta<typeof ConfirmHandoffPalette> = {
  title: "Blocks/Command/ConfirmHandoffPalette",
  component: ConfirmHandoffPalette,
};

export default meta;
type Story = StoryObj<typeof ConfirmHandoffPalette>;

export const Default: Story = {};
