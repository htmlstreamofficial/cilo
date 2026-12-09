import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollAreaDemo } from "@/blocks/scroll-area/b-scroll-area-1";

const meta: Meta<typeof ScrollAreaDemo> = {
  title: "Blocks/ScrollArea/ScrollAreaDemo",
  component: ScrollAreaDemo,
};

export default meta;
type Story = StoryObj<typeof ScrollAreaDemo>;

export const Default: Story = {};
