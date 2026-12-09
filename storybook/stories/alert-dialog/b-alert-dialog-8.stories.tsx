import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogRequiredChoice } from "@/blocks/alert-dialog/b-alert-dialog-8";

const meta: Meta<typeof AlertDialogRequiredChoice> = {
  title: "Blocks/AlertDialog/AlertDialogRequiredChoice",
  component: AlertDialogRequiredChoice,
};

export default meta;
type Story = StoryObj<typeof AlertDialogRequiredChoice>;

export const Default: Story = {};
