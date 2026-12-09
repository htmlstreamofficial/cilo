import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenuBadgeSidebar } from "@/blocks/sidebar/b-sidebar-9";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof MenuBadgeSidebar> = {
  title: "Blocks/Sidebar/MenuBadgeSidebar",
  component: MenuBadgeSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof MenuBadgeSidebar>;

export const Default: Story = {};
