import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationDrawer } from "@/blocks/drawer/b-drawer-12";

const meta: Meta<typeof NavigationDrawer> = {
  title: "Blocks/Drawer/NavigationDrawer",
  component: NavigationDrawer,
};

export default meta;
type Story = StoryObj<typeof NavigationDrawer>;

export const Default: Story = {};
