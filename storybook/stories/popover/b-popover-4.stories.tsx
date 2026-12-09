import type { Meta, StoryObj } from "@storybook/react-vite";

import { PopoverForm } from "@/blocks/popover/b-popover-4";

const meta: Meta<typeof PopoverForm> = {
  title: "Blocks/Popover/PopoverForm",
  component: PopoverForm,
};

export default meta;
type Story = StoryObj<typeof PopoverForm>;

export const Default: Story = {};
