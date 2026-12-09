import type { Meta, StoryObj } from "@storybook/react-vite";

import { StackedAreaChart } from "@/blocks/chart/b-chart-9";

const meta: Meta<typeof StackedAreaChart> = {
  title: "Blocks/Chart/StackedAreaChart",
  component: StackedAreaChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StackedAreaChart>;

export const Default: Story = {};
