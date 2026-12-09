import type { Meta, StoryObj } from "@storybook/react-vite";

import { PendingSaveDialog } from "@/blocks/dialog/b-dialog-11";

const meta: Meta<typeof PendingSaveDialog> = {
  title: "Blocks/Dialog/PendingSaveDialog",
  component: PendingSaveDialog,
};

export default meta;
type Story = StoryObj<typeof PendingSaveDialog>;

export const Default: Story = {};
