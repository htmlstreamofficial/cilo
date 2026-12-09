import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableCompare } from "@/blocks/resizable/b-resizable-7";

const meta: Meta<typeof ResizableCompare> = {
  title: "Blocks/Resizable/ResizableCompare",
  component: ResizableCompare,
};

export default meta;
type Story = StoryObj<typeof ResizableCompare>;

export const Default: Story = {};
