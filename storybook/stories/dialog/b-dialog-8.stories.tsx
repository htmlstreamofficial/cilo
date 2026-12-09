import type { Meta, StoryObj } from "@storybook/react-vite";

import { FinalFocusDialog } from "@/blocks/dialog/b-dialog-8";

const meta: Meta<typeof FinalFocusDialog> = {
  title: "Blocks/Dialog/FinalFocusDialog",
  component: FinalFocusDialog,
};

export default meta;
type Story = StoryObj<typeof FinalFocusDialog>;

export const Default: Story = {};
