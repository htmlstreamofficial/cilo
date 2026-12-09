import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectionContextMenu } from "@/blocks/context-menu/b-context-menu-14";

const meta: Meta<typeof SelectionContextMenu> = {
  title: "Blocks/ContextMenu/SelectionContextMenu",
  component: SelectionContextMenu,
};

export default meta;
type Story = StoryObj<typeof SelectionContextMenu>;

export const Default: Story = {};
