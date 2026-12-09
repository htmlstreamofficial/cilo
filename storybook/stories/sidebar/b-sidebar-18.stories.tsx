import type { Meta, StoryObj } from "@storybook/react-vite";

import { SharedSlotSidebar } from "@/blocks/sidebar/b-sidebar-18";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof SharedSlotSidebar> = {
  title: "Blocks/Sidebar/SharedSlotSidebar",
  component: SharedSlotSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof SharedSlotSidebar>;

export const Default: Story = {};
