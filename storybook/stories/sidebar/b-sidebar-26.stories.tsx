import type { Meta, StoryObj } from "@storybook/react-vite";

import { WorkspaceSwitchSidebar } from "@/blocks/sidebar/b-sidebar-26";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof WorkspaceSwitchSidebar> = {
  title: "Blocks/Sidebar/WorkspaceSwitchSidebar",
  component: WorkspaceSwitchSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof WorkspaceSwitchSidebar>;

export const Default: Story = {};
