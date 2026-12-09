import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableLockedLayout } from "@/blocks/resizable/b-resizable-11";

const meta: Meta<typeof ResizableLockedLayout> = {
  title: "Blocks/Resizable/ResizableLockedLayout",
  component: ResizableLockedLayout,
};

export default meta;
type Story = StoryObj<typeof ResizableLockedLayout>;

export const Default: Story = {};
