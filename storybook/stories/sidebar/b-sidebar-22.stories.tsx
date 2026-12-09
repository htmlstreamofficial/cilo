import type { Meta, StoryObj } from "@storybook/react-vite";

import { CustomizeMenuSidebar } from "@/blocks/sidebar/b-sidebar-22";

const meta: Meta<typeof CustomizeMenuSidebar> = {
  title: "Blocks/Sidebar/CustomizeMenuSidebar",
  component: CustomizeMenuSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof CustomizeMenuSidebar>;

export const Default: Story = {};
