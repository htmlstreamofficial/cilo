import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectInDialog } from "@/blocks/dialog/b-dialog-6";

const meta: Meta<typeof SelectInDialog> = {
  title: "Blocks/Dialog/SelectInDialog",
  component: SelectInDialog,
};

export default meta;
type Story = StoryObj<typeof SelectInDialog>;

export const Default: Story = {};
