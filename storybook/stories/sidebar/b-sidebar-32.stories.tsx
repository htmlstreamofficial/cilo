import type { Meta, StoryObj } from "@storybook/react-vite";

import { UsageCardSidebar } from "@/blocks/sidebar/b-sidebar-32";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof UsageCardSidebar> = {
  title: "Blocks/Sidebar/UsageCardSidebar",
  component: UsageCardSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof UsageCardSidebar>;

export const Default: Story = {};
