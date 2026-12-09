import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuDestructive } from "@/blocks/context-menu/b-context-menu-9";

const meta: Meta<typeof ContextMenuDestructive> = {
  title: "Blocks/ContextMenu/ContextMenuDestructive",
  component: ContextMenuDestructive,
};

export default meta;
type Story = StoryObj<typeof ContextMenuDestructive>;

export const Default: Story = {};
