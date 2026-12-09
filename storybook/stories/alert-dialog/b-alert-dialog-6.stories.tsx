import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogInDialog } from "@/blocks/alert-dialog/b-alert-dialog-6";

const meta: Meta<typeof AlertDialogInDialog> = {
  title: "Blocks/AlertDialog/AlertDialogInDialog",
  component: AlertDialogInDialog,
};

export default meta;
type Story = StoryObj<typeof AlertDialogInDialog>;

export const Default: Story = {};
