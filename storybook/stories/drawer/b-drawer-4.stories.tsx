import type { Meta, StoryObj } from "@storybook/react-vite";

import { DrawerNested } from "@/blocks/drawer/b-drawer-4";

const meta: Meta<typeof DrawerNested> = {
  title: "Blocks/Drawer/DrawerNested",
  component: DrawerNested,
};

export default meta;
type Story = StoryObj<typeof DrawerNested>;

export const Default: Story = {};
