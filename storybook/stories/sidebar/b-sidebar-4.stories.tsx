import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupSidebar } from "@/blocks/sidebar/b-sidebar-4";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof GroupSidebar> = {
  title: "Blocks/Sidebar/GroupSidebar",
  component: GroupSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof GroupSidebar>;

export const Default: Story = {};
