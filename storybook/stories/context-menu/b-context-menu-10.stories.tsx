import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuSides } from "@/blocks/context-menu/b-context-menu-10";

const meta: Meta<typeof ContextMenuSides> = {
  title: "Blocks/ContextMenu/ContextMenuSides",
  component: ContextMenuSides,
};

export default meta;
type Story = StoryObj<typeof ContextMenuSides>;

export const Default: Story = {};
