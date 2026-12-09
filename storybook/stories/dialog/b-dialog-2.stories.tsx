import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogCloseButton } from "@/blocks/dialog/b-dialog-2";

const meta: Meta<typeof DialogCloseButton> = {
  title: "Blocks/Dialog/DialogCloseButton",
  component: DialogCloseButton,
};

export default meta;
type Story = StoryObj<typeof DialogCloseButton>;

export const Default: Story = {};
