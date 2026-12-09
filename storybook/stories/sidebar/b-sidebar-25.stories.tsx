import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionLinkSidebar } from "@/blocks/sidebar/b-sidebar-25";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof SectionLinkSidebar> = {
  title: "Blocks/Sidebar/SectionLinkSidebar",
  component: SectionLinkSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof SectionLinkSidebar>;

export const Default: Story = {};
