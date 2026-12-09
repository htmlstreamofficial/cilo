import type { Meta, StoryObj } from "@storybook/react-vite";

import { CollapsibleSubmenuSidebar } from "@/blocks/sidebar/b-sidebar-11";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof CollapsibleSubmenuSidebar> = {
  title: "Blocks/Sidebar/CollapsibleSubmenuSidebar",
  component: CollapsibleSubmenuSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof CollapsibleSubmenuSidebar>;

export const Default: Story = {};
