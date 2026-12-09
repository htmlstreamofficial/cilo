import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollspyScrollArea } from "@/blocks/scroll-area/b-scroll-area-5";

const meta: Meta<typeof ScrollspyScrollArea> = {
  title: "Blocks/ScrollArea/ScrollspyScrollArea",
  component: ScrollspyScrollArea,
};

export default meta;
type Story = StoryObj<typeof ScrollspyScrollArea>;

export const Default: Story = {};
