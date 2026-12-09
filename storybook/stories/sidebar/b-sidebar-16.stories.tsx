import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShowMoreSidebar } from "@/blocks/sidebar/b-sidebar-16";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof ShowMoreSidebar> = {
  title: "Blocks/Sidebar/ShowMoreSidebar",
  component: ShowMoreSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof ShowMoreSidebar>;

export const Default: Story = {};
