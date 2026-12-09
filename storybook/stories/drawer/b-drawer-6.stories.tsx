import type { Meta, StoryObj } from "@storybook/react-vite";

import { DrawerSnapPoints } from "@/blocks/drawer/b-drawer-6";

const meta: Meta<typeof DrawerSnapPoints> = {
  title: "Blocks/Drawer/DrawerSnapPoints",
  component: DrawerSnapPoints,
};

export default meta;
type Story = StoryObj<typeof DrawerSnapPoints>;

export const Default: Story = {};
