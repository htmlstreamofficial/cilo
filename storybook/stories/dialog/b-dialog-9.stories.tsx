import type { Meta, StoryObj } from "@storybook/react-vite";

import { TwoViewDialog } from "@/blocks/dialog/b-dialog-9";

const meta: Meta<typeof TwoViewDialog> = {
  title: "Blocks/Dialog/TwoViewDialog",
  component: TwoViewDialog,
};

export default meta;
type Story = StoryObj<typeof TwoViewDialog>;

export const Default: Story = {};
