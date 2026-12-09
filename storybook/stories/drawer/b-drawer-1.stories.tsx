import type { Meta, StoryObj } from "@storybook/react-vite";

import { DrawerDemo } from "@/blocks/drawer/b-drawer-1";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof DrawerDemo> = {
  title: "Blocks/Drawer/DrawerDemo",
  component: DrawerDemo,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof DrawerDemo>;

export const Default: Story = {};
