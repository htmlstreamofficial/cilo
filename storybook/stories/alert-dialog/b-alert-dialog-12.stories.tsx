import type { Meta, StoryObj } from "@storybook/react-vite";

import { BlockedContinuationAlertDialog } from "@/blocks/alert-dialog/b-alert-dialog-12";

const meta: Meta<typeof BlockedContinuationAlertDialog> = {
  title: "Blocks/AlertDialog/BlockedContinuationAlertDialog",
  component: BlockedContinuationAlertDialog,
};

export default meta;
type Story = StoryObj<typeof BlockedContinuationAlertDialog>;

export const Default: Story = {};
