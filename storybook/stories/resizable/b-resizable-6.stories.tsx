import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableWidthPresets } from "@/blocks/resizable/b-resizable-6";

const meta: Meta<typeof ResizableWidthPresets> = {
  title: "Blocks/Resizable/ResizableWidthPresets",
  component: ResizableWidthPresets,
};

export default meta;
type Story = StoryObj<typeof ResizableWidthPresets>;

export const Default: Story = {};
