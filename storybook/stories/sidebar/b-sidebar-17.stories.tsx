import type { Meta, StoryObj } from "@storybook/react-vite";

import { DocsTreeSidebar } from "@/blocks/sidebar/b-sidebar-17";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof DocsTreeSidebar> = {
  title: "Blocks/Sidebar/DocsTreeSidebar",
  component: DocsTreeSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof DocsTreeSidebar>;

export const Default: Story = {};
