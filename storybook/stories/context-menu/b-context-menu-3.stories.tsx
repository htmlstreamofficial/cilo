import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuSubmenu } from "@/blocks/context-menu/b-context-menu-3";

const meta: Meta<typeof ContextMenuSubmenu> = {
  title: "Blocks/ContextMenu/ContextMenuSubmenu",
  component: ContextMenuSubmenu,
};

export default meta;
type Story = StoryObj<typeof ContextMenuSubmenu>;

export const Default: Story = {};
