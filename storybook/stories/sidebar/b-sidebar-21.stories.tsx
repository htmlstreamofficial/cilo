import type { Meta, StoryObj } from "@storybook/react-vite";

import { RailFlyoutSidebar } from "@/blocks/sidebar/b-sidebar-21";

const meta: Meta<typeof RailFlyoutSidebar> = {
  title: "Blocks/Sidebar/RailFlyoutSidebar",
  component: RailFlyoutSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof RailFlyoutSidebar>;

export const Default: Story = {};
