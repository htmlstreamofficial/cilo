import type { Meta, StoryObj } from "@storybook/react-vite";

import { CountsIconSidebar } from "@/blocks/sidebar/b-sidebar-15";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof CountsIconSidebar> = {
  title: "Blocks/Sidebar/CountsIconSidebar",
  component: CountsIconSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof CountsIconSidebar>;

export const Default: Story = {};
