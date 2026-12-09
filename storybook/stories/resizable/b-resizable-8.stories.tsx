import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableStepControls } from "@/blocks/resizable/b-resizable-8";

const meta: Meta<typeof ResizableStepControls> = {
  title: "Blocks/Resizable/ResizableStepControls",
  component: ResizableStepControls,
};

export default meta;
type Story = StoryObj<typeof ResizableStepControls>;

export const Default: Story = {};
