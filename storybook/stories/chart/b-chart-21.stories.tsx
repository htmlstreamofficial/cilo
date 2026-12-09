import type { Meta, StoryObj } from "@storybook/react-vite";

import { PatternedSeriesChart } from "@/blocks/chart/b-chart-21";

const meta: Meta<typeof PatternedSeriesChart> = {
  title: "Blocks/Chart/PatternedSeriesChart",
  component: PatternedSeriesChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PatternedSeriesChart>;

export const Default: Story = {};
