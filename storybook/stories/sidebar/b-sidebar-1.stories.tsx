import type { Meta, StoryObj } from "@storybook/react-vite";

import { SidebarDemo } from "@/blocks/sidebar/b-sidebar-1";

const meta: Meta<typeof SidebarDemo> = {
  title: "Blocks/Sidebar/SidebarDemo",
  component: SidebarDemo,
};

export default meta;
type Story = StoryObj<typeof SidebarDemo>;

export const Default: Story = {};
