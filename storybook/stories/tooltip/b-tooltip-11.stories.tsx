import type { Meta, StoryObj } from "@storybook/react-vite";

import { LockedReasonTooltip } from "@/blocks/tooltip/b-tooltip-11";

const meta: Meta<typeof LockedReasonTooltip> = {
  title: "Blocks/Tooltip/LockedReasonTooltip",
  component: LockedReasonTooltip,
};

export default meta;
type Story = StoryObj<typeof LockedReasonTooltip>;

export const Default: Story = {};
