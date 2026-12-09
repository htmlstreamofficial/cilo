import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollableDrawer } from "@/blocks/drawer/b-drawer-11";

const meta: Meta<typeof ScrollableDrawer> = {
  title: "Blocks/Drawer/ScrollableDrawer",
  component: ScrollableDrawer,
};

export default meta;
type Story = StoryObj<typeof ScrollableDrawer>;

export const Default: Story = {};
