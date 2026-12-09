import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupActionSidebar } from "@/blocks/sidebar/b-sidebar-5";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof GroupActionSidebar> = {
  title: "Blocks/Sidebar/GroupActionSidebar",
  component: GroupActionSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof GroupActionSidebar>;

export const Default: Story = {};
