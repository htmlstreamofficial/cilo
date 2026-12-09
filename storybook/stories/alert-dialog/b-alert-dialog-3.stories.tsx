import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogWithMedia } from "@/blocks/alert-dialog/b-alert-dialog-3";

const meta: Meta<typeof AlertDialogWithMedia> = {
  title: "Blocks/AlertDialog/AlertDialogWithMedia",
  component: AlertDialogWithMedia,
};

export default meta;
type Story = StoryObj<typeof AlertDialogWithMedia>;

export const Default: Story = {};
