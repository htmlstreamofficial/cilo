import type { Meta, StoryObj } from "@storybook/react-vite";

import { PopoverAlignments } from "@/blocks/popover/b-popover-3";

const meta: Meta<typeof PopoverAlignments> = {
  title: "Blocks/Popover/PopoverAlignments",
  component: PopoverAlignments,
};

export default meta;
type Story = StoryObj<typeof PopoverAlignments>;

export const Default: Story = {};
