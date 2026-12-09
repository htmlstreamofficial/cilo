import type { Meta, StoryObj } from "@storybook/react-vite";

import { HiddenTitlePreviewDialog } from "@/blocks/dialog/b-dialog-14";

const meta: Meta<typeof HiddenTitlePreviewDialog> = {
  title: "Blocks/Dialog/HiddenTitlePreviewDialog",
  component: HiddenTitlePreviewDialog,
};

export default meta;
type Story = StoryObj<typeof HiddenTitlePreviewDialog>;

export const Default: Story = {};
