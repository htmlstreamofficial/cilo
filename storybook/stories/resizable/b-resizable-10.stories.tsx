import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableStackWhenNarrow } from "@/blocks/resizable/b-resizable-10";

const meta: Meta<typeof ResizableStackWhenNarrow> = {
  title: "Blocks/Resizable/ResizableStackWhenNarrow",
  component: ResizableStackWhenNarrow,
};

export default meta;
type Story = StoryObj<typeof ResizableStackWhenNarrow>;

export const Default: Story = {};
