import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableHandleDemo } from "@/blocks/resizable/b-resizable-3";

const meta: Meta<typeof ResizableHandleDemo> = {
  title: "Blocks/Resizable/ResizableHandleDemo",
  component: ResizableHandleDemo,
};

export default meta;
type Story = StoryObj<typeof ResizableHandleDemo>;

export const Default: Story = {};
