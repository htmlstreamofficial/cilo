import type { Meta, StoryObj } from "@storybook/react-vite";

import { HeaderSidebar } from "@/blocks/sidebar/b-sidebar-2";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof HeaderSidebar> = {
  title: "Blocks/Sidebar/HeaderSidebar",
  component: HeaderSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof HeaderSidebar>;

export const Default: Story = {};
