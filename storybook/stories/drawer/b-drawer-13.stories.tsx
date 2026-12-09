import type { Meta, StoryObj } from "@storybook/react-vite";

import { SnapDrawerWithExpandControl } from "@/blocks/drawer/b-drawer-13";

const meta: Meta<typeof SnapDrawerWithExpandControl> = {
  title: "Blocks/Drawer/SnapDrawerWithExpandControl",
  component: SnapDrawerWithExpandControl,
};

export default meta;
type Story = StoryObj<typeof SnapDrawerWithExpandControl>;

export const Default: Story = {};
