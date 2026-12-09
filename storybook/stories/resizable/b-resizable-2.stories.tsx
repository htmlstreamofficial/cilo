import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableVertical } from "@/blocks/resizable/b-resizable-2";

const meta: Meta<typeof ResizableVertical> = {
  title: "Blocks/Resizable/ResizableVertical",
  component: ResizableVertical,
};

export default meta;
type Story = StoryObj<typeof ResizableVertical>;

export const Default: Story = {};
