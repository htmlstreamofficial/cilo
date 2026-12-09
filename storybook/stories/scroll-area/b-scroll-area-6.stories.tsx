import type { Meta, StoryObj } from "@storybook/react-vite";

import { LatestEndScrollArea } from "@/blocks/scroll-area/b-scroll-area-6";

const meta: Meta<typeof LatestEndScrollArea> = {
  title: "Blocks/ScrollArea/LatestEndScrollArea",
  component: LatestEndScrollArea,
};

export default meta;
type Story = StoryObj<typeof LatestEndScrollArea>;

export const Default: Story = {};
