import type { Meta, StoryObj } from "@storybook/react-vite";

import { CollapsibleGroupSidebar } from "@/blocks/sidebar/b-sidebar-6";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof CollapsibleGroupSidebar> = {
  title: "Blocks/Sidebar/CollapsibleGroupSidebar",
  component: CollapsibleGroupSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof CollapsibleGroupSidebar>;

export const Default: Story = {};
