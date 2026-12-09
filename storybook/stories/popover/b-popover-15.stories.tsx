import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoadingRetryPopover } from "@/blocks/popover/b-popover-15";

const meta: Meta<typeof LoadingRetryPopover> = {
  title: "Blocks/Popover/LoadingRetryPopover",
  component: LoadingRetryPopover,
};

export default meta;
type Story = StoryObj<typeof LoadingRetryPopover>;

export const Default: Story = {};
