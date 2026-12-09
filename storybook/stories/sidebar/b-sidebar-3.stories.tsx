import type { Meta, StoryObj } from "@storybook/react-vite";

import { FooterSidebar } from "@/blocks/sidebar/b-sidebar-3";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof FooterSidebar> = {
  title: "Blocks/Sidebar/FooterSidebar",
  component: FooterSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof FooterSidebar>;

export const Default: Story = {};
