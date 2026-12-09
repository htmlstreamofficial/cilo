import type { Meta, StoryObj } from "@storybook/react-vite";

import { PanelFoldsSidebar } from "@/blocks/sidebar/b-sidebar-20";

const meta: Meta<typeof PanelFoldsSidebar> = {
  title: "Blocks/Sidebar/PanelFoldsSidebar",
  component: PanelFoldsSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof PanelFoldsSidebar>;

export const Default: Story = {};
