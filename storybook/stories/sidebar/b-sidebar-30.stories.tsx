import type { Meta, StoryObj } from "@storybook/react-vite";

import { FilterInPlaceSidebar } from "@/blocks/sidebar/b-sidebar-30";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof FilterInPlaceSidebar> = {
  title: "Blocks/Sidebar/FilterInPlaceSidebar",
  component: FilterInPlaceSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof FilterInPlaceSidebar>;

export const Default: Story = {};
