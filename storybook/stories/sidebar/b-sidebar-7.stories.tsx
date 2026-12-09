import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenuSidebar } from "@/blocks/sidebar/b-sidebar-7";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof MenuSidebar> = {
  title: "Blocks/Sidebar/MenuSidebar",
  component: MenuSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof MenuSidebar>;

export const Default: Story = {};
