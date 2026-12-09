import type { Meta, StoryObj } from "@storybook/react-vite";

import { HistogramMarkersChart } from "@/blocks/chart/b-chart-27";

const meta: Meta<typeof HistogramMarkersChart> = {
  title: "Blocks/Chart/HistogramMarkersChart",
  component: HistogramMarkersChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof HistogramMarkersChart>;

export const Default: Story = {};
