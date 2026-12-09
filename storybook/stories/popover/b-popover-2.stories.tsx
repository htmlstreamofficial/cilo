import type { Meta, StoryObj } from "@storybook/react-vite";

import { PopoverBasic } from "@/blocks/popover/b-popover-2";

const meta: Meta<typeof PopoverBasic> = {
  title: "Blocks/Popover/PopoverBasic",
  component: PopoverBasic,
};

export default meta;
type Story = StoryObj<typeof PopoverBasic>;

export const Default: Story = {};
