import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollAreaHorizontalDemo } from "@/blocks/scroll-area/b-scroll-area-2";

const meta: Meta<typeof ScrollAreaHorizontalDemo> = {
  title: "Blocks/ScrollArea/ScrollAreaHorizontalDemo",
  component: ScrollAreaHorizontalDemo,
};

export default meta;
type Story = StoryObj<typeof ScrollAreaHorizontalDemo>;

export const Default: Story = {};
