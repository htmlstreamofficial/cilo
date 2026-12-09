import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrendLineChart } from "@/blocks/chart/b-chart-8";

const meta: Meta<typeof TrendLineChart> = {
  title: "Blocks/Chart/TrendLineChart",
  component: TrendLineChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TrendLineChart>;

export const Default: Story = {};
