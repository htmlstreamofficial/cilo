import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartTooltipIndicators } from "@/blocks/chart/b-chart-7";

const meta: Meta<typeof ChartTooltipIndicators> = {
  title: "Blocks/Chart/ChartTooltipIndicators",
  component: ChartTooltipIndicators,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChartTooltipIndicators>;

export const Default: Story = {};
