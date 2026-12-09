import type { Meta, StoryObj } from "@storybook/react-vite";

import { PopoverDemo } from "@/blocks/popover/b-popover-1";

const meta: Meta<typeof PopoverDemo> = {
  title: "Blocks/Popover/PopoverDemo",
  component: PopoverDemo,
};

export default meta;
type Story = StoryObj<typeof PopoverDemo>;

export const Default: Story = {};
