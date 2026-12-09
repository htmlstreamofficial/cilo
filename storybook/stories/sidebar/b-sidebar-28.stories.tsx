import type { Meta, StoryObj } from "@storybook/react-vite";

import { HideReopenSidebar } from "@/blocks/sidebar/b-sidebar-28";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof HideReopenSidebar> = {
  title: "Blocks/Sidebar/HideReopenSidebar",
  component: HideReopenSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof HideReopenSidebar>;

export const Default: Story = {};
