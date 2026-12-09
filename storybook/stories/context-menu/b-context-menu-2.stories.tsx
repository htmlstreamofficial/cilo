import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuBasic } from "@/blocks/context-menu/b-context-menu-2";

const meta: Meta<typeof ContextMenuBasic> = {
  title: "Blocks/ContextMenu/ContextMenuBasic",
  component: ContextMenuBasic,
};

export default meta;
type Story = StoryObj<typeof ContextMenuBasic>;

export const Default: Story = {};
