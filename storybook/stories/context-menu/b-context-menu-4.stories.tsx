import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuShortcuts } from "@/blocks/context-menu/b-context-menu-4";

const meta: Meta<typeof ContextMenuShortcuts> = {
  title: "Blocks/ContextMenu/ContextMenuShortcuts",
  component: ContextMenuShortcuts,
};

export default meta;
type Story = StoryObj<typeof ContextMenuShortcuts>;

export const Default: Story = {};
