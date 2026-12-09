import type { Meta, StoryObj } from "@storybook/react-vite";

import { FiltersDrawer } from "@/blocks/drawer/b-drawer-16";

const meta: Meta<typeof FiltersDrawer> = {
  title: "Blocks/Drawer/FiltersDrawer",
  component: FiltersDrawer,
};

export default meta;
type Story = StoryObj<typeof FiltersDrawer>;

export const Default: Story = {};
