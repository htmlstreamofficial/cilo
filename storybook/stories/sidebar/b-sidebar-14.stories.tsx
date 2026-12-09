import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchSidebar } from "@/blocks/sidebar/b-sidebar-14";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof SearchSidebar> = {
  title: "Blocks/Sidebar/SearchSidebar",
  component: SearchSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof SearchSidebar>;

export const Default: Story = {};
