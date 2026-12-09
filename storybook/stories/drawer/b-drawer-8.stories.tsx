import type { Meta, StoryObj } from "@storybook/react-vite";

import { BasicDrawer } from "@/blocks/drawer/b-drawer-8";

const meta: Meta<typeof BasicDrawer> = {
  title: "Blocks/Drawer/BasicDrawer",
  component: BasicDrawer,
};

export default meta;
type Story = StoryObj<typeof BasicDrawer>;

export const Default: Story = {};
