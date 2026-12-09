import type { Meta, StoryObj } from "@storybook/react-vite";

import { ControlledSidebar } from "@/blocks/sidebar/b-sidebar-12";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof ControlledSidebar> = {
  title: "Blocks/Sidebar/ControlledSidebar",
  component: ControlledSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof ControlledSidebar>;

export const Default: Story = {};
