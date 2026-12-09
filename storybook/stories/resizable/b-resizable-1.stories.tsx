import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableDemo } from "@/blocks/resizable/b-resizable-1";

const meta: Meta<typeof ResizableDemo> = {
  title: "Blocks/Resizable/ResizableDemo",
  component: ResizableDemo,
};

export default meta;
type Story = StoryObj<typeof ResizableDemo>;

export const Default: Story = {};
