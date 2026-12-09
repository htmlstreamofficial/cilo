import type { Meta, StoryObj } from "@storybook/react-vite";

import { CustomSizeDrawer } from "@/blocks/drawer/b-drawer-10";

const meta: Meta<typeof CustomSizeDrawer> = {
  title: "Blocks/Drawer/CustomSizeDrawer",
  component: CustomSizeDrawer,
};

export default meta;
type Story = StoryObj<typeof CustomSizeDrawer>;

export const Default: Story = {};
