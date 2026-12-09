import type { Meta, StoryObj } from "@storybook/react-vite";

import { DrawerSwipeHandle } from "@/blocks/drawer/b-drawer-3";

const meta: Meta<typeof DrawerSwipeHandle> = {
  title: "Blocks/Drawer/DrawerSwipeHandle",
  component: DrawerSwipeHandle,
};

export default meta;
type Story = StoryObj<typeof DrawerSwipeHandle>;

export const Default: Story = {};
