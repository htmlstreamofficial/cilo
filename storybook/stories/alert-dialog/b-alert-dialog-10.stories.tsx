import type { Meta, StoryObj } from "@storybook/react-vite";

import { PendingFailureAlertDialog } from "@/blocks/alert-dialog/b-alert-dialog-10";

const meta: Meta<typeof PendingFailureAlertDialog> = {
  title: "Blocks/AlertDialog/PendingFailureAlertDialog",
  component: PendingFailureAlertDialog,
};

export default meta;
type Story = StoryObj<typeof PendingFailureAlertDialog>;

export const Default: Story = {};
