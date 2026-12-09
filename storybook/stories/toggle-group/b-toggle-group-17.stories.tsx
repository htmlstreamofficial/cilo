import type { Meta, StoryObj } from "@storybook/react-vite";

import { SegmentedFilterWithCounts } from "@/blocks/toggle-group/b-toggle-group-17";

const meta: Meta<typeof SegmentedFilterWithCounts> = {
  title: "Blocks/ToggleGroup/SegmentedFilterWithCounts",
  component: SegmentedFilterWithCounts,
};

export default meta;
type Story = StoryObj<typeof SegmentedFilterWithCounts>;

export const Default: Story = {};
