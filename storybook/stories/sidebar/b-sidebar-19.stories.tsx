import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupHairlineSidebar } from "@/blocks/sidebar/b-sidebar-19";

const meta: Meta<typeof GroupHairlineSidebar> = {
  title: "Blocks/Sidebar/GroupHairlineSidebar",
  component: GroupHairlineSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof GroupHairlineSidebar>;

export const Default: Story = {};
