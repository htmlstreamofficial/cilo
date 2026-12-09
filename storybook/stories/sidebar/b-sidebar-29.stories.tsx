import type { Meta, StoryObj } from "@storybook/react-vite";

import { AgentColumnSidebar } from "@/blocks/sidebar/b-sidebar-29";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof AgentColumnSidebar> = {
  title: "Blocks/Sidebar/AgentColumnSidebar",
  component: AgentColumnSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof AgentColumnSidebar>;

export const Default: Story = {};
