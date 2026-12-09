import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnavailableSidebar } from "@/blocks/sidebar/b-sidebar-27";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof UnavailableSidebar> = {
  title: "Blocks/Sidebar/UnavailableSidebar",
  component: UnavailableSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof UnavailableSidebar>;

export const Default: Story = {};
