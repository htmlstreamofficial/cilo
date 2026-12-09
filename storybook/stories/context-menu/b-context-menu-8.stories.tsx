import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContextMenuRadio } from "@/blocks/context-menu/b-context-menu-8";

const meta: Meta<typeof ContextMenuRadio> = {
  title: "Blocks/ContextMenu/ContextMenuRadio",
  component: ContextMenuRadio,
};

export default meta;
type Story = StoryObj<typeof ContextMenuRadio>;

export const Default: Story = {};
