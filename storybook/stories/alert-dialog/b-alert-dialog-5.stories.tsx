import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogDestructive } from "@/blocks/alert-dialog/b-alert-dialog-5";

const meta: Meta<typeof AlertDialogDestructive> = {
  title: "Blocks/AlertDialog/AlertDialogDestructive",
  component: AlertDialogDestructive,
};

export default meta;
type Story = StoryObj<typeof AlertDialogDestructive>;

export const Default: Story = {};
