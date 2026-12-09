import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuCheckboxes } from "@/blocks/context-menu/b-context-menu-7";

const meta: Meta<typeof ContextMenuCheckboxes> = {
  title: "Blocks/ContextMenu/ContextMenuCheckboxes",
  component: ContextMenuCheckboxes,
};

export default meta;
type Story = StoryObj<typeof ContextMenuCheckboxes>;

export const Default: Story = {};
