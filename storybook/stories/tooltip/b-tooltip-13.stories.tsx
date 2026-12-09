import type { Meta, StoryObj } from "@storybook/react-vite";

import { TruncatedNameTooltip } from "@/blocks/tooltip/b-tooltip-13";

const meta: Meta<typeof TruncatedNameTooltip> = {
  title: "Blocks/Tooltip/TruncatedNameTooltip",
  component: TruncatedNameTooltip,
};

export default meta;
type Story = StoryObj<typeof TruncatedNameTooltip>;

export const Default: Story = {};
