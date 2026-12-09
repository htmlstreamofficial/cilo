import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuDemo } from "@/blocks/context-menu/b-context-menu-1";

const meta: Meta<typeof ContextMenuDemo> = {
  title: "Blocks/ContextMenu/ContextMenuDemo",
  component: ContextMenuDemo,
};

export default meta;
type Story = StoryObj<typeof ContextMenuDemo>;

export const Default: Story = {};
