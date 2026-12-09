import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuGroups } from "@/blocks/context-menu/b-context-menu-5";

const meta: Meta<typeof ContextMenuGroups> = {
  title: "Blocks/ContextMenu/ContextMenuGroups",
  component: ContextMenuGroups,
};

export default meta;
type Story = StoryObj<typeof ContextMenuGroups>;

export const Default: Story = {};
