import type { Meta, StoryObj } from "@storybook/react-vite";

import { SendPreviewAlertDialog } from "@/blocks/alert-dialog/b-alert-dialog-9";

const meta: Meta<typeof SendPreviewAlertDialog> = {
  title: "Blocks/AlertDialog/SendPreviewAlertDialog",
  component: SendPreviewAlertDialog,
};

export default meta;
type Story = StoryObj<typeof SendPreviewAlertDialog>;

export const Default: Story = {};
