import type { Meta, StoryObj } from "@storybook/react-vite";

import { DrawerSides } from "@/blocks/drawer/b-drawer-2";

const meta: Meta<typeof DrawerSides> = {
  title: "Blocks/Drawer/DrawerSides",
  component: DrawerSides,
};

export default meta;
type Story = StoryObj<typeof DrawerSides>;

export const Default: Story = {};
