import type { Meta, StoryObj } from "@storybook/react-vite";

import { EdgeToEdgeDrawer } from "@/blocks/drawer/b-drawer-9";

const meta: Meta<typeof EdgeToEdgeDrawer> = {
  title: "Blocks/Drawer/EdgeToEdgeDrawer",
  component: EdgeToEdgeDrawer,
};

export default meta;
type Story = StoryObj<typeof EdgeToEdgeDrawer>;

export const Default: Story = {};
