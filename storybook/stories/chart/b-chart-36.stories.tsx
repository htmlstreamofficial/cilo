import type { Meta, StoryObj } from "@storybook/react-vite";

import { BrushRangeChart } from "@/blocks/chart/b-chart-36";

const meta: Meta<typeof BrushRangeChart> = {
  title: "Blocks/Chart/BrushRangeChart",
  component: BrushRangeChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BrushRangeChart>;

export const Default: Story = {};
