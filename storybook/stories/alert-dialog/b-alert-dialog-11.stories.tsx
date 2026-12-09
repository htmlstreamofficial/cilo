import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnsavedChangesAlertDialog } from "@/blocks/alert-dialog/b-alert-dialog-11";

const meta: Meta<typeof UnsavedChangesAlertDialog> = {
  title: "Blocks/AlertDialog/UnsavedChangesAlertDialog",
  component: UnsavedChangesAlertDialog,
};

export default meta;
type Story = StoryObj<typeof UnsavedChangesAlertDialog>;

export const Default: Story = {};
