import type { Meta, StoryObj } from "@storybook/react-vite";

import { ReadingDialog } from "@/blocks/dialog/b-dialog-12";

const meta: Meta<typeof ReadingDialog> = {
  title: "Blocks/Dialog/ReadingDialog",
  component: ReadingDialog,
};

export default meta;
type Story = StoryObj<typeof ReadingDialog>;

export const Default: Story = {};
