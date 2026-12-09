import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogDemo } from "@/blocks/dialog/b-dialog-1";

const meta: Meta<typeof DialogDemo> = {
  title: "Blocks/Dialog/DialogDemo",
  component: DialogDemo,
};

export default meta;
type Story = StoryObj<typeof DialogDemo>;

export const Default: Story = {};
