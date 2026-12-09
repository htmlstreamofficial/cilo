import type { Meta, StoryObj } from "@storybook/react-vite";

import { DialogContextMenu } from "@/blocks/context-menu/b-context-menu-11";

const meta: Meta<typeof DialogContextMenu> = {
  title: "Blocks/ContextMenu/DialogContextMenu",
  component: DialogContextMenu,
};

export default meta;
type Story = StoryObj<typeof DialogContextMenu>;

export const Default: Story = {};
