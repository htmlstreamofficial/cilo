import type { Meta, StoryObj } from "@storybook/react-vite";

import { RenameDialogContextMenu } from "@/blocks/context-menu/b-context-menu-16";

const meta: Meta<typeof RenameDialogContextMenu> = {
  title: "Blocks/ContextMenu/RenameDialogContextMenu",
  component: RenameDialogContextMenu,
};

export default meta;
type Story = StoryObj<typeof RenameDialogContextMenu>;

export const Default: Story = {};
