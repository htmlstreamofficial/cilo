import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonSidebar } from "@/blocks/sidebar/b-sidebar-13";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof SkeletonSidebar> = {
  title: "Blocks/Sidebar/SkeletonSidebar",
  component: SkeletonSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof SkeletonSidebar>;

export const Default: Story = {};
