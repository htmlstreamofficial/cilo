import type { Meta, StoryObj } from "@storybook/react-vite";

import { KeyboardTilesContextMenu } from "@/blocks/context-menu/b-context-menu-15";

const meta: Meta<typeof KeyboardTilesContextMenu> = {
  title: "Blocks/ContextMenu/KeyboardTilesContextMenu",
  component: KeyboardTilesContextMenu,
};

export default meta;
type Story = StoryObj<typeof KeyboardTilesContextMenu>;

export const Default: Story = {};
