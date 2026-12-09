import type { Meta, StoryObj } from "@storybook/react-vite";

import { BoxPlotChart } from "@/blocks/chart/b-chart-35";

const meta: Meta<typeof BoxPlotChart> = {
  title: "Blocks/Chart/BoxPlotChart",
  component: BoxPlotChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BoxPlotChart>;

export const Default: Story = {};
