import type { Meta, StoryObj } from "@storybook/react-vite";

import { EdgeFadeScrollArea } from "@/blocks/scroll-area/b-scroll-area-7";

const meta: Meta<typeof EdgeFadeScrollArea> = {
  title: "Blocks/ScrollArea/EdgeFadeScrollArea",
  component: EdgeFadeScrollArea,
};

export default meta;
type Story = StoryObj<typeof EdgeFadeScrollArea>;

export const Default: Story = {};
