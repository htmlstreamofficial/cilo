import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenuActionSidebar } from "@/blocks/sidebar/b-sidebar-8";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof MenuActionSidebar> = {
  title: "Blocks/Sidebar/MenuActionSidebar",
  component: MenuActionSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof MenuActionSidebar>;

export const Default: Story = {};
