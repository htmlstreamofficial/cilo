import type { Meta, StoryObj } from "@storybook/react-vite";

import { MobileArrivalSidebar } from "@/blocks/sidebar/b-sidebar-24";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof MobileArrivalSidebar> = {
  title: "Blocks/Sidebar/MobileArrivalSidebar",
  component: MobileArrivalSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof MobileArrivalSidebar>;

export const Default: Story = {};
