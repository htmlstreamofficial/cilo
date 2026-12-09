import type { Meta, StoryObj } from "@storybook/react-vite";

import { PinToTopSidebar } from "@/blocks/sidebar/b-sidebar-23";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof PinToTopSidebar> = {
  title: "Blocks/Sidebar/PinToTopSidebar",
  component: PinToTopSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof PinToTopSidebar>;

export const Default: Story = {};
