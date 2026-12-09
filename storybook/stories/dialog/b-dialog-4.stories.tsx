import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogStickyFooter } from "@/blocks/dialog/b-dialog-4";

const meta: Meta<typeof DialogStickyFooter> = {
  title: "Blocks/Dialog/DialogStickyFooter",
  component: DialogStickyFooter,
};

export default meta;
type Story = StoryObj<typeof DialogStickyFooter>;

export const Default: Story = {};
