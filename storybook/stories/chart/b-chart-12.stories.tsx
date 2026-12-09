import type { Meta, StoryObj } from "@storybook/react-vite";

import { HistogramChart } from "@/blocks/chart/b-chart-12";

const meta: Meta<typeof HistogramChart> = {
  title: "Blocks/Chart/HistogramChart",
  component: HistogramChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof HistogramChart>;

export const Default: Story = {};
