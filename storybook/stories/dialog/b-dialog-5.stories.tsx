import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogScrollableContent } from "@/blocks/dialog/b-dialog-5";

const meta: Meta<typeof DialogScrollableContent> = {
  title: "Blocks/Dialog/DialogScrollableContent",
  component: DialogScrollableContent,
};

export default meta;
type Story = StoryObj<typeof DialogScrollableContent>;

export const Default: Story = {};
