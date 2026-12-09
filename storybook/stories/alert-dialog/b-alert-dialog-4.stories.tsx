import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogSmallWithMedia } from "@/blocks/alert-dialog/b-alert-dialog-4";

const meta: Meta<typeof AlertDialogSmallWithMedia> = {
  title: "Blocks/AlertDialog/AlertDialogSmallWithMedia",
  component: AlertDialogSmallWithMedia,
};

export default meta;
type Story = StoryObj<typeof AlertDialogSmallWithMedia>;

export const Default: Story = {};
