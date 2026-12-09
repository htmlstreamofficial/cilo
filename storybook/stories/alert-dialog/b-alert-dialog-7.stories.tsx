import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDialogWithAlternative } from "@/blocks/alert-dialog/b-alert-dialog-7";

const meta: Meta<typeof AlertDialogWithAlternative> = {
  title: "Blocks/AlertDialog/AlertDialogWithAlternative",
  component: AlertDialogWithAlternative,
};

export default meta;
type Story = StoryObj<typeof AlertDialogWithAlternative>;

export const Default: Story = {};
