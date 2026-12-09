import type { Meta, StoryObj } from "@storybook/react-vite";

import { EdgeAlignedTooltips } from "@/blocks/tooltip/b-tooltip-14";

const meta: Meta<typeof EdgeAlignedTooltips> = {
  title: "Blocks/Tooltip/EdgeAlignedTooltips",
  component: EdgeAlignedTooltips,
};

export default meta;
type Story = StoryObj<typeof EdgeAlignedTooltips>;

export const Default: Story = {};
