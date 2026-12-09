import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoadingDrawer } from "@/blocks/drawer/b-drawer-17";

const meta: Meta<typeof LoadingDrawer> = {
  title: "Blocks/Drawer/LoadingDrawer",
  component: LoadingDrawer,
};

export default meta;
type Story = StoryObj<typeof LoadingDrawer>;

export const Default: Story = {};
