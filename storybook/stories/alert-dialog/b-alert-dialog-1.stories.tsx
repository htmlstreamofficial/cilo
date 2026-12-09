import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogDemo } from "@/blocks/alert-dialog/b-alert-dialog-1";

const meta: Meta<typeof AlertDialogDemo> = {
  title: "Blocks/AlertDialog/AlertDialogDemo",
  component: AlertDialogDemo,
};

export default meta;
type Story = StoryObj<typeof AlertDialogDemo>;

export const Default: Story = {};
