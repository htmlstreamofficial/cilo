import type { Meta, StoryObj } from "@storybook/react-vite";

import { FiguresSidebar } from "@/blocks/sidebar/b-sidebar-31";

// The sidebar is fixed to the viewport edge, so the story gets the whole canvas.
const meta: Meta<typeof FiguresSidebar> = {
  title: "Blocks/Sidebar/FiguresSidebar",
  component: FiguresSidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof FiguresSidebar>;

export const Default: Story = {};
