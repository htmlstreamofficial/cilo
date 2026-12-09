import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollingPopover } from "@/blocks/popover/b-popover-13";

const meta: Meta<typeof ScrollingPopover> = {
  title: "Blocks/Popover/ScrollingPopover",
  component: ScrollingPopover,
};

export default meta;
type Story = StoryObj<typeof ScrollingPopover>;

export const Default: Story = {};
