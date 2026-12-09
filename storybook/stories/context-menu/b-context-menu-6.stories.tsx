import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuIcons } from "@/blocks/context-menu/b-context-menu-6";

const meta: Meta<typeof ContextMenuIcons> = {
  title: "Blocks/ContextMenu/ContextMenuIcons",
  component: ContextMenuIcons,
};

export default meta;
type Story = StoryObj<typeof ContextMenuIcons>;

export const Default: Story = {};
