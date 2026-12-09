import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogSmall } from "@/blocks/alert-dialog/b-alert-dialog-2";

const meta: Meta<typeof AlertDialogSmall> = {
  title: "Blocks/AlertDialog/AlertDialogSmall",
  component: AlertDialogSmall,
};

export default meta;
type Story = StoryObj<typeof AlertDialogSmall>;

export const Default: Story = {};
