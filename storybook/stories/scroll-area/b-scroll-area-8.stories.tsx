import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollControlsStrip } from "@/blocks/scroll-area/b-scroll-area-8";

const meta: Meta<typeof ScrollControlsStrip> = {
  title: "Blocks/ScrollArea/ScrollControlsStrip",
  component: ScrollControlsStrip,
};

export default meta;
type Story = StoryObj<typeof ScrollControlsStrip>;

export const Default: Story = {};
