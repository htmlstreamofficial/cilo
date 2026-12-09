import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogNoCloseButton } from "@/blocks/dialog/b-dialog-3";

const meta: Meta<typeof DialogNoCloseButton> = {
  title: "Blocks/Dialog/DialogNoCloseButton",
  component: DialogNoCloseButton,
};

export default meta;
type Story = StoryObj<typeof DialogNoCloseButton>;

export const Default: Story = {};
