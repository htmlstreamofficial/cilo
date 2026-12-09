import type { Meta, StoryObj } from "@storybook/react-vite";

import { SubmenuSidebar } from "@/blocks/sidebar/b-sidebar-10";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof SubmenuSidebar> = {
  title: "Blocks/Sidebar/SubmenuSidebar",
  component: SubmenuSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof SubmenuSidebar>;

export const Default: Story = {};
