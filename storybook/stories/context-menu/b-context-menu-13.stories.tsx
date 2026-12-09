import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusContextMenu } from "@/blocks/context-menu/b-context-menu-13";

const meta: Meta<typeof StatusContextMenu> = {
  title: "Blocks/ContextMenu/StatusContextMenu",
  component: StatusContextMenu,
};

export default meta;
type Story = StoryObj<typeof StatusContextMenu>;

export const Default: Story = {};
